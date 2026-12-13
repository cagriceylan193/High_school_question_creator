// FİZİK · enerji (Maarif 10, kolay / doğrudan) — aile-37 (#63): bir andaki mekanik enerji (Ep + Ek),
// güç ve süreden aktarılan enerji, kinetik enerjinin kütle ve sürate göre değişimi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const yazilar = (s, f, x, y, arr, dy = 18) => arr.forEach((t, i) => s.add(f.text(x, y + i * dy, t, { a: "start", halo: true })));
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const vEt = (f, v) => "v = " + f.n(v) + " m/s";

  // ---------- 1) fiz10-enerji-mekanik-toplam-kolay: bir andaki mekanik enerji = mgh + ½mv² ----------
  const mekAdim = (hEt) => X((w) => [
    w("Potansiyel enerji E<sub>p</sub> = m·g·h = {m} · 10 · " + hEt + " = {=10*m*h:1} J; kinetik enerji E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:1} J.", "Potential energy E<sub>p</sub> = m·g·h = {m} · 10 · " + hEt + " = {=10*m*h:1} J; kinetic energy E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:1} J.", "Potenzielle Energie E<sub>pot</sub> = m·g·h = {m} · 10 · " + hEt + " = {=10*m*h:1} J; kinetische Energie E<sub>kin</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:1} J."),
    w("Mekanik enerji E = E<sub>p</sub> + E<sub>k</sub> = {=10*m*h+0.5*m*v*v:1} J.", "Mechanical energy E = E<sub>p</sub> + E<sub>k</sub> = {=10*m*h+0.5*m*v*v:1} J.", "Mechanische Energie E = E<sub>pot</sub> + E<sub>kin</sub> = {=10*m*h+0.5*m*v*v:1} J.")]);
  QB.add({
    id: "fiz10-enerji-mekanik-toplam-kolay", subject: "fizik", topic: "enerji", grade: 9, level: 1,
    aile: "enerji-mekanik-toplam", outcome: "FİZ.10.2.4", beceri: ["KB2.4"], celdiriciIsaret: true,
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 yatay uçan dron
        vars: { m: { values: [1.5, 2, 2.5] }, v: { values: [4, 6, 8, 10] }, h: { values: [20, 30, 40, 50] } },
        where: [isI("0.5 * m * v * v", 0)],
        answer: "10 * m * h + 0.5 * m * v * v", distractors: ["10 * m * h", "0.5 * m * v * v", "10 * m * h + m * v * v", "m * h + 0.5 * m * v * v"],
        figure: (v, f) => {
          const s = f.svg(340, 210), yb = 190, x = 110, y = yb - 140 * v.h / 50;
          s.add(f.zemin("cimen", 14, 326, yb), f.dron(x, y), f.arrow(x + 24, y, x + 70, y, "acc"), f.text(x + 47, y - 14, vEt(f, v.v), { halo: true }),
            f.dimV(x - 40, y + 4, yb, "h = " + f.n(v.h) + " m", true, true));
          yazilar(s, f, 220, 40, ["m = " + f.n(v.m) + " kg"]);
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir dron, yerden {h} m yükseklikte yatay doğrultuda {v} m/s süratle uçuyor. Dronun bu andaki mekanik enerjisi yere göre kaç J'dür? (g = 10 N/kg)",
          "A drone of mass {m} kg flies horizontally at a speed of {v} m/s, {h} m above the ground. What is the drone's mechanical energy at this moment relative to the ground, in J? (g = 10 N/kg)",
          "Eine Drohne der Masse {m} kg fliegt {h} m über dem Boden waagerecht mit {v} m/s. Wie groß ist ihre mechanische Energie in diesem Moment bezogen auf den Boden in J? (g = 10 N/kg)")),
        steps: mekAdim("{h}"),
      },
      { // k2 lunapark treni tepede
        unit: "kJ", decimals: 2,
        vars: { m: { values: [400, 500, 600] }, h: { values: [15, 20, 25, 30] }, v: { values: [2, 4, 5] } },
        answer: "(10 * m * h + 0.5 * m * v * v) / 1000", distractors: ["10 * m * h / 1000", "0.5 * m * v * v / 1000", "(10 * m * h + m * v * v) / 1000", "(m * h + 0.5 * m * v * v) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 210), yb = 190, top = yb - 140 * v.h / 30, xt = 160;
          s.add(f.path(`M14 ${yb} C80 ${yb} 110 ${top} ${xt} ${top} C210 ${top} 240 ${yb} 306 ${yb}`, "track"), f.ground(14, 326, yb));
          s.add(f.nesne("wagon", xt - 20, top - 24, 40, 24), f.arrow(xt + 26, top - 30, xt + 66, top - 30, "acc"), f.text(xt + 46, top - 44, vEt(f, v.v), { halo: true }),
            f.dimV(xt, top + 2, yb, "h = " + f.n(v.h) + " m", false, true));
          yazilar(s, f, 236, 186 - 140 * v.h / 30 < 70 ? 120 : 40, ["m = " + f.n(v.m) + " kg"]);
          return s;
        },
        text: X((w) => w("Yolcularıyla birlikte kütlesi {m} kg olan bir lunapark vagonu, yerden {h} m yükseklikteki bir tepenin en üst noktasından {v} m/s süratle geçiyor. Vagonun bu noktadaki mekanik enerjisi yere göre kaç kJ'dür? (g = 10 N/kg)",
          "A roller-coaster car with its passengers has a mass of {m} kg and passes over the top of a hill {h} m above the ground at {v} m/s. What is the car's mechanical energy at this point relative to the ground, in kJ? (g = 10 N/kg)",
          "Ein Achterbahnwagen hat mit den Fahrgästen die Masse {m} kg und fährt mit {v} m/s über die Spitze eines Hügels {h} m über dem Boden. Wie groß ist seine mechanische Energie an dieser Stelle bezogen auf den Boden in kJ? (g = 10 N/kg)")),
        steps: X((w) => [
          w("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>pot</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>kin</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J."),
          w("E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.")]),
      },
      { // k3 balkondan yukarı atılan top: yükseklik iki parçadan
        decimals: 1,
        vars: { m: { values: [0.4, 0.5, 0.6] }, h0: { values: [3, 4, 6] }, dh: { values: [1, 2] }, v: { values: [4, 6, 8] }, h: "h0 + dh" },
        answer: "10 * m * (h0 + dh) + 0.5 * m * v * v", distractors: ["10 * m * dh + 0.5 * m * v * v", "10 * m * (h0 + dh)", "0.5 * m * v * v", "10 * m * (h0 + dh) + m * v * v"],
        figure: (v, f) => {
          const s = f.svg(340, 210), yb = 196, k = 18, yB = yb - k * v.h0, yT = yB - k * v.dh, x = 120;
          s.add(f.ground(14, 326, yb), f.rect(20, yB, 70, yb - yB, "obj"), f.line(20, yB, 104, yB, "ln thick"), f.line(104, yB, 104, yB - 14));
          s.add(f.circle(x + 20, yT - 7, 7), f.arrow(x + 20, yT - 18, x + 20, yT - 56, "acc"), f.text(x + 28, yT - 42, vEt(f, v.v), { a: "start", halo: true }),
            f.dimV(x + 44, yB, yb, "h_0 = " + f.n(v.h0) + " m", false, true), f.dimV(x + 44, yT, yB, "Δh = " + f.n(v.dh) + " m", false, true));
          yazilar(s, f, 240, 30, ["m = " + f.n(v.m) + " kg"]);
          return s;
        },
        text: X((w) => w("Yerden h<sub>0</sub> = {h0} m yükseklikteki bir balkondan kütlesi {m} kg olan bir top düşey yukarı atılıyor. Top balkonun Δh = {dh} m üstündeyken sürati {v} m/s'dir. Topun bu andaki mekanik enerjisi yere göre kaç J'dür? (g = 10 N/kg)",
          "A ball of mass {m} kg is thrown vertically upward from a balcony h<sub>0</sub> = {h0} m above the ground. When the ball is Δh = {dh} m above the balcony, its speed is {v} m/s. What is the ball's mechanical energy at this moment relative to the ground, in J? (g = 10 N/kg)",
          "Von einem Balkon h<sub>0</sub> = {h0} m über dem Boden wird ein Ball der Masse {m} kg senkrecht nach oben geworfen. Wenn der Ball Δh = {dh} m über dem Balkon ist, beträgt seine Geschwindigkeit {v} m/s. Wie groß ist seine mechanische Energie in diesem Moment bezogen auf den Boden in J? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Yere göre yükseklik h = h<sub>0</sub> + Δh = {h0} + {dh} = {h} m.", "Height above the ground h = h<sub>0</sub> + Δh = {h0} + {dh} = {h} m.", "Höhe über dem Boden h = h<sub>0</sub> + Δh = {h0} + {dh} = {h} m."),
          w("E<sub>p</sub> = {m} · 10 · {h} = {=10*m*h:1} J, E<sub>k</sub> = ½ · {m} · {v}² = {=0.5*m*v*v:1} J ⇒ E = {=10*m*h+0.5*m*v*v:1} J.", "E<sub>p</sub> = {m} · 10 · {h} = {=10*m*h:1} J, E<sub>k</sub> = ½ · {m} · {v}² = {=0.5*m*v*v:1} J ⇒ E = {=10*m*h+0.5*m*v*v:1} J.", "E<sub>pot</sub> = {m} · 10 · {h} = {=10*m*h:1} J, E<sub>kin</sub> = ½ · {m} · {v}² = {=0.5*m*v*v:1} J ⇒ E = {=10*m*h+0.5*m*v*v:1} J.")]),
      },
      { // k4 kayak pistinde inen kayakçı: pistin alt ucuna göre
        unit: "kJ", decimals: 2,
        vars: { m: { values: [60, 70, 80] }, h: { values: [50, 80, 100] }, v: { values: [10, 15, 20] } },
        where: [isI("0.5 * m * v * v / 1000", 2)],
        answer: "(10 * m * h + 0.5 * m * v * v) / 1000", distractors: ["10 * m * h / 1000", "0.5 * m * v * v / 1000", "(10 * m * h + m * v * v) / 1000", "(m * h + 0.5 * m * v * v) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 216), yb = 190, x0 = 20, y0 = 20, x1 = 320, xs = x1 - (x1 - x0) * (v.h / 110) * 0.9, ys = yb - (yb - y0) * (v.h / 110) * 0.9, ang = Math.atan2(yb - y0, x1 - x0);
          const nx = Math.sin(ang) * 14, ny = -Math.cos(ang) * 14, ax = xs + 22 * Math.cos(ang) + nx, ay = ys + 22 * Math.sin(ang) + ny;
          s.add(f.poly([[x0, y0], [x1, yb], [x0, yb]], "obj"), f.line(x0, y0, x1, yb, "ln thick"), f.ground(14, 326, yb));
          s.add(f.kisi(xs, ys - 2, 40), f.arrow(ax, ay, ax + 44 * Math.cos(ang), ay + 44 * Math.sin(ang), "acc"), f.text(ax + 30, ay - 6, vEt(f, v.v), { a: "start", halo: true }),
            f.dimV(xs - 24, ys, yb, "h = " + f.n(v.h) + " m", true, true));
          s.add(f.text(320, 208, FC(f, "pistin alt ucu", "foot of the slope", "Fuß der Piste"), { a: "end", cls: "mut", halo: true }));
          yazilar(s, f, 200, 30, ["m = " + f.n(v.m) + " kg"]);
          return s;
        },
        text: X((w) => w("Ekipmanıyla birlikte kütlesi {m} kg olan bir kayakçı, karlı bir pistten aşağı kayıyor. Kayakçı, pistin alt ucundan {h} m yüksekteki bir noktadan {v} m/s süratle geçiyor. Kayakçının bu noktadaki mekanik enerjisi pistin alt ucuna göre kaç kJ'dür? (g = 10 N/kg)",
          "A skier with equipment has a mass of {m} kg and slides down a snowy slope. The skier passes a point {h} m above the foot of the slope at {v} m/s. What is the skier's mechanical energy at this point relative to the foot of the slope, in kJ? (g = 10 N/kg)",
          "Eine Skiläuferin hat mit Ausrüstung die Masse {m} kg und fährt eine verschneite Piste hinab. Sie passiert einen Punkt {h} m über dem Fuß der Piste mit {v} m/s. Wie groß ist ihre mechanische Energie an diesem Punkt bezogen auf den Fuß der Piste in kJ? (g = 10 N/kg)")),
        steps: X((w) => [
          w("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>pot</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>kin</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J."),
          w("E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:2} kJ.")]),
      },
      { // k5 teleferik kabini: alt istasyona göre
        unit: "kJ", decimals: 1,
        vars: { m: { values: [600, 800, 1000] }, h: { values: [150, 200, 300] }, v: { values: [4, 5, 6] } },
        answer: "(10 * m * h + 0.5 * m * v * v) / 1000", distractors: ["10 * m * h / 1000", "0.5 * m * v * v / 1000", "(10 * m * h + m * v * v) / 1000", "(m * h + 0.5 * m * v * v) / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 220), yb = 186, x0 = 30, x1 = 320, y1 = 24, t = v.h / 330, xc = x0 + (x1 - x0) * t, yc = yb - (yb - y1) * t, ang = Math.atan2(y1 - yb, x1 - x0);
          s.add(f.ground(14, 326, yb + 4), f.rect(x0 - 16, yb - 18, 32, 22, "obj", 2), f.rect(x1 - 16, y1 - 14, 22, 18, "obj", 2), f.line(x0, yb - 18, x1, y1 - 14, "ln"));
          s.add(f.line(xc, (yb - 18) + (xc - x0) * ((y1 - 14) - (yb - 18)) / (x1 - x0), xc, yc - 4), f.rect(xc - 16, yc - 4, 32, 26, "obj", 4), f.arrow(xc + 30, yc - 18 + 30 * Math.tan(ang) + 18, xc + 30 + 40 * Math.cos(ang), yc - 18 + 30 * Math.tan(ang) + 18 + 40 * Math.sin(ang), "acc"),
            f.text(xc + 46, yc + 22, vEt(f, v.v), { a: "start", halo: true }), f.dimV(xc - 30, yc + 22, yb, "h = " + f.n(v.h) + " m", true, true));
          s.add(f.text(x0 + 4, yb + 22, FC(f, "alt istasyon", "lower station", "Talstation"), { a: "start", cls: "mut", halo: true }));
          yazilar(s, f, 40, 30, ["m = " + f.n(v.m) + " kg"]);
          return s;
        },
        text: X((w) => w("Yolcularıyla birlikte kütlesi {m} kg olan bir teleferik kabini, alt istasyondan {h} m yüksekteyken {v} m/s sabit süratle yukarı doğru çıkıyor. Kabinin bu andaki mekanik enerjisi alt istasyona göre kaç kJ'dür? (g = 10 N/kg)",
          "A cable-car cabin with its passengers has a mass of {m} kg; {h} m above the lower station it is moving upward at a constant speed of {v} m/s. What is the cabin's mechanical energy at this moment relative to the lower station, in kJ? (g = 10 N/kg)",
          "Eine Seilbahnkabine hat mit den Fahrgästen die Masse {m} kg; {h} m über der Talstation fährt sie mit konstant {v} m/s nach oben. Wie groß ist ihre mechanische Energie in diesem Moment bezogen auf die Talstation in kJ? (g = 10 N/kg)")),
        steps: X((w) => [
          w("E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>p</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>k</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J.", "E<sub>pot</sub> = m·g·h = {m} · 10 · {h} = {=10*m*h:0} J; E<sub>kin</sub> = ½·m·v² = ½ · {m} · {v}² = {=0.5*m*v*v:0} J."),
          w("E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:1} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:1} kJ.", "E = {=10*m*h+0.5*m*v*v:0} J = {=(10*m*h+0.5*m*v*v)/1000:1} kJ.")]),
      },
    ],
  });

  // ---------- 2) fiz10-enerji-guc-sure-kolay: aktarılan enerji = güç × süre (birim dönüşümüyle) ----------
  const etiketler = (s, f, P, t) => yazilar(s, f, 220, 60, ["P = " + P, "t = " + t]);
  QB.add({
    id: "fiz10-enerji-guc-sure-kolay", subject: "fizik", topic: "enerji", grade: 9, level: 1,
    aile: "enerji-guc-sure", outcome: "FİZ.10.2.2", beceri: ["KB2.10"], celdiriciIsaret: true,
    unit: "kJ", decimals: 0,
    scenarios: [
      { // k1 elektrikli su ısıtıcısı (kettle), dakika → saniye
        vars: { P: { values: [1800, 2000, 2200] }, t: { values: [2, 3, 4] } },
        answer: "P * t * 60 / 1000", distractors: ["P * t / 1000", "P * t * 60", "P * t * 3.6", "P / (t * 60)"],
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 110, yb = 160;
          s.add(f.rect(cx - 50, yb, 100, 12, "obj", 3), f.poly([[cx - 36, yb], [cx + 36, yb], [cx + 28, yb - 86], [cx - 28, yb - 86]]),
            f.rect(cx - 18, yb - 94, 36, 8, "obj", 3), f.path(`M${cx + 30} ${yb - 70} C${cx + 64} ${yb - 70} ${cx + 64} ${yb - 16} ${cx + 34} ${yb - 16}`),
            f.path(`M${cx - 30} ${yb - 60} L${cx - 54} ${yb - 80} L${cx - 48} ${yb - 84} L${cx - 29} ${yb - 72}`), f.text(cx, yb + 26, FC(f, "su ısıtıcısı", "kettle", "Wasserkocher"), { cls: "mut", halo: true }));
          etiketler(s, f, f.n(v.P) + " W", f.n(v.t) + " min");
          return s;
        },
        text: X((w) => w("Gücü {P} W olan elektrikli bir su ısıtıcısı {t} dakika çalıştırılıyor. Bu sürede ısıtıcıya aktarılan elektrik enerjisi kaç kJ'dür?",
          "An electric kettle with a power of {P} W is switched on for {t} minutes. How much electrical energy is transferred to the kettle in this time, in kJ?",
          "Ein Wasserkocher mit einer Leistung von {P} W ist {t} Minuten eingeschaltet. Wie viel elektrische Energie wird in dieser Zeit an den Wasserkocher übertragen, in kJ?")),
        steps: X((w) => [
          w("Süreyi saniyeye çevir: t = {t} · 60 = {=t*60:0} s.", "Convert the time to seconds: t = {t} · 60 = {=t*60:0} s.", "Zeit in Sekunden: t = {t} · 60 = {=t*60:0} s."),
          w("E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.", "E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.", "E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.")]),
      },
      { // k2 LED ampul gece boyunca açık, Wh
        unit: "Wh", decimals: 0,
        vars: { P: { values: [6, 9, 12] }, t: { values: [5, 6, 8, 10] } },
        answer: "P * t", distractors: ["P * t * 60", "P * t * 3600", "P / t", "P * 24"],
        figure: (v, f) => {
          const s = f.svg(340, 190), cx = 110;
          s.add(f.line(cx, 10, cx, 40), f.rect(cx - 9, 40, 18, 18, "obj", 2), f.ampul(cx, 82, 24), f.text(cx, 132, "LED", { cls: "mut", halo: true }));
          etiketler(s, f, f.n(v.P) + " W", f.n(v.t) + " h");
          return s;
        },
        text: X((w) => w("Gücü {P} W olan bir LED ampul bir gece boyunca {t} saat açık kalıyor. Ampulün bu sürede harcadığı elektrik enerjisi kaç Wh'tir (watt-saat)?",
          "An LED bulb with a power of {P} W stays on for {t} hours during one night. How much electrical energy does the bulb use in this time, in Wh (watt-hours)?",
          "Eine LED-Lampe mit {P} W Leistung brennt in einer Nacht {t} Stunden lang. Wie viel elektrische Energie verbraucht sie in dieser Zeit, in Wh (Wattstunden)?")),
        steps: X((w) => [
          w("Güç watt, süre saat cinsinden verildiğinde P·t doğrudan watt-saat (Wh) verir.", "With the power in watts and the time in hours, P·t gives the energy directly in watt-hours (Wh).", "Mit der Leistung in Watt und der Zeit in Stunden ergibt P·t die Energie direkt in Wattstunden (Wh)."),
          w("E = P·t = {P} W · {t} h = {=P*t:0} Wh.", "E = P·t = {P} W · {t} h = {=P*t:0} Wh.", "E = P·t = {P} W · {t} h = {=P*t:0} Wh.")]),
      },
      { // k3 elektrikli otomobil ev şarj ünitesi, kWh
        unit: "kWh", decimals: 1,
        vars: { P: { values: [3.7, 7.4, 11] }, t: { values: [2, 3, 4, 5] } },
        answer: "P * t", distractors: ["P * t * 60", "P / t", "P * t * 1000", "P * t * 3600"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yb = 160;
          s.add(f.ground(14, 326, yb), f.car(30, yb, 120), f.rect(170, yb - 70, 26, 70, "obj", 4), f.rect(175, yb - 62, 16, 12, "thead", 2),
            f.path(`M170 ${yb - 40} C150 ${yb - 40} 150 ${yb - 22} 136 ${yb - 22}`));
          etiketler(s, f, f.n(v.P) + " kW", f.n(v.t) + " h");
          return s;
        },
        text: X((w) => w("Bir elektrikli otomobil, gücü {P} kW olan bir ev şarj ünitesine bağlanıyor ve {t} saat şarj ediliyor. Bu sürede şarj ünitesinin aktardığı enerji kaç kWh'tir?",
          "An electric car is connected to a home charger with a power of {P} kW and charged for {t} hours. How much energy does the charger transfer in this time, in kWh?",
          "Ein Elektroauto wird an eine Heimladestation mit {P} kW Leistung angeschlossen und {t} Stunden geladen. Wie viel Energie überträgt die Ladestation in dieser Zeit, in kWh?")),
        steps: X((w) => [
          w("Güç kilowatt, süre saat cinsinden olduğundan P·t kilowatt-saat (kWh) verir.", "The power is in kilowatts and the time in hours, so P·t is in kilowatt-hours (kWh).", "Die Leistung ist in Kilowatt, die Zeit in Stunden, also ergibt P·t Kilowattstunden (kWh)."),
          w("E = {P} kW · {t} h = {=P*t:1} kWh.", "E = {P} kW · {t} h = {=P*t:1} kWh.", "E = {P} kW · {t} h = {=P*t:1} kWh.")]),
      },
      { // k4 güneş paneli: W ve saat → kWh
        unit: "kWh", decimals: 2,
        vars: { P: { values: [250, 300, 400] }, t: { values: [4, 5, 6] } },
        answer: "P * t / 1000", distractors: ["P * t", "P * t / 100", "P * t * 3.6", "P * t / 60"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yb = 170;
          s.add(f.ground(14, 326, yb), f.poly([[40, yb - 40], [150, yb - 40], [180, yb - 110], [70, yb - 110]]));
          for (let i = 1; i < 4; i++) s.add(f.line(40 + i * 27.5, yb - 40, 70 + i * 27.5, yb - 110, "thin"));
          s.add(f.line(55, yb - 75, 165, yb - 75, "thin"), f.line(110, yb - 40, 110, yb), f.circle(40, 30, 14, "lamp"));
          etiketler(s, f, f.n(v.P) + " W", f.n(v.t) + " h");
          return s;
        },
        text: X((w) => w("Bir çatıdaki güneş paneli, güneşli bir günde ortalama {P} W güçle {t} saat boyunca elektrik üretiyor. Panelin bu sürede ürettiği elektrik enerjisi kaç kWh'tir?",
          "On a sunny day a solar panel on a roof produces electricity with an average power of {P} W for {t} hours. How much electrical energy does the panel produce in this time, in kWh?",
          "Ein Solarmodul auf einem Dach erzeugt an einem sonnigen Tag {t} Stunden lang Strom mit einer mittleren Leistung von {P} W. Wie viel elektrische Energie erzeugt es in dieser Zeit, in kWh?")),
        steps: X((w) => [
          w("E = P·t = {P} W · {t} h = {=P*t:0} Wh.", "E = P·t = {P} W · {t} h = {=P*t:0} Wh.", "E = P·t = {P} W · {t} h = {=P*t:0} Wh."),
          w("1 kWh = 1000 Wh ⇒ E = {=P*t:0} / 1000 = {=P*t/1000:2} kWh.", "1 kWh = 1000 Wh ⇒ E = {=P*t:0} / 1000 = {=P*t/1000:2} kWh.", "1 kWh = 1000 Wh ⇒ E = {=P*t:0} / 1000 = {=P*t/1000:2} kWh.")]),
      },
      { // k5 pedal çeviren bisikletçi: kas gücü, dakika → saniye
        vars: { P: { values: [120, 150, 200] }, t: { values: [15, 20, 30] } },
        answer: "P * t * 60 / 1000", distractors: ["P * t / 1000", "P * t * 60", "P * t", "P * t * 3.6"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yb = 160;
          s.add(f.zemin("beton", 14, 326, yb), f.simgeBuyuk("bike", 110, yb - 38, 2.6), f.circle(112, yb - 96, 8), f.line(110, yb - 88, 100, yb - 62), f.line(100, yb - 62, 110, yb - 44),
            f.line(108, yb - 82, 130, yb - 66));
          etiketler(s, f, f.n(v.P) + " W", f.n(v.t) + " min");
          return s;
        },
        text: X((w) => w("Bir bisikletçi, düz bir yolda {t} dakika boyunca pedallara ortalama {P} W güç aktarıyor. Bisikletçinin bu sürede pedallara aktardığı enerji kaç kJ'dür?",
          "A cyclist delivers an average power of {P} W to the pedals for {t} minutes on a flat road. How much energy does the cyclist deliver to the pedals in this time, in kJ?",
          "Eine Radfahrerin bringt auf einer ebenen Straße {t} Minuten lang im Mittel {P} W Leistung auf die Pedale. Wie viel Energie überträgt sie in dieser Zeit auf die Pedale, in kJ?")),
        steps: X((w) => [
          w("t = {t} min = {=t*60:0} s.", "t = {t} min = {=t*60:0} s.", "t = {t} min = {=t*60:0} s."),
          w("E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.", "E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.", "E = P·t = {P} · {=t*60:0} = {=P*t*60:0} J = {=P*t*60/1000:0} kJ.")]),
      },
    ],
  });

  // ---------- 3) fiz10-enerji-kinetik-oran-kolay: Ek = ½mv² — kütle ve süratle değişim ----------
  // iki şerit (üst: "önce"/1. cisim, alt: "sonra"/2. cisim); her şerit için ciz(s, yz) zemin y'si yz olan çizim
  const ikiSerit = (f, et1, et2, ciz1, ciz2) => {
    const s = f.svg(340, 210);
    s.add(f.ground(14, 326, 92), f.ground(14, 326, 192), f.dashed(6, 104, 334, 104),
      f.text(10, 18, et1, { a: "start", cls: "b", halo: true }), f.text(10, 122, et2, { a: "start", cls: "b", halo: true }));
    ciz1(s, 92); ciz2(s, 192);
    return s;
  };
  const hizOk = (s, f, x, yz, h, et) => s.add(f.arrow(x, yz - h - 12, x + 46, yz - h - 12, "acc"), f.text(x + 52, yz - h - 12, et, { a: "start", halo: true }));
  // bisiklet üstündeki çöp adam (k4): x sele hizası, yz şerit zemini; arka = arkadaki yolcu (kolu öndekinin beline)
  const surucu = (s, f, x, yz, arka) => { s.add(f.circle(x + 2, yz - 70, 6), f.line(x, yz - 64, x - 8, yz - 46), f.line(x - 8, yz - 46, x + 2, yz - 34),
    arka ? f.line(x - 3, yz - 58, x + 10, yz - 52) : f.line(x - 2, yz - 60, x + 16, yz - 48)); };
  const onceSonra = (f) => [FC(f, "Önce", "Before", "Vorher"), FC(f, "Sonra", "After", "Nachher")];
  // kaykay / scooter: tahta, tekerlekler, (scooter'da) gidon; üstünde sürücü
  const kaykay = (s, f, yz, scooter) => {
    s.add(f.line(70, yz - 12, 140, yz - 12, "ln thick"), f.circle(80, yz - 5, 5), f.circle(130, yz - 5, 5), f.kisi(102, yz - 12, 52, 1));
    if (scooter) s.add(f.line(138, yz - 12, 132, yz - 62, "ln thick"), f.line(124, yz - 62, 140, yz - 62, "ln thick"));
  };
  QB.add({
    id: "fiz10-enerji-kinetik-oran-kolay", subject: "fizik", topic: "enerji", grade: 9, level: 1,
    aile: "enerji-kinetik-oran", outcome: "FİZ.10.2.4", beceri: ["KB2.4"], celdiriciIsaret: true,
    unit: "kJ", decimals: 0,
    scenarios: [
      { // k1 hızlanan otomobil: sürat r katı
        vars: { E1: { values: [50, 60, 80] }, v1: { values: [30, 36, 40] }, r: { values: [2, 3] }, v2: "r * v1" },
        answer: "E1 * r * r", distractors: ["E1 * r", "E1 * (r * r - 1)", "E1 * r * r * r", "E1 / (r * r)"],
        figure: (v, f) => { const [a, b] = onceSonra(f); return ikiSerit(f, a, b,
          (s, yz) => { s.add(f.car(80, yz, 70)); hizOk(s, f, 160, yz, 14, f.n(v.v1) + " km/h"); s.add(f.text(326, 30, "E_k = " + f.n(v.E1) + " kJ", { a: "end", halo: true })); },
          (s, yz) => { s.add(f.car(80, yz, 70)); hizOk(s, f, 160, yz, 14, f.n(v.v2) + " km/h"); s.add(f.text(326, 134, "E_k = ?", { a: "end", halo: true })); }); },
        text: X((w) => w("Düz bir yolda {v1} km/h süratle giden bir otomobilin kinetik enerjisi {E1} kJ'dür. Otomobil hızlanarak süratini {v2} km/h'e çıkarıyor. Otomobilin yeni kinetik enerjisi kaç kJ olur? (Otomobilin kütlesi değişmiyor.)",
          "A car travelling on a straight road at {v1} km/h has a kinetic energy of {E1} kJ. The car speeds up to {v2} km/h. What is its new kinetic energy, in kJ? (The mass of the car does not change.)",
          "Ein Auto, das auf gerader Straße mit {v1} km/h fährt, hat die kinetische Energie {E1} kJ. Es beschleunigt auf {v2} km/h. Wie groß ist seine neue kinetische Energie in kJ? (Die Masse des Autos ändert sich nicht.)")),
        steps: X((w) => [
          w("E<sub>k</sub> = ½·m·v²: kütle aynı kalınca kinetik enerji süratin karesiyle orantılıdır. Sürat {v2} / {v1} = {r} katına çıkıyor.", "E<sub>k</sub> = ½·m·v²: with the same mass, kinetic energy is proportional to the square of the speed. The speed becomes {v2} / {v1} = {r} times larger.", "E<sub>kin</sub> = ½·m·v²: bei gleicher Masse ist die kinetische Energie proportional zum Quadrat der Geschwindigkeit. Die Geschwindigkeit wird {v2} / {v1} = {r}-mal so groß."),
          w("E<sub>k2</sub> = {E1} · {r}² = {=E1*r*r:0} kJ.", "E<sub>k2</sub> = {E1} · {r}² = {=E1*r*r:0} kJ.", "E<sub>kin,2</sub> = {E1} · {r}² = {=E1*r*r:0} kJ.")]),
      },
      { // k2 aynı süratle giden otomobil ve kamyon: kütle oranı
        vars: { E1: { values: [150, 200, 250] }, m1: { values: [1000, 1200, 1500] }, n: { values: [3, 4, 5, 6] }, M: "n * m1" },
        answer: "E1 * M / m1", distractors: ["E1 * (M / m1) * (M / m1)", "E1 * m1 / M", "E1", "E1 * (M - m1) / m1"],
        figure: (v, f) => ikiSerit(f, FC(f, "otomobil", "car", "Auto"), FC(f, "kamyon", "truck", "Lkw"),
          (s, yz) => { s.add(f.car(70, yz, 60)); hizOk(s, f, 150, yz, 14, FC(f, "v (aynı)", "v (same)", "v (gleich)")); s.add(f.text(326, 30, "m = " + f.n(v.m1) + " kg", { a: "end", halo: true }), f.text(326, 50, "E_k = " + f.n(v.E1) + " kJ", { a: "end", halo: true })); },
          (s, yz) => { s.add(f.rect(40, yz - 40, 76, 32, "obj", 2), f.rect(118, yz - 30, 26, 22, "obj", 3), f.circle(58, yz - 5, 5), f.circle(98, yz - 5, 5), f.circle(132, yz - 5, 5));
            hizOk(s, f, 160, yz, 30, FC(f, "v (aynı)", "v (same)", "v (gleich)")); s.add(f.text(326, 134, "M = " + f.n(v.M) + " kg", { a: "end", halo: true })); }),
        text: X((w) => w("Kütlesi {m1} kg olan bir otomobil ile kütlesi {M} kg olan bir kamyon, bir otoyolda aynı süratle gidiyor. Otomobilin kinetik enerjisi {E1} kJ olduğuna göre kamyonun kinetik enerjisi kaç kJ'dür?",
          "A car of mass {m1} kg and a truck of mass {M} kg travel along a motorway at the same speed. The car's kinetic energy is {E1} kJ. What is the truck's kinetic energy, in kJ?",
          "Ein Auto der Masse {m1} kg und ein Lkw der Masse {M} kg fahren auf der Autobahn gleich schnell. Die kinetische Energie des Autos beträgt {E1} kJ. Wie groß ist die kinetische Energie des Lkw in kJ?")),
        steps: X((w) => [
          w("Sürat aynıyken E<sub>k</sub> = ½·m·v² kütleyle doğru orantılıdır; kamyonun kütlesi {M} / {m1} = {n} katıdır.", "At equal speed E<sub>k</sub> = ½·m·v² is proportional to the mass; the truck's mass is {M} / {m1} = {n} times larger.", "Bei gleicher Geschwindigkeit ist E<sub>kin</sub> = ½·m·v² proportional zur Masse; die Masse des Lkw ist {M} / {m1} = {n}-mal so groß."),
          w("E<sub>kamyon</sub> = {n} · {E1} = {=n*E1:0} kJ.", "E<sub>truck</sub> = {n} · {E1} = {=n*E1:0} kJ.", "E<sub>Lkw</sub> = {n} · {E1} = {=n*E1:0} kJ.")]),
      },
      { // k3 yavaşlayan patenci: sürat r'de birine iniyor
        unit: "J", decimals: 0,
        vars: { m: { values: [40, 50, 60] }, v1: { values: [4, 6] }, r: { values: [2, 3] }, v2: "v1 / r", E1: "0.5 * m * v1 * v1" },
        where: [isI("v1 / r", 0), isI("E1 / (r * r)", 0)],
        answer: "E1 / (r * r)", distractors: ["E1 / r", "E1 * r * r", "E1 * (1 - 1 / (r * r))", "E1 / (r * r * r)"],
        figure: (v, f) => { const [a, b] = onceSonra(f); return ikiSerit(f, a, b,
          (s, yz) => { kaykay(s, f, yz, false); hizOk(s, f, 160, yz, 40, f.n(v.v1) + " m/s"); s.add(f.text(326, 30, "E_k = " + f.n(v.E1) + " J", { a: "end", halo: true })); },
          (s, yz) => { kaykay(s, f, yz, false); hizOk(s, f, 160, yz, 40, f.n(v.v2) + " m/s"); s.add(f.text(326, 134, "E_k = ?", { a: "end", halo: true })); }); },
        text: X((w) => w("Düz bir parkurda kaykayıyla {v1} m/s süratle giden bir gencin (kaykayla birlikte) kinetik enerjisi {E1} J'dür. Genç yavaşlayarak süratini {v2} m/s'ye düşürüyor. Yeni kinetik enerji kaç J olur?",
          "A teenager riding a skateboard on a flat track at {v1} m/s has (together with the board) a kinetic energy of {E1} J. The rider slows down to {v2} m/s. What is the new kinetic energy, in J?",
          "Ein Jugendlicher fährt auf einer ebenen Strecke mit {v1} m/s Skateboard und hat (samt Brett) die kinetische Energie {E1} J. Er bremst auf {v2} m/s ab. Wie groß ist die neue kinetische Energie in J?")),
        steps: X((w) => [
          w("Kütle aynı: E<sub>k</sub> süratin karesiyle orantılıdır. Sürat 1/{r} oranına iniyor ({v1} → {v2} m/s).", "Same mass: E<sub>k</sub> is proportional to the speed squared. The speed falls to one {if:r==2|half|third} ({v1} → {v2} m/s).", "Gleiche Masse: E<sub>kin</sub> ist proportional zum Quadrat der Geschwindigkeit. Die Geschwindigkeit sinkt auf ein {if:r==2|Halb|Drittel} ({v1} → {v2} m/s)."),
          w("E<sub>k2</sub> = {E1} / {r}² = {=E1/(r*r):0} J.", "E<sub>k2</sub> = {E1} / {r}² = {=E1/(r*r):0} J.", "E<sub>kin,2</sub> = {E1} / {r}² = {=E1/(r*r):0} J.")]),
      },
      { // k4 arkasına arkadaşı binen ve yavaşlayan bisikletçi: kütle ve sürat birlikte
        unit: "J", decimals: 0,
        vars: { m1: { values: [60, 80] }, k: { values: [1.5, 2] }, v1: { values: [4, 6, 8] }, m2: "k * m1", v2: "v1 / 2", E1: "0.5 * m1 * v1 * v1" },
        answer: "E1 * k / 4", distractors: ["E1 * k / 2", "E1 / 4", "E1 * k", "E1 * k * k / 4"],
        figure: (v, f) => { const [a, b] = onceSonra(f); return ikiSerit(f, a, b,
          (s, yz) => { s.add(f.simgeBuyuk("bike", 90, yz - 26, 2)); surucu(s, f, 92, yz); hizOk(s, f, 140, yz, 44, f.n(v.v1) + " m/s"); s.add(f.text(326, 30, "m = " + f.n(v.m1) + " kg", { a: "end", halo: true }), f.text(326, 50, "E_k = " + f.n(v.E1) + " J", { a: "end", halo: true })); },
          (s, yz) => { s.add(f.simgeBuyuk("bike", 90, yz - 26, 2)); surucu(s, f, 92, yz); surucu(s, f, 76, yz, true); hizOk(s, f, 140, yz, 44, f.n(v.v2) + " m/s"); s.add(f.text(326, 134, "m = " + f.n(v.m2) + " kg", { a: "end", halo: true }), f.text(326, 154, "E_k = ?", { a: "end", halo: true })); }); },
        text: X((w) => w("Bisikletiyle birlikte kütlesi {m1} kg olan bir bisikletçi {v1} m/s süratle giderken kinetik enerjisi {E1} J'dür. Bir arkadaşını arkasına alınca toplam kütle {m2} kg oluyor ve bisikletçi süratini {v2} m/s'ye düşürüyor. Bisikletin (yolcularıyla) yeni kinetik enerjisi kaç J'dür?",
          "A cyclist whose mass together with the bicycle is {m1} kg rides at {v1} m/s and has a kinetic energy of {E1} J. After a friend gets on the back, the total mass is {m2} kg and the cyclist slows to {v2} m/s. What is the new kinetic energy of the bicycle with its riders, in J?",
          "Ein Radfahrer hat zusammen mit dem Fahrrad die Masse {m1} kg, fährt mit {v1} m/s und hat die kinetische Energie {E1} J. Nachdem ein Freund hinten aufgestiegen ist, beträgt die Gesamtmasse {m2} kg und er fährt nur noch {v2} m/s. Wie groß ist die neue kinetische Energie des Fahrrads mit den Fahrern in J?")),
        steps: X((w) => [
          w("Kütle {m2} / {m1} = {k} katına çıkıyor (E<sub>k</sub> {k} katı), sürat yarıya iniyor (E<sub>k</sub> (1/2)² = 1/4 katı).", "The mass becomes {m2} / {m1} = {k} times larger (E<sub>k</sub> × {k}), the speed halves (E<sub>k</sub> × (1/2)² = 1/4).", "Die Masse wird {m2} / {m1} = {k}-mal so groß (E<sub>kin</sub> × {k}), die Geschwindigkeit halbiert sich (E<sub>kin</sub> × (1/2)² = 1/4)."),
          w("E<sub>k2</sub> = {E1} · {k} · 1/4 = {=E1*k/4:0} J.", "E<sub>k2</sub> = {E1} · {k} · 1/4 = {=E1*k/4:0} J.", "E<sub>kin,2</sub> = {E1} · {k} · 1/4 = {=E1*k/4:0} J.")]),
      },
      { // k5 elektrikli scooter: enerjinin n katına çıkması için gereken sürat
        unit: "m/s", decimals: 1,
        vars: { v1: { values: [2, 3, 4] }, n: { values: [4, 9] } },
        answer: "v1 * sqrt(n)", distractors: ["v1 * n", "v1 / sqrt(n)", "v1 * (n - 1)", "v1 + n"],
        figure: (v, f) => { const [a, b] = onceSonra(f); return ikiSerit(f, a, b,
          (s, yz) => { kaykay(s, f, yz, true); hizOk(s, f, 160, yz, 44, f.n(v.v1) + " m/s"); s.add(f.text(326, 30, "E_k", { a: "end", halo: true })); },
          (s, yz) => { kaykay(s, f, yz, true); hizOk(s, f, 160, yz, 44, "v = ?"); s.add(f.text(326, 134, f.n(v.n) + " · E_k", { a: "end", halo: true })); }); },
        text: X((w) => w("Elektrikli bir scooter ile sürücüsü {v1} m/s süratle giderken toplam kinetik enerjileri E<sub>k</sub>'dır. Kinetik enerjinin {n} katına çıkması için scooterın sürati kaç m/s olmalıdır? (Kütle değişmiyor.)",
          "An electric scooter with its rider moves at {v1} m/s and has a total kinetic energy E<sub>k</sub>. What must the scooter's speed be, in m/s, for the kinetic energy to become {n} times as large? (The mass does not change.)",
          "Ein E-Scooter mit Fahrerin fährt mit {v1} m/s und hat die gesamte kinetische Energie E<sub>kin</sub>. Wie groß muss die Geschwindigkeit in m/s sein, damit die kinetische Energie {n}-mal so groß wird? (Die Masse ändert sich nicht.)")),
        steps: X((w) => [
          w("E<sub>k</sub> = ½·m·v²; kütle aynıyken enerji {n} katına çıkıyorsa v² de {n} katına çıkar, v ise √{n} = {=sqrt(n):0} katına.", "E<sub>k</sub> = ½·m·v²; with the same mass, if the energy becomes {n} times larger, v² becomes {n} times larger and v becomes √{n} = {=sqrt(n):0} times larger.", "E<sub>kin</sub> = ½·m·v²; bei gleicher Masse wird bei {n}-facher Energie v² {n}-mal und v √{n} = {=sqrt(n):0}-mal so groß."),
          w("v<sub>2</sub> = {v1} · {=sqrt(n):0} = {=v1*sqrt(n):1} m/s.", "v<sub>2</sub> = {v1} · {=sqrt(n):0} = {=v1*sqrt(n):1} m/s.", "v<sub>2</sub> = {v1} · {=sqrt(n):0} = {=v1*sqrt(n):1} m/s.")]),
      },
    ],
  });
})();
