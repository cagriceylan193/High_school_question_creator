// FİZİK · dalgalar (10; Maarif 10.4.2–10.4.4) — aile-35 kalıpları (K14 parti 32, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35.js) yeniden hesaplar.
//   aile35-yanki: iki yansıtıcı arasında yankı süreleri (zor)
//   aile35-iki-ortam: aynı ses kaynağının iki ortamda ulaşma süreleri arasındaki fark (zor)
//   aile35-atma: gergin ipte yansıyan atma ile diğer atmanın karşılaşması (zor)
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const OLCEKSIZ = (f) => FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich");

  // ---------- şekil: iki duvar arasında ses (yankı) ----------
  // o: {xp (0–1 kişinin konumu), labL, labR (yankı süre yazıları), dEt (genişlik), aEt (sol duvara uzaklık), bEt (sağ duvara uzaklık), extra}
  function yankiFig(f, o) {
    const s = f.svg(340, 170), xL = 30, xR = 310, yg = 120, xp = xL + o.xp * (xR - xL);
    s.add(f.ground(14, 326, yg), f.duvar(xL, 40, yg, 1), f.duvar(xR, 40, yg, -1), f.kisi(xp, yg, 46, 1));
    if (o.labL) s.add(f.vektorOk(xp - 10, 70, xL + 6, 70, "", { nokta: 0 }), f.text((xp + xL) / 2, 56, o.labL, { halo: true }));
    if (o.labR) s.add(f.vektorOk(xp + 10, 90, xR - 6, 90, "", { nokta: 0 }), f.text((xp + xR) / 2, 106, o.labR, { halo: true }));
    if (o.aEt) s.add(f.dimH(xL, xp, 138, o.aEt, true, true));
    if (o.bEt) s.add(f.dimH(xp, xR, 138, o.bEt, true, true));
    if (o.dEt) s.add(f.dimH(xL, xR, 28, o.dEt, false, true));
    if (o.nonScale) s.add(f.text(332, 164, OLCEKSIZ(f), { a: "end", cls: "mut", size: 11 }));
    return s;
  }
  // araç duvara yaklaşır
  function aracFig(f, o) {
    const s = f.svg(340, 160), xR = 310, yg = 100;
    s.add(f.ground(14, 326, yg), f.duvar(xR, 30, yg, -1), f.car(40, yg, 56), f.vektorOk(104, yg - 20, 150, yg - 20, "", { nokta: 0 }), f.text(127, yg - 32, o.u, { halo: true }));
    s.add(f.dimH(68, xR, 140, o.dEt, false, true));
    return s;
  }
  // düşey: gemi, denizaltı, taban
  function sonarFig(f, o) {
    const s = f.svg(340, 190), yS = 40, yB = 168;
    s.add(f.poly([[60, yS - 18], [130, yS - 18], [120, yS - 4], [70, yS - 4]], "obj"), f.line(95, yS - 18, 95, yS - 36), f.su(30, 320, yS - 4), f.ground(30, 320, yB));
    s.add(f.rect(150, 96, 70, 18, "obj", 9), f.rect(176, 88, 16, 8, "obj", 2), f.text(185, 106, "D"));
    s.add(f.vektorOk(95, yS + 4, 95, yB - 6, "", { nokta: 0 }), f.vektorOk(100, yS + 4, 100, 70, "", { nokta: 0, cls: "ln" }));
    s.add(f.text(130, 62, o.t1, { a: "start", halo: true }), f.text(110, 146, o.t2, { a: "start", halo: true }));
    s.add(f.dimV(250, 114, yB, o.hEt, false, true));
    if (o.nonScale) s.add(f.text(332, 184, OLCEKSIZ(f), { a: "end", cls: "mut", size: 11 }));
    return s;
  }

  // ======================= 1) iki yamaç / yansıtıcı arasında yankı =======================
  {
    QB.add({
      id: "fiz10-dalga-yanki-iki-yamac-zor", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "aile35-yanki", unit: U("m"), decimals: 0,
      scenarios: [
        { // k1 vadi genişliği
          vars: { t1: { values: [1, 2] }, t2: { values: [3, 4, 5] } }, answer: "170 * (t1 + t2)",
          distractors: ["340 * (t1 + t2)", "340 * t2", "170 * t2", "340 * (t2 - t1)", "170 * (t2 - t1)"],
          figure: (v, f) => yankiFig(f, { xp: 0.3, labL: "t₁ = " + f.n(v.t1) + " s", labR: "t₂ = " + f.n(v.t2) + " s", dEt: "d = ?", nonScale: true }),
          text: X((w) => w("Havada ses hızı 340 m/s'dir. İki dik yamaç arasındaki bir vadide duran bir gezgin bir çığlık atıyor; sol yamaçtan yansıyan yankıyı {t1} s, sağ yamaçtan yansıyan yankıyı {t2} s sonra duyuyor. Yamaçlar arasındaki uzaklık kaç m'dir?",
            "The speed of sound in air is 340 m/s. A hiker standing in a valley between two steep slopes shouts; the echo from the left slope arrives after {t1} s and the echo from the right slope after {t2} s. What is the distance between the slopes, in m?",
            "Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Ein Wanderer in einem Tal zwischen zwei steilen Hängen ruft; das Echo vom linken Hang kommt nach {t1} s, das vom rechten Hang nach {t2} s an. Wie groß ist der Abstand der Hänge, in m?")),
          steps: X((w) => [
            w("Her yankıda ses gidiş–dönüş yapar: sol yamaca uzaklık = 340 · {t1} / 2 = {=170*t1:0} m, sağ yamaca uzaklık = 340 · {t2} / 2 = {=170*t2:0} m.", "In each echo the sound travels there and back: distance to the left slope = 340 · {t1} / 2 = {=170*t1:0} m, to the right slope = 340 · {t2} / 2 = {=170*t2:0} m.", "Bei jedem Echo legt der Schall Hin- und Rückweg zurück: Abstand zum linken Hang = 340 · {t1} / 2 = {=170*t1:0} m, zum rechten Hang = 340 · {t2} / 2 = {=170*t2:0} m."),
            w("Yamaçlar arası uzaklık = {=170*t1:0} + {=170*t2:0} = {=170*(t1+t2):0} m.", "Distance between the slopes = {=170*t1:0} + {=170*t2:0} = {=170*(t1+t2):0} m.", "Abstand der Hänge = {=170*t1:0} + {=170*t2:0} = {=170*(t1+t2):0} m.")]),
        },
        { // k2 duvara yaklaşan araç: düdük yankısı
          vars: { u: { values: [10, 20, 30] }, t: { values: [2, 4, 6] }, d: "(340 + u) * t / 2" }, answer: "d",
          distractors: ["170 * t", "(340 - u) * t / 2", "340 * t", "u * t", "(340 + u) * t"],
          figure: (v, f) => aracFig(f, { u: "v = " + f.n(v.u) + " m/s", dEt: "d = ?" }),
          text: X((w) => w("Havada ses hızı 340 m/s'dir. Dik bir kaya duvara doğru {u} m/s sabit hızla ilerleyen bir araç korna çalıyor ve kornanın yankısını {t} s sonra duyuyor. Korna çalındığı anda araç duvardan kaç m uzaktaydı?",
            "The speed of sound in air is 340 m/s. A vehicle moving at a constant {u} m/s toward a steep rock wall sounds its horn and hears the echo {t} s later. How far from the wall was the vehicle when it sounded the horn, in m?",
            "Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Ein Fahrzeug fährt mit konstant {u} m/s auf eine steile Felswand zu, hupt und hört das Echo {t} s später. Wie weit war das Fahrzeug beim Hupen von der Wand entfernt, in m?")),
          steps: X((w) => [
            w("Ses duvara d yolu alır, geri dönerken araç da yaklaştığı için d − {u}·{t} yolu alır: 340·{t} = d + (d − {u}·{t}).", "The sound covers d to the wall and, since the vehicle keeps approaching, d − {u}·{t} on the way back: 340·{t} = d + (d − {u}·{t}).", "Der Schall legt d zur Wand zurück und, da das Fahrzeug weiterfährt, d − {u}·{t} zurück: 340·{t} = d + (d − {u}·{t})."),
            w("d = (340 + {u})·{t} / 2 = {=d:0} m.", "d = (340 + {u})·{t} / 2 = {=d:0} m.", "d = (340 + {u})·{t} / 2 = {=d:0} m.")]),
        },
        { // k3 sonar: denizaltının tabandan yüksekliği
          vars: { t1: { values: [0.6, 0.8, 1], decimals: 1 }, dt: { values: [0.2, 0.4, 0.6], decimals: 1 }, t2: "t1 + dt" }, answer: "750 * dt", decimals: 0,
          distractors: ["1500 * dt", "750 * t2", "750 * (t1 + t2)", "1500 * t1", "375 * dt"],
          figure: (v, f) => sonarFig(f, { t1: FC(f, "yankı: ", "echo: ", "Echo: ") + "t₁ = " + f.n(v.t1) + " s", t2: FC(f, "yankı: ", "echo: ", "Echo: ") + "t₂ = " + f.n(Math.round(v.t2 * 10) / 10) + " s", hEt: "h = ?", nonScale: true }),
          text: X((w) => w("Bir araştırma gemisi dikey doğrultuda ses darbesi gönderiyor. Suda ses hızı 1500 m/s'dir. Darbenin gemi altındaki bir denizaltıdan (D) yansıyan yankısı {t1} s, deniz tabanından yansıyan yankısı {=t2:1} s sonra alınıyor. Denizaltı, deniz tabanından kaç m yukarıdadır?",
            "A research ship sends a sound pulse vertically downward. The speed of sound in water is 1500 m/s. The echo from a submarine (D) below the ship arrives after {t1} s, the echo from the sea floor after {=t2:1} s. How many metres above the sea floor is the submarine?",
            "Ein Forschungsschiff sendet einen Schallimpuls senkrecht nach unten. Die Schallgeschwindigkeit im Wasser beträgt 1500 m/s. Das Echo eines U-Boots (D) unter dem Schiff kommt nach {t1} s, das Echo vom Meeresboden nach {=t2:1} s an. Wie viele Meter über dem Meeresboden befindet sich das U-Boot?")),
          steps: X((w) => [
            w("Gemi–denizaltı uzaklığı = 1500 · {t1} / 2 = {=750*t1:0} m; gemi–taban uzaklığı = 1500 · {=t2:1} / 2 = {=750*t2:0} m.", "Ship–submarine distance = 1500 · {t1} / 2 = {=750*t1:0} m; ship–floor distance = 1500 · {=t2:1} / 2 = {=750*t2:0} m.", "Abstand Schiff–U-Boot = 1500 · {t1} / 2 = {=750*t1:0} m; Abstand Schiff–Boden = 1500 · {=t2:1} / 2 = {=750*t2:0} m."),
            w("Denizaltı tabandan {=750*t2:0} − {=750*t1:0} = {=750*dt:0} m yukarıdadır.", "The submarine is {=750*t2:0} − {=750*t1:0} = {=750*dt:0} m above the floor.", "Das U-Boot ist {=750*t2:0} − {=750*t1:0} = {=750*dt:0} m über dem Boden.")]),
        },
        { // k4 yakın duvara uzaklık verilmiş: genişlik
          vars: { a: { values: [85, 170, 255] }, dt: { values: [0.5, 1, 1.5] } }, answer: "2 * a + 170 * dt",
          distractors: ["a + 170 * dt", "340 * dt + a", "2 * a + 340 * dt", "a + 340 * dt / 2 + a / 2", "4 * a + 170 * dt"],
          figure: (v, f) => yankiFig(f, { xp: 0.22, labL: "t₁", labR: "t₂", aEt: "a = " + f.n(v.a) + " m", dEt: "d = ?", nonScale: true }),
          text: X((w) => w("Havada ses hızı 340 m/s'dir. Bir kanyonda soldaki duvardan {a} m uzakta duran bir kişi bağırıyor; sağ duvardan gelen yankıyı, sol duvardan gelen yankıdan {dt} s sonra duyuyor. İki duvar arasındaki uzaklık kaç m'dir?",
            "The speed of sound in air is 340 m/s. A person standing {a} m from the left wall of a canyon shouts and hears the echo from the right wall {dt} s after the echo from the left wall. What is the distance between the two walls, in m?",
            "Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Eine Person, die {a} m von der linken Wand einer Schlucht entfernt steht, ruft und hört das Echo der rechten Wand {dt} s nach dem Echo der linken Wand. Wie groß ist der Abstand der beiden Wände, in m?")),
          steps: X((w) => [
            w("Yankılar arasındaki fark gidiş–dönüş yol farkından gelir: 2 (b − a) = 340 · {dt} ⇒ b − a = {=170*dt:0} m (b: sağ duvara uzaklık).", "The delay between the echoes comes from the extra round-trip path: 2 (b − a) = 340 · {dt} ⇒ b − a = {=170*dt:0} m (b: distance to the right wall).", "Die Verzögerung kommt vom zusätzlichen Hin- und Rückweg: 2 (b − a) = 340 · {dt} ⇒ b − a = {=170*dt:0} m (b: Abstand zur rechten Wand)."),
            w("b = {a} + {=170*dt:0} = {=a+170*dt:0} m; d = a + b = {a} + {=a+170*dt:0} = {=2*a+170*dt:0} m.", "b = {a} + {=170*dt:0} = {=a+170*dt:0} m; d = a + b = {a} + {=a+170*dt:0} = {=2*a+170*dt:0} m.", "b = {a} + {=170*dt:0} = {=a+170*dt:0} m; d = a + b = {a} + {=a+170*dt:0} = {=2*a+170*dt:0} m.")]),
        },
        { // k5 ortamın ses hızı
          vars: { i: { values: [1, 2, 3, 4] }, a: { values: [60, 90, 120] }, db: "pick(i, 85, 150, 300, 450)", dt: "pick(i, 0.5, 0.2, 0.4, 0.6)", b: "a + db" },
          unit: U("m/s"), decimals: 0, answer: "2 * db / dt",
          distractors: ["db / dt", "4 * db / dt", "2 * b / dt", "(a + b) / dt", "2 * a / dt"],
          figure: (v, f) => yankiFig(f, { xp: 0.3, labL: "t₁", labR: "t₂ = t₁ + " + f.n(v.dt) + " s", aEt: "a = " + f.n(v.a) + " m", bEt: "b = " + f.n(v.b) + " m", nonScale: true }),
          text: X((w) => w("Bir gölde, ses kaynağı ve alıcı olarak çalışan bir sonar bir kişinin yanına yerleştirilmiş; kişi iki dikey duvara olan uzaklıklarını {a} m ve {b} m olarak ölçmüştür. Gönderilen darbenin yakın duvardan dönen yankısı ile uzak duvardan dönen yankısı arasındaki süre {dt} s ölçülüyor. Ortamda sesin hızı kaç m/s'dir?",
            "A sonar acting as a sound source and receiver is placed beside a person at a lake; the person has measured the distances to two vertical walls as {a} m and {b} m. The time between the echo from the nearer wall and the echo from the farther wall is measured as {dt} s. What is the speed of sound in the medium, in m/s?",
            "An einem See steht neben einer Person ein Sonar, das als Schallquelle und Empfänger dient; die Person hat die Abstände zu zwei senkrechten Wänden mit {a} m und {b} m gemessen. Die Zeit zwischen dem Echo der näheren und dem der weiter entfernten Wand beträgt {dt} s. Wie groß ist die Schallgeschwindigkeit im Medium, in m/s?")),
          steps: X((w) => [
            w("Uzak duvar için ekstra yol, gidiş–dönüş olduğundan 2 (b − a) = 2 · {db} = {=2*db:0} m'dir.", "The extra path for the farther wall is a round trip: 2 (b − a) = 2 · {db} = {=2*db:0} m.", "Der zusätzliche Weg zur ferneren Wand ist ein Hin- und Rückweg: 2 (b − a) = 2 · {db} = {=2*db:0} m."),
            w("v = {=2*db:0} / {dt} = {=2*db/dt:0} m/s.", "v = {=2*db:0} / {dt} = {=2*db/dt:0} m/s.", "v = {=2*db:0} / {dt} = {=2*db/dt:0} m/s.")]),
        },
      ],
    });
  }

  // ---------- şekil: iki ortamda ses ----------
  function ortamFig(f, o) {
    const s = f.svg(340, 170);
    if (o.tur === "ray") {
      s.add(f.line(20, 96, 320, 96, "ln thick"), f.line(20, 104, 320, 104, "ln thick"));
      for (let x = 34; x < 320; x += 24) s.add(f.line(x, 92, x, 108, "thin"));
      s.add(f.kisi(40, 92, 42, 1), f.kisi(296, 92, 42, 1), f.dimH(40, 296, 124, o.dEt, true, true));
      s.add(f.text(168, 62, FC(f, "hava yolu", "air path", "Luftweg"), { cls: "mut", halo: true }), f.text(168, 80, FC(f, "çelik ray", "steel rail", "Stahlschiene"), { cls: "mut", halo: true }));
    } else if (o.tur === "boru") {
      s.add(f.rect(20, 86, 300, 14, "obj", 7), f.rect(20, 40, 18, 40, "obj", 2), f.circle(300, 62, 8));
      s.add(f.text(29, 30, FC(f, "kaynak", "source", "Quelle"), { halo: true }), f.text(300, 40, FC(f, "alıcı", "receiver", "Empfänger"), { halo: true }));
      s.add(f.dimH(29, 300, 124, o.dEt, true, true), f.text(170, 70, FC(f, "metal boru hattı", "metal pipeline", "Metallrohrleitung"), { cls: "mut", halo: true }));
    } else if (o.tur === "deniz") {
      s.add(f.su(14, 326, 84), f.poly([[40, 70], [100, 70], [92, 84], [48, 84]], "obj"), f.line(70, 70, 70, 50), f.rect(270, 76, 50, 6, "obj"), f.line(278, 82, 278, 98), f.line(312, 82, 312, 98), f.kisi(296, 76, 44, -1));
      s.add(f.circle(296, 112, 6), f.line(296, 82, 296, 106), f.dimH(70, 296, 136, o.dEt, true, true), f.ground(14, 326, 160));
      s.add(f.text(262, 118, FC(f, "hidrofon", "hydrophone", "Hydrophon"), { a: "end", cls: "mut", halo: true }), f.text(40, 44, FC(f, "patlama", "blast", "Explosion"), { a: "start", halo: true }));
    } else if (o.tur === "kablo") {
      s.add(f.su(14, 326, 40), f.ground(14, 326, 150), f.line(36, 138, 300, 138, "ln thick"), f.rect(20, 118, 20, 20, "obj", 2), f.circle(304, 128, 7));
      s.add(f.text(30, 100, FC(f, "çekiç darbesi", "hammer blow", "Hammerschlag"), { a: "start", halo: true }), f.text(296, 100, FC(f, "dalgıç", "diver", "Taucher"), { a: "end", halo: true }));
      s.add(f.text(168, 118, FC(f, "çelik kablo", "steel cable", "Stahlkabel"), { cls: "mut", halo: true }), f.dimH(30, 304, 166, o.dEt, true, true));
    } else {
      s.add(f.rect(24, 54, 280, 14, "obj", 7), f.rect(24, 100, 280, 14, "obj", 7), f.rect(12, 46, 12, 76, "obj", 2), f.circle(316, 61, 6), f.circle(316, 107, 6));
      s.add(f.text(164, 40, FC(f, "hava dolu boru", "air-filled pipe", "luftgefülltes Rohr"), { cls: "mut", halo: true }), f.text(164, 134, FC(f, "helyum dolu boru", "helium-filled pipe", "heliumgefülltes Rohr"), { cls: "mut", halo: true }));
      s.add(f.text(18, 30, FC(f, "kaynak", "source", "Quelle"), { halo: true }), f.dimH(24, 316, 154, o.dEt, true, true));
    }
    if (o.dtEt) s.add(f.text(332, 14, o.dtEt, { a: "end", halo: true }));
    return s;
  }

  // ======================= 2) iki ortamda ses: varış süresi farkı =======================
  {
    const DT1 = { k: { values: [1, 2, 3, 4] }, dt: "0.7 * k", d: "255 * k" };
    QB.add({
      id: "fiz10-dalga-ses-iki-ortam-gecikme-zor", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "aile35-iki-ortam", unit: U("m"), decimals: 0,
      scenarios: [
        { // k1 çelik ray: uzaklık
          vars: DT1, answer: "d",
          distractors: ["340 * dt", "5100 * dt", "dt * 5440", "170 * dt", "dt * 340 * 5100 / (5100 + 340)"],
          figure: (v, f) => ortamFig(f, { tur: "ray", dEt: "d = ?", dtEt: "Δt = " + f.n(Math.round(v.dt * 10) / 10) + " s" }),
          text: X((w) => w("Bir demiryolunda uzaktaki bir işçi çelik rayı çekiçle vuruyor. Yakındaki bir mühendis darbenin sesini önce raydan, sonra havadan duyuyor; iki ses arasında {=dt:1} s var. Ses çelik rayda 5100 m/s, havada ise 340 m/s hızla yayıldığına göre işçi mühendisten kaç m uzaktadır?",
            "A worker far away on a railway hits a steel rail with a hammer. An engineer nearby hears the sound first through the rail and then through the air; the two sounds are {=dt:1} s apart. The speed of sound is 340 m/s in air and 5100 m/s in steel. How far is the worker from the engineer, in m?",
            "Ein Arbeiter schlägt weit entfernt mit einem Hammer auf eine Stahlschiene. Ein Ingenieur in der Nähe hört den Schall zuerst durch die Schiene, dann durch die Luft; zwischen beiden Geräuschen liegen {=dt:1} s. Die Schallgeschwindigkeit beträgt in Luft 340 m/s und in Stahl 5100 m/s. Wie weit ist der Arbeiter vom Ingenieur entfernt, in m?")),
          steps: X((w) => [
            w("Havadaki süre t_h = d/340, raydaki süre t_r = d/5100; aradaki fark Δt = d (1/340 − 1/5100) = d · 14/5100.", "Time through air t_a = d/340, through the rail t_r = d/5100; the difference Δt = d (1/340 − 1/5100) = d · 14/5100.", "Zeit durch die Luft t_L = d/340, durch die Schiene t_S = d/5100; der Unterschied Δt = d (1/340 − 1/5100) = d · 14/5100."),
            w("d = {=dt:1} · 5100 / 14 = {=d:0} m.", "d = {=dt:1} · 5100 / 14 = {=d:0} m.", "d = {=dt:1} · 5100 / 14 = {=d:0} m.")]),
        },
        { // k2 metal boru hattı: ses hızı
          vars: { t2: { values: [0.4, 0.5, 0.6], decimals: 1 }, dt: "6 - t2" }, unit: U("m/s"), decimals: 0, answer: "2040 / t2",
          distractors: ["2040 / dt", "340 * dt / t2", "2040 / (t2 + 6)", "340 * (6 - dt)", "2040 / 6 + 340"],
          figure: (v, f) => ortamFig(f, { tur: "boru", dEt: "d = 2040 m", dtEt: "Δt = " + f.n(Math.round(v.dt * 10) / 10) + " s" }),
          text: X((w) => w("Uzunluğu 2040 m olan metal bir boru hattının bir ucuna çekiçle vuruluyor. Diğer uçtaki bir alıcı, sesi önce boru metalinden sonra havadan alıyor ve iki ses arasındaki süre {=dt:1} s ölçülüyor. Havada ses hızı 340 m/s'dir. Sesin metaldeki hızı kaç m/s'dir?",
            "One end of a 2040 m long metal pipeline is struck with a hammer. A receiver at the other end picks up the sound first through the metal and then through the air; the time between the two sounds is {=dt:1} s. The speed of sound in air is 340 m/s. What is the speed of sound in the metal, in m/s?",
            "Auf ein Ende einer 2040 m langen Metallrohrleitung wird mit einem Hammer geschlagen. Ein Empfänger am anderen Ende nimmt den Schall zuerst durch das Metall und dann durch die Luft auf; die Zeit zwischen beiden Geräuschen beträgt {=dt:1} s. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie groß ist die Schallgeschwindigkeit im Metall, in m/s?")),
          steps: X((w) => [
            w("Havada geçen süre t_h = 2040 / 340 = 6 s. Metalden gelen ses Δt kadar önce ulaşır: t_m = 6 − {=dt:1} = {=t2:1} s.", "Time through air t_a = 2040 / 340 = 6 s. The sound through the metal arrives Δt earlier: t_m = 6 − {=dt:1} = {=t2:1} s.", "Zeit durch die Luft t_L = 2040 / 340 = 6 s. Der Schall im Metall kommt Δt früher an: t_M = 6 − {=dt:1} = {=t2:1} s."),
            w("v_m = 2040 / {=t2:1} = {=2040/t2:0} m/s.", "v_m = 2040 / {=t2:1} = {=2040/t2:0} m/s.", "v_M = 2040 / {=t2:1} = {=2040/t2:0} m/s.")]),
        },
        { // k3 su altı patlama: Δt isteniyor
          vars: { d: { values: [510, 1020, 2550, 5100] } }, unit: U("s"), decimals: 2, answer: "d / 340 - d / 1500",
          distractors: ["d / 340", "d / 1500", "d / 340 + d / 1500", "d / (340 - 1500)", "d / 340 - d / 1500 + 1"],
          figure: (v, f) => ortamFig(f, { tur: "deniz", dEt: "d = " + f.n(v.d) + " m" }),
          text: X((w) => w("Denizde bir teknede yapılan sualtı patlamasının sesi, {d} m uzaklıktaki kıyıda hem suya yerleştirilmiş bir hidrofonla hem de havadan duyuluyor. Ses hızı suda 1500 m/s, havada 340 m/s olduğuna göre hidrofon sesi, kıyıdaki kişiden kaç saniye önce algılar?",
            "The sound of an underwater blast made from a boat at sea is picked up {d} m away on the shore both by a hydrophone in the water and through the air. The speed of sound is 1500 m/s in water and 340 m/s in air. By how many seconds does the hydrophone detect the sound before the person on the shore hears it?",
            "Der Schall einer Unterwasserexplosion von einem Boot auf See wird {d} m entfernt am Ufer sowohl von einem Hydrophon im Wasser als auch durch die Luft wahrgenommen. Die Schallgeschwindigkeit beträgt im Wasser 1500 m/s und in Luft 340 m/s. Um wie viele Sekunden früher registriert das Hydrophon den Schall als die Person am Ufer?")),
          steps: X((w) => [
            w("Havada: t_h = {d} / 340 = {=d/340:2} s. Suda: t_s = {d} / 1500 = {=d/1500:2} s.", "Through air: t_a = {d} / 340 = {=d/340:2} s. Through water: t_w = {d} / 1500 = {=d/1500:2} s.", "Durch die Luft: t_L = {d} / 340 = {=d/340:2} s. Durch das Wasser: t_W = {d} / 1500 = {=d/1500:2} s."),
            w("Fark: Δt = {=d/340:2} − {=d/1500:2} = {=d/340-d/1500:2} s.", "Difference: Δt = {=d/340:2} − {=d/1500:2} = {=d/340-d/1500:2} s.", "Unterschied: Δt = {=d/340:2} − {=d/1500:2} = {=d/340-d/1500:2} s.")]),
        },
        { // k4 deniz tabanındaki çelik kablo ve su: uzaklık
          vars: { dt: { values: [1, 2, 3] }, d: "2125 * dt" }, answer: "d",
          distractors: ["1500 * dt", "5100 * dt", "3600 * dt", "1500 * dt * 5100 / (5100 + 1500)", "dt * 2125 / 2"],
          figure: (v, f) => ortamFig(f, { tur: "kablo", dEt: "d = ?", dtEt: "Δt = " + f.n(v.dt) + " s" }),
          text: X((w) => w("Deniz tabanına serilmiş uzun bir çelik kablonun bir ucuna çekiçle vuruluyor. Diğer uçtaki bir dalgıç sesi önce kablodan, sonra sudan duyuyor; iki ses arasında {dt} s var. Ses çelikte 5100 m/s, suda ise 1500 m/s hızla yayıldığına göre çekiç darbesi dalgıçtan kaç m uzaktadır?",
            "A hammer strikes one end of a long steel cable laid on the sea floor. A diver at the other end hears the sound first through the cable and then through the water; the two sounds are {dt} s apart. The speed of sound is 5100 m/s in steel and 1500 m/s in water. How far from the diver is the hammer blow, in m?",
            "Auf ein Ende eines langen, auf dem Meeresboden verlegten Stahlkabels wird mit einem Hammer geschlagen. Ein Taucher am anderen Ende hört den Schall zuerst durch das Kabel, dann durch das Wasser; zwischen beiden Geräuschen liegen {dt} s. Die Schallgeschwindigkeit beträgt in Stahl 5100 m/s und in Wasser 1500 m/s. Wie weit ist der Hammerschlag vom Taucher entfernt, in m?")),
          steps: X((w) => [
            w("Suda t_s = d/1500, kabloda t_k = d/5100; fark Δt = d (1/1500 − 1/5100) = d · 3600 / 7 650 000 = d / 2125.", "In water t_w = d/1500, in the cable t_c = d/5100; difference Δt = d (1/1500 − 1/5100) = d · 3600 / 7 650 000 = d / 2125.", "Im Wasser t_W = d/1500, im Kabel t_K = d/5100; Unterschied Δt = d (1/1500 − 1/5100) = d · 3600 / 7 650 000 = d / 2125."),
            w("d = 2125 · {dt} = {d} m.", "d = 2125 · {dt} = {d} m.", "d = 2125 · {dt} = {d} m.")]),
        },
        { // k5 hava ve helyum dolu iki boru: helyumdaki süre
          vars: { d: { values: [1020, 2040, 3060, 4080] }, dt: "d / 340 - d / 1020" }, unit: U("s"), decimals: 0, answer: "d / 1020",
          distractors: ["dt", "d / 340", "2 * dt", "dt / 3", "dt * 3"],
          figure: (v, f) => ortamFig(f, { tur: "helyum", dEt: "d", dtEt: "Δt = " + f.n(Math.round(v.dt)) + " s" }),
          text: X((w) => w("Bir fizik şovunda, biri havayla, diğeri helyumla dolu aynı uzunlukta iki boru bulunuyor. Her ikisinin bir ucundan aynı anda ses verilince diğer uçtaki alıcılardan helyum borusundaki sesi {=dt:0} s önce algılıyor. Ses helyum içinde yaklaşık 1020 m/s, havada ise 340 m/s hızla yayıldığına göre sesin helyum borusunu geçmesi kaç saniye sürmüştür?",
            "In a physics show there are two pipes of the same length, one filled with air and one with helium. A sound is made at the same instant at one end of both; the receivers at the other ends detect the sound in the helium pipe {=dt:0} s earlier. The speed of sound is 340 m/s in air and about 1020 m/s in helium. How many seconds did the sound take to travel along the helium pipe?",
            "In einer Physikshow gibt es zwei gleich lange Rohre, eines mit Luft, eines mit Helium gefüllt. Ein Ton wird gleichzeitig an einem Ende beider Rohre erzeugt; die Empfänger am anderen Ende registrieren den Schall im Heliumrohr {=dt:0} s früher. Die Schallgeschwindigkeit beträgt in Luft 340 m/s und in Helium etwa 1020 m/s. Wie viele Sekunden brauchte der Schall durch das Heliumrohr?")),
          steps: X((w) => [
            w("Aynı uzunluk için 340 t_h = 1020 t_he ⇒ t_h = 3 t_he; fark t_h − t_he = 2 t_he = {=dt:0} s.", "For the same length 340 t_a = 1020 t_he ⇒ t_a = 3 t_he; the difference t_a − t_he = 2 t_he = {=dt:0} s.", "Bei gleicher Länge gilt 340 t_L = 1020 t_He ⇒ t_L = 3 t_He; der Unterschied t_L − t_He = 2 t_He = {=dt:0} s."),
            w("t_he = {=dt:0} / 2 = {=d/1020:0} s.", "t_he = {=dt:0} / 2 = {=d/1020:0} s.", "t_He = {=dt:0} / 2 = {=d/1020:0} s.")]),
        },
      ],
    });
  }

  // ---------- şekil: gergin ipte iki atma ----------
  // o: {L (m), x0, xb (m), uc, A, B (px genlik), et A/B, dEts}
  function atmaFig(f, o) {
    const s = f.svg(340, 204), x1 = 20, x2 = 310, sc = (x2 - x1) / o.L, y = 70;
    const px = (m) => x1 + m * sc;
    s.add(f.ipAtmasi({ x1, x2, y, uc: o.uc, denge: true, atmalar: [{ x: px(o.x0), A: o.hA, s: 12, yon: o.yonA || 1, et: o.etA }, { x: px(o.xb), A: o.hB, s: 12, yon: o.yonB || 1, et: o.etB }] }));
    const cuk = o.hA < 0 || o.hB < 0;
    if (o.xaEt) s.add(f.dimH(x1, px(o.x0), cuk ? 140 : 108, o.xaEt, true, true));
    if (o.xbEt) s.add(f.dimH(x1, px(o.xb), cuk ? 172 : 142, o.xbEt, true, true));
    s.add(f.text(x2 + 8, cuk ? 22 : 128, o.ucEt || "", { a: "end", cls: "mut", halo: true }));
    if (o.extra) s.add(f.text(332, cuk ? 198 : 168, o.extra, { a: "end", cls: "mut", size: 11, halo: true }));
    return s;
  }

  // ======================= 3) yansıyan atma ile diğer atmanın karşılaşması =======================
  {
    const TP = { i: { values: [1, 2, 3, 4, 5] }, L: "pick(i, 24, 30, 20, 36, 16)", xa: "pick(i, 12, 18, 10, 24, 8)", xb: "pick(i, 4, 6, 2, 6, 4)", v: "pick(i, 4, 3, 2, 6, 2)", xm: "(2 * L - xa + xb) / 2", t: "(xm - xb) / v" };
    QB.add({
      id: "fiz10-dalga-atma-yansima-karsilasma-zor", subject: "fizik", topic: "dalga", grade: 10, level: 3,
      aile: "aile35-atma", unit: U("s"), decimals: 1,
      scenarios: [
        { // k1 sabit uç: buluşma zamanı
          vars: { ...TP }, answer: "t",
          distractors: ["(L - xa) / v", "(L - xb) / v", "(xa - xb) / v", "(2 * L - xa) / v", "(L - xa + xb) / v"],
          figure: (v, f) => atmaFig(f, { L: v.L, x0: v.xa, xb: v.xb, uc: "sabit", hA: 28, hB: 28, etA: "A", etB: "B", xaEt: "x_A = " + f.n(v.xa) + " m", xbEt: "x_B = " + f.n(v.xb) + " m", ucEt: "L = " + f.n(v.L) + " m", extra: "v = " + f.n(v.v) + " m/s" }),
          text: X((w) => w("Sol ucu elde tutulan, sağ ucu duvara sabitlenmiş {L} m uzunluğundaki gergin bir ipte, sol uçtan {xa} m uzaklıktaki A atması ve {xb} m uzaklıktaki B atması aynı anda sağa doğru yayılmaya başlıyor. Atmaların ipteki hızı {v} m/s'dir. A atması duvardan yansıdıktan sonra B atması ile ilk kez kaç s sonra karşılaşır (merkezleri çakışır)?",
            "On a taut rope {L} m long, held at the left end and fixed to a wall at the right end, pulse A at {xa} m and pulse B at {xb} m from the left end start travelling to the right at the same time. The pulses travel at {v} m/s along the rope. After A has reflected from the wall, how many seconds after the start does it first meet pulse B (centres coincide)?",
            "Auf einem {L} m langen gespannten Seil, links gehalten und rechts an einer Wand befestigt, laufen der Puls A bei {xa} m und der Puls B bei {xb} m vom linken Ende gleichzeitig nach rechts los. Die Pulse laufen mit {v} m/s. Nach wie vielen Sekunden trifft A nach der Reflexion an der Wand erstmals auf B (Mittelpunkte fallen zusammen)?")),
          steps: X((w) => [
            w("A duvara kadar {=L-xa:0} m gidip geri döner; karşılaşma noktası x_m'de A'nın yolu (L − x_A) + (L − x_m), B'nin yolu x_m − x_B olur ve yollar eşittir: x_m = (2L − x_A + x_B)/2 = {=xm:0} m.", "A travels {=L-xa:0} m to the wall and back; at the meeting point x_m A has covered (L − x_A) + (L − x_m) and B has covered x_m − x_B, and these are equal: x_m = (2L − x_A + x_B)/2 = {=xm:0} m.", "A legt {=L-xa:0} m bis zur Wand und zurück; am Treffpunkt x_m hat A (L − x_A) + (L − x_m) und B x_m − x_B zurückgelegt, beide gleich: x_m = (2L − x_A + x_B)/2 = {=xm:0} m."),
            w("t = (x_m − x_B)/v = ({=xm:0} − {xb}) / {v} = {=t:1} s.", "t = (x_m − x_B)/v = ({=xm:0} − {xb}) / {v} = {=t:1} s.", "t = (x_m − x_B)/v = ({=xm:0} − {xb}) / {v} = {=t:1} s.")]),
        },
        { // k2 zıt yönlü, biri ters atma: karşılaşma zamanı
          vars: { i: { values: [1, 2, 3, 4] }, L: "pick(i, 30, 20, 36, 40)", xa: "pick(i, 6, 2, 6, 4)", xb: "pick(i, 24, 16, 30, 34)", v: "pick(i, 3, 2, 6, 3)", t: "(xb - xa) / (2 * v)" },
          unit: U("s"), decimals: 1, answer: "t",
          distractors: ["(xb - xa) / v", "(xb - xa) / (4 * v)", "xb / v", "(L - xa) / (2 * v)", "(xb + xa) / (2 * v)"],
          figure: (v, f) => atmaFig(f, { L: v.L, x0: v.xa, xb: v.xb, uc: "", hA: 28, hB: -28, yonA: 1, yonB: -1, etA: "A", etB: "B", xaEt: "x_A = " + f.n(v.xa) + " m", xbEt: "x_B = " + f.n(v.xb) + " m", ucEt: "L = " + f.n(v.L) + " m", extra: "v = " + f.n(v.v) + " m/s" }),
          text: X((w) => w("{L} m uzunluğundaki gergin bir ipin sol ucundan {xa} m uzaklıktaki A atması (tümsek) sağa, sol ucundan {xb} m uzaklıktaki B atması (çukur) sola doğru aynı anda yayılmaya başlıyor. Atmaların ipteki hızı {v} m/s'dir. Atmalar yola çıkışlarından kaç s sonra üst üste biner (merkezleri çakışır)?",
            "On a taut rope {L} m long, pulse A (a crest) at {xa} m from the left end starts moving right and pulse B (a trough) at {xb} m from the left end starts moving left at the same time. The pulses travel at {v} m/s along the rope. How many seconds after the start do the pulses overlap (centres coincide)?",
            "Auf einem {L} m langen gespannten Seil läuft der Puls A (Wellenberg) bei {xa} m vom linken Ende nach rechts und gleichzeitig der Puls B (Wellental) bei {xb} m vom linken Ende nach links los. Die Pulse laufen mit {v} m/s. Nach wie vielen Sekunden überlagern sich die Pulse (Mittelpunkte fallen zusammen)?")),
          steps: X((w) => [
            w("Zıt yönde ilerlediklerinden yaklaşma hızı 2v = {=2*v:0} m/s'dir; aralarındaki mesafe {xb} − {xa} = {=xb-xa:0} m.", "They move in opposite directions, so the closing speed is 2v = {=2*v:0} m/s; the gap is {xb} − {xa} = {=xb-xa:0} m.", "Sie laufen gegeneinander, die Annäherungsgeschwindigkeit ist 2v = {=2*v:0} m/s; der Abstand beträgt {xb} − {xa} = {=xb-xa:0} m."),
            w("t = {=xb-xa:0} / {=2*v:0} = {=t:1} s. (Tümsek ile çukur üst üste binince yer değiştirmeler birbirini götürür.)", "t = {=xb-xa:0} / {=2*v:0} = {=t:1} s. (When crest and trough overlap, their displacements cancel.)", "t = {=xb-xa:0} / {=2*v:0} = {=t:1} s. (Überlagern sich Berg und Tal, heben sich die Auslenkungen auf.)")]),
        },
        { // k3 ters: hız, serbest uç, B çukur
          vars: { i: { values: [1, 2, 3, 4] }, L: "pick(i, 40, 30, 50, 18)", xa: "pick(i, 24, 10, 30, 6)", xb: "pick(i, 6, 2, 10, 2)", t: "pick(i, 5, 6, 6, 7)", xm: "(2 * L - xa + xb) / 2", v: "(xm - xb) / t" },
          unit: U("m/s"), decimals: 0, answer: "v",
          distractors: ["(L - xa) / t", "(xm - xb) / (2 * t)", "xm / t", "(2 * L - xa) / t", "(L - xb) / t"],
          figure: (v, f) => atmaFig(f, { L: v.L, x0: v.xa, xb: v.xb, uc: "serbest", hA: 28, hB: -28, etA: "A", etB: "B", xaEt: "x_A = " + f.n(v.xa) + " m", xbEt: "x_B = " + f.n(v.xb) + " m", ucEt: "L = " + f.n(v.L) + " m", extra: "t = " + f.n(v.t) + " s" }),
          text: X((w) => w("Sağ ucu sürtünmesiz bir çubukta serbestçe kayan halkaya bağlı {L} m'lik gergin bir ipte A atması (tümsek) sol uçtan {xa} m, B atması (çukur) {xb} m uzaklıktan aynı anda sağa doğru yola çıkıyor. A atması serbest uçtan yansıdıktan sonra, yola çıkışlarından {t} s sonra B ile karşılaşıyor. Atmaların ipteki hızı kaç m/s'dir?",
            "On a taut rope {L} m long whose right end is tied to a ring sliding freely on a frictionless rod, pulse A (a crest) starts {xa} m and pulse B (a trough) {xb} m from the left end, both travelling right at the same time. After A has reflected from the free end, it meets B {t} s after the start. What is the speed of the pulses along the rope, in m/s?",
            "Auf einem {L} m langen gespannten Seil, dessen rechtes Ende an einem auf einer reibungsfreien Stange gleitenden Ring hängt, laufen der Puls A (Berg) bei {xa} m und der Puls B (Tal) bei {xb} m vom linken Ende gleichzeitig nach rechts los. Nach der Reflexion am freien Ende trifft A {t} s nach dem Start auf B. Wie groß ist die Geschwindigkeit der Pulse auf dem Seil, in m/s?")),
          steps: X((w) => [
            w("Serbest uçta yansıma sırasında atma ters dönmez; yolları eşit olduğundan x_m = (2L − x_A + x_B)/2 = {=xm:0} m.", "A pulse is not inverted at a free end; the paths are equal, so x_m = (2L − x_A + x_B)/2 = {=xm:0} m.", "Am freien Ende wird der Puls nicht invertiert; die Wege sind gleich, also x_m = (2L − x_A + x_B)/2 = {=xm:0} m."),
            w("B atması {t} s'de x_m − x_B = {=xm-xb:0} m gider: v = {=xm-xb:0} / {t} = {=v:0} m/s.", "B covers x_m − x_B = {=xm-xb:0} m in {t} s: v = {=xm-xb:0} / {t} = {=v:0} m/s.", "B legt in {t} s x_m − x_B = {=xm-xb:0} m zurück: v = {=xm-xb:0} / {t} = {=v:0} m/s.")]),
        },
        { // k4 sabit uç: üst üste binme, bileşke yer değiştirme
          vars: { a: { values: [2, 3, 4] }, b: { values: [5, 6, 7] } }, unit: U("cm"), decimals: 0, answer: "b - a",
          distractors: ["a + b", "a", "b", "a - b", "(a + b) / 2"],
          figure: (v, f) => atmaFig(f, { L: 24, x0: 12, xb: 4, uc: "sabit", hA: 5 * v.a, hB: 5 * v.b, etA: "A: " + f.n(v.a) + " cm", etB: "B: " + f.n(v.b) + " cm", ucEt: FC(f, "sabit uç", "fixed end", "festes Ende"), extra: OLCEKSIZ(f) }),
          text: X((w) => w("Sağ ucu duvara sabitlenmiş gergin bir ipte aynı biçimli iki atma aynı yöne (sağa) ilerliyor. Duvara daha yakın olan A atmasının genliği {a} cm, arkadaki B atmasının genliği {b} cm'dir; ikisi de yukarı doğrudur. A atması duvardan yansıdıktan sonra B ile karşılaşıp tam üst üste bindiği anda ipin bu noktadaki yer değiştirmesinin büyüklüğü kaç cm olur?",
            "On a taut rope fixed to a wall at its right end, two pulses of the same shape travel in the same direction (to the right). Pulse A, nearer the wall, has an amplitude of {a} cm, pulse B behind it {b} cm; both point upward. After A reflects from the wall, it meets B; at the instant they overlap exactly, what is the magnitude of the displacement of the rope at that point, in cm?",
            "Auf einem gespannten, rechts an einer Wand befestigten Seil laufen zwei Pulse gleicher Form in dieselbe Richtung (nach rechts). Der Puls A nahe der Wand hat eine Amplitude von {a} cm, der Puls B dahinter {b} cm; beide zeigen nach oben. Nach der Reflexion von A an der Wand treffen die Pulse aufeinander; wie groß ist im Moment exakter Überlagerung der Betrag der Auslenkung des Seils an dieser Stelle, in cm?")),
          steps: X((w) => [
            w("Sabit uçtan yansıyan atma ters döner (faz farkı π): A atması aşağı yönlü ve {a} cm genlikli olur.", "A pulse reflected at a fixed end is inverted (phase shift π): pulse A becomes downward with an amplitude of {a} cm.", "Ein am festen Ende reflektierter Puls wird invertiert (Phasensprung π): A wird nach unten gerichtet mit {a} cm Amplitude."),
            w("Üst üste binmede yer değiştirmeler toplanır: {b} + (−{a}) = {=b-a:0} cm (yukarı yönlü).", "When they overlap the displacements add: {b} + (−{a}) = {=b-a:0} cm (upward).", "Bei Überlagerung addieren sich die Auslenkungen: {b} + (−{a}) = {=b-a:0} cm (nach oben).")]),
        },
        { // k5 serbest uç
          vars: { a: { values: [2, 3, 4] }, b: { values: [5, 6, 7] } }, unit: U("cm"), decimals: 0, answer: "a + b",
          distractors: ["b - a", "a", "b", "2 * (a + b)", "(a + b) / 2"],
          figure: (v, f) => atmaFig(f, { L: 20, x0: 14, xb: 6, uc: "serbest", hA: 5 * v.a, hB: 5 * v.b, etA: "A: " + f.n(v.a) + " cm", etB: "B: " + f.n(v.b) + " cm", ucEt: FC(f, "serbest uç (halka)", "free end (ring)", "freies Ende (Ring)"), extra: OLCEKSIZ(f) }),
          text: X((w) => w("Sağ ucu sürtünmesiz bir çubuk üzerinde serbestçe kayabilen bir halkaya bağlı gergin bir ipte aynı biçimli iki atma sağa doğru ilerliyor. Uca yakın olan A atmasının genliği {a} cm, arkadaki B atmasının genliği {b} cm'dir; ikisi de yukarı doğrudur. A atması serbest uçtan yansıdıktan sonra B ile karşılaşıp tam üst üste bindiği anda ipin bu noktadaki yer değiştirmesi kaç cm olur?",
            "On a taut rope whose right end is tied to a ring that can slide freely on a frictionless rod, two pulses of the same shape travel to the right. Pulse A, nearer the end, has an amplitude of {a} cm, pulse B behind it {b} cm; both point upward. After A reflects from the free end, it meets B; at the instant they overlap exactly, what is the displacement of the rope at that point, in cm?",
            "Auf einem gespannten Seil, dessen rechtes Ende an einem auf einer reibungsfreien Stange frei gleitenden Ring befestigt ist, laufen zwei Pulse gleicher Form nach rechts. Der Puls A nahe dem Ende hat eine Amplitude von {a} cm, der Puls B dahinter {b} cm; beide zeigen nach oben. Wie groß ist die Auslenkung des Seils im Moment exakter Überlagerung nach der Reflexion von A am freien Ende, in cm?")),
          steps: X((w) => [
            w("Serbest uçtan yansıyan atma ters dönmez (faz farkı yok): A atması yukarı yönlü ve {a} cm genlikli kalır.", "A pulse reflected at a free end is not inverted: pulse A stays upward with an amplitude of {a} cm.", "Ein am freien Ende reflektierter Puls wird nicht invertiert: A bleibt nach oben gerichtet mit {a} cm Amplitude."),
            w("Üst üste binmede yer değiştirmeler toplanır: {a} + {b} = {=a+b:0} cm.", "When they overlap the displacements add: {a} + {b} = {=a+b:0} cm.", "Bei Überlagerung addieren sich die Auslenkungen: {a} + {b} = {=a+b:0} cm.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
