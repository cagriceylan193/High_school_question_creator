// FİZİK · momentum (12. sınıf) — çoktan seçmeli zor kalıplar (#83, aile41-12).
//   Mermi–blok–yay: (1) tamamen esnek olmayan çarpışmada ortak hız (momentum korunumu), (2) yay sıkışması ya da sürtünmeli
//     zeminde durma yolu (enerji); kurgular: tüfek mermisi + yaylı tahta blok, düşey düşen kil + hareketli araba + tampon yayı,
//     hokey diski + ağlı kızak (buzda sürtünme), kil topu + düşey yay üstündeki tabla (yerçekimli), eğik ok + saman balyası.
//   Eşit kütleli esnek çarpışma (dik ayrılma): (1) bileşenlerle korunumdan iki hız, (2) yol, iki cisim arası uzaklık,
//     kinetik enerji ya da sürtünmeyle durma yolu; kurgular: bilardo, curling, hava masası diski, proton–proton, buz hokeyi pakı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const et = (f, x, y, s, a = "start", size = 12) => f.text(x, y, s, { a, halo: true, size });
  const veri = (f, x, y, satirlar, a = "start") => satirlar.map((t, i) => et(f, x, y + i * 17, t, a)).join("");

  // ---------- fiz12-momentum-mermi-blok-yay-zor: (1) saplanma → ortak hız, (2) yay sıkışması ya da durma yolu ----------
  { // aile momentum-mermi-blok-yay
    // yatay mermi (sivri ucu yon yönünde): (x, y) arka orta
    const mermi = (f, x, y, yon) => f.poly([[x, y - 3], [x + yon * 12, y - 3], [x + yon * 18, y], [x + yon * 12, y + 3], [x, y + 3]], "obj");
    // tampon yayı: duvar (xw) + yay + uç plakası (xp), yükseklik y
    const tampon = (f, xw, xp, y, yz) => f.duvar(xw, yz - 46, yz, -1) + f.yayCiz(xw, y, xp, y, 8, 6) + f.line(xp, y - 11, xp, y + 11, "ln thick");
    // eğik ok (okçuluk oku): uç (x2, y2), kuyruk (x1, y1)
    const okCiz = (f, x1, y1, x2, y2) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      return f.line(x1, y1, x2 - ux * 8, y2 - uy * 8) + f.poly([[x2, y2], [x2 - ux * 9 + nx * 4, y2 - uy * 9 + ny * 4], [x2 - ux * 9 - nx * 4, y2 - uy * 9 - ny * 4]], "head") +
        f.line(x1, y1, x1 - ux * 6 + nx * 6, y1 - uy * 6 + ny * 6) + f.line(x1 + ux * 6, y1 + uy * 6, x1 + nx * 6, y1 + ny * 6) +
        f.line(x1, y1, x1 - ux * 6 - nx * 6, y1 - uy * 6 - ny * 6) + f.line(x1 + ux * 6, y1 + uy * 6, x1 - nx * 6, y1 - ny * 6);
    };
    const figs = {
      1: (v, f) => { // tüfek mermisi sağdan gelir; duvara yayla bağlı tahta blok sürtünmesiz masada
        const s = f.svg(340, 150), yz = 124;
        s.add(f.yatayYay({ xW: 16, yZ: yz, xc: 150, bw: 56, bh: 34, tur: "wood", zemin: "plain", xEnd: 330 }));
        s.add(f.text(150, yz - 17, "M", { cls: "b", halo: true }));
        s.add(mermi(f, 292, yz - 17, -1), f.arrow(266, yz - 34, 230, yz - 34, "acc", 7), et(f, 248, yz - 48, "v", "middle"));
        s.add(veri(f, 24, 18, ["M = " + f.$("M") + " kg", "k = " + f.$("k") + " N/m"]), veri(f, 214, 18, ["m = " + f.$("m") + " g", "v = " + f.$("v") + " m/s"]));
        s.add(f.text(232, yz + 14, FC(f, "sürtünmesiz", "frictionless", "reibungsfrei"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // tampon yayına doğru sola giden araba; kil topu düşey düşüyor
        const s = f.svg(340, 170), yz = 140;
        s.add(f.zemin("plain", 14, 330, yz), tampon(f, 20, 86, yz - 16, yz));
        s.add(f.nesne("cart", 190, yz - 34, 66, 34, "M"), f.arrow(186, yz - 48, 146, yz - 48, "acc", 7), et(f, 166, yz - 62, "u", "middle"));
        s.add(f.circle(223, 34, 8), f.arrow(223, 46, 223, 76, "acc", 7), et(f, 214, 34, "m", "end"));
        s.add(veri(f, 252, 22, ["m = " + f.$("m") + " kg", "M = " + f.$("M") + " kg", "u = " + f.$("u") + " m/s"]), et(f, 24, 74, "k = " + f.$("k") + " N/m"));
        return s;
      },
      3: (v, f) => { // hokey diski sağa; ağlı kızak buzda duruyor
        const s = f.svg(340, 150), yz = 116;
        s.add(f.zemin("buz", 14, 330, yz));
        s.add(f.nesne("puck", 34, yz - 10, 26, 10, ""), f.arrow(66, yz - 20, 108, yz - 20, "acc", 7), et(f, 87, yz - 34, "v", "middle"));
        s.add(f.nesne("sled", 168, yz - 36, 84, 36, ""), f.rect(170, yz - 64, 24, 38, "ghost", 2));
        for (let i = 1; i < 4; i++) s.add(f.line(170, yz - 64 + i * 9.5, 194, yz - 64 + i * 9.5, "thin"));
        s.add(f.text(224, yz - 23, "M", { cls: "b", halo: true }), f.text(182, yz - 74, FC(f, "ağ", "net", "Netz"), { cls: "mut", size: 11 }));
        s.add(veri(f, 20, 18, ["m = " + f.$("m") + " kg", "v = " + f.$("v") + " m/s"]), veri(f, 236, 18, ["M = " + f.$("M") + " kg", "μ = " + f.$("mu")]));
        return s;
      },
      4: (v, f) => { // düşey yay üstünde dengedeki tabla; kil topu aşağı v hızıyla çarpıyor
        const s = f.svg(330, 200), yz = 182, cx = 120, yt = 116;
        s.add(f.ground(50, 190, yz), f.yayCiz(cx, yz, cx, yt + 8, 9, 10), f.rect(cx - 40, yt, 80, 8, "obj", 1));
        s.add(f.line(cx - 52, yt, cx + 52, yt, "dash"), f.text(cx - 46, yt - 10, "M", { cls: "b", halo: true }));
        s.add(f.circle(cx, 40, 9), f.arrow(cx, 54, cx, 84, "acc", 7), et(f, cx + 10, 69, "v"), et(f, cx + 14, 40, "m"));
        s.add(veri(f, 206, 60, ["m = " + f.$("m") + " kg", "v = " + f.$("v") + " m/s", "M = " + f.$("M") + " kg", "k = " + f.$("k") + " N/m"]));
        return s;
      },
      5: (v, f) => { // ok, yatayla 37° aşağı açıyla buz üstündeki saman balyasına
        const s = f.svg(340, 170), yz = 140, xb = 214, hb = 44, xh = xb, yh = yz - 24, ang = (37 * Math.PI) / 180;
        s.add(f.zemin("buz", 14, 330, yz), f.rect(xb, yz - hb, 74, hb, "liq2", 3), f.rect(xb, yz - hb, 74, hb, "obj", 3));
        for (let i = 1; i < 4; i++) s.add(f.line(xb + 4, yz - hb + i * 11, xb + 70, yz - hb + i * 11, "thin"));
        s.add(f.text(xb + 37, yz - hb - 12, "M", { cls: "b", halo: true }));
        const x2 = xh - 30 * Math.cos(ang), y2 = yh - 30 * Math.sin(ang), x1 = x2 - 92 * Math.cos(ang), y1 = y2 - 92 * Math.sin(ang);
        s.add(okCiz(f, x1, y1, x2, y2), f.line(x2 - 72, y2, x2 + 4, y2, "dash"));
        s.add(f.path(`M ${x2 - 40} ${y2} A 40 40 0 0 1 ${x2 - 40 * Math.cos(ang)} ${y2 - 40 * Math.sin(ang)}`, "thin"), et(f, x2 - 58, y2 - 11, "37°", "end", 11));
        s.add(veri(f, 214, 18, ["m = " + f.$("m") + " g", "v = " + f.$("v") + " m/s", "M = " + f.$("M") + " kg", "μ = " + f.$("mu")]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-mermi-blok-yay-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-mermi-blok-yay",
      celdiriciIsaret: true,
      unit: "cm", decimals: 1, answer: "ans",
      scenarios: [
        { // k1: tüfek mermisi tahta bloğa saplanır; blok duvara bağlı yayı sıkıştırır (sürtünmesiz)
          vars: { m: { values: [5, 8, 10, 12] }, v: { values: [300, 400, 500, 600] }, M: { values: [1.5, 2, 2.5, 3] }, k: { values: [800, 1000, 1500, 2000] },
            V: "m / 1000 * v / (m / 1000 + M)", ans: "100 * V * sqrt((M + m / 1000) / k)",
            d1: "100 * v * sqrt(m / 1000 / k)", d2: "100 * V * sqrt(2 * (M + m / 1000) / k)", d3: "100 * V * sqrt((M + m / 1000) / (2 * k))", d4: "100 * m / 1000 * v / k" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1), "d4 >= 0.15"],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir masada, {M} kg kütleli tahta blok yay sabiti {k} N/m olan bir yayla duvara bağlıdır ve yay doğal boyundadır. Yay doğrultusunda {v} m/s hızla gelen {m} g kütleli tüfek mermisi bloğa saplanıyor ve blokla birlikte hareket ediyor. Yay en çok kaç cm sıkışır?",
            "On a frictionless horizontal table, a wooden block of mass {M} kg is attached to a wall by a spring with spring constant {k} N/m; the spring is at its natural length. A rifle bullet of mass {m} g moving along the line of the spring at {v} m/s embeds itself in the block and moves with it. What is the maximum compression of the spring, in cm?",
            "Auf einem reibungsfreien waagerechten Tisch ist ein Holzklotz der Masse {M} kg über eine Feder (Federkonstante {k} N/m) mit einer Wand verbunden; die Feder ist entspannt. Ein Gewehrgeschoss der Masse {m} g fliegt in Richtung der Feder mit {v} m/s, bleibt im Klotz stecken und bewegt sich mit ihm weiter. Um wie viele Zentimeter wird die Feder höchstens zusammengedrückt?")),
          steps: X((w) => [
            w("1. adım — çarpışma (momentum korunur, kinetik enerji korunmaz): m·v = (m + M)·V → V = {=m/1000:3}·{v} / {=M+m/1000:3} ≈ {V:3} m/s.",
              "Step 1 — collision (momentum is conserved, kinetic energy is not): m·v = (m + M)·V → V = {=m/1000:3}·{v} / {=M+m/1000:3} ≈ {V:3} m/s.",
              "Schritt 1 — Stoß (Impuls bleibt erhalten, kinetische Energie nicht): m·v = (m + M)·V → V = {=m/1000:3}·{v} / {=M+m/1000:3} ≈ {V:3} m/s."),
            w("2. adım — yay (sürtünme yok, mekanik enerji korunur): ½(m + M)·V² = ½·k·x² → x = V·√((m + M)/k) = {V:3}·√({=M+m/1000:3}/{k}) ≈ {=ans/100:4} m ≈ {ans:1} cm.",
              "Step 2 — spring (no friction, mechanical energy is conserved): ½(m + M)·V² = ½·k·x² → x = V·√((m + M)/k) = {V:3}·√({=M+m/1000:3}/{k}) ≈ {=ans/100:4} m ≈ {ans:1} cm.",
              "Schritt 2 — Feder (keine Reibung, mechanische Energie bleibt erhalten): ½(m + M)·V² = ½·k·x² → x = V·√((m + M)/k) = {V:3}·√({=M+m/1000:3}/{k}) ≈ {=ans/100:4} m ≈ {ans:1} cm."),
          ]),
        },
        { // k2: kil topu düşey düşüp sola giden arabaya yapışır (yatay momentum korunur); araba tampon yayını sıkıştırır
          vars: { M: { values: [0.8, 1, 1.2, 1.5, 2] }, u: { values: [1.5, 2, 2.5, 3] }, m: { values: [0.2, 0.25, 0.3, 0.4, 0.5] }, k: { values: [60, 80, 100, 150, 200] },
            V: "M * u / (M + m)", ans: "100 * V * sqrt((M + m) / k)",
            d1: "100 * u * sqrt((M + m) / k)", d2: "100 * V * sqrt(M / k)", d3: "100 * u * sqrt(M / k)", d4: "100 * V * sqrt(2 * (M + m) / k)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Sürtünmesiz yatay bir rayda {M} kg kütleli araba {u} m/s hızla sola, duvara bağlı tampon yayına doğru gidiyor. Araba yaya varmadan önce, {m} kg kütleli bir kil topu düşey doğrultuda düşüp arabanın kasasına yapışıyor. Tampon yayının yay sabiti {k} N/m olduğuna göre, araba yayı en çok kaç cm sıkıştırır?",
            "On a frictionless horizontal track, a cart of mass {M} kg moves left at {u} m/s towards a buffer spring fixed to a wall. Before the cart reaches the spring, a lump of clay of mass {m} kg falls vertically into the cart and sticks to it. The buffer spring has spring constant {k} N/m. What is the maximum compression of the spring, in cm?",
            "Auf einer reibungsfreien waagerechten Schiene fährt ein Wagen der Masse {M} kg mit {u} m/s nach links auf eine an der Wand befestigte Pufferfeder zu. Bevor der Wagen die Feder erreicht, fällt ein Klumpen Knetmasse der Masse {m} kg senkrecht in den Wagen und bleibt kleben. Die Pufferfeder hat die Federkonstante {k} N/m. Um wie viele Zentimeter drückt der Wagen die Feder höchstens zusammen?")),
          steps: X((w) => [
            w("1. adım — yapışma: kilin yatay hızı sıfırdır; yatay momentum korunur (düşey momentumu ray alır): M·u = (M + m)·V → V = {M}·{u} / {=M+m} ≈ {V:3} m/s.",
              "Step 1 — sticking: the clay has no horizontal velocity; horizontal momentum is conserved (the track absorbs the vertical momentum): M·u = (M + m)·V → V = {M}·{u} / {=M+m} ≈ {V:3} m/s.",
              "Schritt 1 — Haften: die Knetmasse hat keine waagerechte Geschwindigkeit; der waagerechte Impuls bleibt erhalten (den senkrechten nimmt die Schiene auf): M·u = (M + m)·V → V = {M}·{u} / {=M+m} ≈ {V:3} m/s."),
            w("2. adım — tampon yayı: ½(M + m)·V² = ½·k·x² → x = V·√((M + m)/k) = {V:3}·√({=M+m}/{k}) ≈ {ans:1} cm.",
              "Step 2 — buffer spring: ½(M + m)·V² = ½·k·x² → x = V·√((M + m)/k) = {V:3}·√({=M+m}/{k}) ≈ {ans:1} cm.",
              "Schritt 2 — Pufferfeder: ½(M + m)·V² = ½·k·x² → x = V·√((M + m)/k) = {V:3}·√({=M+m}/{k}) ≈ {ans:1} cm."),
          ]),
        },
        { // k3: hokey diski kızaktaki ağa takılır; kızak buzda sürtünmeyle durur (durma yolu, m)
          vars: { m: { values: [0.16, 0.17] }, v: { values: [20, 25, 30, 35, 40] }, M: { values: [2, 3, 4, 5] }, mu: { values: [0.03, 0.04, 0.05] },
            V: "m * v / (m + M)", ans: "V * V / (2 * mu * 10)",
            d1: "V * V / (mu * 10)", d2: "v * v * m / (m + M) / (2 * mu * 10)", d3: "(m * v / M) ^ 2 / (2 * mu * 10)", d4: "V / (2 * mu * 10)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2), "ans >= 0.3"],
          unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Buz üzerinde duran {M} kg kütleli bir kızağın arkasına bir ağ bağlanmıştır. Buzda {v} m/s hızla kayan {m} kg kütleli hokey diski ağa giriyor ve kızakla birlikte hareket ediyor. Kızakla buz arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre, kızak duruncaya kadar kaç m yol alır? (g = 10 m/s²; çarpışma çok kısa sürer.)",
            "A net is attached to the back of a sledge of mass {M} kg standing on ice. An ice hockey puck of mass {m} kg sliding at {v} m/s enters the net and moves on together with the sledge. The coefficient of kinetic friction between the sledge and the ice is {mu}. How far, in m, does the sledge slide before it stops? (g = 10 m/s²; the collision is very short.)",
            "An der Rückseite eines auf dem Eis stehenden Schlittens der Masse {M} kg ist ein Netz befestigt. Ein mit {v} m/s gleitender Eishockeypuck der Masse {m} kg fliegt ins Netz und bewegt sich mit dem Schlitten weiter. Die Gleitreibungszahl zwischen Schlitten und Eis ist {mu}. Wie viele Meter gleitet der Schlitten, bis er stehen bleibt? (g = 10 m/s²; der Stoß dauert sehr kurz.)")),
          steps: X((w) => [
            w("1. adım — disk ağda kalır (tamamen esnek olmayan çarpışma): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s.",
              "Step 1 — the puck stays in the net (perfectly inelastic collision): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s.",
              "Schritt 1 — der Puck bleibt im Netz (vollständig unelastischer Stoß): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s."),
            w("2. adım — sürtünme işi kinetik enerjiyi tüketir: μ·(m + M)·g·s = ½(m + M)·V² → s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {ans:2} m.",
              "Step 2 — the work of friction uses up the kinetic energy: μ·(m + M)·g·s = ½(m + M)·V² → s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {ans:2} m.",
              "Schritt 2 — die Reibungsarbeit zehrt die kinetische Energie auf: μ·(m + M)·g·s = ½(m + M)·V² → s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {ans:2} m."),
          ]),
        },
        { // k4: kil topu düşey yay üstünde dengedeki tablaya yapışır; ek sıkışma (yerçekimi işi + yay enerjisi)
          vars: { M: { values: [0.4, 0.5, 0.6, 0.8] }, m: { values: [0.1, 0.15, 0.2, 0.25] }, v: { values: [2, 2.5, 3, 4] }, k: { values: [150, 200, 250, 300, 400] },
            V: "m * v / (m + M)", ans: "100 * (m * 10 + sqrt((m * 10) ^ 2 + k * (m + M) * V * V)) / k",
            d1: "100 * V * sqrt((m + M) / k)", d2: "100 * (m * 10 + sqrt((m * 10) ^ 2 + k * m * v * v)) / k", d3: "100 * m * 10 / k", d4: "100 * (m * 10 / k + V * sqrt((m + M) / k))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Yay sabiti {k} N/m olan düşey bir yayın üst ucundaki {M} kg kütleli tabla dengededir. Yukarıdan düşen {m} kg kütleli kil topu tablaya {v} m/s hızla çarpıp yapışıyor. Tabla, çarpışma anındaki konumundan en çok kaç cm aşağı iner? (g = 10 m/s²; yayın ve havanın etkisi dışında kayıp yok.)",
            "A tray of mass {M} kg rests in equilibrium on top of a vertical spring with spring constant {k} N/m. A lump of clay of mass {m} kg falling from above hits the tray at {v} m/s and sticks to it. What is the greatest distance, in cm, that the tray moves down from its position at the moment of impact? (g = 10 m/s²; there are no losses apart from the collision.)",
            "Eine Schale der Masse {M} kg ruht im Gleichgewicht oben auf einer senkrechten Feder mit der Federkonstante {k} N/m. Ein von oben fallender Klumpen Knetmasse der Masse {m} kg trifft mit {v} m/s auf die Schale und bleibt kleben. Um wie viele Zentimeter bewegt sich die Schale von ihrer Lage im Moment des Aufpralls höchstens nach unten? (g = 10 m/s²; außer beim Stoß gibt es keine Verluste.)")),
          steps: X((w) => [
            w("1. adım — çarpışma (çok kısa; yay kuvveti ve ağırlık bu sürede ihmal edilir): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s (aşağı).",
              "Step 1 — collision (very short; spring force and weight are negligible during it): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s (downwards).",
              "Schritt 1 — Stoß (sehr kurz; Federkraft und Gewicht sind währenddessen vernachlässigbar): m·v = (m + M)·V → V = {m}·{v} / {=m+M} ≈ {V:3} m/s (nach unten)."),
            w("2. adım — enerji (y kadar iniş): yay başta M·g/k kadar sıkışıktır, ek yay enerjisi M·g·y + ½k·y² olur. ½(m + M)V² + (m + M)·g·y = M·g·y + ½k·y² → ½k·y² − m·g·y − ½(m + M)V² = 0 → y = [m·g + √((m·g)² + k(m + M)V²)]/k ≈ {ans:1} cm.",
              "Step 2 — energy (moving down by y): the spring is already compressed by M·g/k, so the extra spring energy is M·g·y + ½k·y². ½(m + M)V² + (m + M)·g·y = M·g·y + ½k·y² → ½k·y² − m·g·y − ½(m + M)V² = 0 → y = [m·g + √((m·g)² + k(m + M)V²)]/k ≈ {ans:1} cm.",
              "Schritt 2 — Energie (Absenkung um y): die Feder ist schon um M·g/k zusammengedrückt, die zusätzliche Federenergie ist also M·g·y + ½k·y². ½(m + M)V² + (m + M)·g·y = M·g·y + ½k·y² → ½k·y² − m·g·y − ½(m + M)V² = 0 → y = [m·g + √((m·g)² + k(m + M)V²)]/k ≈ {ans:1} cm."),
          ]),
        },
        { // k5: ok yatayla 37° aşağı açıyla buzdaki saman balyasına saplanır; yalnız yatay momentum korunur, sonra durma yolu
          vars: { m: { values: [25, 30, 35, 40] }, v: { values: [60, 70, 80, 90] }, M: { values: [8, 10, 12, 15] }, mu: { values: [0.04, 0.05, 0.06] },
            V: "m / 1000 * v * 0.8 / (m / 1000 + M)", ans: "100 * V * V / (2 * mu * 10)",
            d1: "100 * (m / 1000 * v / (m / 1000 + M)) ^ 2 / (2 * mu * 10)", d2: "100 * (m / 1000 * v * 0.6 / (m / 1000 + M)) ^ 2 / (2 * mu * 10)", d3: "100 * V * V / (mu * 10)", d4: "100 * (v * 0.8) ^ 2 * (m / 1000) / (m / 1000 + M) / (2 * mu * 10)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1), "ans >= 2"],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Donmuş bir gölün buzu üzerinde {M} kg kütleli bir saman balyası duruyor. Bir okçunun attığı {m} g kütleli ok, yatayla 37° açı yapacak biçimde aşağı doğru {v} m/s hızla gelip balyaya saplanıyor. Balya ile buz arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre, balya duruncaya kadar kaç cm kayar? (g = 10 m/s², cos 37° = 0,8; çarpışma çok kısa sürer.)",
            "A bale of straw of mass {M} kg stands on the ice of a frozen lake. An arrow of mass {m} g shot by an archer arrives at {v} m/s, moving downwards at 37° to the horizontal, and embeds itself in the bale. The coefficient of kinetic friction between the bale and the ice is {mu}. How far, in cm, does the bale slide before it stops? (g = 10 m/s², cos 37° = 0.8; the collision is very short.)",
            "Auf dem Eis eines zugefrorenen Sees steht ein Strohballen der Masse {M} kg. Ein Pfeil der Masse {m} g fliegt mit {v} m/s unter 37° zur Waagerechten schräg nach unten und bleibt im Ballen stecken. Die Gleitreibungszahl zwischen Ballen und Eis ist {mu}. Wie viele Zentimeter gleitet der Ballen, bis er stehen bleibt? (g = 10 m/s², cos 37° = 0,8; der Stoß dauert sehr kurz.)")),
          steps: X((w) => [
            w("1. adım — yalnız yatay momentum korunur (düşey momentumu buz alır): m·v·cos 37° = (m + M)·V → V = {=m/1000:3}·{v}·0,8 / {=m/1000+M:3} ≈ {V:3} m/s.",
              "Step 1 — only the horizontal momentum is conserved (the ice takes the vertical momentum): m·v·cos 37° = (m + M)·V → V = {=m/1000:3}·{v}·0.8 / {=m/1000+M:3} ≈ {V:3} m/s.",
              "Schritt 1 — nur der waagerechte Impuls bleibt erhalten (den senkrechten nimmt das Eis auf): m·v·cos 37° = (m + M)·V → V = {=m/1000:3}·{v}·0,8 / {=m/1000+M:3} ≈ {V:3} m/s."),
            w("2. adım — sürtünmeyle durma: s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {=ans/100:3} m ≈ {ans:1} cm.",
              "Step 2 — stopping by friction: s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {=ans/100:3} m ≈ {ans:1} cm.",
              "Schritt 2 — Abbremsen durch Reibung: s = V²/(2μg) = {V:3}² / (2·{mu}·10) ≈ {=ans/100:3} m ≈ {ans:1} cm."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-momentum-bilardo-dik-zor: eşit kütleli esnek çarpışma, duran hedef → dik ayrılma; (1) iki hız, (2) yol/uzaklık/enerji ----------
  { // aile momentum-bilardo-dik
    // Üstten görünüş: A soldan P'ye gelir (B P'de durur); sonra A θ ile yukarı, B (90° − θ) ile aşağı sapar.
    // o: {P: [x, y], th (°), L0, L1, L2 (px), cisim: (x, y, cls, ad) → svg, et0, et1, et2, aci (açı etiketi), ara (iki son konum arası kesikli çizgi etiketi)}
    const dikSahne = (f, o) => {
      const [px, py] = o.P, t = (o.th * Math.PI) / 180, c = Math.cos(t), sn = Math.sin(t);
      const A1 = [px + o.L1 * c, py - o.L1 * sn], B1 = [px + o.L2 * sn, py + o.L2 * c];
      let g = f.dashed(px - o.L0, py, px, py) + f.dashed(px, py, px + 70, py) + f.dashed(px, py, A1[0], A1[1]) + f.dashed(px, py, B1[0], B1[1]);
      g += o.cisim(px - o.L0, py, "obj", "A") + o.cisim(px, py, "obj", "B") + o.cisim(A1[0], A1[1], "ghost", "A") + o.cisim(B1[0], B1[1], "ghost", "B");
      g += f.arrow(px - o.L0 + 16, py, px - o.L0 + 52, py, "acc", 7);
      if (o.et0) g += et(f, px - o.L0 + 34, py - 16, o.et0, "middle");
      if (o.et1) g += et(f, A1[0] + 14, A1[1] - 4, o.et1);
      if (o.et2) g += et(f, B1[0] + 14, B1[1] + 4, o.et2);
      g += f.path(`M ${px + 34} ${py} A 34 34 0 0 0 ${px + 34 * c} ${py - 34 * sn}`, "thin") + et(f, px + 42 * Math.cos(t / 2) + 4, py - 42 * Math.sin(t / 2), o.aci || "θ", "start", 11);
      if (o.ara) g += f.line(A1[0], A1[1], B1[0], B1[1], "dash") + et(f, (A1[0] + B1[0]) / 2 + 10, (A1[1] + B1[1]) / 2 + 16, o.ara);
      return g;
    };
    const top = (f) => (x, y, cls, ad) => f.circle(x, y, 9, cls) + (cls === "obj" ? f.text(x, y, ad, { size: 10, cls: "b" }) : f.text(x, y, ad, { size: 10, cls: "mut" }));
    const figs = {
      1: (v, f) => { // bilardo masası (üstten)
        const s = f.svg(340, 220);
        s.add(f.rect(10, 10, 320, 200, "ghost", 8));
        s.add(dikSahne(f, { P: [130, 110], th: v.th, L0: 100, L1: 130 * (v.th === 37 ? 0.8 : 0.6), L2: 130 * (v.th === 37 ? 0.6 : 0.8), cisim: top(f), et0: "v_0", aci: f.$("th") + "°" }));
        s.add(et(f, 18, 26, "v₀ = " + f.$("v0") + " m/s", "start", 11), et(f, 18, 196, "t = " + f.$("t") + " s", "start", 11));
        return s;
      },
      2: (v, f) => { // curling taşları (üstten): son konumlar arası uzaklık sorulur
        const s = f.svg(340, 220), tas = (x, y, cls, ad) => f.circle(x, y, 11, cls) + f.rect(x - 6, y - 3, 12, 6, cls === "obj" ? "obj" : "ghost", 2) + f.text(x, y - 18, ad, { size: 10, cls: cls === "obj" ? "b" : "mut", halo: true });
        s.add(f.zemin("buz", 10, 330, 206));
        s.add(dikSahne(f, { P: [120, 104], th: v.th, L0: 92, L1: 130 * (v.th === 37 ? 0.8 : 0.6), L2: 130 * (v.th === 37 ? 0.6 : 0.8), cisim: tas, et0: "v_0", aci: f.$("th") + "°", ara: "d = ?" }));
        s.add(et(f, 18, 22, "v₀ = " + f.$("v0") + " m/s", "start", 11), et(f, 18, 40, "t = " + f.$("t") + " s", "start", 11));
        return s;
      },
      3: (v, f) => { // hava masası diskleri: A'nın sonraki hızı ve sapma açısı verilir
        const s = f.svg(340, 220), disk = (x, y, cls, ad) => f.circle(x, y, 11, cls) + f.circle(x, y, 4, cls === "obj" ? "obj" : "ghost") + f.text(x + (ad === "A" ? -14 : cls === "obj" ? -12 : 14), y + (ad === "B" && cls === "obj" ? 22 : -12), ad, { size: 10, cls: cls === "obj" ? "b" : "mut", halo: true });
        s.add(f.rect(10, 10, 320, 200, "obj", 4));
        for (let x = 40; x < 330; x += 40) for (let y = 50; y < 200; y += 40) s.add(f.dot(x, y, 1));
        s.add(dikSahne(f, { P: [130, 110], th: v.th, L0: 96, L1: 130 * (v.th === 37 ? 0.8 : 0.6), L2: 130 * (v.th === 37 ? 0.6 : 0.8), cisim: disk, et1: "v_A = " + f.$("v1") + " m/s", aci: f.$("th") + "°" }));
        s.add(et(f, 18, 196, "m = " + f.$("m") + " g", "start", 11));
        return s;
      },
      4: (v, f) => { // proton–proton saçılması (hedef proton durgun)
        const s = f.svg(340, 210), pr = (x, y, cls) => f.circle(x, y, 7, cls) + f.text(x, y, "+", { size: 10, cls: cls === "obj" ? "b" : "mut" });
        s.add(dikSahne(f, { P: [130, 104], th: v.th, L0: 100, L1: 130 * (v.th === 37 ? 0.8 : 0.6), L2: 130 * (v.th === 37 ? 0.6 : 0.8), cisim: pr, et0: "v_0", aci: f.$("th") + "°" }));
        s.add(et(f, 22, 74, FC(f, "gelen proton", "incoming proton", "einlaufendes Proton"), "start", 11), et(f, 140, 124, FC(f, "hedef", "target", "Ziel"), "start", 11));
        s.add(et(f, 18, 190, "v₀ = " + f.$("v0") + "·10⁶ m/s", "start", 11));
        return s;
      },
      5: (v, f) => { // buz pistinde iki eşit pak; B sürtünmeyle durur
        const s = f.svg(340, 220), pak = (x, y, cls, ad) => f.circle(x, y, 10, cls) + f.text(x, y - 17, ad, { size: 10, cls: cls === "obj" ? "b" : "mut", halo: true });
        s.add(f.rect(10, 10, 320, 200, "liq", 30), f.circle(290, 180, 22, "thin"));
        s.add(dikSahne(f, { P: [118, 104], th: v.th, L0: 92, L1: 130 * (v.th === 37 ? 0.8 : 0.6), L2: 130 * (v.th === 37 ? 0.6 : 0.8), cisim: pak, et0: "v_0", aci: f.$("th") + "°" }));
        s.add(et(f, 214, 26, "v₀ = " + f.$("v0") + " m/s", "start", 11), et(f, 214, 44, "μ = " + f.$("mu"), "start", 11));
        return s;
      },
    };
    const SC = (x) => `if(th == 37, ${x === "s" ? 0.6 : 0.8}, ${x === "s" ? 0.8 : 0.6})`; // sin θ / cos θ (37° ya da 53°)
    const ACI = { values: [37, 53] };
    const TRIG = ["(sin 37° = 0,6; sin 53° = 0,8)", "(sin 37° = 0.6; sin 53° = 0.8)", "(sin 37° = 0,6; sin 53° = 0,8)"];
    const DIK = ["Çarpışma esnektir ve kütleler eşit olduğundan, iki cisim çarpışmadan sonra birbirine dik doğrultularda hareket eder.", "The collision is elastic and the masses are equal, so after the collision the two bodies move in perpendicular directions.", "Der Stoß ist elastisch und die Massen sind gleich, daher bewegen sich die beiden Körper nach dem Stoß in zueinander senkrechten Richtungen."];
    // 1. adım ortak: bileşenlerle iki hız
    const ADIM1 = [
      "1. adım — momentumun bileşenleri (A, θ = {th}° ile sapar; B, A'ya dik gider): gelen doğrultuda v<sub>0</sub> = v<sub>A</sub>·cos θ + v<sub>B</sub>·sin θ, dik doğrultuda v<sub>A</sub>·sin θ = v<sub>B</sub>·cos θ. Buradan v<sub>A</sub> = v<sub>0</sub>·cos θ, v<sub>B</sub> = v<sub>0</sub>·sin θ.",
      "Step 1 — momentum components (A is deflected by θ = {th}°; B moves perpendicular to A): along the incoming direction v<sub>0</sub> = v<sub>A</sub>·cos θ + v<sub>B</sub>·sin θ, perpendicular to it v<sub>A</sub>·sin θ = v<sub>B</sub>·cos θ. Hence v<sub>A</sub> = v<sub>0</sub>·cos θ and v<sub>B</sub> = v<sub>0</sub>·sin θ.",
      "Schritt 1 — Impulskomponenten (A wird um θ = {th}° abgelenkt; B bewegt sich senkrecht zu A): in Einfallsrichtung v<sub>0</sub> = v<sub>A</sub>·cos θ + v<sub>B</sub>·sin θ, senkrecht dazu v<sub>A</sub>·sin θ = v<sub>B</sub>·cos θ. Daraus folgt v<sub>A</sub> = v<sub>0</sub>·cos θ und v<sub>B</sub> = v<sub>0</sub>·sin θ."];
    QB.add({
      id: "fiz12-momentum-bilardo-dik-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-bilardo-dik",
      celdiriciIsaret: true,
      unit: "cm", decimals: 0, answer: "ans",
      scenarios: [
        { // k1: bilardo — hedef topun t sonra çarpışma noktasına uzaklığı
          vars: { v0: { values: [1.5, 2, 2.5, 3, 4] }, th: ACI, t: { values: [0.2, 0.3, 0.4, 0.5] }, sn: SC("s"), cs: SC("c"),
            ans: "100 * v0 * sn * t", d1: "100 * v0 * cs * t", d2: "100 * v0 * t", d3: "100 * v0 * t / 2", d4: "100 * v0 * t * 0.707" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Yatay bilardo masasında A topu {v0} m/s hızla gidip duran, eşit kütleli B topuna merkezden kaçık çarpıyor. Çarpışmadan sonra A topu ilk doğrultusundan {th}° sapıyor. " + DIK[0] + " Çarpışmadan {t} s sonra B topu çarpışma noktasından kaç cm uzaktadır? (Sürtünme ve dönme etkisi önemsizdir; toplar bu sürede bandlara çarpmıyor.) " + TRIG[0],
            "On a level billiard table, ball A moving at {v0} m/s strikes the stationary ball B of equal mass off-centre. After the collision ball A is deflected by {th}° from its original direction. " + DIK[1] + " How far, in cm, is ball B from the point of collision {t} s after the collision? (Friction and spin are negligible; the balls do not reach the cushions in this time.) " + TRIG[1],
            "Auf einem waagerechten Billardtisch trifft Kugel A mit {v0} m/s außermittig auf die ruhende, gleich schwere Kugel B. Nach dem Stoß ist Kugel A um {th}° von ihrer ursprünglichen Richtung abgelenkt. " + DIK[2] + " Wie viele Zentimeter ist Kugel B {t} s nach dem Stoß vom Stoßpunkt entfernt? (Reibung und Drall sind vernachlässigbar; die Kugeln erreichen in dieser Zeit keine Bande.) " + TRIG[2])),
          steps: X((w) => [
            w(ADIM1[0] + " v<sub>B</sub> = {v0}·{sn} = {=v0*sn:2} m/s.", ADIM1[1] + " v<sub>B</sub> = {v0}·{sn} = {=v0*sn:2} m/s.", ADIM1[2] + " v<sub>B</sub> = {v0}·{sn} = {=v0*sn:2} m/s."),
            w("2. adım — B düzgün doğrusal hareket eder: d = v<sub>B</sub>·t = {=v0*sn:2}·{t} = {=v0*sn*t:3} m = {ans:0} cm.",
              "Step 2 — B moves uniformly in a straight line: d = v<sub>B</sub>·t = {=v0*sn:2}·{t} = {=v0*sn*t:3} m = {ans:0} cm.",
              "Schritt 2 — B bewegt sich gleichförmig geradlinig: d = v<sub>B</sub>·t = {=v0*sn:2}·{t} = {=v0*sn*t:3} m = {ans:0} cm."),
          ]),
        },
        { // k2: curling — t sonra iki taş arasındaki uzaklık (dik hızlar → Pisagor)
          vars: { v0: { values: [1.2, 1.5, 1.8, 2, 2.5] }, th: ACI, t: { values: [2, 3, 4] }, sn: SC("s"), cs: SC("c"),
            ans: "v0 * t", d1: "(sn + cs) * v0 * t", d2: "abs(cs - sn) * v0 * t", d3: "v0 * t / 2", d4: "cs * v0 * t" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Curling oyununda {v0} m/s hızla kayan A taşı, duran ve kütlesi kendisininkine eşit B taşına çarpıyor. Çarpışmadan sonra A taşı ilk doğrultusundan {th}° sapıyor. " + DIK[0] + " Taşların buzda yavaşlamasını önemsemezsek, çarpışmadan {t} s sonra iki taş arasındaki uzaklık kaç m olur? " + TRIG[0],
            "In a game of curling, stone A sliding at {v0} m/s hits stone B, which is at rest and has the same mass. After the collision stone A is deflected by {th}° from its original direction. " + DIK[1] + " If the slowing down of the stones on the ice is neglected, what is the distance between the two stones, in m, {t} s after the collision? " + TRIG[1],
            "Beim Curling trifft der mit {v0} m/s gleitende Stein A auf den ruhenden, gleich schweren Stein B. Nach dem Stoß ist Stein A um {th}° von seiner ursprünglichen Richtung abgelenkt. " + DIK[2] + " Wie groß ist der Abstand der beiden Steine in m {t} s nach dem Stoß, wenn man das Langsamerwerden auf dem Eis vernachlässigt? " + TRIG[2])),
          steps: X((w) => [
            w(ADIM1[0] + " v<sub>A</sub> = {=v0*cs:2} m/s, v<sub>B</sub> = {=v0*sn:2} m/s.", ADIM1[1] + " v<sub>A</sub> = {=v0*cs:2} m/s, v<sub>B</sub> = {=v0*sn:2} m/s.", ADIM1[2] + " v<sub>A</sub> = {=v0*cs:2} m/s, v<sub>B</sub> = {=v0*sn:2} m/s."),
            w("2. adım — {t} s sonra taşlar çarpışma noktasından {=v0*cs*t:2} m ve {=v0*sn*t:2} m uzaktadır; yolları dik olduğundan d = √({=v0*cs*t:2}² + {=v0*sn*t:2}²) = {ans:2} m (= v<sub>0</sub>·t).",
              "Step 2 — after {t} s the stones are {=v0*cs*t:2} m and {=v0*sn*t:2} m from the collision point; their paths are perpendicular, so d = √({=v0*cs*t:2}² + {=v0*sn*t:2}²) = {ans:2} m (= v<sub>0</sub>·t).",
              "Schritt 2 — nach {t} s sind die Steine {=v0*cs*t:2} m und {=v0*sn*t:2} m vom Stoßpunkt entfernt; ihre Bahnen stehen senkrecht, also d = √({=v0*cs*t:2}² + {=v0*sn*t:2}²) = {ans:2} m (= v<sub>0</sub>·t)."),
          ]),
        },
        { // k3: hava masası — A'nın sonraki hızı ve açısından gelen hız (ters), sonra B'nin kinetik enerjisi
          vars: { m: { values: [50, 80, 100, 120, 150] }, v1: { values: [0.4, 0.6, 0.8, 1, 1.2] }, th: ACI, sn: SC("s"), cs: SC("c"),
            v0: "v1 / cs", vB: "v0 * sn", ans: "0.5 * m / 1000 * vB * vB * 1000",
            d1: "0.5 * m * v1 * v1", d2: "0.5 * m * v0 * v0", d3: "m * vB * vB", d4: "0.5 * m * (v1 * sn) ^ 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          unit: "mJ", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Hava masasında kütlesi {m} g olan A diski, durmakta olan ve kütlesi aynı olan B diskine çarpıyor. Çarpışmadan sonra A diskinin hızı {v1} m/s ölçülüyor ve A, ilk doğrultusundan {th}° sapıyor. " + DIK[0] + " Çarpışmadan sonra B diskinin kinetik enerjisi kaç mJ'dür? " + TRIG[0],
            "On an air table, puck A of mass {m} g hits puck B, which is at rest and has the same mass. After the collision the speed of puck A is measured as {v1} m/s, and A is deflected by {th}° from its original direction. " + DIK[1] + " What is the kinetic energy of puck B after the collision, in mJ? " + TRIG[1],
            "Auf einem Lufttisch stößt Puck A der Masse {m} g auf den ruhenden, gleich schweren Puck B. Nach dem Stoß misst man für A die Geschwindigkeit {v1} m/s; A ist um {th}° von seiner ursprünglichen Richtung abgelenkt. " + DIK[2] + " Wie groß ist die kinetische Energie von Puck B nach dem Stoß in mJ? " + TRIG[2])),
          steps: X((w) => [
            w(ADIM1[0] + " Önce gelen hız: v<sub>0</sub> = v<sub>A</sub> / cos θ = {v1} / {cs} = {v0:2} m/s; sonra v<sub>B</sub> = {v0:2}·{sn} = {vB:2} m/s.",
              ADIM1[1] + " First the incoming speed: v<sub>0</sub> = v<sub>A</sub> / cos θ = {v1} / {cs} = {v0:2} m/s; then v<sub>B</sub> = {v0:2}·{sn} = {vB:2} m/s.",
              ADIM1[2] + " Zuerst die Anfangsgeschwindigkeit: v<sub>0</sub> = v<sub>A</sub> / cos θ = {v1} / {cs} = {v0:2} m/s; dann v<sub>B</sub> = {v0:2}·{sn} = {vB:2} m/s."),
            w("2. adım — E<sub>B</sub> = ½·m·v<sub>B</sub>² = ½·{=m/1000:3}·{vB:2}² ≈ {ans:1} mJ. (Kontrol: ½m·v<sub>A</sub>² + E<sub>B</sub> = ½m·v<sub>0</sub>² ≈ {=0.5*m*v0*v0:1} mJ; enerji korunuyor.)",
              "Step 2 — E<sub>B</sub> = ½·m·v<sub>B</sub>² = ½·{=m/1000:3}·{vB:2}² ≈ {ans:1} mJ. (Check: ½m·v<sub>A</sub>² + E<sub>B</sub> = ½m·v<sub>0</sub>² ≈ {=0.5*m*v0*v0:1} mJ; energy is conserved.)",
              "Schritt 2 — E<sub>B</sub> = ½·m·v<sub>B</sub>² = ½·{=m/1000:3}·{vB:2}² ≈ {ans:1} mJ. (Kontrolle: ½m·v<sub>A</sub>² + E<sub>B</sub> = ½m·v<sub>0</sub>² ≈ {=0.5*m*v0*v0:1} mJ; die Energie bleibt erhalten.)"),
          ]),
        },
        { // k4: proton–proton saçılması — geri tepen protonun kinetik enerjisi (keV) ve enerji kontrolü
          vars: { v0: { values: [2, 3, 4, 5, 6] }, th: ACI, sn: SC("s"), cs: SC("c"),
            E0: "0.5 * 1.67e-27 * (v0 * 1e6) ^ 2 / 1.6e-16", ans: "E0 * sn * sn",
            d1: "E0 * cs * cs", d2: "E0", d3: "E0 / 2", d4: "2 * E0 * sn * sn" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          unit: "keV", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Hızlandırıcıdan çıkan bir proton {v0}·10⁶ m/s hızla, hedefteki durgun bir protona çarpıyor ve esnek çarpışmada gelen proton ilk doğrultusundan {th}° sapıyor. Kütleler eşit olduğundan iki proton çarpışmadan sonra birbirine dik doğrultularda hareket eder. Hedef protonun çarpışmadan sonraki kinetik enerjisi kaç keV olur? (m<sub>p</sub> = 1,67·10⁻²⁷ kg, 1 eV = 1,6·10⁻¹⁹ J; elektriksel etkileşim yalnızca çarpışma anında önemlidir.) " + TRIG[0],
            "A proton leaving an accelerator at {v0}·10⁶ m/s hits a stationary proton in a target; in the elastic collision the incoming proton is deflected by {th}° from its original direction. Since the masses are equal, after the collision the two protons move in perpendicular directions. What is the kinetic energy of the target proton after the collision, in keV? (m<sub>p</sub> = 1.67·10⁻²⁷ kg, 1 eV = 1.6·10⁻¹⁹ J; the electric interaction matters only during the collision.) " + TRIG[1],
            "Ein Proton verlässt einen Beschleuniger mit {v0}·10⁶ m/s und trifft auf ein ruhendes Proton in einem Target; beim elastischen Stoß wird das einfallende Proton um {th}° von seiner ursprünglichen Richtung abgelenkt. Da die Massen gleich sind, bewegen sich die beiden Protonen nach dem Stoß in zueinander senkrechten Richtungen. Wie groß ist die kinetische Energie des Targetprotons nach dem Stoß in keV? (m<sub>p</sub> = 1,67·10⁻²⁷ kg, 1 eV = 1,6·10⁻¹⁹ J; die elektrische Wechselwirkung zählt nur während des Stoßes.) " + TRIG[2])),
          steps: X((w) => [
            w(ADIM1[0] + " v<sub>B</sub> = {v0}·10⁶·{sn} = {=v0*sn:2}·10⁶ m/s.", ADIM1[1] + " v<sub>B</sub> = {v0}·10⁶·{sn} = {=v0*sn:2}·10⁶ m/s.", ADIM1[2] + " v<sub>B</sub> = {v0}·10⁶·{sn} = {=v0*sn:2}·10⁶ m/s."),
            w("2. adım — E<sub>B</sub> = ½·m<sub>p</sub>·v<sub>B</sub>² = ½·1,67·10⁻²⁷·({=v0*sn:2}·10⁶)² J ≈ {ans:1} keV. Kontrol: gelen protonun enerjisi {E0:1} keV, saçılan protonunki {=E0*cs*cs:1} keV; toplam korunur.",
              "Step 2 — E<sub>B</sub> = ½·m<sub>p</sub>·v<sub>B</sub>² = ½·1.67·10⁻²⁷·({=v0*sn:2}·10⁶)² J ≈ {ans:1} keV. Check: the incoming proton has {E0:1} keV and the scattered proton {=E0*cs*cs:1} keV; the total is conserved.",
              "Schritt 2 — E<sub>B</sub> = ½·m<sub>p</sub>·v<sub>B</sub>² = ½·1,67·10⁻²⁷·({=v0*sn:2}·10⁶)² J ≈ {ans:1} keV. Kontrolle: das einfallende Proton hat {E0:1} keV, das gestreute {=E0*cs*cs:1} keV; die Summe bleibt erhalten."),
          ]),
        },
        { // k5: buz pistinde eşit kütleli iki pak — B sürtünmeyle durana dek yol
          vars: { v0: { values: [4, 5, 6, 8] }, th: ACI, mu: { values: [0.08, 0.1, 0.12] }, sn: SC("s"), cs: SC("c"),
            vB: "v0 * sn", ans: "vB * vB / (2 * mu * 10)",
            d1: "(v0 * cs) ^ 2 / (2 * mu * 10)", d2: "v0 * v0 / (2 * mu * 10)", d3: "vB * vB / (mu * 10)", d4: "vB / (2 * mu * 10)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          unit: "m", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Buz pistinde {v0} m/s hızla kayan A pakı, duran ve kütlesi kendisininkine eşit B pakına çarpıyor; çarpışmadan sonra A, ilk doğrultusundan {th}° sapıyor. " + DIK[0] + " Paklarla buz arasındaki kinetik sürtünme katsayısı {mu} ise B pakı duruncaya kadar kaç m kayar? (g = 10 m/s²; çarpışma çok kısa sürer.) " + TRIG[0],
            "On an ice rink, puck A sliding at {v0} m/s hits puck B, which is at rest and has the same mass; after the collision A is deflected by {th}° from its original direction. " + DIK[1] + " If the coefficient of kinetic friction between the pucks and the ice is {mu}, how far, in m, does puck B slide before it stops? (g = 10 m/s²; the collision is very short.) " + TRIG[1],
            "Auf einer Eisbahn trifft der mit {v0} m/s gleitende Puck A auf den ruhenden, gleich schweren Puck B; nach dem Stoß ist A um {th}° von seiner ursprünglichen Richtung abgelenkt. " + DIK[2] + " Die Gleitreibungszahl zwischen Pucks und Eis ist {mu}. Wie viele Meter gleitet Puck B, bis er stehen bleibt? (g = 10 m/s²; der Stoß dauert sehr kurz.) " + TRIG[2])),
          steps: X((w) => [
            w(ADIM1[0] + " v<sub>B</sub> = {v0}·{sn} = {vB:2} m/s.", ADIM1[1] + " v<sub>B</sub> = {v0}·{sn} = {vB:2} m/s.", ADIM1[2] + " v<sub>B</sub> = {v0}·{sn} = {vB:2} m/s."),
            w("2. adım — sürtünme işi B'nin kinetik enerjisini tüketir: μ·m·g·s = ½·m·v<sub>B</sub>² → s = v<sub>B</sub>²/(2μg) = {vB:2}² / (2·{mu}·10) ≈ {ans:1} m.",
              "Step 2 — the work of friction uses up B's kinetic energy: μ·m·g·s = ½·m·v<sub>B</sub>² → s = v<sub>B</sub>²/(2μg) = {vB:2}² / (2·{mu}·10) ≈ {ans:1} m.",
              "Schritt 2 — die Reibungsarbeit zehrt die kinetische Energie von B auf: μ·m·g·s = ½·m·v<sub>B</sub>² → s = v<sub>B</sub>²/(2μg) = {vB:2}² / (2·{mu}·10) ≈ {ans:1} m."),
          ]),
        },
      ],
    });
  }
})();
