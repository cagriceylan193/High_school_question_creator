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
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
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
        f.makara(px, y + pr, pr),
        f.line(px + pr, y + pr, px + pr, 118),
        f.box(px + pr - 17, 118, 34, 30, "M"),
        f.text(px + pr - 24, 133, f.$("M") + " kg", { a: "end" }),
      );
      return s;
    },
    scenarios: [
      {}, // 1: laboratuvar makarası (ip, gerilme → hız)
      { // 2: yay üzerinde boyuna dalga (sıkışma merkezleri arası uzaklık)
        vars: {
          lam: { values: [20, 24, 30, 36, 40, 50] }, n: { values: [3, 4, 5] }, f: { values: [2, 2.5, 3, 4, 5] },
          D: "lam * (n - 1)", v: "lam * f / 100",
          d1: "D * f / 100", d2: "D * f / (n * 100)", d3: "lam * f", d4: "lam * f / 10",
        },
        where: ["D >= 40", "D <= 200", isInt("v", 2), ...distinct(["v", "d1", "d2", "d3", "d4"], 2)],
        answer: "v", decimals: 2, unit: "m/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, yatay duran uzun bir yayın ucunu elinde ileri geri oynatarak yay boyunca ilerleyen boyuna dalgalar üretiyor; elinin frekansı {f} Hz'dir. Şekilde yay üzerinde art arda {n} sıkışma bölgesinin merkezleri işaretlenmiştir; ilk merkez ile sonuncusu arasındaki uzaklık {D} cm'dir. Dalgalar yay boyunca kaç m/s süratle ilerler?",
          "A student moves one end of a long horizontal spring back and forth by hand and so produces longitudinal waves along it; the frequency of the hand is {f} Hz. The figure marks the centres of {n} successive compressions on the spring; the distance from the first centre to the last is {D} cm. At what speed, in m/s, do the waves travel along the spring?",
          "Ein Schüler bewegt das Ende einer langen waagerechten Feder von Hand hin und her und erzeugt so Longitudinalwellen entlang der Feder; die Frequenz der Hand beträgt {f} Hz. In der Abbildung sind die Mitten von {n} aufeinanderfolgenden Verdichtungen markiert; der Abstand von der ersten bis zur letzten Mitte beträgt {D} cm. Mit welcher Geschwindigkeit (in m/s) laufen die Wellen entlang der Feder?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 120), y = 52, x0 = 30, xe = 322, n = v.n, lp = 240 / (n - 1), xc0 = x0 + 25;
          let coils = "";
          for (let x = x0 + 2; x < xe;) { coils += f.line(x, y - 14, x, y + 14, "thin"); x += 8 * (1 - 0.7 * Math.cos(2 * Math.PI * (x - xc0) / lp)); }
          s.add(f.rect(x0 - 12, y - 18, 12, 36), f.line(x0, y, xe, y, "thin"), coils);
          for (let j = 0; j < n; j++) s.add(f.dot(xc0 + j * lp, y - 26, 3));
          s.add(f.text(xc0, y - 40, f.t({ tr: "sıkışma merkezleri", en: "compression centres", de: "Verdichtungsmitten" }), { cls: "mut", a: "start", halo: true }),
            f.dashed(xc0, y - 22, xc0, y + 34), f.dashed(xc0 + 240, y - 22, xc0 + 240, y + 34),
            f.dimH(xc0, xc0 + 240, y + 30, "D = " + f.$("D") + " cm", true),
            f.arrow(x0 + 100, 108, x0 + 150, 108, "acc"), f.text(x0 + 156, 108, f.t({ tr: "yayılma yönü", en: "direction of travel", de: "Ausbreitungsrichtung" }), { cls: "mut", a: "start" }));
          return s;
        },
        steps: {
          tr: ["{n} sıkışma merkezi arasında {=n-1} dalga boyu vardır; çünkü komşu iki sıkışma merkezi arası tam bir dalga boyudur.", "λ = D / (n − 1) = {D} / {=n-1} = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {f} = {v} m/s. (Sık hatalar: D'yi n'ye bölmek; cm'yi m'ye çevirmemek.)"],
          en: ["There are {=n-1} wavelengths between {n} compression centres, because neighbouring centres are one wavelength apart.", "λ = D / (n − 1) = {D} / {=n-1} = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {f} = {v} m/s. (Common mistakes: dividing D by n; not converting cm to m.)"],
          de: ["Zwischen {n} Verdichtungsmitten liegen {=n-1} Wellenlängen, denn benachbarte Mitten sind genau eine Wellenlänge voneinander entfernt.", "λ = D / (n − 1) = {D} / {=n-1} = {lam} cm = {=lam/100} m.", "υ = λ · f = {=lam/100} · {f} = {v} m/s. (Häufige Fehler: D durch n teilen; cm nicht in m umrechnen.)"],
        },
      },
      { // 3: su dalgası leğeni, üstten görünüş: dalga cephelerinin kıyıya ulaşma süresi
        vars: {
          lam: { values: [1.5, 2, 2.5, 3] }, n: { values: [3, 4, 5] }, f: { values: [4, 5, 6, 8, 10] }, L: { values: [30, 36, 40, 45, 48, 54, 60] },
          D: "lam * (n - 1)", vv: "lam * f", t: "L / vv",
          d1: "L / (D * f)", d2: "L / (D * f / n)", d3: "L * f / lam", d4: "L / lam",
        },
        where: ["vv >= 8", "vv <= 30", isInt("D", 1), isInt("t", 1), "t >= 1", "t <= 7", ...distinct(["t", "d1", "d2", "d3", "d4"], 1)],
        answer: "t", decimals: 1, unit: "s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir dalga leğeninde nokta kaynak, suyun yüzeyine saniyede {f} kez vurarak çember biçimli dalga cepheleri üretiyor. Leğeni yukarıdan gösteren şekilde, art arda gelen cephelerden 1. ile {n}. arasındaki uzaklık (işaretli) {D} cm, kaynakla leğenin karşı kıyısı arasındaki uzaklık ise {L} cm'dir. Dalga cepheleri kaynaktan çıktıktan kaç saniye sonra karşı kıyıya ulaşır?",
          "In a ripple tank a point source taps the water surface {f} times per second and produces circular wavefronts. In the top-view figure the marked distance from wavefront 1 to wavefront {n} (successive fronts) is {D} cm, and the distance from the source to the opposite wall of the tank is {L} cm. How many seconds after leaving the source do the wavefronts reach the opposite wall?",
          "In einer Wellenwanne schlägt eine Punktquelle {f}-mal pro Sekunde auf die Wasseroberfläche und erzeugt kreisförmige Wellenfronten. In der Draufsicht beträgt der markierte Abstand von Wellenfront 1 bis Wellenfront {n} (aufeinanderfolgende Fronten) {D} cm, der Abstand von der Quelle bis zur gegenüberliegenden Wand {L} cm. Wie viele Sekunden nach dem Aussenden erreichen die Wellenfronten die gegenüberliegende Wand?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 196), tx0 = 14, tx1 = 326, ty0 = 40, ty1 = 150, cy = 95, xs = 40, pxc = (tx1 - 8 - xs) / v.L, lp = v.lam * pxc, r0 = 0.5 * lp;
          s.add(f.rect(tx0, ty0, tx1 - tx0, ty1 - ty0, "liq"), f.rect(tx0, ty0, tx1 - tx0, ty1 - ty0, "ghost"));
          for (let j = 0; j < v.n + 1; j++) {
            const r = r0 + j * lp; let seg = [], out = "";
            const flush = () => { if (seg.length > 1) out += f.polyline(seg, "ln"); seg = []; };
            for (let a = 0; a <= 360; a += 2) { const x = xs + r * Math.cos(a * Math.PI / 180), y = cy + r * Math.sin(a * Math.PI / 180); if (x >= tx0 && x <= tx1 && y >= ty0 && y <= ty1) seg.push([x, y]); else flush(); }
            flush(); s.add(out);
          }
          const xa = xs + r0, xb = xs + r0 + (v.n - 1) * lp;
          s.add(f.dot(xs, cy, 3.5), f.text(xs + 2, ty0 + 11, f.t({ tr: "kaynak", en: "source", de: "Quelle" }), { cls: "mut", halo: true }),
            f.text(tx1 - 6, ty0 + 11, f.t({ tr: "karşı kıyı", en: "opposite wall", de: "Gegenwand" }), { a: "end", cls: "mut", halo: true }),
            f.line(tx1, ty0, tx1, ty1, "ln thick"),
            f.dashed(xs, 22, xs, ty0), f.dashed(tx1, 22, tx1, ty0), f.dimH(xs, tx1, 22, "L = " + f.$("L") + " cm", false),
            f.dot(xa, cy, 2.5), f.dot(xb, cy, 2.5), f.text(xa + 2, cy + 12, "1", { size: 11, halo: true }), f.text(xb + 2, cy + 12, String(v.n), { size: 11, halo: true }), f.dashed(xa, cy, xa, 172), f.dashed(xb, cy, xb, 172), f.dimH(xa, xb, 172, "D = " + f.$("D") + " cm", true));
          return s;
        },
        steps: {
          tr: ["Art arda {n} dalga cephesi arasında {=n-1} dalga boyu vardır: λ = D / (n − 1) = {D} / {=n-1} = {lam} cm.", "Kaynak saniyede {f} kez vurduğundan frekans {f} Hz'dir: υ = λ · f = {lam} · {f} = {vv} cm/s.", "Cephe, kaynak ile kıyı arasındaki {L} cm'yi sabit süratle alır: t = L / υ = {L} / {vv} = {t} s. (Sık hatalar: D'yi tek dalga boyu sanmak; süreyi L / λ bulup f'yi unutmak.)"],
          en: ["There are {=n-1} wavelengths across {n} successive wavefronts: λ = D / (n − 1) = {D} / {=n-1} = {lam} cm.", "The source taps {f} times per second, so the frequency is {f} Hz: υ = λ · f = {lam} · {f} = {vv} cm/s.", "The front covers the {L} cm from source to wall at constant speed: t = L / υ = {L} / {vv} = {t} s. (Common mistakes: taking D as one wavelength; computing L / λ and forgetting f.)"],
          de: ["Über {n} aufeinanderfolgende Wellenfronten liegen {=n-1} Wellenlängen: λ = D / (n − 1) = {D} / {=n-1} = {lam} cm.", "Die Quelle schlägt {f}-mal pro Sekunde, also ist die Frequenz {f} Hz: υ = λ · f = {lam} · {f} = {vv} cm/s.", "Die Front legt die {L} cm von der Quelle bis zur Wand mit konstanter Geschwindigkeit zurück: t = L / υ = {L} / {vv} = {t} s. (Häufige Fehler: D als eine Wellenlänge nehmen; L / λ rechnen und f vergessen.)"],
        },
      },
      { // 4: stadyum dalgası (tribün)
        vars: {
          a: { values: [0.5, 0.6] }, ns: { values: [7, 9, 11, 13] }, tau: { values: [0.8, 1, 1.2, 1.5] }, C: { values: [300, 360, 400, 450, 480, 500, 540, 600, 720] },
          m: "ns - 1", vv: "a * m / tau", t: "C / vv",
          d1: "C * tau / (a * ns)", d2: "C * tau / m", d3: "C * tau / (2 * a * m)", d4: "vv",
        },
        where: ["vv >= 4", "vv <= 13", isInt("t", 0), "t >= 20", "t <= 150", ...distinct(["t", "d1", "d2", "d3", "d4"], 0)],
        answer: "t", decimals: 0, unit: "s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir stadyumda taraftarlar, \"dalga\" yaparak sırayla ayağa kalkıp oturuyor. Komşu iki taraftar arası {a} m'dir ve her taraftar, soldaki komşusundan sabit bir gecikmeyle sonra ayağa kalkıp bir süre sonra oturuyor. Şekil, bir anı gösteriyor: en soldaki ayakta taraftar {tau} saniye önce kalkmış ve tam oturmak üzere, en sağdaki ise yeni kalkmıştır; şekilde ayakta {ns} taraftar vardır. Dalga bu sabit süratle, çevresi {C} m olan tribünü kaç saniyede dolaşır?",
          "In a stadium, spectators stand up and sit down in sequence, doing \"the wave\". Neighbouring spectators are {a} m apart; each one stands up a fixed delay after the neighbour before. The figure shows one instant: the standing spectator at the far left stood up {tau} seconds ago and is about to sit, the one at the far right has just stood up; {ns} spectators are standing in the figure. At this constant speed, how many seconds does the wave need to go once around a stand of length {C} m?",
          "In einem Stadion stehen Zuschauer der Reihe nach auf und setzen sich wieder: die „Welle“. Benachbarte Zuschauer sind {a} m voneinander entfernt; jeder steht mit einer festen Verzögerung nach seinem Nachbarn auf. Die Abbildung zeigt einen Moment: Der stehende Zuschauer ganz links ist vor {tau} Sekunden aufgestanden und setzt sich gleich, der ganz rechts ist gerade aufgestanden; in der Abbildung stehen {ns} Zuschauer. Wie viele Sekunden braucht die Welle bei dieser konstanten Geschwindigkeit für einen Umlauf um eine Tribüne von {C} m Länge?",
        ),
        figure: (v, f) => {
          const ns = v.ns, N = ns + 4, sp = Math.min(24, 306 / N), x0 = 170 - (N - 1) * sp / 2, yb = 100, s = f.svg(340, 150);
          s.add(f.ground(x0 - 14, x0 + (N - 1) * sp + 14, yb));
          for (let j = 0; j < N; j++) {
            const cx = x0 + j * sp, up = j >= 2 && j < 2 + ns;
            s.add(up ? f.kisi(cx, yb, 36, 1) : f.circle(cx, yb - 20, 4) + f.line(cx, yb - 16, cx, yb - 6) + f.line(cx - 4, yb - 6, cx + 4, yb - 6, "thin"));
          }
          const c1 = x0 + 2 * sp, c2 = x0 + (1 + ns) * sp;
          s.add(f.text(c1, yb - 52, f.t({ tr: "ilk kalkan", en: "first up", de: "zuerst auf" }), { size: 11, cls: "mut", halo: true }),
            f.text(c2, yb - 52, f.t({ tr: "yeni kalkan", en: "just up", de: "gerade auf" }), { size: 11, cls: "mut", halo: true }),
            f.dimH(x0 + 2 * sp, x0 + 3 * sp, yb + 22, "a = " + f.$("a") + " m", true),
            f.arrow(x0 + 4 * sp, 14, x0 + 4 * sp + 50, 14, "acc"), f.text(x0 + 4 * sp + 56, 14, f.t({ tr: "dalganın yönü", en: "direction of the wave", de: "Richtung der Welle" }), { cls: "mut", a: "start" }));
          return s;
        },
        steps: {
          tr: ["En soldaki ile en sağdaki ayakta taraftar arasında {=ns-1} aralık vardır: uzaklık = {=ns-1} · {a} = {=(ns-1)*a} m.", "Dalga bu uzaklığı, ilk taraftarın kalkmasından geçen {tau} s içinde almıştır: υ = {=(ns-1)*a} / {tau} = {vv} m/s.", "Tribünü dolaşma süresi: t = C / υ = {C} / {vv} = {t} s. (Sık hatalar: {ns} taraftarı {ns} aralık saymak; υ'yu süre sanmak.)"],
          en: ["Between the standing spectators at the far left and the far right there are {=ns-1} gaps: distance = {=ns-1} · {a} = {=(ns-1)*a} m.", "The wave covered this distance in the {tau} s since the first spectator stood up: υ = {=(ns-1)*a} / {tau} = {vv} m/s.", "Time for one trip around the stand: t = C / υ = {C} / {vv} = {t} s. (Common mistakes: counting {ns} gaps for {ns} spectators; giving the speed as the time.)"],
          de: ["Zwischen dem Zuschauer ganz links und dem ganz rechts liegen {=ns-1} Abstände: Strecke = {=ns-1} · {a} = {=(ns-1)*a} m.", "Die Welle hat diese Strecke in den {tau} s seit dem Aufstehen des ersten Zuschauers zurückgelegt: υ = {=(ns-1)*a} / {tau} = {vv} m/s.", "Zeit für einen Umlauf: t = C / υ = {C} / {vv} = {t} s. (Häufige Fehler: {ns} Abstände für {ns} Zuschauer zählen; die Geschwindigkeit als Zeit angeben.)"],
        },
      },
      { // 5: sismik yansıma ölçümü (yer kesiti)
        vars: {
          h: { values: [150, 200, 240, 300, 360, 400, 450, 600] }, xh: { values: [200, 320, 400, 450, 480, 600, 800] }, vv: { values: [1800, 2000, 2400, 2500, 3000, 3200, 4000] }, f: { values: [20, 25, 30, 40, 50] },
          w: "sqrt(h * h + xh * xh)", x: "2 * xh", t: "2 * w / vv", lam: "vv / f",
          d1: "2 * h / t / f", d2: "w / t / f", d3: "2 * w / t", d4: "2 * (h + xh) / t / f",
        },
        where: [isInt("w", 0), isInt("t", 2), "t >= 0.2", "t <= 1", "lam >= 40", "lam <= 200", isInt("lam", 1), ...distinct(["lam", "d1", "d2", "d3", "d4"], 1)],
        answer: "lam", decimals: 1, unit: "m",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir sismik araştırmada yerin üzerinde birbirinden {x} m uzakta iki nokta vardır: birinde titreşim kaynağı, diğerinde dalgayı algılayan jeofon bulunur. Yüzeyden {h} m derinlikte, yüzeye paralel bir kaya tabakasının üst sınırı vardır (şekil). Kaynaktan çıkan dalga sınırdan yansıyıp jeofona {t} s sonra ulaşıyor. Dalga yüzeyle sınır arasındaki kayaçta sabit süratle ilerlediğine ve frekansı {f} Hz olduğuna göre bu kayaçtaki dalganın dalga boyu kaç m'dir?",
          "In a seismic survey two points on the ground are {x} m apart: one holds the vibration source, the other a geophone that detects the wave. A rock layer whose top boundary is parallel to the surface lies {h} m deep (figure). The wave from the source reflects off the boundary and reaches the geophone {t} s later. If the wave travels at constant speed in the rock between the surface and the boundary and its frequency is {f} Hz, what is the wavelength in this rock, in m?",
          "Bei einer seismischen Untersuchung liegen zwei Punkte an der Oberfläche {x} m auseinander: an einem die Schwingungsquelle, am anderen ein Geophon, das die Welle misst. In {h} m Tiefe liegt die Oberkante einer Gesteinsschicht parallel zur Oberfläche (Abbildung). Die Welle von der Quelle wird an der Grenze reflektiert und erreicht das Geophon nach {t} s. Die Welle breitet sich im Gestein zwischen Oberfläche und Grenze mit konstanter Geschwindigkeit aus und hat die Frequenz {f} Hz. Wie groß ist die Wellenlänge in diesem Gestein in m?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 200), xm = 170, ys = 64, k = Math.min(250 / v.x, 100 / v.h), xh = v.xh * k, hh = v.h * k, xS = xm - xh, xG = xm + xh;
          s.add(f.rect(10, ys, 320, hh + 28, "liq2"), f.line(10, ys, 330, ys), f.line(10, ys + hh, 330, ys + hh, "ln thick"),
            f.poly([[xS - 6, ys - 12], [xS + 6, ys - 12], [xS, ys]], "obj"), f.text(xS + 9, ys - 8, f.t({ tr: "kaynak", en: "source", de: "Quelle" }), { cls: "mut", halo: true, a: "start" }),
            f.poly([[xG - 6, ys - 12], [xG + 6, ys - 12], [xG, ys]], "obj"), f.text(xG - 9, ys - 8, f.t({ tr: "jeofon", en: "geophone", de: "Geophon" }), { cls: "mut", halo: true, a: "end" }),
            f.line(xS, ys, xm, ys + hh, "acc"), f.line(xm, ys + hh, xG, ys, "acc"), f.dashed(xm, ys, xm, ys + hh),
            f.dashed(xS, 14, xS, ys - 12), f.dashed(xG, 14, xG, ys - 12), f.dimH(xS, xG, 14, "x = " + f.$("x") + " m", true),
            f.dimV(24, ys, ys + hh, "h = " + f.$("h") + " m", false),
            f.text(xm, ys + hh + 17, f.t({ tr: "kaya tabakasının üst sınırı", en: "top of the rock layer", de: "Oberkante der Gesteinsschicht" }), { cls: "mut", halo: true }));
          return s;
        },
        steps: {
          tr: ["Dalga, sınırın tam ortasına (kaynak ile jeofonun orta dikmesine) çarpar; yarım yol {=x/2} m yatay, {h} m düşeydir: tek yön yolu √({h}² + {xh}²) = {=w} m.", "Gidiş–dönüş yolu s = 2 · {=w} = {=2*w} m; sürat υ = s / t = {=2*w} / {t} = {vv} m/s.", "λ = υ / f = {vv} / {f} = {lam} m. (Sık hatalar: yolu 2h almak; tek yön yolunu kullanmak; yol toplamını h + x/2 almak.)"],
          en: ["The wave hits the boundary exactly below the midpoint between source and geophone; each half is {=x/2} m horizontal and {h} m vertical: one-way path √({h}² + {xh}²) = {=w} m.", "Round-trip path s = 2 · {=w} = {=2*w} m; speed υ = s / t = {=2*w} / {t} = {vv} m/s.", "λ = υ / f = {vv} / {f} = {lam} m. (Common mistakes: taking the path as 2h; using the one-way path; adding h + x/2 instead of the hypotenuse.)"],
          de: ["Die Welle trifft die Grenze genau unter der Mitte zwischen Quelle und Geophon; jede Hälfte ist {=x/2} m waagerecht und {h} m senkrecht: einfacher Weg √({h}² + {xh}²) = {=w} m.", "Hin- und Rückweg s = 2 · {=w} = {=2*w} m; Geschwindigkeit υ = s / t = {=2*w} / {t} = {vv} m/s.", "λ = υ / f = {vv} / {f} = {lam} m. (Häufige Fehler: den Weg als 2h nehmen; nur den einfachen Weg verwenden; h + x/2 statt der Hypotenuse addieren.)"],
        },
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
      {}, // 1: dalga leğeni (üstten, su derinliği)
      { // 2: ince ip → kalın ip (ek noktası), f korunur
        vars: {
          nK: { values: [2, 3, 4, 5] }, nL: { values: [3, 4, 5, 6, 8] }, c: { values: [1, 2, 2.5, 4] }, f: { values: [2, 4, 5, 8, 10] },
          vK: "nK * c * f", vL: "nL * c * f", d1: "vK", d2: "vL / 2", d3: "nL * f", d4: "vK * nK / nL",
        },
        where: ["nK != nL", "nK * c >= 3", "nL * c >= 3", "nK * c <= 16", "nL * c <= 16", "vL >= 6", "vL <= 160", ...distinct(["vL", "d1", "d2", "d3", "d4"], 1)],
        answer: "vL", decimals: 1, unit: "cm/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İnce bir ip, bir ucundan kalın bir ipe düğümlenmiştir (ek noktası şekilde işaretlidir). İnce ipin serbest ucu bir üreteçle {f} Hz frekansla titreştirilince dalgalar ince ipten kalın ipe geçiyor; şekildeki dalga görüntüsünde bir karenin kenarı {c} cm'dir. Dalgaların kalın ipteki yayılma hızı kaç cm/s'dir?",
          "A thin rope is knotted at one end to a thick rope (the joint is marked in the figure). When the free end of the thin rope is shaken at {f} Hz, waves pass from the thin rope into the thick one; in the picture of the waves each grid square has a side of {c} cm. What is the speed of the waves in the thick rope, in cm/s?",
          "Ein dünnes Seil ist an einem Ende mit einem dicken Seil verknotet (die Verbindung ist eingezeichnet). Wird das freie Ende des dünnen Seils mit {f} Hz geschüttelt, laufen Wellen vom dünnen ins dicke Seil; im Wellenbild hat ein Kästchen die Seitenlänge {c} cm. Wie groß ist die Geschwindigkeit der Wellen im dicken Seil in cm/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 150), cell = 10, x0 = 20, xb = 170, x1 = 320, ym = 60, H = 40, am = 12;
          s.add(f.grid(x0, ym - H / 2 - 10, (x1 - x0) / cell, (H + 20) / cell, cell));
          s.add(f.wave(x0, ym, v.nK * cell, am, xb - x0), f.wave(xb, ym, v.nL * cell, am, x1 - xb));
          s.add(f.circle(xb, ym, 4), f.line(xb, ym - 30, xb, ym - 18, "thin"), f.text(xb, ym - 38, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut", halo: true }),
            f.text(x0 + 6, ym + 38, f.t({ tr: "ince ip", en: "thin rope", de: "dünnes Seil" }), { a: "start", cls: "mut", halo: true }), f.text(x1 - 6, ym + 38, f.t({ tr: "kalın ip", en: "thick rope", de: "dickes Seil" }), { a: "end", cls: "mut", halo: true }),
            f.text(x1, 134, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " cm", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Ardışık iki tepe arası bir dalga boyudur. İnce ipte {nK} kare: λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm; kalın ipte {nL} kare: λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.", "Ek noktasından geçerken frekansı kaynak belirler, değişmez: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (Sık hatalar: ince ipin süratini almak; kare sayısını dalga boyu sanıp c ile çarpmamak.)"],
          en: ["Two neighbouring crests are one wavelength apart. Thin rope: {nK} squares, λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm; thick rope: {nL} squares, λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.", "The frequency is set by the source and does not change at the joint: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (Common mistakes: using the speed in the thin rope; taking the number of squares as the wavelength without multiplying by c.)"],
          de: ["Zwei benachbarte Berge sind eine Wellenlänge entfernt. Dünnes Seil: {nK} Kästchen, λ<sub>K</sub> = {nK} · {c} = {=nK*c} cm; dickes Seil: {nL} Kästchen, λ<sub>L</sub> = {nL} · {c} = {=nL*c} cm.", "Die Frequenz gibt die Quelle vor und ändert sich an der Verbindung nicht: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} cm/s. (Häufige Fehler: die Geschwindigkeit im dünnen Seil nehmen; die Kästchenzahl als Wellenlänge nehmen, ohne mit c zu multiplizieren.)"],
        },
      },
      { // 3: açık deniz → sığ kıyı (yan kesit)
        vars: {
          nK: { values: [4, 5, 6, 8] }, nL: { values: [2, 3, 4, 5] }, c: { values: [1, 2, 3] }, f: { values: [0.25, 0.5, 1] },
          vK: "nK * c * f", vL: "nL * c * f", d1: "vK", d2: "vL * 2", d3: "nL * f", d4: "vK * nK / nL",
        },
        where: ["nK >= 1.5 * nL", isInt("vL", 2), ...distinct(["vL", "d1", "d2", "d3", "d4"], 2)],
        answer: "vL", decimals: 2, unit: "m/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Açık denizden kıyıya doğru ilerleyen dalgaların yandan görünüşü şekildeki gibidir; deniz tabanı kıyıya yaklaştıkça yükselmektedir. Dalgaların frekansı {f} Hz olduğuna göre ve şekildeki bir karenin kenarı {c} m olduğuna göre kıyıya yakın sığ bölgedeki dalgaların yayılma sürati kaç m/s'dir?",
          "The side view of waves travelling from the open sea towards the shore is shown; the sea floor rises as it approaches the shore. If the wave frequency is {f} Hz and each grid square has a side of {c} m, what is the speed of the waves in the shallow region near the shore, in m/s?",
          "Die Seitenansicht von Wellen, die vom offenen Meer zur Küste laufen, ist abgebildet; der Meeresboden steigt zur Küste hin an. Die Wellenfrequenz beträgt {f} Hz und ein Kästchen hat die Seitenlänge {c} m. Wie groß ist die Geschwindigkeit der Wellen im flachen Bereich nahe der Küste in m/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 170), cell = 10, x0 = 14, xb = 170, x1 = 326, yw = 56, am = 7, yd = 100, ys = 124;
          s.add(f.grid(x0, yw - 20, (x1 - x0) / cell, 5, cell));
          const pts = [];
          for (let x = x0; x <= x1; x += 2) { const l = x < xb ? v.nK * cell : v.nL * cell, ph = x < xb ? (x - xb) : (x - xb); pts.push([x, yw - am * Math.sin(2 * Math.PI * ph / l + Math.PI / 2)]); }
          s.add(f.polyline(pts, "plot"));
          s.add(f.poly([[x0, yd], [xb, yd], [x1, ys], [x1, ys + 14], [x0, ys + 14]], "liq2"), f.poly([[x0, yw + 12], [x1, yw + 12], [x1, ys], [xb, yd], [x0, yd]], "liq"),
            f.arrow(x0 + 8, 18, x0 + 70, 18, "acc"), f.text(x0 + 78, 18, f.t({ tr: "yayılma yönü", en: "direction of travel", de: "Ausbreitungsrichtung" }), { cls: "mut", a: "start" }),
            f.text(x0 + 50, yd - 14, f.t({ tr: "açık deniz", en: "open sea", de: "offenes Meer" }), { cls: "mut", halo: true }), f.text(x1 - 40, ys + 6, f.t({ tr: "sığ", en: "shallow", de: "flach" }), { cls: "mut", halo: true }),
            f.text(x1, 160, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " m", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Açık denizde ardışık iki tepe arası {nK} kare, sığ bölgede {nL} kare: λ<sub>K</sub> = {nK} · {c} = {=nK*c} m, λ<sub>L</sub> = {nL} · {c} = {=nL*c} m.", "Frekans dalgayı üreten kaynağa bağlıdır ve derinlik değişse de değişmez: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} m/s. (Sığ suda dalga yavaşlar ve dalga boyu kısalır. Sık hata: açık deniz süratini almak.)"],
          en: ["In open sea two neighbouring crests are {nK} squares apart, in the shallow region {nL}: λ<sub>K</sub> = {nK} · {c} = {=nK*c} m, λ<sub>L</sub> = {nL} · {c} = {=nL*c} m.", "The frequency is set by the source and does not change with depth: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} m/s. (In shallow water the waves slow down and the wavelength shortens. Common mistake: using the open-sea speed.)"],
          de: ["Im offenen Meer liegen zwei benachbarte Berge {nK} Kästchen auseinander, im flachen Bereich {nL}: λ<sub>K</sub> = {nK} · {c} = {=nK*c} m, λ<sub>L</sub> = {nL} · {c} = {=nL*c} m.", "Die Frequenz gibt die Quelle vor und ändert sich mit der Tiefe nicht: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} m/s. (In flachem Wasser werden die Wellen langsamer, die Wellenlänge kürzer. Häufiger Fehler: die Geschwindigkeit im offenen Meer nehmen.)"],
        },
      },
      { // 4: ses, hava → helyum odası (üstten cepheler), vK verilir
        vars: {
          nK: { values: [2, 3, 4] }, nL: "3 * nK", c: { values: [5, 10] }, vK: { values: [340] },
          vL: "vK * nL / nK", d1: "vK", d2: "vK * nK / nL", d3: "vL / 2", d4: "vL * c / 100",
        },
        where: ["nL * c <= 100", ...distinct(["vL", "d1", "d2", "d3", "d4"], 0)],
        answer: "vL", decimals: 0, unit: "m/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fizik kulübü, bir bölmesi havayla, öbür bölmesi helyumla dolu cam bir kutuda sesin yayılmasını inceliyor. Bir üreteç havalı bölmeden helyumlu bölmeye doğru düzlem ses dalgaları gönderiyor; cepheler şekildeki gibidir (çizgiler art arda sıkışma bölgelerini gösterir). Havadaki ses sürati {vK} m/s olduğuna göre helyumdaki ses sürati kaç m/s'dir? (Bir karenin kenarı {c} cm.)",
          "A physics club studies the propagation of sound in a glass box with one compartment filled with air and the other with helium. A generator sends plane sound waves from the air compartment into the helium compartment; the wavefronts are as shown (lines mark successive compressions). If the speed of sound in air is {vK} m/s, what is the speed of sound in helium, in m/s? (Each square has a side of {c} cm.)",
          "Ein Physikclub untersucht die Schallausbreitung in einem Glaskasten, dessen eine Kammer mit Luft und dessen andere mit Helium gefüllt ist. Ein Erzeuger sendet ebene Schallwellen aus der Luftkammer in die Heliumkammer; die Wellenfronten sind abgebildet (die Linien markieren aufeinanderfolgende Verdichtungen). Die Schallgeschwindigkeit in Luft beträgt {vK} m/s. Wie groß ist sie in Helium in m/s? (Ein Kästchen hat die Seitenlänge {c} cm.)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 130), cell = 10, x0 = 20, xb = 130, x1 = 320, y0 = 24, H = 60;
          s.add(f.rect(x0, y0, xb - x0, H, "liq"), f.rect(xb, y0, x1 - xb, H, "liq3"), f.grid(x0, y0, (x1 - x0) / cell, H / cell, cell));
          for (let x = xb; x >= x0 - 0.01; x -= v.nK * cell) s.add(f.line(x, y0, x, y0 + H, "plot"));
          for (let x = xb + v.nL * cell; x <= x1 + 0.01; x += v.nL * cell) s.add(f.line(x, y0, x, y0 + H, "plot"));
          s.add(f.rect(x0, y0, x1 - x0, H, "ln"), f.text((x0 + xb) / 2, y0 + H + 12, f.t({ tr: "hava", en: "air", de: "Luft" }), { cls: "b" }), f.text((xb + x1) / 2, y0 + H + 12, f.t({ tr: "helyum", en: "helium", de: "Helium" }), { cls: "b" }),
            f.arrow(x0 + 4, 11, x0 + 60, 11, "acc"), f.text(x1, 112, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " cm", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Cepheler arası uzaklık dalga boyudur: havada {nK} kare, helyumda {nL} kare → λ<sub>L</sub> / λ<sub>K</sub> = {nL} / {nK} = {=nL/nK}.", "Frekans bölme değişince değişmez; υ = λ · f olduğundan sürat dalga boyuyla doğru orantılıdır.", "υ<sub>L</sub> = υ<sub>K</sub> · λ<sub>L</sub> / λ<sub>K</sub> = {vK} · {=nL/nK} = {vL} m/s. (Sık hatalar: oranı ters kullanmak; karenin cm değerini hıza karıştırmak.)"],
          en: ["The distance between wavefronts is the wavelength: {nK} squares in air, {nL} squares in helium → λ<sub>L</sub> / λ<sub>K</sub> = {nL} / {nK} = {=nL/nK}.", "The frequency does not change between compartments; since υ = λ · f, the speed is proportional to the wavelength.", "υ<sub>L</sub> = υ<sub>K</sub> · λ<sub>L</sub> / λ<sub>K</sub> = {vK} · {=nL/nK} = {vL} m/s. (Common mistakes: inverting the ratio; mixing the square size in cm into the speed.)"],
          de: ["Der Abstand der Wellenfronten ist die Wellenlänge: {nK} Kästchen in Luft, {nL} in Helium → λ<sub>L</sub> / λ<sub>K</sub> = {nL} / {nK} = {=nL/nK}.", "Die Frequenz ändert sich beim Wechsel der Kammer nicht; wegen υ = λ · f ist die Geschwindigkeit proportional zur Wellenlänge.", "υ<sub>L</sub> = υ<sub>K</sub> · λ<sub>L</sub> / λ<sub>K</sub> = {vK} · {=nL/nK} = {vL} m/s. (Häufige Fehler: das Verhältnis umkehren; die Kästchengröße in cm in die Geschwindigkeit mischen.)"],
        },
      },
      { // 5: sismik P dalgası, kaya → tortul havza, f verilir (km ölçeği)
        vars: {
          nK: { values: [4, 5, 6, 8] }, nL: { values: [2, 3, 4, 5] }, c: { values: [0.5, 1, 1.5] }, f: { values: [1, 2, 3, 4] },
          vK: "nK * c * f", vL: "nL * c * f", d1: "vK", d2: "vL * 2", d3: "nL * f", d4: "vK * nK / nL",
        },
        where: ["nK >= 1.5 * nL", "vK >= 3", "vK <= 9", "vL >= 1", isInt("vL", 1), ...distinct(["vL", "d1", "d2", "d3", "d4"], 1)],
        answer: "vL", decimals: 1, unit: "km/s",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir depremin P dalgaları, sert kaya tabakasından üstteki gevşek tortul tabakaya geçerken, yer kesitindeki dalga cepheleri şekildeki gibi görülüyor (çizgiler art arda dalga cepheleridir). Dalganın frekansı {f} Hz ve şekildeki bir karenin kenarı {c} km olduğuna göre dalgaların tortul tabakadaki sürati kaç km/s'dir?",
          "As P waves of an earthquake pass from a hard rock layer into the soft sediment above it, the wavefronts in the cross-section look as shown (the lines are successive wavefronts). If the wave frequency is {f} Hz and each grid square has a side of {c} km, what is the speed of the waves in the sediment layer, in km/s?",
          "Wenn P-Wellen eines Erdbebens aus einer harten Gesteinsschicht in die weiche Sedimentschicht darüber übergehen, sehen die Wellenfronten im Querschnitt wie abgebildet aus (die Linien sind aufeinanderfolgende Wellenfronten). Die Wellenfrequenz beträgt {f} Hz und ein Kästchen hat die Seitenlänge {c} km. Wie groß ist die Geschwindigkeit der Wellen in der Sedimentschicht in km/s?",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 150), cell = 10, x0 = 20, x1 = 320, yb = 76, y0 = 20, y1 = 128;
          s.add(f.rect(x0, y0, x1 - x0, yb - y0, "liq2"), f.rect(x0, yb, x1 - x0, y1 - yb, "liq3"), f.grid(x0, y0, (x1 - x0) / cell, (y1 - y0) / cell, cell));
          for (let y = y1 - 4; y >= yb; y -= v.nK * cell) s.add(f.line(x0, y, x1, y, "plot"));
          const yl0 = yb - v.nL * cell * 0.5;
          for (let y = yb - 0.5 * v.nL * cell; y >= y0; y -= v.nL * cell) s.add(f.line(x0, y, x1, y, "plot"));
          s.add(f.rect(x0, y0, x1 - x0, y1 - y0, "ln"), f.line(x0, yb, x1, yb, "ln thick"),
            f.text(x0, 142, f.t({ tr: "üst: tortul tabaka, alt: sert kaya", en: "top: sediment, bottom: hard rock", de: "oben: Sediment, unten: hartes Gestein" }), { a: "start", cls: "mut" }),
            f.arrow(x0 + 14, y1 - 12, x0 + 14, y1 - 52, "acc"), f.text(x1, 142, f.t({ tr: "1 kare = ", en: "1 square = ", de: "1 Kästchen = " }) + f.$("c") + " km", { cls: "mut", a: "end" }));
          return s;
        },
        steps: {
          tr: ["Ardışık iki cephe arası dalga boyudur. Kayada {nK} kare, tortulda {nL} kare: λ<sub>K</sub> = {nK} · {c} = {=nK*c} km, λ<sub>L</sub> = {nL} · {c} = {=nL*c} km.", "Katman değişince frekans değişmez: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} km/s. (Gevşek tabakada dalga yavaşlar, dalga boyu kısalır. Sık hata: kayadaki süratı almak.)"],
          en: ["Two successive wavefronts are one wavelength apart. In rock: {nK} squares, in sediment: {nL} squares: λ<sub>K</sub> = {nK} · {c} = {=nK*c} km, λ<sub>L</sub> = {nL} · {c} = {=nL*c} km.", "The frequency does not change at the layer boundary: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} km/s. (In the soft layer the waves slow down and the wavelength shortens. Common mistake: using the speed in the rock.)"],
          de: ["Zwei aufeinanderfolgende Wellenfronten sind eine Wellenlänge entfernt. Im Gestein: {nK} Kästchen, im Sediment: {nL}: λ<sub>K</sub> = {nK} · {c} = {=nK*c} km, λ<sub>L</sub> = {nL} · {c} = {=nL*c} km.", "Die Frequenz ändert sich an der Schichtgrenze nicht: f = {f} Hz.", "υ<sub>L</sub> = λ<sub>L</sub> · f = {=nL*c} · {f} = {vL} km/s. (In der weichen Schicht werden die Wellen langsamer, die Wellenlänge kürzer. Häufiger Fehler: die Geschwindigkeit im Gestein nehmen.)"],
        },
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
  // Ek noktalı ip düzeneği için ortak çizim: lay = "makara" | "dikey" | "gitar" | "dinamo"; atma gelen tarafta ek noktasına doğru gider
  const ekFig = (lay) => (v, f) => {
    const W = lay === "dikey" ? 190 : 340, s = f.svg(340, lay === "dikey" ? 200 : 140);
    const rope = (xa, xj, xb, y) => {
      const cx = v.yon ? xa + (xj - xa) / 2 : xj + (xb - xj) / 2, w = 22, pts = [];
      for (let x = cx - 2.5 * w; x <= cx + 2.5 * w + 0.01; x += 2.5) pts.push([x, y - 30 * Math.exp(-((x - cx) * (x - cx)) / (2 * 12 * 12))]);
      const th = (a, b) => f.line(a, y, b, y), tk = (a, b) => f.line(a, y, b, y, "ln thick");
      let o = "";
      if (v.yon) o += th(xa, cx - 2.5 * w) + th(cx + 2.5 * w, xj) + f.polyline(pts) + tk(xj, xb);
      else o += th(xa, xj) + tk(xj, cx - 2.5 * w) + tk(cx + 2.5 * w, xb) + f.polyline(pts, "ln thick");
      return o + f.dot(xj, y, 4.5);
    };
    const KL = (xa, xj, xb, y) => s.add(f.text((xa + xj) / 2, y, "K", { cls: "b", halo: true }), f.text((xj + xb) / 2, y, "L", { cls: "b", halo: true }));
    if (lay === "makara") {
      const y = 62, xa = 40, xj = 150, xb = 270, px = 290;
      s.add(f.rect(xa - 14, y - 26, 14, 52, "obj"), f.ground(xa - 14, xa, y + 26), rope(xa, xj, xb, y), f.line(xb, y, px, y, "ln thick"), f.makara(px, y + 12, 12),
        f.line(px + 12, y + 12, px + 12, 100), f.box(px - 3, 100, 30, 24, "M"));
      KL(xa, xj, xb, y + 38);
      s.add(f.text(xj, y + 18, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut", halo: true }), f.text(px + 12, 134, "F = " + f.$("F") + " N", { cls: "mut", halo: true }));
    } else if (lay === "dikey") {
      const g = `<g transform="translate(60,24) rotate(90)">`;
      s.add(f.ground(30, 120, 20), g + rope(0, 64, 150, 0) + `</g>`);
      s.add(f.box(52, 178, 16, 18, ""), f.text(86, 187, "F = " + f.$("F") + " N", { cls: "mut", a: "start", halo: true }), f.text(40, 88, "K", { cls: "b", halo: true }), f.text(40, 154, "L", { cls: "b", halo: true }), f.text(86, 88, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut", a: "start", halo: true }), f.text(86, 14, f.t({ tr: "tavan", en: "ceiling", de: "Decke" }), { cls: "mut", a: "start" }));
    } else if (lay === "gitar") {
      const y = 62, xa = 56, xj = 150, xb = 262;
      s.add(f.rect(xa - 46, y - 26, 46, 52, "obj"), f.text(xa - 28, y, f.t({ tr: "eşik", en: "nut", de: "Sattel" }), { size: 9 }), f.rect(xb, y - 26, 52, 52, "obj"), f.text(xb + 26, y, f.t({ tr: "burgu", en: "peg", de: "Wirbel" }), { size: 10 }), rope(xa, xj, xb, y));
      KL(xa, xj, xb, y + 38);
      s.add(f.text(xj, y + 18, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut", halo: true }), f.text(170, 128, f.t({ tr: "tel: F = ", en: "string: F = ", de: "Saite: F = " }) + f.$("F") + " N", { cls: "mut", halo: true }));
    } else {
      const y = 62, xa = 30, xj = 125, xb = 218;
      s.add(f.rect(xa - 14, y - 26, 14, 52, "obj"), f.ground(xa - 14, xa, y + 26), rope(xa, xj, xb, y), f.line(xb, y, xb + 14, y, "ln thick"), f.box(xb + 14, y - 14, 90, 28, "F = " + f.$("F") + " N"));
      KL(xa, xj, xb, y + 38);
      s.add(f.text(xj, y + 18, f.t({ tr: "ek noktası", en: "joint", de: "Verbindung" }), { cls: "mut", halo: true }), f.text(xb + 59, y - 26, f.t({ tr: "dinamometre", en: "spring scale", de: "Federwaage" }), { cls: "mut", halo: true }));
    }
    return s;
  };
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
        figure: ekFig("makara"),
        text: T(
          "Duvara tutturulmuş ince K ipi, kalın L ipine eklenmiştir; L'nin öbür ucu bir makaradan geçirilip asılı bir cisimle gerilmiştir. Her iki ipteki gerilme kuvvetinin büyüklüğü F = {F} N'dir. K ipinin birim uzunluk kütlesi {muK} g/m, L ipininki {muL} g/m'dir. Genişliği {wI} cm olan tepe biçimli bir atma, {if:yon|K|L} ipinden ek noktasına doğru gidiyor; ek noktasında atmanın bir bölümü geri döner, kalanı öbür ipe geçer. Buna göre,",
          "A thin wire K is fixed to a wall and joined to a thick wire L; the far end of L runs over a pulley and is kept taut by a hanging object. The tension has the same magnitude F = {F} N in both wires. Wire K has {muK} g/m and wire L has {muL} g/m. A crest-shaped pulse {wI} cm wide runs along wire {if:yon|K|L} towards the joint; at the joint one part of the pulse comes back and the rest enters the other wire.",
          "Ein dünner Draht K ist an einer Wand befestigt und mit einem dicken Draht L verbunden; das freie Ende von L läuft über eine Rolle und wird von einem hängenden Körper gespannt. In beiden Drähten hat die Zugkraft den Betrag F = {F} N. Draht K hat {muK} g/m, Draht L {muL} g/m. Ein bergförmiger Puls der Breite {wI} cm läuft auf dem Draht {if:yon|K|L} zur Verbindungsstelle; dort kehrt ein Teil um, der Rest geht in den anderen Draht über."),
      },
      { // 3: halat gösterisi
        figure: ekFig("dikey"),
        text: T(
          "Bir bilim şenliğinde tavandan düşey olarak sarkan sistemin üst kısmı ince K ipi, alt kısmı kalın L ipidir. Alt uca asılan yük iplerde F = {F} N'luk gerilme oluşturur (ipin kendi ağırlıkları önemsenmiyor). Birim uzunluk kütleleri sırasıyla {muK} g/m ve {muL} g/m'dir. Bir görevlinin {if:yon|K|L} ipinde oluşturduğu, {wI} cm genişliğindeki tepe biçimli atma ek noktasına ilerliyor ve orada kısmen yansıyıp kısmen öbür ipe geçiyor. Buna göre,",
          "At a science fair a vertical system hangs from the ceiling: a thin rope K on top and a thick rope L below it. A load on the lower end sets up a tension of F = {F} N in both ropes (their own weights are ignored). Their masses per unit length are {muK} g/m and {muL} g/m. A crest-shaped pulse {wI} cm wide, started by an attendant on rope {if:yon|K|L}, moves to the joint, where it is partly reflected and partly transmitted into the other rope.",
          "Auf einem Wissenschaftsfest hängt ein senkrechtes System von der Decke: oben ein dünnes Seil K, darunter ein dickes Seil L. Eine Last am unteren Ende erzeugt in beiden Seilen die Zugkraft F = {F} N (Eigengewichte werden vernachlässigt). Die Massen pro Länge betragen {muK} g/m und {muL} g/m. Ein bergförmiger Puls der Breite {wI} cm, den ein Betreuer auf dem Seil {if:yon|K|L} erzeugt, läuft zur Verbindungsstelle und wird dort teils reflektiert, teils in das andere Seil durchgelassen."),
      },
      { // 4: gitar teli / müzik
        figure: ekFig("gitar"),
        text: T(
          "Bir gitarda eşik ile burgu arasında F = {F} N'luk kuvvetle gerilmiş iki tel vardır: ince K teli ve ona eklenmiş kalın L teli. K'nin birim uzunluk kütlesi {muK} g/m, L'ninki {muL} g/m'dir. Müzisyen parmağıyla {if:yon|K|L} telinde, {wI} cm genişlikte tepe biçimli bir atma başlatıyor; atma ek noktasına yürüyor, burada bir bölümü yansıyor, bir bölümü öteki tele geçiyor. Buna göre,",
          "On a guitar a thin string K and a thick string L, joined end to end, are stretched between the nut and a tuning peg with a force of F = {F} N. The masses per unit length are {muK} g/m for K and {muL} g/m for L. The player starts a crest-shaped pulse {wI} cm wide with a finger on string {if:yon|K|L}; it travels to the joint, where part of it is reflected and part passes into the other string.",
          "Bei einer Gitarre sind zwischen Sattel und Wirbel eine dünne Saite K und eine daran gefügte dicke Saite L mit F = {F} N gespannt. Die Massen pro Länge betragen {muK} g/m für K und {muL} g/m für L. Der Spieler startet mit dem Finger auf der Saite {if:yon|K|L} einen bergförmigen Puls der Breite {wI} cm; er läuft zur Verbindungsstelle, wo ein Teil reflektiert wird und ein Teil in die andere Saite übergeht."),
      },
      { // 5: laboratuvar ipi (gergin ipler, öğrenci)
        figure: ekFig("dinamo"),
        text: T(
          "Ince K ipinin bir ucu duvara bağlıdır; öbür ucuna kalın L ipi eklenmiş, L'nin ucu da bir dinamometreye takılmıştır ve dinamometre F = {F} N göstermektedir. İplerin birim uzunluk kütleleri K için {muK} g/m, L için {muL} g/m'dir. Bir öğrenci {if:yon|K|L} ipinde {wI} cm genişlikli bir tepe atma gönderiyor; atma ek noktasına doğru ilerliyor ve orada bir kısmı yansıyıp bir kısmı geçiyor. Buna göre,",
          "One end of the thin string K is tied to a wall; the thick string L is joined to its other end, and L ends at a spring scale reading F = {F} N. The masses per unit length are {muK} g/m for K and {muL} g/m for L. A student sends a crest-shaped pulse {wI} cm wide along string {if:yon|K|L}; it approaches the joint, where part is reflected and part is transmitted.",
          "Ein Ende der dünnen Schnur K ist an der Wand befestigt, am anderen hängt die dicke Schnur L, die in einer Federwaage endet; diese zeigt F = {F} N. Die Massen pro Länge sind {muK} g/m für K und {muL} g/m für L. Ein Schüler schickt auf der Schnur {if:yon|K|L} einen bergförmigen Puls der Breite {wI} cm; er nähert sich der Verbindungsstelle, wo ein Teil reflektiert und ein Teil durchgelassen wird."),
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
  // v2: yinelenen kurgu metinleri yeniden yazıldı; v1 (eski bağlantılar) özgün metinleri kullanır
  const OVR = {
    5: T("Bir ipin ucundaki titreşim kaynağı aynı frekansta çalışmayı sürdürüyor; ipi geren kütle değiştirilerek gerilme kuvveti {=10*q} N değerinden {=10*p} N değerine indiriliyor.", "The vibration source at the end of a rope keeps its frequency; by changing the hanging mass the tension in the rope is brought down from {=10*q} N to {=10*p} N.", "Die Schwingungsquelle am Ende eines Seils behält ihre Frequenz; durch Austausch des spannenden Körpers sinkt die Seilkraft von {=10*q} N auf {=10*p} N."),
    6: T("Gerilmesi değiştirilmeyen bir ipi titreştiren kaynak yavaşlatılıyor: frekansı {q} Hz değerinden {p} Hz değerine iniyor.", "The source that shakes a rope of unchanged tension is slowed down: its frequency falls from {q} Hz to {p} Hz.", "Die Quelle, die ein Seil mit unveränderter Spannung anregt, wird langsamer: Ihre Frequenz sinkt von {q} Hz auf {p} Hz."),
    7: T("Bir deney havuzunda {=2*p} Hz ile titreşen düz bir çubuk düzlem su dalgaları oluşturuyor; dalgalar {p} cm derinlikteki sığ kısımdan {q} cm derinlikteki kısma ulaşıyor.", "In a test pool a straight bar vibrating at {=2*p} Hz makes plane water waves; the waves go from the shallow part, {p} cm deep, to a part {q} cm deep.", "In einem Versuchsbecken erzeugt ein bei {=2*p} Hz schwingender gerader Stab ebene Wasserwellen; sie laufen vom flachen Teil ({p} cm tief) in einen {q} cm tiefen Teil."),
    9: T("Sabit gerilmeli ipi sallayan kaynağın bir tam titreşim süresi kısaltılıyor: {=q/10} s yerine artık {=p/10} s.", "The time of one full vibration of the source shaking a rope of constant tension is shortened: {=p/10} s instead of {=q/10} s.", "Die Dauer einer vollen Schwingung der Quelle, die ein Seil mit konstanter Spannung anregt, wird verkürzt: {=p/10} s statt {=q/10} s."),
    11: T("Bir telin gerilmesi {=10*g} N değerinden {=10*g*(k+1)*(k+1)} N değerine artırılıyor; telin ucundaki titreştirici de {a} Hz yerine {=a*k} Hz ile çalıştırılıyor.", "The tension of a wire is increased from {=10*g} N to {=10*g*(k+1)*(k+1)} N, and the vibrator at its end now runs at {=a*k} Hz instead of {a} Hz.", "Die Spannung eines Drahtes wird von {=10*g} N auf {=10*g*(k+1)*(k+1)} N gesteigert, und der Schwinger an seinem Ende läuft mit {=a*k} Hz statt {a} Hz."),
    12: T("Dalga üretecinin frekansı {a} Hz değerinden {=a*(k+1)} Hz değerine yükseltiliyor ve aynı anda ipi geren kuvvet {=10*g} N değerinden {=10*g*k*k} N değerine büyütülüyor.", "The generator frequency is raised from {a} Hz to {=a*(k+1)} Hz and at the same time the force stretching the rope is increased from {=10*g} N to {=10*g*k*k} N.", "Die Erzeugerfrequenz wird von {a} Hz auf {=a*(k+1)} Hz erhöht, und zugleich wird die Kraft, die das Seil spannt, von {=10*g} N auf {=10*g*k*k} N vergrößert."),
    14: T("Bir ip gevşetilerek gerilmesi {=10*q} N değerinden {=10*p} N değerine düşürülüyor; öte yandan ipi sallayan üretecin frekansı {p} Hz değerinden {q} Hz değerine yükseltiliyor.", "A rope is slackened so that its tension drops from {=10*q} N to {=10*p} N; meanwhile the generator shaking it is raised in frequency from {p} Hz to {q} Hz.", "Ein Seil wird gelockert, sodass seine Spannung von {=10*q} N auf {=10*p} N sinkt; gleichzeitig wird die Frequenz des Erzeugers, der es schüttelt, von {p} Hz auf {q} Hz erhöht."),
  };
  const ASK2 = (med) => T(
    ` Bu durumda dalgaların hızı, dalga boyu ve periyodu ${med ? "ilk ortamdakilere" : "önceki değerlerine"} kıyasla nasıl değişir? (Şıklarda sıra: hız – dalga boyu – periyot)`,
    ` In this situation, how do the speed, wavelength and period of the waves compare with ${med ? "their values in the first medium" : "their previous values"}? (Order in the options: speed – wavelength – period)`,
    ` Wie verändern sich in dieser Situation Geschwindigkeit, Wellenlänge und Periode der Wellen ${med ? "im Vergleich zum ersten Medium" : "im Vergleich zu vorher"}? (Reihenfolge in den Antworten: Geschwindigkeit – Wellenlänge – Periode)`,
  );
  const ASK3 = (med) => T(
    ` Dalgaların yayılma hızı, dalga boyu ve periyodu için ne söylenebilir? (Her şık, ${med ? "ilk ortama" : "başlangıca"} göre hız, dalga boyu ve periyodun değişimini bu sırayla verir.)`,
    ` What can be said about the speed, wavelength and period of the waves? (Each option gives, in this order, how speed, wavelength and period changed relative to ${med ? "the first medium" : "the start"}.)`,
    ` Was lässt sich über Geschwindigkeit, Wellenlänge und Periode der Wellen sagen? (Jede Antwort nennt in dieser Reihenfolge die Änderung von Geschwindigkeit, Wellenlänge und Periode gegenüber ${med ? "dem ersten Medium" : "dem Anfang"}.)`,
  );
  const ASKV = [ASK, ASK2, ASK3];
  const mkBank = (list, ask) => list.map(([sc, right, wrong, med, why], i) => ({
    q: cat(sc, ask(i, med)), right: trip(right), wrong: wrong.map(trip),
    why: { tr: [RULE.tr, why.tr], en: [RULE.en, why.en], de: [RULE.de, why.de] },
    code: right,
  }));
  const cat = (a, b) => T(a.tr + b.tr, a.en + b.en, a.de + b.de);
  add({
    id: "fiz10-dalga-hiz-dalgaboyu-periyot-degisim", grade: 10, level: 2,
    vars: {
      p: { values: [2, 3, 4, 5, 6, 8, 10] }, q: { values: [2, 3, 4, 5, 6, 8, 10] },
      k: { values: [2, 3] }, a: { values: [2, 3, 4, 5] }, g: { values: [1, 2, 3, 4, 5] },
    },
    where: "p < q",
    bank: mkBank(SC.map((e, i) => (OVR[i] ? [OVR[i], ...e.slice(1)] : e)), (i, med) => ASKV[(i + (i >= 13 ? 1 : 0)) % 3](med)),
    v1: { bank: mkBank(SC, (i, med) => ASK(med)) },
  });

  // ---------- 5) Yazılı: çift kaynakta girişim (düğüm çizgisi, yol farkı) ----------
  // Çift kaynak girişim şekli: mod yoksa ana şekil (v1 ile aynı); mod ile kurguya özel kap ve kaynak çizimi
  // v1 (ad6e2be) şekli: ana kalıp için korunur
  const ciftFigV1 = (mod) => (v, f) => {
    const px = (v.r1 * v.r1 - v.r2 * v.r2 + v.d * v.d) / (2 * v.d), py = Math.sqrt(Math.max(0, v.r1 * v.r1 - px * px));
    const xmin = Math.min(0, px), xmax = Math.max(v.d, px);
    const k = Math.min(250 / (xmax - xmin), 120 / py);
    const ox = 45 - xmin * k, oy = 25 + py * k;
    const X = (x) => ox + x * k, Y = (y) => oy - y * k;
    const s = f.svg(340, oy + (mod ? 60 : 45));
    const yb = Y(0) + 26;
    if (mod === "havuz") s.add(f.rect(6, 4, 328, yb - 2, "obj"), f.rect(14, 12, 312, yb - 18, "liq"));
    else if (mod === "akvaryum") s.add(f.rect(6, 4, 328, yb - 2, "liq"), f.line(6, 4, 334, 4, "ln thick"), f.line(6, 4, 6, yb + 2, "ln thick"), f.line(334, 4, 334, yb + 2, "ln thick"), f.line(6, yb + 2, 334, yb + 2, "ln thick"));
    else if (mod === "tank") s.add(f.rect(6, 4, 328, yb - 2, "liq", 6), f.rect(6, 4, 328, yb - 2, "ln", 6));
    else if (mod === "kap") s.add(f.rect(6, 4, 328, yb - 2, "liq", 60));
    s.add(
      f.dashed(X(0), Y(0), X(px), Y(py)), f.dashed(X(v.d), Y(0), X(px), Y(py)),
      mod === "tank" ? f.circle(X(0), Y(0), 8, "obj") + f.circle(X(v.d), Y(0), 8, "obj") : "",
      mod === "kap" ? f.rect(X(0) - 7, Y(0) - 7, 14, 14, "obj") + f.rect(X(v.d) - 7, Y(0) - 7, 14, 14, "obj") : "",
      mod === "akvaryum" ? f.circle(X(0), Y(0), 6, "lamp") + f.circle(X(v.d), Y(0), 6, "lamp") : "",
      f.dot(X(0), Y(0), 4), f.dot(X(v.d), Y(0), 4), f.dot(X(px), Y(py), 3.5),
      f.text(X(0) - 4, Y(0) + 14, "S_1", { a: "end" }), f.text(X(v.d) + 4, Y(0) + 14, "S_2", { a: "start" }),
      f.text(X(px), Y(py) - 12, "P", { cls: "b" }),
      f.text((X(0) + X(px)) / 2 - 8, (Y(0) + Y(py)) / 2 - 8, f.$("r1") + " cm", { cls: "mut", a: "end" }),
      f.text((X(v.d) + X(px)) / 2 + 8, (Y(0) + Y(py)) / 2 - 8, f.$("r2") + " cm", { cls: "mut", a: "start" }),
      f.dimH(X(0), X(v.d), Y(0) + (mod ? 46 : 28), f.$("d") + " cm", false),
    );
    return s;
  };
  const ciftFig = (mod) => (v, f) => {
    const px = (v.r1 * v.r1 - v.r2 * v.r2 + v.d * v.d) / (2 * v.d), py = Math.sqrt(Math.max(0, v.r1 * v.r1 - px * px));
    const xmin = Math.min(0, px), xmax = Math.max(v.d, px);
    const k = Math.min(250 / (xmax - xmin), 120 / py);
    const ox = 45 - xmin * k, oy = 25 + py * k;
    const X = (x) => ox + x * k, Y = (y) => oy - y * k;
    const s = f.svg(340, oy + (mod ? 60 : 45));
    const yb = Y(0) + 26;
    if (mod === "havuz") s.add(f.rect(6, 4, 328, yb - 2, "obj"), f.rect(14, 12, 312, yb - 18, "liq"));
    else if (mod === "akvaryum") s.add(f.rect(6, 4, 328, yb - 2, "liq"), f.line(6, 4, 334, 4, "ln thick"), f.line(6, 4, 6, yb + 2, "ln thick"), f.line(334, 4, 334, yb + 2, "ln thick"), f.line(6, yb + 2, 334, yb + 2, "ln thick"));
    else if (mod === "tank") s.add(f.rect(6, 4, 328, yb - 2, "liq", 6), f.rect(6, 4, 328, yb - 2, "ln", 6));
    else if (mod === "kap") s.add(f.rect(6, 4, 328, yb - 2, "liq", 60));
    s.add(
      f.dashed(X(0), Y(0), X(px), Y(py)), f.dashed(X(v.d), Y(0), X(px), Y(py)),
      mod === "tank" ? f.circle(X(0), Y(0), 8, "obj") + f.circle(X(v.d), Y(0), 8, "obj") : "",
      mod === "kap" ? f.rect(X(0) - 7, Y(0) - 7, 14, 14, "obj") + f.rect(X(v.d) - 7, Y(0) - 7, 14, 14, "obj") : "",
      mod === "akvaryum" ? f.circle(X(0), Y(0), 6, "lamp") + f.circle(X(v.d), Y(0), 6, "lamp") : "",
      f.dot(X(0), Y(0), 4), f.dot(X(v.d), Y(0), 4), f.dot(X(px), Y(py), 3.5),
      f.text(X(0) - 4, Y(0) + 14, "S_1", { a: "end" }), f.text(X(v.d) + 4, Y(0) + 14, "S_2", { a: "start" }),
      f.text(X(px), Y(py) - 12, "P", { cls: "b" }),
      f.text((X(0) + X(px)) / 2 - 14, (Y(0) + Y(py)) / 2 - 4, f.$("r1") + " cm", { cls: "mut", a: "end" }),
      f.text((X(v.d) + X(px)) / 2 + 14, (Y(0) + Y(py)) / 2 - 4, f.$("r2") + " cm", { cls: "mut", a: "start" }),
      f.dimH(X(0), X(v.d), Y(0) + (mod ? 46 : 28), f.$("d") + " cm", false),
    );
    return s;
  };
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
    figure: ciftFig(),
    v1: { figure: ciftFigV1() },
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
        figure: ciftFig("havuz"),
        text: T(
          "Bir havuz maketinde aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> noktasal kaynakları, aynı fazda ve aynı frekansla dairesel su dalgaları üretiyor. Maketteki P noktasının kaynaklara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Öğrenciler, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a pool model, two point sources S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, produce circular water waves in phase and with the same frequency. The distances of point P from the sources are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The students observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "In einem Beckenmodell erzeugen zwei punktförmige Quellen S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz kreisförmige Wasserwellen. Die Abstände des Punktes P von den Quellen betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Schüler beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
      },
      { // 3: akvaryum
        figure: ciftFig("akvaryum"),
        text: T(
          "Akvaryumdaki suyun yüzeyine iki titreşen uç değiyor: S<sub>1</sub> ile S<sub>2</sub> arası {d} cm. Uçlar eş zamanlı ve aynı frekansta çalışıp halka biçiminde dalgalar yayıyor. Yüzeyde seçilen P noktası S<sub>1</sub>'e {r1} cm, S<sub>2</sub>'ye {r2} cm uzaklıktadır (şekil). Yapılan gözleme göre P, orta çizgiden başlayarak {n}. düğüm çizgisinin üzerindedir ve burada yüzey sürekli durgundur. Aşağıdaki soruları yanıtlayınız.",
          "Two vibrating tips touch the water in an aquarium: S<sub>1</sub> and S<sub>2</sub> are {d} cm apart. They work simultaneously at the same frequency and send out ring-shaped waves. A point P chosen on the surface is {r1} cm from S<sub>1</sub> and {r2} cm from S<sub>2</sub> (see figure). According to the observation, P lies on the nodal line numbered {n} from the central line, and the surface is permanently still there. Answer the questions below.",
          "Zwei schwingende Spitzen berühren das Wasser eines Aquariums: S<sub>1</sub> und S<sub>2</sub> sind {d} cm voneinander entfernt. Sie arbeiten gleichzeitig mit derselben Frequenz und senden ringförmige Wellen aus. Ein auf der Oberfläche gewählter Punkt P ist {r1} cm von S<sub>1</sub> und {r2} cm von S<sub>2</sub> entfernt (Abbildung). Nach der Beobachtung liegt P auf der von der Mittellinie aus {n}. Knotenlinie, und die Oberfläche ruht dort dauerhaft. Beantworte die folgenden Fragen."),
      },
      { // 4: yarışma tankı, küreler
        figure: ciftFig("tank"),
        text: T(
          "Bir fizik yarışmasında kullanılan su tankında, aralarındaki uzaklık {d} cm olan S<sub>1</sub> ve S<sub>2</sub> iki küçük küre, aynı fazda ve aynı frekansla dikey titreşerek dairesel su dalgaları üretiyor. Tanktaki P noktasının kürelere uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm olarak ölçülüyor (şekil). Yarışmacılar, P noktasının merkez çizgisinden sayılarak {n}. düğüm çizgisi üzerinde olduğunu ve su yüzeyinin orada hiç kıpırdamadığını gözlüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a water tank used in a physics contest, two small spheres S<sub>1</sub> and S<sub>2</sub>, {d} cm apart, vibrate vertically in phase and with the same frequency, producing circular water waves. The distances of point P in the tank from the spheres are measured as |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm (see figure). The contestants observe that P lies on nodal line number {n}, counted from the central line, and that the water surface there does not move at all. Answer the following questions.",
          "In einem bei einem Physikwettbewerb verwendeten Wassertank schwingen zwei kleine Kugeln S<sub>1</sub> und S<sub>2</sub> im Abstand {d} cm gleichphasig und mit gleicher Frequenz senkrecht und erzeugen kreisförmige Wasserwellen. Die Abstände des Punktes P im Tank von den Kugeln betragen |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm (Abbildung). Die Teilnehmer beobachten, dass P auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt und sich die Wasseroberfläche dort überhaupt nicht bewegt. Beantworte die folgenden Fragen."),
      },
      { // 5: öğretmen gösterisi, su kabı
        figure: ciftFig("kap"),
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
  // ---------- aile-20 (#23): 10. sınıf dalga — 3 zor kalıp (iki ipte geçiş süresi, leğende kırılma + süre, tepe sayımından hız) ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const T0 = QB.templates.length;
    const D2R = Math.PI / 180;

    // ---------- 1) fiz10-dalga-iki-ip-gecis-suresi (zor): gerilme + μ → hızlar → toplam geçiş süresi ----------
    // ipler: [{L (m), kalin (0 ince / 1 kalın)}]; uzunluklar ölçekli, kalın ip daha kalın çizilir
    const ipFig = (f, seg, o) => {
      const s = f.svg(340, 170), tot = seg.reduce((t, q) => t + q.L, 0), W = 250, x0 = 40, y = 78, k = W / tot;
      let x = x0;
      s.add(f.box(6, y - 20, 30, 40, f.t({ tr: "Ü", en: "G", de: "E" })));
      seg.forEach((q, i) => {
        const w = q.L * k;
        s.add(f.rect(x, y - (q.kalin ? 5 : 2), w, q.kalin ? 10 : 4, "obj"), f.dimH(x, x + w, y + 26, f.n(q.L) + " m", true, true), f.text(x + w / 2, y - 22, q.et, { halo: true }));
        x += w;
      });
      s.add(f.arrow(x0 + 26, y - 40, x0 + 62, y - 40, "acc"), f.text(x0 + 44, y - 52, f.t({ tr: "atma", en: "pulse", de: "Impuls" }), { cls: "mut", halo: true }));
      if (o.ust) s.add(f.text(170, 150, o.ust, { halo: true }));
      return s;
    };
    const IV = (v1S, extra) => Object.assign({ m1: { values: [5, 10, 20] }, r: { values: [2, 3, 4] }, v1: { values: v1S }, L1: { values: [6, 12, 18, 24] }, L2: { values: [6, 12, 18, 24] }, v2: "v1 / r", T: "m1 * v1 * v1 / 1000", m2: "r * r * m1" }, extra || {});
    const dis = () => ["1000 * (L1 + L2) / v1", "1000 * (L1 + L2) / v2", "1000 * (L1 / v1 + L2 * r * r / v1)", "1000 * (L1 / v1 + L2 / (v1 * r))"];
    const ip3 = ["1000 * (L1 + L2 + L3) / v1", "1000 * (L1 + L2 + L3) / v2", "1000 * ((L1 + L3) / v1 + L2 * r * r / v1)", "1000 * ((L1 + L3) / v1 + L2 / (v1 * r))"];
    QB.add({
      id: "fiz10-dalga-iki-ip-gecis-suresi", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "dalga-ip-gecis", outcome: "FİZ.10.4.4", beceri: ["FBAB3"], // yayılma süratini etkileyen etmenler
      unit: "ms", decimals: 0,
      scenarios: [
        { // k1 ince + kalın ip, gerilme verilmiş
          vars: Object.assign(IV([60, 120]), { t: "1000 * (L1 / v1 + L2 / v2)" }), answer: "t", distractors: dis(), unit: "ms",
          figure: (v, f) => ipFig(f, [{ L: v.L1, kalin: 0, et: "μ₁" }, { L: v.L2, kalin: 1, et: "μ₂" }], { ust: "T = " + f.n(v.T) + " N,  μ₁ = " + f.n(v.m1) + " g/m,  μ₂ = " + f.n(v.m2) + " g/m" }),
          text: X((w) => w("Dalga üretecine bağlı, {L1} m uzunluğunda ince bir ipin ucuna {L2} m uzunluğunda kalın bir ip eklenmiştir (şekil). İnce ipin birim uzunluk kütlesi {m1} g/m, kalın ipin {m2} g/m'dir; ipler her yerde {T} N'luk aynı gerilme kuvvetiyle gerilmiştir. Üreteçte oluşturulan bir atma ince ipin başından kalın ipin sonuna kaç ms'de ulaşır? (Ek noktasındaki yansıma ihmal edilecektir.)",
            "A {L2} m long thick string is joined to the end of a {L1} m long thin string connected to a wave generator (figure). The thin string has mass per unit length {m1} g/m and the thick string {m2} g/m; both are stretched everywhere with the same tension of {T} N. How many ms does a pulse made at the generator need to travel from the start of the thin string to the end of the thick string? (Ignore the reflection at the junction.)",
            "An ein {L1} m langes dünnes Seil, das an einen Wellenerzeuger angeschlossen ist, ist ein {L2} m langes dickes Seil angefügt (Abbildung). Das dünne Seil hat die Massenbelegung {m1} g/m, das dicke {m2} g/m; beide sind überall mit derselben Zugkraft von {T} N gespannt. Wie viele ms braucht ein am Erzeuger erzeugter Impuls vom Anfang des dünnen bis zum Ende des dicken Seils? (Die Reflexion an der Verbindungsstelle wird vernachlässigt.)")),
          steps: X((w) => [
            w("Hız v = √(T / μ) bağıntısıyla bulunur; iki ipte de gerilme aynıdır. İnce ipte v₁ = √({T} / {=m1/1000:3}) = {v1} m/s.", "The speed follows from v = √(T / μ); the tension is the same in both strings. In the thin string v₁ = √({T} / {=m1/1000:3}) = {v1} m/s.", "Die Geschwindigkeit folgt aus v = √(T / μ); die Zugkraft ist in beiden Seilen gleich. Im dünnen Seil ist v₁ = √({T} / {=m1/1000:3}) = {v1} m/s."),
            w("Kalın ipte μ₂ = {m2} g/m = {=m2/1000:3} kg/m olduğundan v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "In the thick string μ₂ = {m2} g/m = {=m2/1000:3} kg/m, so v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "Im dicken Seil ist μ₂ = {m2} g/m = {=m2/1000:3} kg/m, also v₂ = √({T} / {=m2/1000:3}) = {v2} m/s."),
            w("t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms."),
          ]),
        },
        { // k2 gerilme asılı kütleden, μ parça kütlelerinden
          vars: Object.assign(IV([60]), { M: "T / 10", a1: "2 * m1", a2: "2 * m2", t: "1000 * (L1 / v1 + L2 / v2)" }), answer: "t", distractors: dis(), unit: "ms",
          figure: (v, f) => { const s = ipFig(f, [{ L: v.L1, kalin: 0, et: "m₁" }, { L: v.L2, kalin: 1, et: "m₂" }], { ust: "M = " + f.n(v.M) + " kg,  m₁ = " + f.n(v.a1) + " g,  m₂ = " + f.n(v.a2) + " g (2 m)" }); return s; },
          text: X((w) => w("Yatay bir ipin ince kısmı {L1} m, kalın kısmı {L2} m uzunluğundadır; ip, ucundan sürtünmesiz bir makaradan geçirilerek {M} kg kütleli bir cisme bağlanmıştır (g = 10 m/s²). İnce ipten alınan 2 m'lik parçanın kütlesi {a1} g, kalın ipten alınan 2 m'lik parçanın kütlesi {a2} g'dır. Üretecin gönderdiği bir atma ince ipin başından kalın ipin sonuna kaç ms'de ulaşır? (Ek noktasındaki yansıma ihmal edilecektir.)",
            "A horizontal string has a thin part of {L1} m and a thick part of {L2} m; its end passes over a frictionless pulley and carries a {M} kg mass (g = 10 m/s²). A 2 m piece of the thin string has a mass of {a1} g and a 2 m piece of the thick string has a mass of {a2} g. How many ms does a pulse sent by the generator need to go from the start of the thin string to the end of the thick string? (Ignore the reflection at the junction.)",
            "Ein waagerechtes Seil hat einen dünnen Teil von {L1} m und einen dicken Teil von {L2} m; sein Ende läuft über eine reibungsfreie Rolle und trägt einen Körper von {M} kg (g = 10 m/s²). Ein 2 m langes Stück des dünnen Seils hat die Masse {a1} g, ein 2 m langes Stück des dicken Seils {a2} g. Wie viele ms braucht ein vom Erzeuger gesendeter Impuls vom Anfang des dünnen bis zum Ende des dicken Seils? (Die Reflexion an der Verbindungsstelle wird vernachlässigt.)")),
          steps: X((w) => [
            w("Gerilme asılı cismin ağırlığıdır: T = M·g = {M} · 10 = {T} N. İnce ipin μ₁ = {a1} g / 2 m = {m1} g/m, kalın ipin μ₂ = {a2} g / 2 m = {m2} g/m.", "The tension is the weight of the hanging mass: T = M·g = {M} · 10 = {T} N. Thin string μ₁ = {a1} g / 2 m = {m1} g/m, thick string μ₂ = {a2} g / 2 m = {m2} g/m.", "Die Zugkraft ist die Gewichtskraft des Körpers: T = M·g = {M} · 10 = {T} N. Dünnes Seil μ₁ = {a1} g / 2 m = {m1} g/m, dickes Seil μ₂ = {a2} g / 2 m = {m2} g/m."),
            w("v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s."),
            w("t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms."),
          ]),
        },
        { // k3 üç parçalı ip: ince–kalın–ince
          vars: Object.assign(IV([60, 120], { L3: { values: [6, 12, 18, 24] } }), { t: "1000 * ((L1 + L3) / v1 + L2 / v2)" }), answer: "t", distractors: ip3, unit: "ms",
          figure: (v, f) => ipFig(f, [{ L: v.L1, kalin: 0, et: "μ₁" }, { L: v.L2, kalin: 1, et: "μ₂" }, { L: v.L3, kalin: 0, et: "μ₁" }], { ust: "T = " + f.n(v.T) + " N,  μ₁ = " + f.n(v.m1) + " g/m,  μ₂ = " + f.n(v.m2) + " g/m" }),
          text: X((w) => w("Üç parçadan oluşan bir ipte ince (μ₁ = {m1} g/m), kalın (μ₂ = {m2} g/m) ve yine ince olmak üzere uzunluklar sırasıyla {L1} m, {L2} m ve {L3} m'dir (şekil). İp her yerde {T} N'luk aynı gerilmeyle gerilmiştir. Bir ucundan gönderilen atma ipin diğer ucuna kaç ms'de ulaşır? (Ek noktalarındaki yansımalar ihmal edilecektir.)",
            "A string made of three parts is thin (μ₁ = {m1} g/m), thick (μ₂ = {m2} g/m) and thin again, with lengths {L1} m, {L2} m and {L3} m respectively (figure). It is stretched everywhere with the same tension of {T} N. How many ms does a pulse sent from one end need to reach the other end? (Ignore reflections at the junctions.)",
            "Ein aus drei Teilen bestehendes Seil ist dünn (μ₁ = {m1} g/m), dick (μ₂ = {m2} g/m) und wieder dünn, mit den Längen {L1} m, {L2} m und {L3} m (Abbildung). Es ist überall mit derselben Zugkraft von {T} N gespannt. Wie viele ms braucht ein an einem Ende gesendeter Impuls bis zum anderen Ende? (Reflexionen an den Verbindungsstellen werden vernachlässigt.)")),
          steps: X((w) => [
            w("v = √(T / μ): ince parçalarda v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, kalın parçada v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): in the thin parts v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, in the thick part v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): in den dünnen Teilen v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, im dicken Teil v₂ = √({T} / {=m2/1000:3}) = {v2} m/s."),
            w("t = ({L1} + {L3}) / {v1} + {L2} / {v2} = {=(L1+L3)/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = ({L1} + {L3}) / {v1} + {L2} / {v2} = {=(L1+L3)/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = ({L1} + {L3}) / {v1} + {L2} / {v2} = {=(L1+L3)/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms."),
          ]),
        },
        { // k4 aynı maddeden, çapı iki katı: μ 4 katı
          vars: Object.assign(IV([60, 120]), { r: { values: [2] }, t: "1000 * (L1 / v1 + L2 / v2)" }), answer: "t", distractors: ["1000 * (L1 + L2) / v1", "1000 * (L1 / v1 + L2 / (v1 * 4))", "1000 * (L1 / v1 + L2 / (v1 * 2))", "1000 * (L1 + L2) / v2"], unit: "ms",
          figure: (v, f) => ipFig(f, [{ L: v.L1, kalin: 0, et: "d" }, { L: v.L2, kalin: 1, et: "2d" }], { ust: "T = " + f.n(v.T) + " N,  μ₁ = " + f.n(v.m1) + " g/m" }),
          text: X((w) => w("Aynı maddeden yapılmış iki ip uç uca eklenmiştir: birincisinin çapı d ve uzunluğu {L1} m, ikincisinin çapı 2d ve uzunluğu {L2} m'dir (şekil). İnce ipin birim uzunluk kütlesi {m1} g/m'dir ve iplerin her ikisi de {T} N'luk aynı gerilmeyle gerilmiştir. Birinci ipin ucundan gönderilen atma ikinci ipin ucuna kaç ms'de ulaşır? (Birim uzunluk kütlesi çapın karesiyle orantılıdır; ek noktasındaki yansıma ihmal edilecektir.)",
            "Two strings of the same material are joined end to end: the first has diameter d and length {L1} m, the second has diameter 2d and length {L2} m (figure). The thin string has mass per unit length {m1} g/m and both are stretched with the same tension of {T} N. How many ms does a pulse sent from the end of the first string need to reach the end of the second? (Mass per unit length is proportional to the square of the diameter; ignore the reflection at the junction.)",
            "Zwei Seile aus demselben Material sind aneinandergefügt: das erste hat den Durchmesser d und die Länge {L1} m, das zweite den Durchmesser 2d und die Länge {L2} m (Abbildung). Das dünne Seil hat die Massenbelegung {m1} g/m, beide sind mit derselben Zugkraft von {T} N gespannt. Wie viele ms braucht ein am Ende des ersten Seils gesendeter Impuls bis zum Ende des zweiten? (Die Massenbelegung ist proportional zum Quadrat des Durchmessers; die Reflexion an der Verbindungsstelle wird vernachlässigt.)")),
          steps: X((w) => [
            w("Çap iki katına çıkınca kesit alanı ve kütle 4 katına çıkar: μ₂ = 4·μ₁ = 4 · {m1} = {m2} g/m.", "Doubling the diameter quadruples the cross-section and mass: μ₂ = 4·μ₁ = 4 · {m1} = {m2} g/m.", "Verdoppelt sich der Durchmesser, vervierfachen sich Querschnitt und Masse: μ₂ = 4·μ₁ = 4 · {m1} = {m2} g/m."),
            w("v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s (yarısı).", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s (half).", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s (die Hälfte)."),
            w("t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms.", "t = {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t/1000:3} s = {t} ms."),
          ]),
        },
        { // k5 atma sabit uçtan yansıyıp dönüyor
          vars: Object.assign(IV([60, 120]), { t1: "1000 * (L1 / v1 + L2 / v2)", t: "2 * t1" }), answer: "t", distractors: ["t1", "2 * 1000 * (L1 + L2) / v1", "2 * 1000 * (L1 / v1 + L2 * r * r / v1)", "t1 + 1000 * L2 / v2"], unit: "ms",
          figure: (v, f) => { const s = ipFig(f, [{ L: v.L1, kalin: 0, et: "μ₁" }, { L: v.L2, kalin: 1, et: "μ₂" }], { ust: "T = " + f.n(v.T) + " N,  μ₁ = " + f.n(v.m1) + " g/m,  μ₂ = " + f.n(v.m2) + " g/m" }); s.add(f.line(292, 50, 292, 108, "obj")); return s; },
          text: X((w) => w("Dalga üretecine bağlı {L1} m uzunluğundaki ince ipe {L2} m uzunluğunda kalın bir ip eklenmiş ve kalın ipin ucu duvara sabitlenmiştir (şekil). İnce ipin birim uzunluk kütlesi {m1} g/m, kalın ipin {m2} g/m'dir; ipler her yerde {T} N'luk aynı gerilmeyle gerilmiştir. Üretecin gönderdiği bir atma duvardan yansıyıp üretece geri dönene kadar kaç ms geçer? (Ek noktasındaki kısmi yansımalar ihmal edilecektir.)",
            "A {L2} m long thick string is joined to a {L1} m long thin string connected to a wave generator, and the end of the thick string is fixed to a wall (figure). The thin string has mass per unit length {m1} g/m and the thick string {m2} g/m; both are stretched everywhere with the same tension of {T} N. How many ms pass until a pulse sent by the generator is reflected from the wall and returns to the generator? (Ignore the partial reflections at the junction.)",
            "An ein {L1} m langes dünnes Seil am Wellenerzeuger ist ein {L2} m langes dickes Seil angefügt, dessen Ende an der Wand befestigt ist (Abbildung). Das dünne Seil hat die Massenbelegung {m1} g/m, das dicke {m2} g/m; beide sind überall mit derselben Zugkraft von {T} N gespannt. Wie viele ms vergehen, bis ein vom Erzeuger gesendeter Impuls an der Wand reflektiert wird und zum Erzeuger zurückkehrt? (Die Teilreflexionen an der Verbindungsstelle werden vernachlässigt.)")),
          steps: X((w) => [
            w("v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s.", "v = √(T / μ): v₁ = √({T} / {=m1/1000:3}) = {v1} m/s, v₂ = √({T} / {=m2/1000:3}) = {v2} m/s."),
            w("Duvara gidiş süresi: {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t1/1000:3} s.", "Time to the wall: {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t1/1000:3} s.", "Zeit bis zur Wand: {L1} / {v1} + {L2} / {v2} = {=L1/v1:3} + {=L2/v2:3} = {=t1/1000:3} s."),
            w("Atma aynı yolu geri döner (yansıma hızı değiştirmez): toplam süre = 2 · {=t1/1000:3} = {=t/1000:3} s = {t} ms.", "The pulse comes back along the same path (reflection does not change the speed): total time = 2 · {=t1/1000:3} = {=t/1000:3} s = {t} ms.", "Der Impuls läuft denselben Weg zurück (die Reflexion ändert die Geschwindigkeit nicht): Gesamtzeit = 2 · {=t1/1000:3} = {=t/1000:3} s = {t} ms."),
          ]),
        },
      ],
    });

    // ---------- 2) fiz10-dalga-legen-kirilma-sure (zor): leğende kırılma → sığ bölgede hız → geçiş süresi ----------
    const PL = [[6, 4], [8, 6], [8, 4], [10, 6], [12, 8], [12, 9], [10, 5], [6, 3]]; // [λ derin, λ sığ] cm
    const pk = (i) => "pick(p, " + PL.map((r) => r[i]).join(", ") + ")";
    const LV = (extra) => Object.assign({ p: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, la1: pk(0), la2: pk(1), d: { values: [30, 40, 50, 60, 70] } }, extra);
    const legFig = (f, v, o) => {
      const s = f.svg(340, 190), x = 14, y = 10, h = 108, k = 2.8, xb = x + 100, w = 100 + (o.dw || v.d * 2.4), P = 3;
      s.add(f.suDalgaLegeni(Object.assign({ x, y, w, h, xb, lam1: v.la1 * P, lam2: v.la2 * P, et1: f.t({ tr: "derin", en: "deep", de: "tief" }), et2: f.t({ tr: "sığ", en: "shallow", de: "flach" }), etKutu: true, ok: true }, o.legen || {})), o.dw ? f.dimH(xb, x + w, 152, "d = ?", true, true) : f.dimH(xb, x + w, 152, "d = " + f.n(v.d) + " cm", true, true));
      if (o.alt) s.add(f.text(170, 182, o.alt, { halo: true }));
      return s;
    };
    const dLeg = ["d / (f * la1)", "d / (f * la2) * la2 / la1", "d * la2 / (f * la1 * la1)", "d / f"];
    const tadim = X((w) => [
      w("Frekans kırılmada değişmez; sığ bölgede dalganın sürati v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s.", "The frequency does not change on refraction; in the shallow region the wave speed is v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s.", "Die Frequenz ändert sich bei der Brechung nicht; im flachen Bereich ist die Geschwindigkeit v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s."),
      w("Sığ bölgeyi geçme süresi t = d / v₂ = {d} / {=f*la2} = {t} s.", "Time to cross the shallow region: t = d / v₂ = {d} / {=f*la2} = {t} s.", "Zeit zum Durchqueren des flachen Bereichs: t = d / v₂ = {d} / {=f*la2} = {t} s."),
    ]);
    QB.add({
      id: "fiz10-dalga-legen-kirilma-sure", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "dalga-legen", outcome: "FİZ.10.4.5", beceri: ["FBAB10"], // su dalgalarında kırılma
      unit: "s", decimals: 2,
      scenarios: [
        { // k1 frekans verilmiş, dik geliş
          vars: LV({ f: { values: [2, 4, 5, 10] }, t: "d / (f * la2)" }), where: ["d * 10 % (f * la2) == 0"], answer: "t", distractors: ["d / (f * la1)", "d / f", "d * la2 / (f * la1 * la1)", "d / la2"], unit: "s",
          figure: (v, f) => legFig(f, v, { alt: "f = " + f.n(v.f) + " Hz,  λ₁ = " + f.n(v.la1) + " cm,  λ₂ = " + f.n(v.la2) + " cm" }),
          text: X((w) => w("Bir dalga leğeninde frekansı {f} Hz olan düzlem su dalgaları, derin bölgeden sığ bölgeye sınıra dik olarak ilerliyor (şekil). Derin bölgede dalga boyu {la1} cm, sığ bölgede {la2} cm'dir ve sığ bölgenin genişliği {d} cm'dir. Dalga cephesi sığ bölgeyi kaç saniyede geçer?",
            "In a ripple tank, plane water waves of frequency {f} Hz travel from the deep region to the shallow region perpendicular to the boundary (figure). The wavelength is {la1} cm in the deep region and {la2} cm in the shallow region, and the shallow region is {d} cm wide. How many seconds does a wavefront need to cross the shallow region?",
            "In einer Wellenwanne laufen ebene Wasserwellen der Frequenz {f} Hz senkrecht zur Grenze vom tiefen in den flachen Bereich (Abbildung). Die Wellenlänge beträgt im tiefen Bereich {la1} cm und im flachen Bereich {la2} cm; der flache Bereich ist {d} cm breit. Wie viele Sekunden braucht eine Wellenfront, um den flachen Bereich zu durchqueren?")),
          steps: tadim,
        },
        { // k2 derindeki sürat verilmiş
          vars: LV({ p: { values: [5, 6, 7, 8, 1, 2, 3, 4] }, d: { values: [70, 60, 50, 40, 30] }, f0: { values: [10, 5, 4, 2] }, v1: "f0 * la1", f: "f0", t: "d / (f0 * la2)" }), where: ["d * 10 % (f0 * la2) == 0"], answer: "t", distractors: ["d / v1", "d * la1 / (v1 * la2)", "d / (v1 * la1 / la2)", "d / la2"], unit: "s",
          figure: (v, f) => legFig(f, v, { alt: "v₁ = " + f.n(v.v1) + " cm/s,  λ₁ = " + f.n(v.la1) + " cm,  λ₂ = " + f.n(v.la2) + " cm" }),
          text: X((w) => w("Bir dalga leğeninde düzlem su dalgaları derin bölgeden sığ bölgeye sınıra dik olarak ilerliyor (şekil). Derin bölgede dalganın sürati {v1} cm/s, dalga boyu {la1} cm'dir; sığ bölgede dalga boyu {la2} cm ve bölgenin genişliği {d} cm'dir. Dalga cephesi sığ bölgeyi kaç saniyede geçer?",
            "In a ripple tank plane water waves travel from the deep region to the shallow region perpendicular to the boundary (figure). In the deep region the wave speed is {v1} cm/s and the wavelength is {la1} cm; in the shallow region the wavelength is {la2} cm and the region is {d} cm wide. How many seconds does a wavefront need to cross the shallow region?",
            "In einer Wellenwanne laufen ebene Wasserwellen senkrecht zur Grenze vom tiefen in den flachen Bereich (Abbildung). Im tiefen Bereich beträgt die Geschwindigkeit {v1} cm/s und die Wellenlänge {la1} cm; im flachen Bereich beträgt die Wellenlänge {la2} cm und der Bereich ist {d} cm breit. Wie viele Sekunden braucht eine Wellenfront, um den flachen Bereich zu durchqueren?")),
          steps: X((w) => [
            w("Derin bölgede v₁ = f · λ₁ olduğundan f = v₁ / λ₁ = {v1} / {la1} = {f0} Hz (kırılmada frekans değişmez).", "In the deep region v₁ = f · λ₁, so f = v₁ / λ₁ = {v1} / {la1} = {f0} Hz (the frequency does not change on refraction).", "Im tiefen Bereich gilt v₁ = f · λ₁, also f = v₁ / λ₁ = {v1} / {la1} = {f0} Hz (die Frequenz ändert sich bei der Brechung nicht)."),
            w("Sığ bölgede v₂ = f · λ₂ = {f0} · {la2} = {=f0*la2} cm/s.", "In the shallow region v₂ = f · λ₂ = {f0} · {la2} = {=f0*la2} cm/s.", "Im flachen Bereich gilt v₂ = f · λ₂ = {f0} · {la2} = {=f0*la2} cm/s."),
            w("t = d / v₂ = {d} / {=f0*la2} = {t} s.", "t = d / v₂ = {d} / {=f0*la2} = {t} s.", "t = d / v₂ = {d} / {=f0*la2} = {t} s."),
          ]),
        },
        { // k3 eğik geliş: Snell, v2 sorulur
          vars: { la1: { values: [4, 8, 12] }, f: { values: [2, 5, 10] }, d: { values: [40] }, v1: "f * la1", v2: "v1 * 3 / 4" }, answer: "v2", distractors: ["v1 * 4 / 3", "v1 * 37 / 53", "v1", "v1 * 3 / 5"], unit: "cm/s", decimals: 1,
          figure: (v, f) => { const s = f.svg(340, 190); s.add(f.suDalgaLegeni({ x: 14, y: 10, w: 312, h: 130, xb: 160, lam1: v.la1 * 3, lam2: v.la1 * 2.25, aci1: 53, aci2: 37, et1: f.t({ tr: "derin", en: "deep", de: "tief" }), et2: f.t({ tr: "sığ", en: "shallow", de: "flach" }), etKutu: true, normal: true, ok: true, adAci1: "θ₁ = 53°", adAci2: "θ₂ = 37°" }), f.text(170, 178, "f = " + f.n(v.f) + " Hz,  λ₁ = " + f.n(v.la1) + " cm", { halo: true })); return s; },
          text: X((w) => w("Bir dalga leğeninde frekansı {f} Hz olan su dalgaları derin bölgeden sığ bölgeye geçerken sınırdaki normalle derin bölgede θ₁ = 53°, sığ bölgede θ₂ = 37° açı yapıyor (şekil). Derin bölgedeki dalga boyu {la1} cm olduğuna göre dalganın sığ bölgedeki sürati kaç cm/s'dir? (sin 53° = 0,8; sin 37° = 0,6)",
            "In a ripple tank water waves of frequency {f} Hz pass from the deep to the shallow region; they make θ₁ = 53° with the normal to the boundary in the deep region and θ₂ = 37° in the shallow region (figure). If the wavelength in the deep region is {la1} cm, what is the wave speed in the shallow region, in cm/s? (sin 53° = 0.8; sin 37° = 0.6)",
            "In einer Wellenwanne gehen Wasserwellen der Frequenz {f} Hz vom tiefen in den flachen Bereich über; sie schließen mit der Normalen der Grenze im tiefen Bereich θ₁ = 53° und im flachen Bereich θ₂ = 37° ein (Abbildung). Beträgt die Wellenlänge im tiefen Bereich {la1} cm, wie groß ist die Wellengeschwindigkeit im flachen Bereich, in cm/s? (sin 53° = 0,8; sin 37° = 0,6)")),
          steps: X((w) => [
            w("Derin bölgede sürat v₁ = f · λ₁ = {f} · {la1} = {v1} cm/s.", "Speed in the deep region v₁ = f · λ₁ = {f} · {la1} = {v1} cm/s.", "Geschwindigkeit im tiefen Bereich v₁ = f · λ₁ = {f} · {la1} = {v1} cm/s."),
            w("Kırılma bağıntısı: sinθ₁ / sinθ₂ = v₁ / v₂ → v₂ = v₁ · sinθ₂ / sinθ₁ = {v1} · 0,6 / 0,8 = {v2} cm/s.", "Refraction relation: sinθ₁ / sinθ₂ = v₁ / v₂ → v₂ = v₁ · sinθ₂ / sinθ₁ = {v1} · 0.6 / 0.8 = {v2} cm/s.", "Brechungsbeziehung: sinθ₁ / sinθ₂ = v₁ / v₂ → v₂ = v₁ · sinθ₂ / sinθ₁ = {v1} · 0,6 / 0,8 = {v2} cm/s."),
          ]),
        },
        { // k4 ters soru: sığ bölgedeki geçiş süresi verilmiş, bölge genişliği soruluyor
          vars: (() => { const o = LV({ f: { values: [1, 2, 3, 4, 5] }, t: { values: [2, 3, 4, 5, 6, 8] } }); delete o.d; o.d = "f * la2 * t"; return o; })(), where: ["d >= 20", "d <= 90"], answer: "d", distractors: ["f * la1 * t", "f * t", "la2 * t", "f * la2 * t / 2"], unit: "cm", decimals: 0,
          figure: (v, f) => legFig(f, v, { dw: 90, alt: "f = " + f.n(v.f) + " Hz,  λ₁ = " + f.n(v.la1) + " cm,  λ₂ = " + f.n(v.la2) + " cm,  t = " + f.n(v.t) + " s" }),
          text: X((w) => w("Bir dalga leğeninde frekansı {f} Hz olan düzlem su dalgaları, derin bölgeden sığ bölgeye sınıra dik olarak ilerliyor (şekil). Derin bölgede dalga boyu {la1} cm, sığ bölgede {la2} cm'dir. Bir dalga cephesi sığ bölgeyi {t} s'de geçtiğine göre sığ bölgenin genişliği kaç cm'dir?",
            "In a ripple tank, plane water waves of frequency {f} Hz travel from the deep region to the shallow region perpendicular to the boundary (figure). The wavelength is {la1} cm in the deep region and {la2} cm in the shallow region. If a wavefront crosses the shallow region in {t} s, how wide is the shallow region, in cm?",
            "In einer Wellenwanne laufen ebene Wasserwellen der Frequenz {f} Hz senkrecht zur Grenze vom tiefen in den flachen Bereich (Abbildung). Die Wellenlänge beträgt im tiefen Bereich {la1} cm und im flachen Bereich {la2} cm. Wenn eine Wellenfront den flachen Bereich in {t} s durchquert, wie breit ist der flache Bereich, in cm?")),
          steps: X((w) => [
            w("Frekans kırılmada değişmez; sığ bölgede dalganın sürati v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s.", "The frequency does not change on refraction; in the shallow region the wave speed is v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s.", "Die Frequenz ändert sich bei der Brechung nicht; im flachen Bereich ist die Geschwindigkeit v₂ = f · λ₂ = {f} · {la2} = {=f*la2} cm/s."),
            w("Bölgenin genişliği d = v₂ · t = {=f*la2} · {t} = {d} cm.", "The width of the region is d = v₂ · t = {=f*la2} · {t} = {d} cm.", "Die Breite des Bereichs ist d = v₂ · t = {=f*la2} · {t} = {d} cm."),
          ]),
        },
        { // k5 üç bölge: derin → orta → sığ
          vars: { p: { values: [1, 2, 3, 4] }, f: { values: [2, 5, 10] }, lb: "pick(p, 8, 12, 12, 10)", lc: "pick(p, 6, 8, 9, 8)", ld: "pick(p, 4, 6, 6, 5)", d1: { values: [24, 36, 48, 60] }, d2: { values: [24, 36, 48, 60] }, t: "d1 / (f * lc) + d2 / (f * ld)" },
          where: ["abs(t * 100 - round(t * 100)) < 0.000001"], answer: "t", distractors: ["(d1 + d2) / (f * lc)", "(d1 + d2) / (f * ld)", "d1 / (f * lb) + d2 / (f * lc)", "d1 / (f * ld) + d2 / (f * lc)"], unit: "s",
          figure: (v, f) => {
            const s = f.svg(340, 190), P = 2.6, x = 10, y = 10, h = 90, w0 = 80, w1 = v.d1 * 1.5, w2 = v.d2 * 1.5, xs = [x, x + w0, x + w0 + w1, x + w0 + w1 + w2], lam = [v.lb, v.lc, v.ld], fills = ["liq", "thead", "ghost"];
            lam.forEach((L, i) => { s.add(f.rect(xs[i], y, xs[i + 1] - xs[i], h, i === 2 ? "thead" : "liq")); for (let q = xs[i] + L * P / 2; q < xs[i + 1] - 3; q += L * P) s.add(f.line(q, y + 3, q, y + h - 3, "ln")); });
            s.add(f.rect(x, y, xs[3] - x, h, "ghost"), f.line(xs[1], y, xs[1], y + h, "dash"), f.line(xs[2], y, xs[2], y + h, "dash"),
              f.text(xs[0] + w0 / 2, y + h + 12, "λ₁ = " + f.n(v.lb) + " cm", { halo: true }), f.text((xs[1] + xs[2]) / 2, y + h + 24, "λ₂ = " + f.n(v.lc) + " cm", { halo: true }), f.text((xs[2] + xs[3]) / 2, y + h + 12, "λ₃ = " + f.n(v.ld) + " cm", { halo: true }),
              f.dimH(xs[1], xs[2], y + h + 44, "d₂ = " + f.n(v.d1) + " cm", true, true), f.dimH(xs[2], xs[3], y + h + 64, "d₃ = " + f.n(v.d2) + " cm", true, true), f.text(300, 20, "f = " + f.n(v.f) + " Hz", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir dalga leğeninde frekansı {f} Hz olan düzlem su dalgaları, derinliği kademeli olarak azalan üç bölgeden sınırlara dik biçimde geçiyor (şekil). Dalga boyları sırasıyla {lb} cm, {lc} cm ve {ld} cm; ikinci ve üçüncü bölgelerin genişlikleri {d1} cm ve {d2} cm'dir. Dalga cephesi, ikinci bölgenin başından üçüncü bölgenin sonuna kaç saniyede ulaşır?",
            "In a ripple tank plane water waves of frequency {f} Hz cross three regions of gradually decreasing depth perpendicular to the boundaries (figure). The wavelengths are {lb} cm, {lc} cm and {ld} cm respectively; the second and third regions are {d1} cm and {d2} cm wide. How many seconds does a wavefront need to go from the start of the second region to the end of the third region?",
            "In einer Wellenwanne durchlaufen ebene Wasserwellen der Frequenz {f} Hz senkrecht zu den Grenzen drei Bereiche mit stufenweise abnehmender Tiefe (Abbildung). Die Wellenlängen betragen {lb} cm, {lc} cm und {ld} cm; der zweite und dritte Bereich sind {d1} cm und {d2} cm breit. Wie viele Sekunden braucht eine Wellenfront vom Anfang des zweiten bis zum Ende des dritten Bereichs?")),
          steps: X((w) => [
            w("Frekans her bölgede aynıdır: ikinci bölgede v₂ = f · λ₂ = {f} · {lc} = {=f*lc} cm/s, üçüncü bölgede v₃ = f · λ₃ = {f} · {ld} = {=f*ld} cm/s.", "The frequency is the same in every region: in the second region v₂ = f · λ₂ = {f} · {lc} = {=f*lc} cm/s, in the third v₃ = f · λ₃ = {f} · {ld} = {=f*ld} cm/s.", "Die Frequenz ist in jedem Bereich gleich: im zweiten Bereich v₂ = f · λ₂ = {f} · {lc} = {=f*lc} cm/s, im dritten v₃ = f · λ₃ = {f} · {ld} = {=f*ld} cm/s."),
            w("t = d₂ / v₂ + d₃ / v₃ = {d1} / {=f*lc} + {d2} / {=f*ld} = {=d1/(f*lc):3} + {=d2/(f*ld):3} = {t} s.", "t = d₂ / v₂ + d₃ / v₃ = {d1} / {=f*lc} + {d2} / {=f*ld} = {=d1/(f*lc):3} + {=d2/(f*ld):3} = {t} s.", "t = d₂ / v₂ + d₃ / v₃ = {d1} / {=f*lc} + {d2} / {=f*ld} = {=d1/(f*lc):3} + {=d2/(f*ld):3} = {t} s."),
          ]),
        },
      ],
    });

    // ---------- 3) fiz10-dalga-tepe-sayimi-hiz (zor): tepe sayısı ve mesafe → λ; titreşim sayısı → f; v = f·λ ----------
    const TV = (extra) => Object.assign({ n: { values: [4, 5, 6] }, la: { values: [10, 15, 20, 25, 30, 40] }, f: { values: [2, 4, 5, 8, 10] }, tau: { values: [5, 10, 20] }, N: "f * tau", d: "(n - 1) * la" }, extra || {});
    // n tepe: ilk ve son tepe arası d; mod: "enine" (sinüs), "cephe" (üstten dalga cepheleri), "boyuna" (sıkışma bölgeleri)
    const tepeFig = (f, v, o) => {
      const s = f.svg(340, 190), n = v.n, ppx = 210 / v.d, lamPx = v.la * ppx, x1 = 62, ym = 84, amp = 22, xs = Array.from({ length: n }, (_, i) => x1 + i * lamPx);
      if (o.mod === "cephe") {
        s.add(f.rect(x1 - 30, 40, lamPx * (n - 1) + 60, 84, "liq"), ...xs.map((x) => f.line(x, 44, x, 120, "ln")), f.rect(x1 - 30, 40, lamPx * (n - 1) + 60, 84, "ghost"));
      } else if (o.mod === "boyuna") {
        xs.forEach((x) => { for (let j = -1; j <= 2; j++) s.add(f.line(x + (j - 0.5) * 4, 52, x + (j - 0.5) * 4, 116, "ln")); if (x < xs[n - 1]) s.add(f.line(x + lamPx / 2, 52, x + lamPx / 2, 116, "thin")); });
        s.add(f.line(x1 - 30, 84, xs[n - 1] + 34, 84, "thin"));
      } else {
        s.add(f.wave(x1 - lamPx / 4, ym, lamPx, amp, (n - 1) * lamPx + lamPx / 2), ...xs.map((x) => f.dot(x, ym - amp, 2.6)), f.dashed(x1 - lamPx / 4 - 6, ym, xs[n - 1] + lamPx / 4 + 6, ym));
      }
      const top = o.mod === "enine" || !o.mod ? ym - amp - 14 : 34;
      s.add(f.dimH(xs[0], xs[n - 1], top, o.ad || ("d = " + f.n(v.d) + " cm"), false, true), f.text(170, 160, o.alt, { halo: true }));
      if (o.ek) s.add(o.ek);
      return s;
    };
    const dT = ["f * d / n", "f * d", "N * d / (n - 1)", "2 * f * d / (n - 1)"];
    const tn = (lamS) => X((w) => [
      w("n = {n} ardışık " + lamS[0] + " arasında {=n-1} dalga boyu vardır: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Between {n} successive " + lamS[1] + " there are {=n-1} wavelengths: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Zwischen {n} aufeinanderfolgenden " + lamS[2] + " liegen {=n-1} Wellenlängen: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm."),
      w("Frekans f = N / τ = {N} / {tau} = {f} Hz.", "Frequency f = N / τ = {N} / {tau} = {f} Hz.", "Frequenz f = N / τ = {N} / {tau} = {f} Hz."),
      w("Sürat v = f · λ = {f} · {la} = {=f*la} cm/s.", "Speed v = f · λ = {f} · {la} = {=f*la} cm/s.", "Geschwindigkeit v = f · λ = {f} · {la} = {=f*la} cm/s."),
    ]);
    QB.add({
      id: "fiz10-dalga-tepe-sayimi-hiz", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "dalga-tepe-sayimi", outcome: "FİZ.10.4.2", beceri: ["FBAB5"], // dalgaların temel kavramları
      unit: "cm/s", decimals: 0,
      scenarios: [
        { // k1 gergin ip, enine dalga fotoğrafı
          vars: TV(), answer: "f * la", distractors: dT, unit: "cm/s",
          figure: (v, f) => tepeFig(f, v, { alt: "N = " + f.n(v.N) + ",  τ = " + f.n(v.tau) + " s" }),
          text: X((w) => w("Bir vibratör, gergin bir ipin ucunda {tau} s'de {N} tam titreşim yapıyor. İpte oluşan sürekli dalganın bir fotoğrafında {n} ardışık tepe noktasının ilkiyle sonuncusu arasındaki uzaklık {d} cm olarak ölçülüyor (şekil). Dalganın ipteki sürati kaç cm/s'dir?",
            "A vibrator at the end of a stretched string makes {N} complete oscillations in {tau} s. In a photograph of the continuous wave on the string, the distance between the first and last of {n} successive crests is {d} cm (figure). What is the speed of the wave on the string, in cm/s?",
            "Ein Vibrator am Ende eines gespannten Seils führt in {tau} s {N} volle Schwingungen aus. Auf einem Foto der fortlaufenden Welle auf dem Seil beträgt der Abstand zwischen dem ersten und dem letzten von {n} aufeinanderfolgenden Wellenbergen {d} cm (Abbildung). Wie groß ist die Geschwindigkeit der Welle auf dem Seil, in cm/s?")),
          steps: tn(["tepe arasında", "crests", "Wellenbergen"]),
        },
        { // k2 su yüzeyi, dalga cepheleri
          vars: TV(), answer: "f * la", distractors: dT, unit: "cm/s",
          figure: (v, f) => tepeFig(f, v, { mod: "cephe", alt: "N = " + f.n(v.N) + ",  τ = " + f.n(v.tau) + " s" }),
          text: X((w) => w("Bir dalga leğeninde batan bir çubuk, {tau} s'de {N} kez suya vuruyor. Üstten çekilen bir fotoğrafta {n} ardışık dalga cephesinin (tepe çizgisinin) ilkiyle sonuncusu arasındaki uzaklık {d} cm bulunuyor (şekil). Su dalgalarının sürati kaç cm/s'dir?",
            "In a ripple tank a dipper hits the water {N} times in {tau} s. In a photograph taken from above, the distance between the first and last of {n} successive wavefronts (crest lines) is {d} cm (figure). What is the speed of the water waves, in cm/s?",
            "In einer Wellenwanne taucht ein Stab in {tau} s {N}-mal ins Wasser. Auf einem Foto von oben beträgt der Abstand zwischen der ersten und der letzten von {n} aufeinanderfolgenden Wellenfronten (Kammlinien) {d} cm (Abbildung). Wie groß ist die Geschwindigkeit der Wasserwellen, in cm/s?")),
          steps: tn(["dalga cephesi arasında", "wavefronts", "Wellenfronten"]),
        },
        { // k3 yay, boyuna dalga, frekans doğrudan
          vars: TV({ N: "f * 1" }), answer: "f * la", distractors: ["f * d / n", "f * d", "d / (n - 1)", "2 * f * d / (n - 1)"], unit: "cm/s",
          figure: (v, f) => tepeFig(f, v, { mod: "boyuna", ad: "d = " + f.n(v.d) + " cm", alt: "f = " + f.n(v.f) + " Hz" }),
          text: X((w) => w("Gevşek bir sarmal yayın bir ucu frekansı {f} Hz olan bir titreşim kaynağına bağlanmıştır. Yayda oluşan boyuna dalgada {n} ardışık sıkışma bölgesinin ilkiyle sonuncusu arasındaki uzaklık {d} cm'dir (şekil). Dalganın yaydaki sürati kaç cm/s'dir?",
            "One end of a loose coil spring is attached to an oscillator of frequency {f} Hz. In the longitudinal wave on the spring, the distance between the first and last of {n} successive compressions is {d} cm (figure). What is the speed of the wave on the spring, in cm/s?",
            "Ein Ende einer losen Schraubenfeder ist an einen Schwingungserzeuger der Frequenz {f} Hz angeschlossen. In der Längswelle auf der Feder beträgt der Abstand zwischen der ersten und der letzten von {n} aufeinanderfolgenden Verdichtungen {d} cm (Abbildung). Wie groß ist die Geschwindigkeit der Welle auf der Feder, in cm/s?")),
          steps: X((w) => [
            w("{n} ardışık sıkışma arasında {=n-1} dalga boyu vardır: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Between {n} successive compressions there are {=n-1} wavelengths: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Zwischen {n} aufeinanderfolgenden Verdichtungen liegen {=n-1} Wellenlängen: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm."),
            w("Sürat v = f · λ = {f} · {la} = {=f*la} cm/s.", "Speed v = f · λ = {f} · {la} = {=f*la} cm/s.", "Geschwindigkeit v = f · λ = {f} · {la} = {=f*la} cm/s."),
          ]),
        },
        { // k4 şamandıra: ilk tepeden N. tepeye geçen süre
          vars: TV({ tau: { values: [5, 10, 20] }, k: { values: [5, 6, 9, 11, 21] }, f: { values: [2, 4, 5] }, tm: "(k - 1) / f" }), where: ["tm == round(tm)", "tm >= 2", "tm <= 20"], answer: "f * la", distractors: ["k / tm * la", "k * la / tm * 2", "la / tm", "(k - 2) / tm * la"], unit: "cm/s",
          figure: (v, f) => tepeFig(f, v, { ad: "λ = " + f.n(v.la) + " cm", alt: "N = " + f.n(v.k) + ",  Δt = " + f.n(v.tm) + " s", n: 2, dd: 1 }),
          text: X((w) => w("Göl yüzeyinde yayılan düzgün dalgalarda iki ardışık tepe arası {la} cm'dir. Duran bir şamandıranın yanından ilk tepenin geçmesinden {k}. tepenin geçmesine kadar {tm} s geçmektedir (şekil). Dalgaların sürati kaç cm/s'dir?",
            "In regular waves on a lake the distance between two successive crests is {la} cm. From the passing of the first crest by a stationary buoy to the passing of the {k}th crest, {tm} s elapse (figure). What is the speed of the waves, in cm/s?",
            "Bei gleichmäßigen Wellen auf einem See beträgt der Abstand zweier aufeinanderfolgender Wellenberge {la} cm. Vom Vorbeilaufen des ersten bis zum Vorbeilaufen des {k}. Wellenbergs an einer ruhenden Boje vergehen {tm} s (Abbildung). Wie groß ist die Geschwindigkeit der Wellen, in cm/s?")),
          steps: X((w) => [
            w("İlk tepeden {k}. tepeye kadar {=k-1} periyot geçer: T = {tm} / {=k-1} = {=tm/(k-1):3} s, yani f = {=(k-1)/tm:3} Hz = {f} Hz.", "From the first to the {k}th crest {=k-1} periods pass: T = {tm} / {=k-1} = {=tm/(k-1):3} s, so f = {=(k-1)/tm:3} Hz = {f} Hz.", "Vom ersten bis zum {k}. Wellenberg vergehen {=k-1} Perioden: T = {tm} / {=k-1} = {=tm/(k-1):3} s, also f = {=(k-1)/tm:3} Hz = {f} Hz."),
            w("v = f · λ = {f} · {la} = {=f*la} cm/s.", "v = f · λ = {f} · {la} = {=f*la} cm/s.", "v = f · λ = {f} · {la} = {=f*la} cm/s."),
          ]),
        },
        { // k5 ters: sürat verilmiş, kaynağın titreşim sayısı soruluyor
          vars: TV({ v: "f * la" }), answer: "N", distractors: ["v * tau / d", "n * v * tau / d", "v / (d / (n - 1))", "2 * N"], unit: "", decimals: 0,
          figure: (v, f) => tepeFig(f, v, { alt: "v = " + f.n(v.v) + " cm/s,  τ = " + f.n(v.tau) + " s" }),
          text: X((w) => w("Bir ipte yayılan sürekli dalganın sürati {v} cm/s'dir. Dalgayı oluşturan vibratörün ucuyla birlikte çekilen bir fotoğrafta {n} ardışık tepe noktasının ilkiyle sonuncusu arasındaki uzaklık {d} cm'dir (şekil). Vibratör {tau} s'de kaç tam titreşim yapar?",
            "The speed of a continuous wave travelling on a string is {v} cm/s. In a photograph, the distance between the first and last of {n} successive crests is {d} cm (figure). How many complete oscillations does the vibrator that makes the wave perform in {tau} s?",
            "Die Geschwindigkeit einer fortlaufenden Welle auf einem Seil beträgt {v} cm/s. Auf einem Foto beträgt der Abstand zwischen dem ersten und dem letzten von {n} aufeinanderfolgenden Wellenbergen {d} cm (Abbildung). Wie viele volle Schwingungen führt der Vibrator, der die Welle erzeugt, in {tau} s aus?")),
          steps: X((w) => [
            w("{n} ardışık tepe arasında {=n-1} dalga boyu vardır: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Between {n} successive crests there are {=n-1} wavelengths: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm.", "Zwischen {n} aufeinanderfolgenden Wellenbergen liegen {=n-1} Wellenlängen: λ = d / ({n} − 1) = {d} / {=n-1} = {la} cm."),
            w("Frekans f = v / λ = {v} / {la} = {f} Hz.", "Frequency f = v / λ = {v} / {la} = {f} Hz.", "Frequenz f = v / λ = {v} / {la} = {f} Hz."),
            w("Titreşim sayısı N = f · τ = {f} · {tau} = {N}.", "Number of oscillations N = f · τ = {f} · {tau} = {N}.", "Anzahl der Schwingungen N = f · τ = {f} · {tau} = {N}."),
          ]),
        },
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

})();
