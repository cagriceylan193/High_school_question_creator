// FİZİK · elektrik akımı ve direnç (10. sınıf) — aile-23 (#30): 3 kolay kalıp.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile23.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // devre: dikdörtgen devre; üreteç altta, yük üstte (lamba / motor / direnç), ampermetre solda.
  //   o: {yuk: "lamba" | "motor" | "direnc", ust, ust2, alt, ek}
  function devre(f, o) {
    const s = f.svg(340, 196), x1 = 80, x2 = 260, yu = 50, ya = 150, xm = (x1 + x2) / 2;
    s.add(f.line(x1, yu, x1, ya), f.line(x2, yu, x2, ya), f.battery(x1, ya, x2, ya, ""));
    if (o.yuk === "lamba") s.add(f.line(x1, yu, xm - 14, yu), f.line(xm + 14, yu, x2, yu), f.ampul(xm, yu, 14));
    else if (o.yuk === "motor") s.add(f.line(x1, yu, xm - 15, yu), f.line(xm + 15, yu, x2, yu), f.olcuAleti(xm, yu, "M", { r: 15, cls: "b" }));
    else s.add(f.resistor(x1, yu, x2, yu, ""));
    s.add(f.rect(x1 - 14, 86, 28, 28, "bg"), f.ampermetre(x1, 100));
    if (o.ust) s.add(f.text(20, 16, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.ust2) s.add(f.text(320, 16, o.ust2, { a: "end", cls: "mut", halo: true }));
    if (o.alt) s.add(f.text(170, 186, o.alt, { cls: "b", halo: true }));
    if (o.ek) s.add(o.ek);
    return s;
  }

  // bulutKontur: dairelerin birleşiminin dış çizgisi (alt kenar yb'de düz), çokgen noktaları
  function bulutKontur(dl, yb) {
    const cx = dl.reduce((a, d) => a + d[0], 0) / dl.length, cy = yb - 14, p = [];
    for (let i = 0; i < 120; i++) {
      const t = (i / 120) * 2 * Math.PI, ux = Math.cos(t), uy = Math.sin(t);
      let r = 0;
      for (const [x, y, rr] of dl) {
        const bx = cx - x, by = cy - y, b = bx * ux + by * uy, c = bx * bx + by * by - rr * rr, D = b * b - c;
        if (D >= 0) r = Math.max(r, -b + Math.sqrt(D));
      }
      let px = cx + r * ux, py = cy + r * uy;
      if (py > yb) { py = yb; px = cx + ((yb - cy) / uy) * ux; }
      p.push([Math.round(px * 10) / 10, Math.round(py * 10) / 10]);
    }
    return p;
  }

  // ag: iki uçlu direnç ağı (K ve L uçları). o: {seri: [etiket], kollar: [[etiket, ...], ...], seri2: [etiket], lamba (kollarda ampul), ara (kol aralığı px), alt}
  function ag(f, o) {
    const ara = o.ara || 46, nk = (o.kollar || []).length, rw = 62;
    const enUzun = Math.max(0, ...(o.kollar || []).map((k) => k.length));
    const gen = 30 + 24 + (o.seri || []).length * rw + (nk ? 40 + enUzun * rw : 0) + (o.seri2 || []).length * rw + 24 + 30;
    const W = Math.max(340, gen), H = Math.max(110, Math.round(40 + (Math.max(1, nk) * ara) / 2 + (Math.max(0, nk - 1) * ara) / 2 + 56));
    const s = f.svg(W, H), ym = 30 + (Math.max(1, nk) * ara) / 2 + 10;
    let x = (W - gen) / 2 + 30;
    s.add(f.dot(x, ym, 3.5), f.text(x, ym - 14, "K", { cls: "b" }));
    s.add(f.line(x, ym, x + 24, ym)); x += 24;
    for (const et of o.seri || []) { s.add(f.resistor(x, ym, x + rw, ym, et)); x += rw; }
    if (nk) {
      const x0 = x, x1 = x0 + 40 + enUzun * rw, y0 = ym - ((nk - 1) * ara) / 2;
      s.add(f.line(x0, y0, x0, y0 + (nk - 1) * ara), f.line(x1, y0, x1, y0 + (nk - 1) * ara), f.dot(x0, ym, 3), f.dot(x1, ym, 3));
      o.kollar.forEach((kol, i) => {
        const y = y0 + i * ara, bas = x0 + 20 + ((enUzun - kol.length) * rw) / 2;
        s.add(f.line(x0, y, bas, y), f.line(bas + kol.length * rw, y, x1, y));
        kol.forEach((et, j) => {
          const a = bas + j * rw;
          if (o.lamba) s.add(f.line(a, y, a + rw / 2 - 12, y), f.line(a + rw / 2 + 12, y, a + rw, y), f.ampul(a + rw / 2, y, 12), et ? f.text(a + rw / 2, y - 20, et, { halo: true }) : "");
          else s.add(f.resistor(a, y, a + rw, y, et));
        });
      });
      x = x1;
    }
    for (const et of o.seri2 || []) { s.add(f.resistor(x, ym, x + rw, ym, et)); x += rw; }
    s.add(f.line(x, ym, x + 24, ym)); x += 24;
    s.add(f.dot(x, ym, 3.5), f.text(x, ym - 14, "L", { cls: "b" }));
    if (o.alt) s.add(f.text(W / 2, H - 10, o.alt, { cls: "b", halo: true }));
    return s;
  }

  // telSekil: tel parçaları dikdörtgen şeritler olarak (kalınlık ∝ kesit alanı).
  //   satirlar: [{x, w, k (kalınlık px), et (sağ yazı), sol (sol yazı), parca (eşit parçaya bölme sayısı), kat (yan yana kat sayısı)}]
  function telSekil(f, satirlar, alt) {
    const s = f.svg(340, 50 + satirlar.length * 56), y0 = 36;
    satirlar.forEach((r, i) => {
      const yc = y0 + i * 56, k = r.k || 6;
      if (r.sol) s.add(f.text(r.x - 8, yc, r.sol, { a: "end", cls: "b", halo: true }));
      if (r.parca) {
        const bos = 8, pw = (r.w - bos * (r.parca - 1)) / r.parca;
        for (let j = 0; j < r.parca; j++) s.add(f.rect(r.x + j * (pw + bos), yc - k / 2, pw, k, "obj", 2));
      } else if (r.kat) {
        const sp = k + 4, top = yc - ((r.kat - 1) * sp) / 2;
        for (let j = 0; j < r.kat; j++) s.add(f.rect(r.x, top + j * sp - k / 2, r.w, k, "obj", 2));
        s.add(f.line(r.x, top - k / 2, r.x, top + (r.kat - 1) * sp + k / 2, "ln thick"), f.line(r.x + r.w, top - k / 2, r.x + r.w, top + (r.kat - 1) * sp + k / 2, "ln thick"));
      } else s.add(f.rect(r.x, yc - k / 2, r.w, k, "obj", 2));
      if (r.et) s.add(f.text(r.x + r.w + 10, yc, r.et, { a: "start", halo: true }));
      if (r.ust) s.add(f.text(r.x + r.w / 2, yc - k / 2 - 12 - (r.kat ? ((r.kat - 1) * (k + 4)) / 2 : 0), r.ust, { cls: "mut", halo: true }));
    });
    if (alt) s.add(f.text(170, 50 + satirlar.length * 56 - 12, alt, { cls: "b", halo: true }));
    return s;
  }

  // ---------- Aile "elektrik-yuk-akim" (10 | elektrik | kolay): akım = birim zamanda geçen yük, q = I·t ----------
  QB.add({
    id: "fiz10-elektrik-yuk-akim-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
    aile: "elektrik-yuk-akim",
    unit: "C",
    scenarios: [
      { // k1 elektrikli scooter motoru: q = I·t
        vars: { I: { values: [4, 5, 6, 8, 10] }, t: { values: [2, 3, 5, 10] } },
        answer: "I * 60 * t", decimals: 0,
        distractors: ["I * t", "I * t / 60", "60 * t / I", "I * 3600 * t"],
        figure: (v, f) => devre(f, { yuk: "motor", ust: "I = " + f.n(v.I) + " A", ust2: "t = " + f.n(v.t) + " min", alt: "q = ?" }),
        text: X((w) => w("Elektrikli bir scooter düz yolda sabit hızla giderken motorundan {I} A sabit akım geçiyor. Scooter {t} dakika boyunca böyle giderse motordan geçen elektrik yükü kaç C olur?",
          "While an electric scooter rides at constant speed on a flat road, a steady current of {I} A flows through its motor. If it rides like this for {t} minutes, how much electric charge passes through the motor, in C?",
          "Ein E-Scooter fährt mit konstanter Geschwindigkeit auf ebener Straße; durch seinen Motor fließt ein konstanter Strom von {I} A. Wie viel elektrische Ladung fließt in {t} Minuten durch den Motor, in C?")),
        steps: X((w) => [
          w("Süreyi saniyeye çevir: t = {t}·60 = {=60*t} s.", "Convert the time to seconds: t = {t}·60 = {=60*t} s.", "Zeit in Sekunden: t = {t}·60 = {=60*t} s."),
          w("q = I·t = {I}·{=60*t} = {=60*I*t} C.", "q = I·t = {I}·{=60*t} = {=60*I*t} C.", "q = I·t = {I}·{=60*t} = {=60*I*t} C.")]),
      },
      { // k2 yıldırım: kısa sürede büyük yük, ortalama akım (kA)
        vars: { q: { values: [10, 15, 20, 25, 30] }, t: { values: [1, 2, 5] } },
        where: [E1("q / t")],
        answer: "q / t", decimals: 1, unit: "kA",
        distractors: ["q * t", "1000 * q / t", "q / (1000 * t)", "t / q"],
        figure: (v, f) => {
          const s = f.svg(340, 190);
          s.add(f.poly(bulutKontur([[120, 42, 22], [150, 32, 26], [184, 40, 22]], 62), "obj"),
            f.polyline([[156, 62], [140, 100], [162, 104], [138, 150], [154, 152], [140, 176]], "acc"), f.ground(40, 300, 176),
            f.text(230, 40, "q = " + f.n(v.q) + " C", { a: "start", halo: true }), f.text(230, 64, "Δt = " + f.n(v.t) + " ms", { a: "start", halo: true }),
            f.text(230, 120, FC(f, "ortalama I = ?", "average I = ?", "mittleres I = ?"), { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir yıldırım düşmesinde buluttan yere {q} C'luk yük {t} ms içinde aktarılıyor. Bu sürede yıldırımdaki ortalama akım kaç kA'dir? (1 ms = 0,001 s; 1 kA = 1000 A)",
          "In a lightning strike, {q} C of charge is transferred from the cloud to the ground within {t} ms. What is the average current of the lightning during this time, in kA? (1 ms = 0.001 s; 1 kA = 1000 A)",
          "Bei einem Blitzeinschlag werden {q} C Ladung in {t} ms von der Wolke zum Boden übertragen. Wie groß ist die mittlere Stromstärke des Blitzes in dieser Zeit, in kA? (1 ms = 0,001 s; 1 kA = 1000 A)")),
        steps: X((w) => [
          w("Ortalama akım: I = q / Δt = {q} / {=t/1000:3} = {=1000*q/t:0} A.", "Average current: I = q / Δt = {q} / {=t/1000:3} = {=1000*q/t:0} A.", "Mittlere Stromstärke: I = q / Δt = {q} / {=t/1000:3} = {=1000*q/t:0} A."),
          w("kA'e çevir: {=1000*q/t:0} / 1000 = {=q/t:1} kA.", "In kA: {=1000*q/t:0} / 1000 = {=q/t:1} kA.", "In kA: {=1000*q/t:0} / 1000 = {=q/t:1} kA.")]),
      },
      { // k3 farı açık unutulan otomobil: akünün verebileceği yükten süre (min)
        vars: { q: { values: [36, 72, 108] }, I: { values: [4, 5, 6, 8, 10, 12] } },
        where: [TAM("1000 * q / (60 * I)")],
        answer: "1000 * q / (60 * I)", decimals: 0, unit: "min",
        distractors: ["1000 * q / I", "q / I", "1000 * q / (3600 * I)", "60 * q / I"],
        figure: (v, f) => devre(f, { yuk: "lamba", ust: FC(f, "akü: ", "battery: ", "Akku: ") + f.n(v.q) + " kC", ust2: "I = " + f.n(v.I) + " A", alt: "t = ?" }),
        text: X((w) => w("Park hâlindeki bir otomobilin farları açık unutuluyor. Farlar aküden {I} A sabit akım çekiyor ve akü, boşalana kadar en fazla {q} kC yük verebiliyor. Akü kaç dakikada boşalır? (1 kC = 1000 C)",
          "The headlights of a parked car are left on. They draw a steady current of {I} A from the battery, and the battery can deliver at most {q} kC of charge before it runs flat. In how many minutes does the battery run flat? (1 kC = 1000 C)",
          "An einem geparkten Auto bleiben die Scheinwerfer an. Sie ziehen einen konstanten Strom von {I} A aus dem Akku, der bis zur Entladung höchstens {q} kC Ladung abgeben kann. Nach wie vielen Minuten ist der Akku leer? (1 kC = 1000 C)")),
        steps: X((w) => [
          w("t = q / I = {=1000*q} / {I} = {=1000*q/I:0} s.", "t = q / I = {=1000*q} / {I} = {=1000*q/I:0} s.", "t = q / I = {=1000*q} / {I} = {=1000*q/I:0} s."),
          w("Dakikaya çevir: {=1000*q/I:0} / 60 = {=1000*q/(60*I):0} min.", "In minutes: {=1000*q/I:0} / 60 = {=1000*q/(60*I):0} min.", "In Minuten: {=1000*q/I:0} / 60 = {=1000*q/(60*I):0} min.")]),
      },
      { // k4 akku matkap: iki düzeyli I–t grafiği, alan = yük
        vars: { I1: { values: [4, 6, 8] }, I2: { values: [2, 3, 5] }, t1: { values: [10, 20, 30] }, t2: { values: [20, 30, 40] } },
        where: ["I1 != I2", "t1 != t2"],
        answer: "I1 * t1 + I2 * t2", decimals: 0,
        distractors: ["(I1 + I2) * (t1 + t2)", "(I1 + I2) * (t1 + t2) / 2", "I1 * t2 + I2 * t1", "I1 * t1"],
        figure: (v, f) => {
          const s = f.svg(340, 200), T = v.t1 + v.t2, m = Math.max(v.I1, v.I2);
          s.add(f.graph({ x: 60, y: 40, w: 220, h: 120, xmax: T, ymax: m * 1.25, xticks: [v.t1, T], yticks: [v.I1, v.I2], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: "I (A)", pts: [[0, v.I1], [v.t1, v.I1], [v.t1, v.I2], [T, v.I2], [T, 0]] }));
          return s;
        },
        text: X((w) => w("Kablosuz bir matkabın motorundan geçen akımın zamana bağlı grafiği şekildeki gibidir: matkap önce sert bir duvarı, sonra yumuşak bir tahtayı deliyor. Grafikteki {=t1+t2} s boyunca motordan geçen toplam yük kaç C'dir?",
          "The graph shows the current through the motor of a cordless drill against time: the drill first bores into a hard wall, then into soft wood. How much total charge passes through the motor during the {=t1+t2} s shown, in C?",
          "Das Diagramm zeigt den Strom durch den Motor eines Akkubohrers über der Zeit: Er bohrt erst in eine harte Wand, dann in weiches Holz. Wie viel Ladung fließt in den gezeigten {=t1+t2} s insgesamt durch den Motor, in C?")),
        steps: X((w) => [
          w("I–t grafiğinin altındaki alan yüke eşittir.", "The area under the I–t graph equals the charge.", "Die Fläche unter dem I-t-Diagramm ist die Ladung."),
          w("q = {I1}·{t1} + {I2}·{t2} = {=I1*t1} + {=I2*t2} = {=I1*t1+I2*t2} C.", "q = {I1}·{t1} + {I2}·{t2} = {=I1*t1} + {=I2*t2} = {=I1*t1+I2*t2} C.", "q = {I1}·{t1} + {I2}·{t2} = {=I1*t1} + {=I2*t2} = {=I1*t1+I2*t2} C.")]),
      },
      { // k5 elektroliz: aynı gaz miktarı = aynı yük; akım artınca süre kısalır
        vars: { I1: { values: [2, 3, 4] }, t1: { values: [30, 40, 60] }, I2: { values: [5, 6, 8] } },
        where: [TAM("I1 * t1 / I2")],
        answer: "I1 * t1 / I2", decimals: 0, unit: "min",
        distractors: ["I2 * t1 / I1", "t1", "t1 * (I2 - I1) / I2", "I1 * I2 * t1 / 60"],
        figure: (v, f) => {
          const s = f.svg(340, 196);
          s.add(f.kapSivi(110, 70, 120, 110, 80, { kind: "beher", cls: "liq" }),
            f.rect(138, 60, 8, 90, "obj"), f.rect(194, 60, 8, 90, "obj"),
            f.polyline([[142, 60], [142, 30], [156, 30]]), f.polyline([[198, 60], [198, 30], [184, 30]]), f.battery(156, 30, 184, 30, ""),
            f.text(20, 70, FC(f, "1. deney", "test 1", "Versuch 1"), { a: "start", cls: "mut", halo: true }),
            f.text(20, 92, f.n(v.I1) + " A · " + f.n(v.t1) + " min", { a: "start", halo: true }),
            f.text(320, 70, FC(f, "2. deney", "test 2", "Versuch 2"), { a: "end", cls: "mut", halo: true }),
            f.text(320, 92, f.n(v.I2) + " A · t = ?", { a: "end", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir elektroliz deneyinde, bir tüpte belli bir miktar gaz toplamak için devreden {I1} A akımın {t1} dakika geçmesi gerekiyor. Toplanan gaz miktarı devreden geçen yükle orantılıdır. Akım {I2} A yapılırsa aynı miktar gaz kaç dakikada toplanır?",
          "In an electrolysis experiment, a current of {I1} A must flow for {t1} minutes to collect a certain amount of gas in a tube. The amount of gas collected is proportional to the charge that passes through the circuit. If the current is set to {I2} A, in how many minutes is the same amount of gas collected?",
          "Bei einem Elektrolyseversuch muss ein Strom von {I1} A {t1} Minuten lang fließen, um eine bestimmte Gasmenge in einem Rohr zu sammeln. Die Gasmenge ist proportional zur durchgeflossenen Ladung. In wie vielen Minuten wird dieselbe Gasmenge bei {I2} A gesammelt?")),
        steps: X((w) => [
          w("Aynı gaz için aynı yük gerekir: I₁·t₁ = I₂·t₂.", "The same gas needs the same charge: I₁·t₁ = I₂·t₂.", "Gleiche Gasmenge heißt gleiche Ladung: I₁·t₁ = I₂·t₂."),
          w("t₂ = {I1}·{t1} / {I2} = {=I1*t1/I2:0} min.", "t₂ = {I1}·{t1} / {I2} = {=I1*t1/I2:0} min.", "t₂ = {I1}·{t1} / {I2} = {=I1*t1/I2:0} min.")]),
      },
    ],
  });

  // ---------- Aile "elektrik-tel-direnc" (10 | elektrik | kolay): R = ρ·L / A ile telin direnci ----------
  QB.add({
    id: "fiz10-elektrik-tel-direnc-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
    aile: "elektrik-tel-direnc",
    unit: "Ω",
    scenarios: [
      { // k1 ısıtıcı teli eşit parçalara kesilir
        vars: { R: { values: [24, 36, 48, 60, 72, 120] }, n: { values: [2, 3, 4, 6] } },
        where: [E1("R / n")],
        answer: "R / n", decimals: 1,
        distractors: ["R * n", "R / (n * n)", "R", "R * n * n"],
        figure: (v, f) => telSekil(f, [{ x: 50, w: 220, sol: FC(f, "önce", "before", "vorher"), et: f.n(v.R) + " Ω" },
          { x: 50, w: 220, parca: v.n, sol: FC(f, "sonra", "after", "nachher"), et: FC(f, "biri ?", "one ?", "eines ?") }]),
        text: X((w) => w("Direnci {R} Ω olan bir ısıtıcı teli {n} eşit parçaya kesiliyor. Parçalardan birinin direnci kaç Ω'dur? (Telin kesiti her yerde aynıdır.)",
          "A heater wire with a resistance of {R} Ω is cut into {n} equal pieces. What is the resistance of one piece, in Ω? (The wire has the same cross-section everywhere.)",
          "Ein Heizdraht mit {R} Ω Widerstand wird in {n} gleich lange Stücke geschnitten. Wie groß ist der Widerstand eines Stücks, in Ω? (Der Draht hat überall denselben Querschnitt.)")),
        steps: X((w) => [
          w("Aynı madde ve aynı kesitte direnç boyla orantılıdır: R ∝ L.", "For the same material and cross-section, resistance is proportional to length: R ∝ L.", "Bei gleichem Material und Querschnitt gilt R ∝ L."),
          w("Her parçanın boyu L/{n} olduğundan direnci {R} / {n} = {=R/n:1} Ω.", "Each piece is L/{n} long, so its resistance is {R} / {n} = {=R/n:1} Ω.", "Jedes Stück ist L/{n} lang, also {R} / {n} = {=R/n:1} Ω.")]),
      },
      { // k2 aynı alaşımdan iki tel: boy a kat, kesit b kat
        vars: { R: { values: [6, 8, 12, 18, 24] }, a: { values: [2, 3, 4] }, b: { values: [2, 3, 4, 6] } },
        where: ["a != b", E1("R * a / b")],
        answer: "R * a / b", decimals: 1,
        distractors: ["R * b / a", "R * a * b", "R / (a * b)", "R * a"],
        figure: (v, f) => telSekil(f, [{ x: 70, w: 55, k: 5, sol: FC(f, "1. tel", "wire 1", "Draht 1"), et: "L, A: " + f.n(v.R) + " Ω" },
          { x: 70, w: 55 * v.a, k: Math.min(5 * v.b, 24), sol: FC(f, "2. tel", "wire 2", "Draht 2"), et: "?", ust: f.n(v.a) + "·L, " + f.n(v.b) + "·A" }]),
        text: X((w) => w("Bir tel fabrikasında aynı alaşımdan iki tel üretiliyor. Boyu L, kesit alanı A olan birinci telin direnci {R} Ω'dur. İkinci telin boyu {a}·L, kesit alanı ise {b}·A olduğuna göre ikinci telin direnci kaç Ω'dur?",
          "A wire factory makes two wires from the same alloy. The first wire, of length L and cross-sectional area A, has a resistance of {R} Ω. The second wire has length {a}·L and cross-sectional area {b}·A. What is the resistance of the second wire, in Ω?",
          "Eine Drahtfabrik stellt zwei Drähte aus derselben Legierung her. Der erste, mit Länge L und Querschnitt A, hat {R} Ω. Der zweite hat die Länge {a}·L und den Querschnitt {b}·A. Wie groß ist sein Widerstand, in Ω?")),
        steps: X((w) => [
          w("R = ρ·L / A; ρ aynı olduğundan R₂ / R₁ = ({a}·L / {b}·A) / (L / A) = {a} / {b}.", "R = ρ·L / A; with the same ρ, R₂ / R₁ = ({a}·L / {b}·A) / (L / A) = {a} / {b}.", "R = ρ·L / A; bei gleichem ρ gilt R₂ / R₁ = ({a}·L / {b}·A) / (L / A) = {a} / {b}."),
          w("R₂ = {R}·{a} / {b} = {=R*a/b:1} Ω.", "R₂ = {R}·{a} / {b} = {=R*a/b:1} Ω.", "R₂ = {R}·{a} / {b} = {=R*a/b:1} Ω.")]),
      },
      { // k3 tel katlanıp yan yana birleştirilir: boy L/n, kesit n·A
        vars: { R: { values: [16, 32, 48, 64, 80, 144] }, n: { values: [2, 3, 4] } },
        where: [E1("R / (n * n)")],
        answer: "R / (n * n)", decimals: 1,
        distractors: ["R / n", "R * n * n", "R * n", "R / (2 * n)"],
        figure: (v, f) => telSekil(f, [{ x: 50, w: 240, sol: FC(f, "önce", "before", "vorher"), et: f.n(v.R) + " Ω" },
          { x: 50, w: 240 / v.n, k: 4, kat: v.n, sol: FC(f, "sonra", "after", "nachher"), et: "?", ust: v.n + FC(f, " kat", " strands", " Lagen") }]),
        text: X((w) => w("Direnci {R} Ω olan düzgün bir tel, eşit uzunlukta {n} kat oluşturacak şekilde katlanıyor; katlar yan yana birleştirilerek tek bir kalın tel gibi kullanılıyor. Oluşan kalın telin uçları arasındaki direnç kaç Ω'dur?",
          "A uniform wire with a resistance of {R} Ω is folded into {n} strands of equal length; the strands are joined side by side and used as one thick wire. What is the resistance between the ends of this thick wire, in Ω?",
          "Ein gleichmäßiger Draht mit {R} Ω wird zu {n} gleich langen Lagen gefaltet; die Lagen werden nebeneinander verbunden und wie ein dicker Draht benutzt. Wie groß ist der Widerstand zwischen dessen Enden, in Ω?")),
        steps: X((w) => [
          w("Katlanınca boy L/{n} olur, kesit alanı {n}·A olur.", "After folding, the length is L/{n} and the cross-sectional area is {n}·A.", "Nach dem Falten: Länge L/{n}, Querschnitt {n}·A."),
          w("R' = ρ·(L/{n}) / ({n}·A) = R / {=n*n} = {R} / {=n*n} = {=R/(n*n):1} Ω.", "R' = ρ·(L/{n}) / ({n}·A) = R / {=n*n} = {R} / {=n*n} = {=R/(n*n):1} Ω.", "R' = ρ·(L/{n}) / ({n}·A) = R / {=n*n} = {R} / {=n*n} = {=R/(n*n):1} Ω.")]),
      },
      { // k4 tel çekme makinesinde uzatma: hacim sabit, boy n kat, kesit 1/n
        vars: { R: { values: [2, 3, 4, 5, 6, 8] }, n: { values: [2, 3, 4] } },
        answer: "R * n * n", decimals: 0,
        distractors: ["R * n", "R / n", "R / (n * n)", "R * n * n * n"],
        figure: (v, f) => telSekil(f, [{ x: 50, w: 55, k: 18, sol: FC(f, "önce", "before", "vorher"), et: "L: " + f.n(v.R) + " Ω" },
          { x: 50, w: 55 * v.n, k: Math.max(18 / v.n, 4), sol: FC(f, "sonra", "after", "nachher"), et: f.n(v.n) + "·L: ?" }]),
        text: X((w) => w("Direnci {R} Ω olan kısa ve kalın bir bakır çubuk, tel çekme makinesinden geçirilerek boyu {n} katına çıkarılıyor. Bu sırada bakırın hacmi değişmiyor. Elde edilen telin direnci kaç Ω'dur?",
          "A short, thick copper rod with a resistance of {R} Ω is pulled through a wire-drawing machine until its length is {n} times as long. The volume of the copper does not change. What is the resistance of the resulting wire, in Ω?",
          "Ein kurzer, dicker Kupferstab mit {R} Ω wird durch eine Drahtziehmaschine gezogen, bis er {n}-mal so lang ist. Das Volumen des Kupfers bleibt gleich. Wie groß ist der Widerstand des entstandenen Drahtes, in Ω?")),
        steps: X((w) => [
          w("Hacim sabit: boy {n} kat olunca kesit alanı 1/{n} katına iner.", "Constant volume: when the length becomes {n} times, the area becomes 1/{n}.", "Volumen konstant: {n}-fache Länge heißt Querschnitt 1/{n}."),
          w("R' = ρ·({n}·L) / (A/{n}) = {=n*n}·R = {=n*n}·{R} = {=R*n*n} Ω.", "R' = ρ·({n}·L) / (A/{n}) = {=n*n}·R = {=n*n}·{R} = {=R*n*n} Ω.", "R' = ρ·({n}·L) / (A/{n}) = {=n*n}·R = {=n*n}·{R} = {=R*n*n} Ω.")]),
      },
      { // k5 güneş paneli kablosu: R = ρ·L / A (A mm²)
        vars: { L: { values: [10, 20, 25, 30, 50] }, A: { values: [1, 2, 2.5, 4, 5] } },
        where: [E2("0.017 * L / A")],
        answer: "0.017 * L / A", decimals: 2,
        distractors: ["0.017 * A / L", "0.17 * L / A", "0.0017 * L / A", "0.017 * L * A"],
        figure: (v, f) => telSekil(f, [{ x: 40, w: 230, k: 10, et: "?", ust: "L = " + f.n(v.L) + " m, A = " + f.n(v.A) + " mm²" }],
          FC(f, "bakır: ρ = 1,7·10⁻⁸ Ω·m", "copper: ρ = 1.7·10⁻⁸ Ω·m", "Kupfer: ρ = 1,7·10⁻⁸ Ω·m")),
        text: X((w) => w("Çatıdaki bir güneş panelini aküye bağlayan bakır kablodaki tek bir telin boyu {L} m, kesit alanı {A} mm²'dir. Bakırın özdirenci 1,7·10⁻⁸ Ω·m olduğuna göre bu telin direnci kaç Ω'dur? (1 mm² = 10⁻⁶ m²)",
          "One wire in the copper cable that connects a rooftop solar panel to a battery is {L} m long and has a cross-sectional area of {A} mm². The resistivity of copper is 1.7·10⁻⁸ Ω·m. What is the resistance of this wire, in Ω? (1 mm² = 10⁻⁶ m²)",
          "Ein Draht im Kupferkabel, das ein Solarmodul auf dem Dach mit dem Akku verbindet, ist {L} m lang und hat {A} mm² Querschnitt. Der spezifische Widerstand von Kupfer ist 1,7·10⁻⁸ Ω·m. Wie groß ist der Widerstand dieses Drahtes, in Ω? (1 mm² = 10⁻⁶ m²)")),
        steps: X((w) => [
          w("A = {A}·10⁻⁶ m².", "A = {A}·10⁻⁶ m².", "A = {A}·10⁻⁶ m²."),
          w("R = ρ·L / A = 1,7·10⁻⁸·{L} / ({A}·10⁻⁶) = 0,017·{L} / {A} = {=0.017*L/A:2} Ω.", "R = ρ·L / A = 1.7·10⁻⁸·{L} / ({A}·10⁻⁶) = 0.017·{L} / {A} = {=0.017*L/A:2} Ω.", "R = ρ·L / A = 1,7·10⁻⁸·{L} / ({A}·10⁻⁶) = 0,017·{L} / {A} = {=0.017*L/A:2} Ω.")]),
      },
    ],
  });

  // ---------- Aile "elektrik-esdeger" (10 | elektrik | kolay): seri, paralel ve basit karma bağlamada eşdeğer direnç ----------
  const P1 = "pick(i, 3, 4, 6, 10, 12, 20)", P2 = "pick(i, 6, 12, 12, 15, 24, 30)";
  QB.add({
    id: "fiz10-elektrik-esdeger-kolay", subject: "fizik", topic: "elektrik", grade: 10, level: 1,
    aile: "elektrik-esdeger",
    unit: "Ω",
    scenarios: [
      { // k1 üç direnç seri
        vars: { R1: { values: [2, 3, 4, 5] }, R2: { values: [6, 8, 10] }, R3: { values: [10, 12, 15, 20] } },
        answer: "R1 + R2 + R3", decimals: 0,
        distractors: ["R1 + R2", "(R1 + R2 + R3) / 3", "R1 * R2 * R3 / (R1 * R2 + R2 * R3 + R1 * R3)", "R3 - R1 + R2 / 2"],
        figure: (v, f) => ag(f, { seri: [f.n(v.R1) + " Ω", f.n(v.R2) + " Ω", f.n(v.R3) + " Ω"], alt: "R (K–L) = ?" }),
        text: X((w) => w("Bir oyuncak robotun devre kartında {R1} Ω, {R2} Ω ve {R3} Ω'luk üç direnç şekildeki gibi K ve L noktaları arasına art arda (seri) bağlanmıştır. K ile L arasındaki eşdeğer direnç kaç Ω'dur?",
          "On the circuit board of a toy robot, three resistors of {R1} Ω, {R2} Ω and {R3} Ω are connected one after another (in series) between points K and L as shown. What is the equivalent resistance between K and L, in Ω?",
          "Auf der Platine eines Spielzeugroboters sind drei Widerstände von {R1} Ω, {R2} Ω und {R3} Ω wie gezeigt hintereinander (in Reihe) zwischen K und L geschaltet. Wie groß ist der Ersatzwiderstand zwischen K und L, in Ω?")),
        steps: X((w) => [
          w("Seri bağlamada dirençler toplanır.", "In series, resistances add.", "In Reihe addieren sich die Widerstände."),
          w("R = {R1} + {R2} + {R3} = {=R1+R2+R3} Ω.", "R = {R1} + {R2} + {R3} = {=R1+R2+R3} Ω.", "R = {R1} + {R2} + {R3} = {=R1+R2+R3} Ω.")]),
      },
      { // k2 avizedeki özdeş lambalar paralel
        vars: { R: { values: [60, 120, 180, 240, 360] }, n: { values: [2, 3, 4, 5] } },
        where: [E1("R / n")],
        answer: "R / n", decimals: 1,
        distractors: ["R * n", "R", "R / (n * n)", "R / (n + 1)"],
        figure: (v, f) => ag(f, { kollar: Array.from({ length: v.n }, () => [""]), lamba: true, ara: 38, alt: FC(f, "her lamba ", "each lamp ", "jede Lampe ") + f.n(v.R) + " Ω; R (K–L) = ?" }),
        text: X((w) => w("Bir avizede, her birinin direnci {R} Ω olan {n} özdeş lamba K ve L uçları arasına paralel bağlanmıştır. Avizenin K–L uçları arasındaki eşdeğer direnci kaç Ω'dur?",
          "In a chandelier, {n} identical lamps, each with a resistance of {R} Ω, are connected in parallel between terminals K and L. What is the equivalent resistance of the chandelier between K and L, in Ω?",
          "In einem Kronleuchter sind {n} gleiche Lampen mit je {R} Ω parallel zwischen K und L geschaltet. Wie groß ist der Ersatzwiderstand zwischen K und L, in Ω?")),
        steps: X((w) => [
          w("n özdeş direnç paralel bağlıysa eşdeğer direnç R / n olur.", "For n identical resistors in parallel, the equivalent is R / n.", "Bei n gleichen parallelen Widerständen ist der Ersatzwiderstand R / n."),
          w("R (eş) = {R} / {n} = {=R/n:1} Ω.", "R (eq) = {R} / {n} = {=R/n:1} Ω.", "R (ers) = {R} / {n} = {=R/n:1} Ω.")]),
      },
      { // k3 iki farklı direnç paralel
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, R1: P1, R2: P2 },
        answer: "R1 * R2 / (R1 + R2)", decimals: 0,
        distractors: ["R1 + R2", "(R1 + R2) / 2", "R2 - R1", "R1 * R2 / (R2 - R1)"],
        figure: (v, f) => ag(f, { kollar: [[f.n(v.R1) + " Ω"], [f.n(v.R2) + " Ω"]], alt: "R (K–L) = ?" }),
        text: X((w) => w("Şekildeki K ve L noktaları arasına {R1} Ω ve {R2} Ω'luk iki direnç paralel bağlanmıştır. K ile L arasındaki eşdeğer direnç kaç Ω'dur?",
          "Two resistors of {R1} Ω and {R2} Ω are connected in parallel between points K and L as shown. What is the equivalent resistance between K and L, in Ω?",
          "Zwischen K und L sind wie gezeigt zwei Widerstände von {R1} Ω und {R2} Ω parallel geschaltet. Wie groß ist der Ersatzwiderstand zwischen K und L, in Ω?")),
        steps: X((w) => [
          w("İki paralel direnç için R = R₁·R₂ / (R₁ + R₂).", "For two resistors in parallel, R = R₁·R₂ / (R₁ + R₂).", "Für zwei parallele Widerstände gilt R = R₁·R₂ / (R₁ + R₂)."),
          w("R = {R1}·{R2} / ({R1} + {R2}) = {=R1*R2} / {=R1+R2} = {=R1*R2/(R1+R2)} Ω.", "R = {R1}·{R2} / ({R1} + {R2}) = {=R1*R2} / {=R1+R2} = {=R1*R2/(R1+R2)} Ω.", "R = {R1}·{R2} / ({R1} + {R2}) = {=R1*R2} / {=R1+R2} = {=R1*R2/(R1+R2)} Ω.")]),
      },
      { // k4 bir direnç ile paralel ikilinin seri bağlanması
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, R1: { values: [2, 4, 5, 6, 8] }, R2: P1, R3: P2 },
        answer: "R1 + R2 * R3 / (R2 + R3)", decimals: 0,
        distractors: ["R1 + R2 + R3", "R2 * R3 / (R2 + R3)", "(R1 + R2) * R3 / (R1 + R2 + R3)", "R1 + (R2 + R3) / 2"],
        figure: (v, f) => ag(f, { seri: ["R₁ = " + f.n(v.R1) + " Ω"], kollar: [["R₂ = " + f.n(v.R2) + " Ω"], ["R₃ = " + f.n(v.R3) + " Ω"]], alt: "R (K–L) = ?" }),
        text: X((w) => w("Şekildeki devre parçasında R₁ = {R1} Ω'luk direnç, birbirine paralel bağlı R₂ = {R2} Ω ve R₃ = {R3} Ω'luk dirençlerle seri bağlanmıştır. K ile L arasındaki eşdeğer direnç kaç Ω'dur?",
          "In the circuit section shown, the resistor R₁ = {R1} Ω is in series with R₂ = {R2} Ω and R₃ = {R3} Ω, which are in parallel with each other. What is the equivalent resistance between K and L, in Ω?",
          "Im gezeigten Schaltungsteil liegt R₁ = {R1} Ω in Reihe mit den zueinander parallelen Widerständen R₂ = {R2} Ω und R₃ = {R3} Ω. Wie groß ist der Ersatzwiderstand zwischen K und L, in Ω?")),
        steps: X((w) => [
          w("Önce paralel kısım: {R2}·{R3} / ({R2} + {R3}) = {=R2*R3/(R2+R3)} Ω.", "First the parallel part: {R2}·{R3} / ({R2} + {R3}) = {=R2*R3/(R2+R3)} Ω.", "Zuerst der Parallelteil: {R2}·{R3} / ({R2} + {R3}) = {=R2*R3/(R2+R3)} Ω."),
          w("Sonra R₁ ile seri: {R1} + {=R2*R3/(R2+R3)} = {=R1+R2*R3/(R2+R3)} Ω.", "Then in series with R₁: {R1} + {=R2*R3/(R2+R3)} = {=R1+R2*R3/(R2+R3)} Ω.", "Dann in Reihe mit R₁: {R1} + {=R2*R3/(R2+R3)} = {=R1+R2*R3/(R2+R3)} Ω.")]),
      },
      { // k5 ışıklı tabela: m paralel sıra, her sırada k özdeş modül seri
        vars: { R: { values: [2, 4, 6, 10, 12] }, k: { values: [2, 3, 4] }, m: { values: [2, 3, 4] } },
        where: ["k != m", E1("k * R / m")],
        answer: "k * R / m", decimals: 1,
        distractors: ["m * R / k", "k * m * R", "R / (k * m)", "k * R"],
        figure: (v, f) => ag(f, { kollar: Array.from({ length: v.m }, () => Array.from({ length: v.k }, () => "")), ara: 40, alt: FC(f, "her modül ", "each module ", "jedes Modul ") + f.n(v.R) + " Ω; R (K–L) = ?" }),
        text: X((w) => w("Bir ışıklı tabelada, direnci {R} Ω olan özdeş LED modüllerinden {k} tanesi seri bağlanarak bir sıra oluşturuluyor. Bu sıralardan {m} tanesi K ve L uçları arasına paralel bağlanıyor. Tabelanın K–L arasındaki eşdeğer direnci kaç Ω'dur?",
          "In an illuminated sign, {k} identical LED modules, each of resistance {R} Ω, are connected in series to form a row. {m} such rows are connected in parallel between terminals K and L. What is the equivalent resistance of the sign between K and L, in Ω?",
          "In einer Leuchtreklame bilden je {k} gleiche LED-Module mit {R} Ω in Reihe eine Zeile. {m} solche Zeilen sind parallel zwischen K und L geschaltet. Wie groß ist der Ersatzwiderstand zwischen K und L, in Ω?")),
        steps: X((w) => [
          w("Bir sıranın direnci: {k}·{R} = {=k*R} Ω.", "Resistance of one row: {k}·{R} = {=k*R} Ω.", "Widerstand einer Zeile: {k}·{R} = {=k*R} Ω."),
          w("{m} özdeş sıra paralel: {=k*R} / {m} = {=k*R/m:1} Ω.", "{m} identical rows in parallel: {=k*R} / {m} = {=k*R/m:1} Ω.", "{m} gleiche Zeilen parallel: {=k*R} / {m} = {=k*R/m:1} Ω.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
