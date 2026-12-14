// FİZİK · momentum (12. sınıf) — kolay kalıplar (tools/iskelet.js ile açıldı, 2026-12-13; issue #50, aile34).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile34.js) yeniden hesaplar. g = 10 m/s² (metinde belirtilir).
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // where: cevap ve çeldiriciler d ondalıkta pozitif ve birbirinden farklı
  const ayri = (d, ans, ds) => {
    const K = 10 ** d, R = (e) => `round(${K} * (${e}))`, all = [ans, ...ds], w = all.map((e) => `${R(e)} > 0`);
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) w.push(`${R(all[i])} != ${R(all[j])}`);
    w.push(`abs(${K} * (${ans}) - floor(${K} * (${ans})) - 0.5) > 0.001`); // cevap yuvarlamada tam yarıya düşmesin
    return w;
  };
  // ifade d ondalıkta tam çıksın (yuvarlama yok)
  const tam = (e, d) => `abs(round(${10 ** d} * (${e})) - ${10 ** d} * (${e})) < 0.000001`;
  const yaz = (f, x, y, s, o = {}) => f.text(x, y, s, { halo: true, size: 11, ...o });
  const st2 = (a, b) => X((w) => [w(a[0], a[1], a[2]), w(b[0], b[1], b[2])]);
  // dönme yönü yayı + ok başı (saat yönü; merkez (cx, cy), yarıçap r, a0 → a1 derece)
  const donOk = (f, cx, cy, r, a0, a1) => {
    const R = Math.PI / 180, p = (a) => [cx + r * Math.cos(a * R), cy + r * Math.sin(a * R)], [x0, y0] = p(a0), [x1, y1] = p(a1);
    const tx = -Math.sin(a1 * R), ty = Math.cos(a1 * R), nx = -ty, ny = tx;
    return f.path(`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, "ln") +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], "head");
  };

  // ---------- fiz12-momentum-itme-kolay: itme = F·Δt = Δp; yön değişince Δp = m(v₁ + v₂) ----------
  { // aile momentum-itme
    const figs = {
      1: (v, f) => { // tenis topu duvardan geri sekiyor
        const s = f.svg(340, 160);
        s.add(f.duvar(300, 12, 150, 1), f.circle(60, 56, 9), f.path("M 53 50 Q 60 56 53 62", "thin"), f.arrow(74, 56, 200, 56),
          yaz(f, 137, 40, "v_1 = " + f.$("v1") + " m/s"), yaz(f, 60, 30, FC(f, "çarpmadan önce", "before impact", "vor dem Stoß"), { cls: "mut", size: 10 }),
          yaz(f, 60, 78, "m = 60 g"),
          f.circle(250, 112, 9), f.path("M 243 106 Q 250 112 243 118", "thin"), f.arrow(236, 112, 110, 112),
          yaz(f, 173, 128, "v_2 = " + f.$("v2") + " m/s"), yaz(f, 250, 90, FC(f, "sekmeden sonra", "after rebound", "nach dem Rückprall"), { cls: "mut", size: 10 }),
          yaz(f, 260, 148, FC(f, "temas: ", "contact: ", "Kontakt: ") + "Δt = " + f.$("dt") + " ms", { a: "end" }));
        return s;
      },
      2: (v, f) => { // kaleci topu tutup durduruyor
        const s = f.svg(340, 170), yb = 150, h = 72, hx = 270 - 0.35 * h, hy = yb - 0.68 * h;
        s.add(f.ground(20, 320, yb), f.kisi(270, yb, h, -1), f.circle(80, hy, 11), f.arrow(96, hy, hx - 14, hy),
          yaz(f, 150, hy - 16, "v = " + f.$("v") + " m/s"), yaz(f, 80, hy + 24, "m = 450 g"),
          yaz(f, 270, 62, FC(f, "kaleci", "goalkeeper", "Torwart"), { cls: "mut" }),
          yaz(f, 120, 34, FC(f, "durdurma süresi: ", "stopping time: ", "Abbremszeit: ") + "Δt = " + f.$("dt") + " s"));
        return s;
      },
      3: (v, f) => { // hava yastığı ve kemer sürücüyü durduruyor
        const s = f.svg(340, 170), yb = 132;
        s.add(f.ground(10, 300, yb), f.duvar(300, 40, yb, 1), f.rect(70, yb - 30, 190, 24, "obj", 4), f.poly([[110, yb - 30], [140, yb - 64], [220, yb - 64], [240, yb - 30]], "obj"),
          f.circle(105, yb - 4, 12), f.circle(225, yb - 4, 12), f.circle(172, yb - 52, 7), f.line(172, yb - 45, 166, yb - 26), f.circle(196, yb - 46, 11, "ghost"),
          f.arrow(90, 22, 190, 22), yaz(f, 140, 38, "v = " + f.$("v") + " m/s"),
          yaz(f, 196, yb - 72, FC(f, "hava yastığı", "airbag", "Airbag"), { cls: "mut", size: 10, a: "start" }),
          yaz(f, 85, 154, FC(f, "sürücü: ", "driver: ", "Fahrer: ") + f.$("M") + " kg", { a: "start" }), yaz(f, 290, 154, "Δt = " + f.$("dt") + " s", { a: "end" }));
        return s;
      },
      4: (v, f) => { // beyzbol sopası topu geri gönderiyor
        const s = f.svg(340, 170);
        s.add(f.poly([[262, 18], [272, 16], [286, 150], [272, 152]], "obj"), f.circle(279, 160, 5),
          f.circle(60, 56, 8), f.arrow(72, 56, 210, 56), yaz(f, 141, 40, "v_1 = " + f.$("v1") + " m/s"),
          yaz(f, 60, 30, FC(f, "vuruştan önce", "before the hit", "vor dem Schlag"), { cls: "mut", size: 10 }),
          f.circle(232, 112, 8), f.arrow(220, 112, 80, 112), yaz(f, 150, 128, "v_2 = " + f.$("v2") + " m/s"),
          yaz(f, 220, 92, FC(f, "vuruştan sonra", "after the hit", "nach dem Schlag"), { cls: "mut", size: 10, a: "end" }),
          yaz(f, 60, 78, "m = 150 g"), yaz(f, 250, 140, FC(f, "sopa", "bat", "Schläger"), { cls: "mut", a: "end" }));
        return s;
      },
      5: (v, f) => { // uzay aracının itici motoru
        const s = f.svg(340, 150), y = 70;
        s.add(f.rect(120, y - 22, 120, 44, "obj", 6), f.poly([[240, y - 22], [286, y], [240, y + 22]], "obj"), f.poly([[120, y - 12], [104, y - 18], [104, y + 18], [120, y + 12]], "obj"),
          f.poly([[104, y - 10], [70, y], [104, y + 10]], "ghost"), f.arrow(250, y + 42, 320, y + 42),
          yaz(f, 285, y + 58, "F = " + f.$("F") + " N"), yaz(f, 180, y, "M = " + f.$("M") + " kg"),
          yaz(f, 110, y + 46, FC(f, "itici", "thruster", "Triebwerk"), { cls: "mut" }), yaz(f, 180, 24, FC(f, "başta durgun; ", "initially at rest; ", "anfangs in Ruhe; ") + "Δt = " + f.$("dt") + " s"));
        return s;
      },
    };
    const k1a = "60 * (v1 + v2) / dt", k1d = ["60 * (v1 - v2) / dt", "60 * v1 / dt", "120 * v1 / dt", "60 * v2 / dt"];
    const k2a = "0.45 * v / dt", k2d = ["0.9 * v / dt", "0.45 * v", "0.45 * v * dt", "v / dt"];
    const k3a = "M * v / dt", k3d = ["M * v", "M * 10", "2 * M * v / dt", "M * v * dt"];
    const k4a = "0.15 * (v1 + v2)", k4d = ["0.15 * (v2 - v1)", "0.15 * v2", "0.15 * v1", "0.15 * (v2 * v2 - v1 * v1) / 2"];
    const k5a = "F * dt / M", k5d = ["F * dt", "F / M", "F * dt / (10 * M)", "F * dt * dt / (2 * M)"];
    QB.add({
      id: "fiz12-momentum-itme-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-itme", outcome: "FİZ.12.1.3", celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1 tenis topu duvardan geri sekiyor: Δp = m(v₁ + v₂), F = Δp/Δt
          vars: { v1: { values: [20, 24, 30] }, v2: { values: [12, 15, 18] }, dt: { values: [4, 5, 6] } },
          where: ["v2 < v1", tam(k1a, 0)].concat(ayri(0, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("60 g kütleli bir tenis topu, duvara dik doğrultuda {v1} m/s süratle çarpıyor ve aynı doğrultuda {v2} m/s süratle geri sekiyor. Top duvarla {dt} ms süre temas ettiğine göre, duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
            "A tennis ball of mass 60 g hits a wall perpendicularly at {v1} m/s and bounces straight back at {v2} m/s. The ball is in contact with the wall for {dt} ms. What is the magnitude of the average force exerted by the wall on the ball, in N?",
            "Ein Tennisball der Masse 60 g trifft senkrecht mit {v1} m/s auf eine Wand und prallt auf derselben Linie mit {v2} m/s zurück. Der Ball berührt die Wand {dt} ms lang. Wie groß ist der Betrag der mittleren Kraft, die die Wand auf den Ball ausübt, in N?")),
          steps: st2(["Geri sekme yönünü (+) alalım: ilk hız −{v1} m/s, son hız +{v2} m/s. Δp = m·(v<sub>son</sub> − v<sub>ilk</sub>) = 0,06 · ({v2} + {v1}) = {=0.06*(v1+v2):2} kg·m/s.",
            "Take the rebound direction as (+): initial velocity −{v1} m/s, final velocity +{v2} m/s. Δp = m·(v<sub>f</sub> − v<sub>i</sub>) = 0.06 · ({v2} + {v1}) = {=0.06*(v1+v2):2} kg·m/s.",
            "Rückprallrichtung (+): Anfangsgeschwindigkeit −{v1} m/s, Endgeschwindigkeit +{v2} m/s. Δp = m·(v<sub>E</sub> − v<sub>A</sub>) = 0,06 · ({v2} + {v1}) = {=0.06*(v1+v2):2} kg·m/s."],
            ["İtme = momentum değişimi: F<sub>ort</sub>·Δt = Δp ⇒ F<sub>ort</sub> = {=0.06*(v1+v2):2} / {=dt/1000:3} = {=60*(v1+v2)/dt:0} N.",
              "Impulse = change in momentum: F<sub>avg</sub>·Δt = Δp ⇒ F<sub>avg</sub> = {=0.06*(v1+v2):2} / {=dt/1000:3} = {=60*(v1+v2)/dt:0} N.",
              "Kraftstoß = Impulsänderung: F<sub>m</sub>·Δt = Δp ⇒ F<sub>m</sub> = {=0.06*(v1+v2):2} / {=dt/1000:3} = {=60*(v1+v2)/dt:0} N."]),
        },
        { // k2 kaleci topu tutup durduruyor: Δp = m·v (son hız 0)
          vars: { v: { values: [15, 20, 25] }, dt: { values: [0.05, 0.1, 0.15] } },
          where: ayri(1, k2a, k2d),
          answer: k2a, distractors: k2d, decimals: 1, figure: figs[2],
          text: X((w) => w("450 g kütleli bir futbol topu kaleciye doğru {v} m/s süratle geliyor. Kaleci topu yakalıyor ve {dt} s içinde tamamen durduruyor. Bu sürede kalecinin ellerinin topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
            "A football of mass 450 g flies towards the goalkeeper at {v} m/s. The goalkeeper catches the ball and brings it to a complete stop within {dt} s. What is the magnitude of the average force exerted by the goalkeeper's hands on the ball during this time, in N?",
            "Ein Fußball der Masse 450 g fliegt mit {v} m/s auf den Torwart zu. Der Torwart fängt den Ball und bringt ihn innerhalb von {dt} s vollständig zum Stillstand. Wie groß ist der Betrag der mittleren Kraft, die die Hände des Torwarts in dieser Zeit auf den Ball ausüben, in N?")),
          steps: st2(["Top durduğu için son momentum 0'dır: |Δp| = m·v − 0 = 0,45 · {v} = {=0.45*v:2} kg·m/s.",
            "Since the ball stops, its final momentum is 0: |Δp| = m·v − 0 = 0.45 · {v} = {=0.45*v:2} kg·m/s.",
            "Da der Ball zur Ruhe kommt, ist sein Endimpuls 0: |Δp| = m·v − 0 = 0,45 · {v} = {=0.45*v:2} kg·m/s."],
            ["F<sub>ort</sub> = |Δp| / Δt = {=0.45*v:2} / {dt} = {=0.45*v/dt:1} N.", "F<sub>avg</sub> = |Δp| / Δt = {=0.45*v:2} / {dt} = {=0.45*v/dt:1} N.", "F<sub>m</sub> = |Δp| / Δt = {=0.45*v:2} / {dt} = {=0.45*v/dt:1} N."]),
        },
        { // k3 kemer + hava yastığı sürücüyü durduruyor: Δt büyür, kuvvet küçülür
          vars: { M: { values: [60, 70, 80] }, v: { values: [10, 15, 20] }, dt: { values: [0.1, 0.15, 0.2] } },
          where: [tam(k3a, 0)].concat(ayri(0, k3a, k3d)),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("{v} m/s süratle giden bir otomobil sağlam bir duvara çarpıyor. Emniyet kemeri ve şişen hava yastığı, {M} kg kütleli sürücüyü {dt} s içinde durduruyor. Kemer ve hava yastığının sürücüye uyguladığı toplam ortalama kuvvetin büyüklüğü kaç N'dur?",
            "A car travelling at {v} m/s crashes into a solid wall. The seat belt and the inflating airbag stop the driver of mass {M} kg within {dt} s. What is the magnitude of the total average force exerted on the driver by the belt and the airbag, in N?",
            "Ein Auto, das mit {v} m/s fährt, prallt gegen eine feste Wand. Sicherheitsgurt und Airbag bringen den Fahrer der Masse {M} kg innerhalb von {dt} s zum Stillstand. Wie groß ist der Betrag der gesamten mittleren Kraft, die Gurt und Airbag auf den Fahrer ausüben, in N?")),
          steps: st2(["Sürücünün momentumu {M} · {v} = {=M*v:0} kg·m/s'den 0'a iner: |Δp| = {=M*v:0} kg·m/s.",
            "The driver's momentum drops from {M} · {v} = {=M*v:0} kg·m/s to 0: |Δp| = {=M*v:0} kg·m/s.",
            "Der Impuls des Fahrers sinkt von {M} · {v} = {=M*v:0} kg·m/s auf 0: |Δp| = {=M*v:0} kg·m/s."],
            ["F<sub>ort</sub> = |Δp| / Δt = {=M*v:0} / {dt} = {=M*v/dt:0} N. (Δt uzadıkça ortalama kuvvet küçülür; hava yastığının işlevi budur.)",
              "F<sub>avg</sub> = |Δp| / Δt = {=M*v:0} / {dt} = {=M*v/dt:0} N. (The longer Δt, the smaller the average force; this is what the airbag does.)",
              "F<sub>m</sub> = |Δp| / Δt = {=M*v:0} / {dt} = {=M*v/dt:0} N. (Je länger Δt, desto kleiner die mittlere Kraft; das ist die Aufgabe des Airbags.)"]),
        },
        { // k4 beyzbol sopası topu geri gönderiyor: itme sorulur (N·s)
          vars: { v1: { values: [30, 35, 40] }, v2: { values: [40, 45, 50] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, unit: "N·s", decimals: 2, figure: figs[4],
          text: X((w) => w("150 g kütleli bir beyzbol topu vurucuya doğru {v1} m/s süratle geliyor. Sopa topa vurunca top aynı doğrultuda ters yöne {v2} m/s süratle gidiyor. Sopanın topa uyguladığı itmenin büyüklüğü kaç N·s'dir?",
            "A baseball of mass 150 g approaches the batter at {v1} m/s. After the bat hits it, the ball moves back along the same line in the opposite direction at {v2} m/s. What is the magnitude of the impulse exerted by the bat on the ball, in N·s?",
            "Ein Baseball der Masse 150 g fliegt mit {v1} m/s auf den Schlagmann zu. Nach dem Schlag fliegt der Ball auf derselben Linie in die Gegenrichtung mit {v2} m/s. Wie groß ist der Betrag des Kraftstoßes, den der Schläger auf den Ball ausübt, in N·s?")),
          steps: st2(["Topun gidiş yönünü (+) alalım: ilk hız −{v1} m/s, son hız +{v2} m/s; hız değişimi {v2} − (−{v1}) = {=v1+v2:0} m/s.",
            "Take the ball's outgoing direction as (+): initial velocity −{v1} m/s, final velocity +{v2} m/s; change in velocity {v2} − (−{v1}) = {=v1+v2:0} m/s.",
            "Abflugrichtung des Balls (+): Anfangsgeschwindigkeit −{v1} m/s, Endgeschwindigkeit +{v2} m/s; Geschwindigkeitsänderung {v2} − (−{v1}) = {=v1+v2:0} m/s."],
            ["İtme = Δp = m·Δv = 0,15 · {=v1+v2:0} = {=0.15*(v1+v2):2} N·s.", "Impulse = Δp = m·Δv = 0.15 · {=v1+v2:0} = {=0.15*(v1+v2):2} N·s.", "Kraftstoß = Δp = m·Δv = 0,15 · {=v1+v2:0} = {=0.15*(v1+v2):2} N·s."]),
        },
        { // k5 uzay aracı: itme → hız değişimi (Δv = F·Δt / M)
          vars: { M: { values: [400, 500, 800] }, F: { values: [200, 400, 500] }, dt: { values: [10, 20, 30] } },
          where: ayri(2, k5a, k5d),
          answer: k5a, distractors: k5d, unit: "m/s", decimals: 2, figure: figs[5],
          text: X((w) => w("Uzayda durgun hâldeki {M} kg kütleli bir uzay aracının itici motoru, araca {dt} s boyunca {F} N büyüklüğünde sabit bir kuvvet uyguluyor. Bu sürenin sonunda aracın sürati kaç m/s olur? (Yakıt kütlesindeki azalmayı ihmal edin.)",
            "The thruster of a spacecraft of mass {M} kg, initially at rest in space, exerts a constant force of {F} N on the craft for {dt} s. What is the speed of the craft at the end of this time, in m/s? (Neglect the decrease in fuel mass.)",
            "Das Triebwerk einer im Weltraum ruhenden Raumsonde der Masse {M} kg übt {dt} s lang eine konstante Kraft von {F} N auf die Sonde aus. Wie groß ist die Geschwindigkeit der Sonde am Ende dieser Zeit, in m/s? (Die Abnahme der Treibstoffmasse vernachlässigen.)")),
          steps: st2(["İtme: F·Δt = {F} · {dt} = {=F*dt:0} N·s; bu, aracın momentum değişimine eşittir.", "Impulse: F·Δt = {F} · {dt} = {=F*dt:0} N·s; this equals the change in the craft's momentum.", "Kraftstoß: F·Δt = {F} · {dt} = {=F*dt:0} N·s; er ist gleich der Impulsänderung der Sonde."],
            ["M·(v − 0) = F·Δt ⇒ v = {=F*dt:0} / {M} = {=F*dt/M:2} m/s.", "M·(v − 0) = F·Δt ⇒ v = {=F*dt:0} / {M} = {=F*dt/M:2} m/s.", "M·(v − 0) = F·Δt ⇒ v = {=F*dt:0} / {M} = {=F*dt/M:2} m/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-eylemsizlik-momenti-kolay: noktasal kütleler için I = Σ m·r² ----------
  { // aile momentum-eylemsizlik-momenti
    const eksenNokta = (f, x, y, et) => f.circle(x, y, 5, "obj") + f.dot(x, y, 2) + (et ? yaz(f, x, y + 16, et, { cls: "mut", size: 10 }) : "");
    const figs = {
      1: (v, f) => { // hafif çubuk, uçlarda iki kütle, eksen ortada (üstten görünüş); 120 px/m
        const s = f.svg(340, 160), L = 150 * v.L, cx = 170, y = 56, x1 = cx - L / 2, x2 = cx + L / 2;
        s.add(f.line(x1, y, x2, y, "ln thick"), f.circle(x1, y, 7 + 2 * v.m1), f.circle(x2, y, 7 + 2 * v.m2), yaz(f, x1, y - 30, "m_1 = " + f.$("m1") + " kg"), yaz(f, x2, y - 30, "m_2 = " + f.$("m2") + " kg"),
          eksenNokta(f, cx, y), donOk(f, cx, y, 22, 30, 150), f.dimH(x1, x2, y + 52, "L = " + f.$("L") + " m", true),
          yaz(f, 170, 146, FC(f, "eksen: çubuğun orta noktası", "axis: midpoint of the rod", "Achse: Stabmitte"), { cls: "mut", size: 10 }));
        return s;
      },
      2: (v, f) => { // otopark bariyeri: kol menteşede döner, ortada levha, uçta lamba; 80 px/m
        const s = f.svg(340, 170), L = 80 * v.L, x0 = 40, y = 70, xm = x0 + L / 2, xe = x0 + L;
        s.add(f.rect(28, y - 6, 24, 96, "obj", 3), f.ground(10, 330, y + 90), f.line(x0, y, xe, y, "ln thick"), eksenNokta(f, x0, y),
          f.rect(xm - 18, y - 30, 36, 24, "obj", 3), f.circle(xe, y - 10, 8, "lamp"), f.line(xe, y - 2, xe, y),
          yaz(f, xm, y - 42, FC(f, "levha ", "sign ", "Schild ") + f.$("m2") + " kg"), yaz(f, xe, y - 30, FC(f, "lamba ", "lamp ", "Lampe ") + f.$("m1") + " kg", { a: xe > 260 ? "end" : "middle" }),
          f.dimH(x0, xe, y + 26, "L = " + f.$("L") + " m", true),
          yaz(f, 66, y + 80, FC(f, "eksen: menteşe", "axis: hinge", "Achse: Scharnier"), { cls: "mut", size: 10, a: "start" }));
        return s;
      },
      3: (v, f) => { // atlıkarınca (üstten): iki çocuk farklı yarıçaplarda; 30 px/m
        const s = f.svg(340, 200), cx = 140, cy = 100, R = 30 * 2.5, k = 30;
        s.add(f.circle(cx, cy, R, "obj"), eksenNokta(f, cx, cy), donOk(f, cx, cy, R + 10, 200, 260),
          f.circle(cx + k * v.r1, cy, 8), f.circle(cx - k * v.r2 * 0.6, cy - k * v.r2 * 0.8, 8),
          f.dashed(cx, cy, cx + k * v.r1, cy), f.dashed(cx, cy, cx - k * v.r2 * 0.6, cy - k * v.r2 * 0.8),
          yaz(f, cx + k * v.r1 / 2, cy + 14, "r_1"), yaz(f, cx - k * v.r2 * 0.3 - 12, cy - k * v.r2 * 0.4 - 2, "r_2"),
          yaz(f, 232, 40, "I_p = " + f.$("Ip") + " kg·m²", { a: "start" }),
          yaz(f, 232, 70, "m_1 = " + f.$("m1") + " kg", { a: "start" }), yaz(f, 232, 88, "r_1 = " + f.$("r1") + " m", { a: "start" }),
          yaz(f, 232, 118, "m_2 = " + f.$("m2") + " kg", { a: "start" }), yaz(f, 232, 136, "r_2 = " + f.$("r2") + " m", { a: "start" }));
        return s;
      },
      4: (v, f) => { // kare tel çerçeve, köşelerde dört küre, eksen merkezden dik; 150 px/m
        const s = f.svg(340, 190), a = 150 * v.a, cx = 150, cy = 92, h = a / 2;
        s.add(f.rect(cx - h, cy - h, a, a, "thin"), ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => f.circle(cx + i * h, cy + j * h, 8)),
          f.line(cx - h, cy - h, cx + h, cy + h, "dash"), f.line(cx + h, cy - h, cx - h, cy + h, "dash"), eksenNokta(f, cx, cy),
          f.dimH(cx - h, cx + h, cy + h + 20, "a = " + f.$("a") + " m", true), yaz(f, cx + h + 16, cy - h, FC(f, "her küre ", "each sphere ", "jede Kugel ") + f.$("m") + " kg", { a: "start" }),
          yaz(f, cx + h + 16, cy + 6, FC(f, "eksen: merkezden,", "axis: through centre,", "Achse: durch Mitte,"), { a: "start", cls: "mut", size: 10 }),
          yaz(f, cx + h + 16, cy + 20, FC(f, "çerçeveye dik", "perpendicular to frame", "senkrecht zum Rahmen"), { a: "start", cls: "mut", size: 10 }));
        return s;
      },
      5: (v, f) => { // döner tabela: düşey direk sol kenar boyunca, köşelerde dört lamba; 90 px/m
        const s = f.svg(340, 200), b = 90 * v.b, a = 90 * v.a, x0 = 70, y0 = 30;
        s.add(f.line(x0, 10, x0, 190, "ln thick"), f.ground(x0 - 30, x0 + 30, 190), f.rect(x0, y0, b, a, "thin"),
          ...[[0, 0], [b, 0], [b, a], [0, a]].map(([i, j]) => f.circle(x0 + i, y0 + j, 7, "lamp")), donOk(f, x0, 176, 18, 210, 330),
          f.dimH(x0, x0 + b, y0 + a + 22, "b = " + f.$("b") + " m", true), f.dimV(x0 + b + 22, y0, y0 + a, "a = " + f.$("a") + " m"),
          yaz(f, x0 + 10, 12, FC(f, "direk = dönme ekseni", "pole = rotation axis", "Mast = Drehachse"), { a: "start", cls: "mut", size: 10 }),
          yaz(f, x0 + b / 2, y0 + a / 2, FC(f, "her lamba ", "each lamp ", "jede Lampe ") + f.$("m") + " kg"));
        return s;
      },
    };
    const k1a = "(m1 + m2) * L * L / 4", k1d = ["(m1 + m2) * L * L", "(m1 + m2) * L / 2", "(m1 + m2) * L * L / 12", "(m1 + m2) * L * L / 2"];
    const k2a = "m1 * L * L + m2 * L * L / 4", k2d = ["(m1 + m2) * L * L", "m1 * L * L + m2 * L / 2", "(m1 + m2) * L * L / 4", "m1 * L * L"];
    const k3a = "Ip + m1 * r1 * r1 + m2 * r2 * r2", k3d = ["m1 * r1 * r1 + m2 * r2 * r2", "Ip + m1 * r1 + m2 * r2", "Ip + (m1 + m2) * r1 * r1", "Ip + (m1 * r1 * r1 + m2 * r2 * r2) / 2"];
    const k4a = "2 * m * a * a", k4d = ["4 * m * a * a", "m * a * a", "8 * m * a * a", "2.83 * m * a"];
    const k5a = "2 * m * b * b", k5d = ["4 * m * b * b", "2 * m * (a * a + b * b)", "2 * m * b", "2 * m * a * a"];
    const adim1 = (tr, en, de) => [tr, en, de];
    QB.add({
      id: "fiz12-momentum-eylemsizlik-momenti-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-eylemsizlik-momenti", outcome: "FİZ.12.1.5", celdiriciIsaret: true,
      unit: "kg·m²", decimals: 2,
      scenarios: [
        { // k1 hafif çubuk, eksen ortada
          vars: { m1: { values: [1, 2, 3] }, m2: { values: [2, 4, 5] }, L: { values: [0.8, 1, 1.2, 1.6] } },
          where: ["m1 != m2"].concat(ayri(2, k1a, k1d)),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir deney düzeneğinde, {L} m uzunluğundaki hafif bir çubuğun bir ucuna {m1} kg, öbür ucuna {m2} kg kütleli küçük cisimler sabitlenmiştir. Düzenek, çubuğun orta noktasından geçen ve çubuğa dik olan eksen etrafında dönebiliyor. Düzeneğin bu eksene göre eylemsizlik momenti kaç kg·m²'dir? (Cisimleri noktasal kabul edin.)",
            "In an experimental set-up, small objects of mass {m1} kg and {m2} kg are fixed to the two ends of a light rod {L} m long. The set-up can rotate about an axis through the midpoint of the rod, perpendicular to it. What is the moment of inertia of the set-up about this axis, in kg·m²? (Treat the objects as point masses.)",
            "In einem Versuchsaufbau sind an den beiden Enden eines leichten, {L} m langen Stabs kleine Körper der Masse {m1} kg und {m2} kg befestigt. Der Aufbau kann sich um eine Achse durch die Stabmitte senkrecht zum Stab drehen. Wie groß ist das Trägheitsmoment des Aufbaus bezüglich dieser Achse, in kg·m²? (Körper als Punktmassen betrachten.)")),
          steps: st2(adim1("Her iki cisim eksenden r = L/2 = {=L/2:2} m uzaktadır; çubuk hafif olduğundan katkısı yoktur.", "Both objects are r = L/2 = {=L/2:2} m from the axis; the light rod contributes nothing.", "Beide Körper sind r = L/2 = {=L/2:2} m von der Achse entfernt; der leichte Stab trägt nichts bei."),
            ["I = m<sub>1</sub>·r² + m<sub>2</sub>·r² = ({m1} + {m2}) · {=L/2:2}² = {=(m1+m2)*L*L/4:2} kg·m².", "I = m<sub>1</sub>·r² + m<sub>2</sub>·r² = ({m1} + {m2}) · {=L/2:2}² = {=(m1+m2)*L*L/4:2} kg·m².", "I = m<sub>1</sub>·r² + m<sub>2</sub>·r² = ({m1} + {m2}) · {=L/2:2}² = {=(m1+m2)*L*L/4:2} kg·m²."]),
        },
        { // k2 otopark bariyeri: eksen bir uçta (menteşe), kütleler ortada ve uçta
          vars: { m1: { values: [1, 1.5, 2] }, m2: { values: [2, 3, 4] }, L: { values: [2, 2.5, 3] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Bir otopark bariyerinin {L} m uzunluğundaki hafif kolu, bir ucundaki menteşe etrafında dönüyor. Kolun tam ortasına {m2} kg kütleli bir uyarı levhası, menteşeden uzak ucuna {m1} kg kütleli bir lamba takılıdır. Kolun menteşeden geçen dönme eksenine göre eylemsizlik momenti kaç kg·m²'dir? (Levhayı ve lambayı noktasal kabul edin.)",
            "The light arm of a car-park barrier, {L} m long, rotates about a hinge at one end. A warning sign of mass {m2} kg is fixed exactly at the middle of the arm and a lamp of mass {m1} kg at the end far from the hinge. What is the moment of inertia of the arm about the rotation axis through the hinge, in kg·m²? (Treat the sign and the lamp as point masses.)",
            "Der leichte, {L} m lange Arm einer Parkplatzschranke dreht sich um ein Scharnier an einem Ende. Genau in der Mitte des Arms ist ein Warnschild der Masse {m2} kg befestigt, am vom Scharnier entfernten Ende eine Lampe der Masse {m1} kg. Wie groß ist das Trägheitsmoment des Arms bezüglich der Drehachse durch das Scharnier, in kg·m²? (Schild und Lampe als Punktmassen betrachten.)")),
          steps: st2(["Uzaklıklar menteşeden ölçülür: lamba r<sub>1</sub> = L = {L} m, levha r<sub>2</sub> = L/2 = {=L/2:2} m.", "Distances are measured from the hinge: lamp r<sub>1</sub> = L = {L} m, sign r<sub>2</sub> = L/2 = {=L/2:2} m.", "Abstände werden vom Scharnier aus gemessen: Lampe r<sub>1</sub> = L = {L} m, Schild r<sub>2</sub> = L/2 = {=L/2:2} m."],
            ["I = {m1} · {L}² + {m2} · {=L/2:2}² = {=m1*L*L:2} + {=m2*L*L/4:2} = {=m1*L*L+m2*L*L/4:2} kg·m².", "I = {m1} · {L}² + {m2} · {=L/2:2}² = {=m1*L*L:2} + {=m2*L*L/4:2} = {=m1*L*L+m2*L*L/4:2} kg·m².", "I = {m1} · {L}² + {m2} · {=L/2:2}² = {=m1*L*L:2} + {=m2*L*L/4:2} = {=m1*L*L+m2*L*L/4:2} kg·m²."]),
        },
        { // k3 atlıkarınca + iki çocuk farklı yarıçaplarda
          vars: { Ip: { values: [200, 250, 300] }, m1: { values: [25, 30] }, r1: { values: [2, 2.4] }, m2: { values: [35, 40] }, r2: { values: [1, 1.2, 1.5] } },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("Bir oyun parkındaki atlıkarıncanın kendi dönme eksenine göre eylemsizlik momenti {Ip} kg·m²'dir. Atlıkarıncaya {m1} kg kütleli bir çocuk eksenden {r1} m, {m2} kg kütleli bir çocuk da eksenden {r2} m uzağa oturuyor. Atlıkarınca ve çocukların birlikte bu eksene göre eylemsizlik momenti kaç kg·m²'dir? (Çocukları noktasal kabul edin.)",
            "The moment of inertia of a playground roundabout about its own rotation axis is {Ip} kg·m². A child of mass {m1} kg sits {r1} m from the axis and a child of mass {m2} kg sits {r2} m from the axis. What is the moment of inertia of the roundabout and the children together about this axis, in kg·m²? (Treat the children as point masses.)",
            "Das Trägheitsmoment eines Spielplatzkarussells bezüglich seiner eigenen Drehachse beträgt {Ip} kg·m². Ein Kind der Masse {m1} kg sitzt {r1} m von der Achse entfernt, ein Kind der Masse {m2} kg {r2} m von der Achse entfernt. Wie groß ist das Trägheitsmoment von Karussell und Kindern zusammen bezüglich dieser Achse, in kg·m²? (Kinder als Punktmassen betrachten.)")),
          steps: st2(["Çocukların katkısı: m<sub>1</sub>·r<sub>1</sub>² = {m1} · {r1}² = {=m1*r1*r1:2} kg·m²; m<sub>2</sub>·r<sub>2</sub>² = {m2} · {r2}² = {=m2*r2*r2:2} kg·m².", "Children's contributions: m<sub>1</sub>·r<sub>1</sub>² = {m1} · {r1}² = {=m1*r1*r1:2} kg·m²; m<sub>2</sub>·r<sub>2</sub>² = {m2} · {r2}² = {=m2*r2*r2:2} kg·m².", "Beiträge der Kinder: m<sub>1</sub>·r<sub>1</sub>² = {m1} · {r1}² = {=m1*r1*r1:2} kg·m²; m<sub>2</sub>·r<sub>2</sub>² = {m2} · {r2}² = {=m2*r2*r2:2} kg·m²."],
            ["Eylemsizlik momentleri toplanır: I = {Ip} + {=m1*r1*r1:2} + {=m2*r2*r2:2} = {=Ip+m1*r1*r1+m2*r2*r2:2} kg·m².", "Moments of inertia add up: I = {Ip} + {=m1*r1*r1:2} + {=m2*r2*r2:2} = {=Ip+m1*r1*r1+m2*r2*r2:2} kg·m².", "Trägheitsmomente addieren sich: I = {Ip} + {=m1*r1*r1:2} + {=m2*r2*r2:2} = {=Ip+m1*r1*r1+m2*r2*r2:2} kg·m²."]),
        },
        { // k4 kare tel çerçeve, eksen merkezden dik: r = a/√2
          vars: { m: { values: [0.25, 0.5] }, a: { values: [0.4, 0.6, 0.8] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, figure: figs[4],
          text: X((w) => w("Kenar uzunluğu {a} m olan hafif, kare biçimli bir tel çerçevenin dört köşesine {m} kg kütleli küçük birer metal küre takılmıştır. Çerçeve, merkezinden geçen ve çerçevenin düzlemine dik olan eksen etrafında dönüyor. Sistemin bu eksene göre eylemsizlik momenti kaç kg·m²'dir?",
            "A small metal sphere of mass {m} kg is attached to each of the four corners of a light square wire frame of side {a} m. The frame rotates about an axis through its centre, perpendicular to the plane of the frame. What is the moment of inertia of the system about this axis, in kg·m²?",
            "An jeder der vier Ecken eines leichten, quadratischen Drahtrahmens mit der Seitenlänge {a} m ist eine kleine Metallkugel der Masse {m} kg befestigt. Der Rahmen dreht sich um eine Achse durch seinen Mittelpunkt, senkrecht zur Rahmenebene. Wie groß ist das Trägheitsmoment des Systems bezüglich dieser Achse, in kg·m²?")),
          steps: st2(["Her köşe merkezden yarım köşegen kadar uzaktadır: r² = (a/2)² + (a/2)² = a²/2 = {=a*a/2:2} m².", "Each corner is half a diagonal from the centre: r² = (a/2)² + (a/2)² = a²/2 = {=a*a/2:2} m².", "Jede Ecke ist eine halbe Diagonale vom Mittelpunkt entfernt: r² = (a/2)² + (a/2)² = a²/2 = {=a*a/2:2} m²."],
            ["I = 4·m·r² = 4 · {m} · {=a*a/2:2} = {=2*m*a*a:2} kg·m².", "I = 4·m·r² = 4 · {m} · {=a*a/2:2} = {=2*m*a*a:2} kg·m².", "I = 4·m·r² = 4 · {m} · {=a*a/2:2} = {=2*m*a*a:2} kg·m²."]),
        },
        { // k5 döner tabela: eksen bir kenar boyunca; eksen üstündeki lambalar katkı vermez
          vars: { m: { values: [0.5, 1, 1.5] }, a: { values: [0.8, 1] }, b: { values: [0.6, 1.2, 1.5] } },
          where: ["a != b"].concat(ayri(2, k5a, k5d)),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Bir dükkânın önündeki dikdörtgen döner tabelanın yüksekliği a = {a} m, genişliği b = {b} m'dir. Tabela, sol kenarı boyunca uzanan düşey direk etrafında dönüyor ve dört köşesinde {m} kg kütleli birer lamba vardır. Tabela levhası ve çerçevesi hafif olduğuna göre, tabelanın direğe göre eylemsizlik momenti kaç kg·m²'dir? (Lambaları noktasal kabul edin.)",
            "A rectangular revolving sign in front of a shop is a = {a} m high and b = {b} m wide. The sign rotates about the vertical pole running along its left edge, and there is a lamp of mass {m} kg at each of its four corners. The sign board and its frame are light. What is the moment of inertia of the sign about the pole, in kg·m²? (Treat the lamps as point masses.)",
            "Ein rechteckiges Drehschild vor einem Laden ist a = {a} m hoch und b = {b} m breit. Das Schild dreht sich um den senkrechten Mast entlang seiner linken Kante, und an jeder seiner vier Ecken sitzt eine Lampe der Masse {m} kg. Schildtafel und Rahmen sind leicht. Wie groß ist das Trägheitsmoment des Schilds bezüglich des Masts, in kg·m²? (Lampen als Punktmassen betrachten.)")),
          steps: st2(["Direk üzerindeki iki lamba eksenin üstündedir (r = 0), katkıları yoktur; öbür iki lamba eksenden r = b = {b} m uzaktadır (yükseklik a uzaklığı değiştirmez).", "The two lamps on the pole lie on the axis (r = 0) and contribute nothing; the other two lamps are r = b = {b} m from the axis (the height a does not change this distance).", "Die beiden Lampen am Mast liegen auf der Achse (r = 0) und tragen nichts bei; die anderen beiden sind r = b = {b} m von der Achse entfernt (die Höhe a ändert diesen Abstand nicht)."],
            ["I = 2·m·b² = 2 · {m} · {b}² = {=2*m*b*b:2} kg·m².", "I = 2·m·b² = 2 · {m} · {b}² = {=2*m*b*b:2} kg·m².", "I = 2·m·b² = 2 · {m} · {b}² = {=2*m*b*b:2} kg·m²."]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-acisal-korunum-kolay: I₁ω₁ = I₂ω₂ (dış tork yok) ----------
  { // aile momentum-acisal-korunum
    // patenci (önden): kol = 1 açık, 0 göğüste toplanmış
    const patenci = (f, cx, yb, kol) => {
      const h = 80, sh = yb - h * 0.72, hip = yb - h * 0.42;
      return f.circle(cx, yb - h + 8, 8) + f.line(cx, yb - h + 16, cx, hip) + f.line(cx, hip, cx - 5, yb) + f.line(cx, hip, cx + 5, yb) +
        (kol ? f.line(cx - 46, sh, cx + 46, sh) : f.polyline([[cx - 12, sh + 2], [cx - 10, sh + 14], [cx + 10, sh + 14], [cx + 12, sh + 2]])) + f.line(cx - 14, yb, cx + 14, yb, "ln thick");
    };
    // uydu (önden): gövde + iki kablo ucu kütle, r px
    const uydu = (f, cx, cy, r) => f.circle(cx, cy, 22) + f.line(cx - 22, cy, cx - r, cy, "thin") + f.line(cx + 22, cy, cx + r, cy, "thin") + f.circle(cx - r, cy, 5, "dot") + f.circle(cx + r, cy, 5, "dot");
    // dalgıç (yandan): açık (uzanmış) ya da top (büzülmüş)
    const dalgic = (f, cx, cy, top) => top
      ? f.circle(cx, cy, 16) + f.circle(cx + 6, cy - 22, 7)
      : f.circle(cx, cy - 40, 7) + f.line(cx, cy - 33, cx, cy + 14) + f.line(cx, cy + 14, cx - 3, cy + 44) + f.line(cx, cy + 14, cx + 3, cy + 44) + f.line(cx, cy - 28, cx - 10, cy - 58) + f.line(cx, cy - 28, cx + 10, cy - 58);
    const figs = {
      1: (v, f) => { // patenci kollarını topluyor
        const s = f.svg(340, 196), yb = 160;
        s.add(patenci(f, 90, yb, 1), patenci(f, 250, yb, 0), donOk(f, 90, 66, 30, 200, 340), donOk(f, 250, 66, 20, 200, 340), f.arrow(150, 110, 196, 110),
          f.ground(20, 320, yb + 1),
          yaz(f, 90, 184, "I_1 = " + f.$("I1") + " kg·m²"), yaz(f, 250, 184, "I_2 = " + f.$("I2") + " kg·m²"),
          yaz(f, 90, 18, "f_1 = " + f.$("f1") + FC(f, " tur/s", " rev/s", " U/s")), yaz(f, 250, 18, "f_2 = ?"));
        return s;
      },
      2: (v, f) => { // uydu kablolu kütleleri dışarı salıyor (yavaşlama)
        const s = f.svg(340, 190), k = 26;
        s.add(uydu(f, 170, 50, 22 + k * v.r1), donOk(f, 170, 50, 34, 200, 330), yaz(f, 170, 90, FC(f, "önce: kütleler ", "before: masses at ", "vorher: Massen bei ") + "r_1 = " + f.$("r1") + " m"),
          uydu(f, 170, 140, 22 + k * v.r2 * 0.5), donOk(f, 170, 140, 34, 200, 330), yaz(f, 170, 180, FC(f, "sonra: ", "after: ", "nachher: ") + "r_2 = " + f.$("r2") + FC(f, " m (çizim ölçeksiz)", " m (not to scale)", " m (nicht maßstäblich)")),
          yaz(f, 18, 20, "ω_1 = " + f.$("w1") + " rad/s", { a: "start" }), yaz(f, 18, 112, "ω_2 = ?", { a: "start" }));
        return s;
      },
      3: (v, f) => { // dönen platformda çocuk kenardan merkeze yürüyor (üstten); 34 px/m
        const s = f.svg(340, 200), cx = 130, cy = 90, R = 30 * v.R;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, 4, "dot"), donOk(f, cx, cy, R + 10, 200, 260), f.circle(cx + R - 9, cy, 8), f.circle(cx, cy, 8, "ghost"),
          f.arrow(cx + R - 20, cy - 2, cx + 14, cy - 2), f.dimH(cx, cx + R, cy + R + 16, "R = " + f.$("R") + " m", true),
          yaz(f, 240, 50, "I_p = " + f.$("Ip") + " kg·m²", { a: "start" }), yaz(f, 240, 72, "m = " + f.$("m") + " kg", { a: "start" }),
          yaz(f, 240, 94, "ω_1 = " + f.$("w1") + " rad/s", { a: "start" }), yaz(f, cx, cy - 18, FC(f, "merkez", "centre", "Mitte"), { cls: "mut", size: 10 }));
        return s;
      },
      4: (v, f) => { // dalgıç açık → top pozisyonu
        const s = f.svg(340, 200);
        s.add(dalgic(f, 80, 84, false), dalgic(f, 250, 88, true), donOk(f, 80, 84, 70, 200, 320), donOk(f, 250, 88, 36, 200, 320), f.arrow(146, 88, 200, 88),
          yaz(f, 80, 168, "I_1 = " + f.$("I1") + " kg·m²"), yaz(f, 250, 168, "I_2 = " + f.$("I2") + " kg·m²"),
          yaz(f, 80, 188, "T_1 = " + f.$("T1") + " s"), yaz(f, 250, 188, "T_2 = ?"));
        return s;
      },
      5: (v, f) => { // çöken yıldız (çizim ölçeksiz)
        const s = f.svg(340, 170);
        s.add(f.circle(90, 80, 60, "obj"), donOk(f, 90, 80, 70, 210, 330), f.arrow(166, 80, 226, 80), f.circle(260, 80, 8, "obj"), donOk(f, 260, 80, 20, 200, 330),
          yaz(f, 90, 80, "R_1 = " + f.$("R1") + " km"), yaz(f, 90, 158, "T_1 = " + f.$("T1") + FC(f, " gün", " days", " Tage")),
          yaz(f, 270, 116, "R_2 = " + f.$("R2") + " km"), yaz(f, 270, 136, "T_2 = ?"), yaz(f, 196, 160, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { cls: "mut", size: 10, a: "start" }));
        return s;
      },
    };
    const k1a = "I1 * f1 / I2", k1d = ["I2 * f1 / I1", "f1", "f1 * sqrt(I1 / I2)", "f1 * I1 * I1 / (I2 * I2)"];
    const k2a = "(Is + 2 * m * r1 * r1) * w1 / (Is + 2 * m * r2 * r2)", k2d = ["w1 * r1 * r1 / (r2 * r2)", "(Is + 2 * m * r2 * r2) * w1 / (Is + 2 * m * r1 * r1)", "w1", "(Is + 2 * m * r1) * w1 / (Is + 2 * m * r2)"];
    const k3a = "(Ip + m * R * R) * w1 / Ip", k3d = ["Ip * w1 / (Ip + m * R * R)", "w1", "(Ip + m * R) * w1 / Ip", "m * R * R * w1 / Ip"];
    const k4a = "T1 * I2 / I1", k4d = ["T1 * I1 / I2", "T1", "T1 * sqrt(I2 / I1)", "T1 * I2 * I2 / (I1 * I1)"];
    const k5a = "T1 * 86400 * (R2 / 700000) * (R2 / 700000)", k5d = ["T1 * 86400 * R2 / 700000", "T1 * 3600 * (R2 / 700000) * (R2 / 700000)", "T1 * 1440 * (R2 / 700000) * (R2 / 700000)"];
    QB.add({
      id: "fiz12-momentum-acisal-korunum-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-acisal-korunum", outcome: "FİZ.12.1.6", celdiriciIsaret: true,
      unit: "rad/s", decimals: 2,
      scenarios: [
        { // k1 patenci kollarını topluyor: f₂ = I₁f₁/I₂
          vars: { I1: { values: [4, 5, 6] }, I2: { values: [1.6, 2, 2.5] }, f1: { values: [1, 1.2, 1.5] } },
          where: [k1a + " <= 6"].concat(ayri(2, k1a, k1d)),
          answer: k1a, distractors: k1d, unit: { tr: "tur/s", en: "rev/s", de: "U/s" }, figure: figs[1],
          text: X((w) => w("Buz pistinde ayak ucunda dönen bir patenci, kolları yana açıkken saniyede {f1} tur atıyor; bu durumda dönme eksenine göre eylemsizlik momenti {I1} kg·m²'dir. Patenci kollarını göğsüne çekince eylemsizlik momenti {I2} kg·m²'ye iniyor. Buz ile sürtünme ve hava direnci ihmal edilirse patenci saniyede kaç tur atar?",
            "A skater spinning on the tip of one skate makes {f1} revolutions per second with arms stretched out; the moment of inertia about the rotation axis is then {I1} kg·m². When the skater pulls the arms in to the chest, the moment of inertia drops to {I2} kg·m². Neglecting friction with the ice and air resistance, how many revolutions per second does the skater make?",
            "Eine Eiskunstläuferin dreht sich auf der Kufenspitze mit ausgestreckten Armen {f1}-mal pro Sekunde; ihr Trägheitsmoment bezüglich der Drehachse beträgt dabei {I1} kg·m². Zieht sie die Arme an die Brust, sinkt das Trägheitsmoment auf {I2} kg·m². Wie viele Umdrehungen pro Sekunde macht sie dann, wenn Reibung mit dem Eis und Luftwiderstand vernachlässigt werden?")),
          steps: st2(["Dış tork yoktur; açısal momentum korunur: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. ω = 2π·f olduğundan aynı eşitlik devir sayıları için de geçerlidir: I<sub>1</sub>·f<sub>1</sub> = I<sub>2</sub>·f<sub>2</sub>.",
            "There is no external torque, so angular momentum is conserved: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. Since ω = 2π·f, the same holds for the revolution rates: I<sub>1</sub>·f<sub>1</sub> = I<sub>2</sub>·f<sub>2</sub>.",
            "Es wirkt kein äußeres Drehmoment, der Drehimpuls bleibt erhalten: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. Wegen ω = 2π·f gilt dasselbe für die Drehzahlen: I<sub>1</sub>·f<sub>1</sub> = I<sub>2</sub>·f<sub>2</sub>."],
            ["f<sub>2</sub> = I<sub>1</sub>·f<sub>1</sub> / I<sub>2</sub> = {I1} · {f1} / {I2} = {=I1*f1/I2:2} tur/s.", "f<sub>2</sub> = I<sub>1</sub>·f<sub>1</sub> / I<sub>2</sub> = {I1} · {f1} / {I2} = {=I1*f1/I2:2} rev/s.", "f<sub>2</sub> = I<sub>1</sub>·f<sub>1</sub> / I<sub>2</sub> = {I1} · {f1} / {I2} = {=I1*f1/I2:2} U/s."]),
        },
        { // k2 uydu kablolu kütleleri dışarı salıyor: I büyür, ω azalır
          vars: { Is: { values: [40, 50, 60] }, m: { values: [1, 2] }, r1: { values: [0.5, 0.8] }, r2: { values: [3, 4, 5] }, w1: { values: [2, 3, 4] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Uzayda kendi ekseni etrafında {w1} rad/s ile dönen bir uydunun gövdesinin bu eksene göre eylemsizlik momenti {Is} kg·m²'dir. Uydunun iki yanında, eksenden {r1} m uzakta {m} kg kütleli birer küçük ağırlık durmaktadır. Uydunun dönüşünü yavaşlatmak için ağırlıklar hafif kablolarla dışarı salınıyor ve eksenden {r2} m uzakta duruyor. Uydunun yeni açısal hızı kaç rad/s'dir? (Ağırlıkları noktasal kabul edin.)",
            "A satellite spins in space about its own axis at {w1} rad/s; the moment of inertia of its body about this axis is {Is} kg·m². On both sides of the satellite there is a small weight of mass {m} kg, {r1} m from the axis. To slow down the spin, the weights are let out on light cables and stop {r2} m from the axis. What is the new angular velocity of the satellite, in rad/s? (Treat the weights as point masses.)",
            "Ein Satellit dreht sich im Weltraum mit {w1} rad/s um seine eigene Achse; das Trägheitsmoment seines Körpers bezüglich dieser Achse beträgt {Is} kg·m². An beiden Seiten befindet sich {r1} m von der Achse entfernt je ein kleines Gewicht der Masse {m} kg. Um die Drehung zu bremsen, werden die Gewichte an leichten Seilen nach außen gelassen und halten {r2} m von der Achse entfernt an. Wie groß ist die neue Winkelgeschwindigkeit des Satelliten, in rad/s? (Gewichte als Punktmassen betrachten.)")),
          steps: st2(["I<sub>1</sub> = {Is} + 2 · {m} · {r1}² = {=Is+2*m*r1*r1:2} kg·m²; I<sub>2</sub> = {Is} + 2 · {m} · {r2}² = {=Is+2*m*r2*r2:2} kg·m².",
            "I<sub>1</sub> = {Is} + 2 · {m} · {r1}² = {=Is+2*m*r1*r1:2} kg·m²; I<sub>2</sub> = {Is} + 2 · {m} · {r2}² = {=Is+2*m*r2*r2:2} kg·m².",
            "I<sub>1</sub> = {Is} + 2 · {m} · {r1}² = {=Is+2*m*r1*r1:2} kg·m²; I<sub>2</sub> = {Is} + 2 · {m} · {r2}² = {=Is+2*m*r2*r2:2} kg·m²."],
            ["Dış tork yok: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub> ⇒ ω<sub>2</sub> = {=Is+2*m*r1*r1:2} · {w1} / {=Is+2*m*r2*r2:2} = {=(Is+2*m*r1*r1)*w1/(Is+2*m*r2*r2):2} rad/s.",
              "No external torque: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub> ⇒ ω<sub>2</sub> = {=Is+2*m*r1*r1:2} · {w1} / {=Is+2*m*r2*r2:2} = {=(Is+2*m*r1*r1)*w1/(Is+2*m*r2*r2):2} rad/s.",
              "Kein äußeres Drehmoment: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub> ⇒ ω<sub>2</sub> = {=Is+2*m*r1*r1:2} · {w1} / {=Is+2*m*r2*r2:2} = {=(Is+2*m*r1*r1)*w1/(Is+2*m*r2*r2):2} rad/s."]),
        },
        { // k3 dönen platformda çocuk kenardan merkeze yürüyor: I azalır, ω artar
          vars: { Ip: { values: [200, 300, 400] }, m: { values: [30, 40] }, R: { values: [1.5, 2] }, w1: { values: [1, 1.5] } },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("Sürtünmesiz bir eksen etrafında dönen yatay bir platformun eksene göre eylemsizlik momenti {Ip} kg·m²'dir. {m} kg kütleli bir çocuk, platformun kenarında (eksenden {R} m uzakta) dururken platform {w1} rad/s ile dönüyor. Çocuk platformun merkezine (eksenin üstüne) yürüyünce platformun açısal hızı kaç rad/s olur? (Çocuğu noktasal kabul edin.)",
            "A horizontal platform turning about a frictionless axis has a moment of inertia of {Ip} kg·m² about the axis. While a child of mass {m} kg stands at its edge ({R} m from the axis), the platform turns at {w1} rad/s. When the child walks to the centre of the platform (onto the axis), what does the angular velocity of the platform become, in rad/s? (Treat the child as a point mass.)",
            "Eine waagerechte Plattform, die sich um eine reibungsfreie Achse dreht, hat bezüglich der Achse das Trägheitsmoment {Ip} kg·m². Während ein Kind der Masse {m} kg an ihrem Rand ({R} m von der Achse) steht, dreht sie sich mit {w1} rad/s. Wie groß wird die Winkelgeschwindigkeit der Plattform, wenn das Kind zur Mitte (auf die Achse) geht, in rad/s? (Kind als Punktmasse betrachten.)")),
          steps: st2(["Başta: I<sub>1</sub> = {Ip} + {m} · {R}² = {=Ip+m*R*R:2} kg·m². Çocuk eksene gelince katkısı sıfırlanır: I<sub>2</sub> = {Ip} kg·m².",
            "At first: I<sub>1</sub> = {Ip} + {m} · {R}² = {=Ip+m*R*R:2} kg·m². When the child reaches the axis its contribution vanishes: I<sub>2</sub> = {Ip} kg·m².",
            "Anfangs: I<sub>1</sub> = {Ip} + {m} · {R}² = {=Ip+m*R*R:2} kg·m². Auf der Achse trägt das Kind nichts mehr bei: I<sub>2</sub> = {Ip} kg·m²."],
            ["Açısal momentum korunur: ω<sub>2</sub> = I<sub>1</sub>·ω<sub>1</sub> / I<sub>2</sub> = {=Ip+m*R*R:2} · {w1} / {Ip} = {=(Ip+m*R*R)*w1/Ip:2} rad/s.",
              "Angular momentum is conserved: ω<sub>2</sub> = I<sub>1</sub>·ω<sub>1</sub> / I<sub>2</sub> = {=Ip+m*R*R:2} · {w1} / {Ip} = {=(Ip+m*R*R)*w1/Ip:2} rad/s.",
              "Der Drehimpuls bleibt erhalten: ω<sub>2</sub> = I<sub>1</sub>·ω<sub>1</sub> / I<sub>2</sub> = {=Ip+m*R*R:2} · {w1} / {Ip} = {=(Ip+m*R*R)*w1/Ip:2} rad/s."]),
        },
        { // k4 dalgıç top pozisyonuna geçiyor: periyot sorulur (T ∝ I)
          vars: { I1: { values: [14, 16, 18] }, I2: { values: [3.5, 4, 4.5] }, T1: { values: [1.6, 2, 2.4] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, unit: "s", figure: figs[4],
          text: X((w) => w("Bir dalgıç tramplenden ayrıldıktan sonra vücudu düz uzanmış hâldeyken ağırlık merkezinden geçen eksen etrafında bir turunu {T1} s'de tamamlıyor; bu duruşta eylemsizlik momenti {I1} kg·m²'dir. Dalgıç dizlerini göğsüne çekip top pozisyonuna geçince eylemsizlik momenti {I2} kg·m² oluyor. Hava direnci ihmal edilirse dalgıç bu pozisyonda bir turunu kaç saniyede tamamlar?",
            "After leaving the springboard, a diver with the body stretched straight completes one turn about an axis through the centre of mass in {T1} s; in this position the moment of inertia is {I1} kg·m². When the diver pulls the knees to the chest into the tuck position, the moment of inertia becomes {I2} kg·m². Neglecting air resistance, in how many seconds does the diver complete one turn in this position?",
            "Nach dem Absprung vom Sprungbrett vollendet eine Wasserspringerin mit gestrecktem Körper eine Drehung um eine Achse durch den Schwerpunkt in {T1} s; ihr Trägheitsmoment beträgt dabei {I1} kg·m². Zieht sie die Knie an die Brust (Hockposition), wird das Trägheitsmoment {I2} kg·m². In wie vielen Sekunden vollendet sie in dieser Haltung eine Drehung, wenn der Luftwiderstand vernachlässigt wird?")),
          steps: st2(["Havada dış tork yoktur: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. ω = 2π/T yazılırsa I<sub>1</sub>/T<sub>1</sub> = I<sub>2</sub>/T<sub>2</sub> olur; periyot eylemsizlik momentiyle doğru orantılıdır.",
            "There is no external torque in the air: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. Writing ω = 2π/T gives I<sub>1</sub>/T<sub>1</sub> = I<sub>2</sub>/T<sub>2</sub>; the period is proportional to the moment of inertia.",
            "In der Luft wirkt kein äußeres Drehmoment: I<sub>1</sub>·ω<sub>1</sub> = I<sub>2</sub>·ω<sub>2</sub>. Mit ω = 2π/T folgt I<sub>1</sub>/T<sub>1</sub> = I<sub>2</sub>/T<sub>2</sub>; die Periode ist proportional zum Trägheitsmoment."],
            ["T<sub>2</sub> = T<sub>1</sub>·I<sub>2</sub> / I<sub>1</sub> = {T1} · {I2} / {I1} = {=T1*I2/I1:2} s.", "T<sub>2</sub> = T<sub>1</sub>·I<sub>2</sub> / I<sub>1</sub> = {T1} · {I2} / {I1} = {=T1*I2/I1:2} s.", "T<sub>2</sub> = T<sub>1</sub>·I<sub>2</sub> / I<sub>1</sub> = {T1} · {I2} / {I1} = {=T1*I2/I1:2} s."]),
        },
        { // k5 çöken yıldız: I ∝ R², T₂ = T₁·(R₂/R₁)²
          vars: { R1: { values: [700000] }, T1: { values: [25, 30] }, R2: { values: [3500, 7000, 14000] } },
          where: ayri(0, k5a, k5d),
          answer: k5a, distractors: k5d, unit: "s", decimals: 0, figure: figs[5],
          text: X((w) => w("Yarıçapı {R1} km olan bir yıldız, kendi ekseni etrafında bir turunu {T1} günde tamamlıyor. Yıldız ömrünün sonunda kütlesini kaybetmeden ve küre biçimini koruyarak büzülüyor; yarıçapı {R2} km'ye iniyor. Kütle dağılımının biçimi değişmediğine (I ∝ M·R²) ve dışarıdan tork etkimediğine göre, büzülmüş yıldız bir turunu kaç saniyede tamamlar? (1 gün = 86 400 s)",
            "A star with a radius of {R1} km completes one rotation about its own axis in {T1} days. At the end of its life the star contracts without losing mass and stays spherical; its radius shrinks to {R2} km. Assuming the shape of the mass distribution does not change (I ∝ M·R²) and no external torque acts, in how many seconds does the contracted star complete one rotation? (1 day = 86 400 s)",
            "Ein Stern mit einem Radius von {R1} km dreht sich in {T1} Tagen einmal um seine Achse. Am Ende seines Lebens zieht er sich ohne Massenverlust und kugelförmig bleibend zusammen; sein Radius sinkt auf {R2} km. Wie viele Sekunden braucht der geschrumpfte Stern für eine Umdrehung, wenn sich die Form der Massenverteilung nicht ändert (I ∝ M·R²) und kein äußeres Drehmoment wirkt? (1 Tag = 86 400 s)")),
          steps: st2(["I ∝ M·R² ve M sabit: I<sub>2</sub>/I<sub>1</sub> = (R<sub>2</sub>/R<sub>1</sub>)² = ({R2} / {R1})² = {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶.",
            "I ∝ M·R² and M is constant: I<sub>2</sub>/I<sub>1</sub> = (R<sub>2</sub>/R<sub>1</sub>)² = ({R2} / {R1})² = {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶.",
            "I ∝ M·R² und M konstant: I<sub>2</sub>/I<sub>1</sub> = (R<sub>2</sub>/R<sub>1</sub>)² = ({R2} / {R1})² = {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶."],
            ["Açısal momentum korunur, periyot I ile orantılıdır: T<sub>2</sub> = T<sub>1</sub>·(R<sub>2</sub>/R<sub>1</sub>)² = {T1} · 86 400 s · {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶ ≈ {=T1*86400*(R2/700000)*(R2/700000):0} s.",
              "Angular momentum is conserved and the period is proportional to I: T<sub>2</sub> = T<sub>1</sub>·(R<sub>2</sub>/R<sub>1</sub>)² = {T1} · 86 400 s · {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶ ≈ {=T1*86400*(R2/700000)*(R2/700000):0} s.",
              "Der Drehimpuls bleibt erhalten, die Periode ist proportional zu I: T<sub>2</sub> = T<sub>1</sub>·(R<sub>2</sub>/R<sub>1</sub>)² = {T1} · 86 400 s · {=(R2/700000)*(R2/700000)*1000000:2} × 10⁻⁶ ≈ {=T1*86400*(R2/700000)*(R2/700000):0} s."]),
        },
      ],
    });
  }
})();
