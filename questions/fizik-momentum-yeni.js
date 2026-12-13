// FİZİK · momentum (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-momentum-yeni.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "momentum-itme-temel" (11 | momentum, kolay): itme–momentum teoremi, doğrudan uygulama ----------
  // Model: sabit (ya da parçalı sabit) net kuvvet F, süre t → itme I = F·t = Δp = m·Δv (sürtünme yok; tek doğru üzerinde).
  {
    const { X, FC } = QB.ORTAK;
    // hareket doğrultusu: zemin + cisim + kuvvet oku; o: {tur, zemin, F (etiket), v (etiket), t (etiket), ad}
    const yolFig = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), f.nesne(o.tur, o.x || 60, yz - 40, 64, 40, o.ad || "m"));
      if (o.F) s.add(f.arrow(o.xF || 130, yz - 20, (o.xF || 130) + 60, yz - 20, "acc", 9), f.text((o.xF || 130) + 30, yz - 30, o.F, { halo: true }));
      if (o.v) s.add(f.text(o.xv || 60, 24, o.v, { cls: "mut", halo: true }));
      if (o.t) s.add(f.text(o.xt || 230, 24, o.t, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-momentum-itme-momentum-temel", subject: "fizik", topic: "momentum", grade: 11, level: 1,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "momentum-itme-temel",
      unit: "m/s",
      scenarios: [
        { // k1 durgun kızak, sabit kuvvet → hız
          vars: { m: { values: [20, 40, 50, 80, 100] }, F: { values: [20, 40, 50, 100] }, t: { values: [2, 4, 5, 10] } },
          where: "abs(2 * F * t / m - round(2 * F * t / m)) < 0.000001",
          answer: "F * t / m", decimals: 1, unit: "m/s",
          distractors: ["F * t", "F * t * m", "F / (m * t)", "m * F / t"],
          figure: (v, f) => yolFig(f, { tur: "sled", zemin: "buz", F: "F = " + f.$("F") + " N", v: "v₀ = 0", t: "t = " + f.$("t") + " s, m = " + f.$("m") + " kg", ad: "m", xt: 200 }),
          text: X((w) => w("Sürtünmesiz buz yüzeyinde durmakta olan {m} kg kütleli bir kızağa, yatay doğrultuda sabit {F} N büyüklüğünde bir kuvvet {t} s boyunca uygulanıyor. Buna göre kuvvet kalktığı anda kızağın hızı kaç m/s olur?",
            "A sled of mass {m} kg is at rest on frictionless ice. A constant horizontal force of {F} N acts on it for {t} s. What is the speed of the sled at the moment the force stops, in m/s?",
            "Ein Schlitten der Masse {m} kg ruht auf reibungsfreiem Eis. Eine konstante waagerechte Kraft von {F} N wirkt {t} s lang auf ihn. Wie groß ist seine Geschwindigkeit in m/s, wenn die Kraft endet?")),
          steps: X((w) => [
            w("Kuvvetin itmesi momentum değişimine eşittir: F·t = m·(v − v₀) ve v₀ = 0.", "The impulse equals the change in momentum: F·t = m·(v − v₀) with v₀ = 0.", "Der Kraftstoß ist gleich der Impulsänderung: F·t = m·(v − v₀) mit v₀ = 0."),
            w("v = F·t / m = {F} · {t} / {m} = {=F*t/m:1} m/s.", "v = F·t / m = {F} · {t} / {m} = {=F*t/m:1} m/s.", "v = F·t / m = {F} · {t} / {m} = {=F*t/m:1} m/s."),
          ]),
        },
        { // k2 hız değişiminden ortalama kuvvet
          vars: { m: { values: [500, 800, 1000, 1200] }, v1: { values: [5, 10, 15] }, v2: { values: [15, 20, 25, 30] }, t: { values: [2, 4, 5, 10] } },
          where: "v2 > v1 and abs(m * (v2 - v1) / t - round(m * (v2 - v1) / t)) < 0.000001",
          answer: "m * (v2 - v1) / t", decimals: 0, unit: "N",
          distractors: ["m * (v2 + v1) / t", "m * (v2 - v1) * t", "(v2 - v1) / (m * t)", "m * v2 / t"],
          figure: (v, f) => {
            const s = f.svg(320, 130), yz = 100;
            s.add(f.zemin("plain", 20, 300, yz), f.car(30, yz - 24, 60, ""), f.car(190, yz - 24, 60, ""),
              f.arrow(100, yz - 14, 140, yz - 14, "acc", 8), f.arrow(260, yz - 14, 300, yz - 14, "acc", 8),
              f.text(60, 40, "v₁ = " + f.$("v1") + " m/s", { halo: true }), f.text(220, 40, "v₂ = " + f.$("v2") + " m/s", { halo: true }),
              f.dimH(60, 220, 24, "t = " + f.$("t") + " s", false, true));
            return s;
          },
          text: X((w) => w("Düz bir yolda {v1} m/s hızla giden {m} kg kütleli bir araç, motorunun uyguladığı sabit net kuvvetle {t} s içinde hızını {v2} m/s'ye çıkarıyor. Buna göre araca etki eden net kuvvet kaç N'dur?",
            "A car of mass {m} kg travelling at {v1} m/s on a straight road speeds up to {v2} m/s in {t} s under a constant net force. What is the net force on the car, in N?",
            "Ein Auto der Masse {m} kg fährt mit {v1} m/s auf gerader Strecke und beschleunigt durch eine konstante Nettokraft in {t} s auf {v2} m/s. Wie groß ist die Nettokraft in N?")),
          steps: X((w) => [
            w("İtme–momentum teoremi: F·t = m·(v₂ − v₁); kuvvet için F = m·(v₂ − v₁) / t.", "Impulse–momentum theorem: F·t = m·(v₂ − v₁), so F = m·(v₂ − v₁) / t.", "Impulssatz: F·t = m·(v₂ − v₁), also F = m·(v₂ − v₁) / t."),
            w("F = {m} · ({v2} − {v1}) / {t} = {=m*(v2-v1)/t:0} N.", "F = {m} · ({v2} − {v1}) / {t} = {=m*(v2-v1)/t:0} N.", "F = {m} · ({v2} − {v1}) / {t} = {=m*(v2-v1)/t:0} N."),
          ]),
        },
        { // k3 duvardan geri dönen top → itmenin büyüklüğü
          vars: { m: { values: [0.2, 0.4, 0.5, 1] }, v: { values: [5, 10, 15, 20] } },
          answer: "2 * m * v", decimals: 1, unit: "N·s",
          distractors: ["m * v", "0", "4 * m * v", "m * v / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.line(270, 20, 270, 110, "ln thick"), f.text(284, 66, FC(f, "duvar", "wall", "Wand"), { a: "start", cls: "mut" }),
              f.top(150, 66, 11, "m"), f.arrow(110, 40, 70, 40, "acc", 8), f.text(70, 28, FC(f, "geri dönüş", "rebound", "Rückprall") + ": " + f.$("v") + " m/s", { a: "start", halo: true }),
              f.arrow(170, 92, 220, 92, "acc", 8), f.text(70, 106, FC(f, "çarpma", "impact", "Aufprall") + ": " + f.$("v") + " m/s", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir top, yatay doğrultuda {v} m/s büyüklüğündeki hızla düşey bir duvara çarpıyor ve aynı büyüklükteki hızla geri dönüyor. Buna göre duvarın topa uyguladığı itmenin büyüklüğü kaç N·s'dir?",
            "A ball of mass {m} kg hits a vertical wall horizontally at {v} m/s and rebounds with the same speed. What is the magnitude of the impulse the wall exerts on the ball, in N·s?",
            "Ein Ball der Masse {m} kg trifft waagerecht mit {v} m/s auf eine senkrechte Wand und prallt mit gleichem Betrag der Geschwindigkeit zurück. Wie groß ist der Betrag des Kraftstoßes der Wand auf den Ball in N·s?")),
          steps: X((w) => [
            w("Yönler zıt olduğundan seçilen yönde ilk momentum +m·v, son momentum −m·v olur.", "The directions are opposite, so along the chosen axis the initial momentum is +m·v and the final one is −m·v.", "Die Richtungen sind entgegengesetzt: längs der gewählten Achse ist der Anfangsimpuls +m·v, der Endimpuls −m·v."),
            w("|I| = |Δp| = 2·m·v = 2 · {m} · {v} = {=2*m*v:1} N·s.", "|I| = |Δp| = 2·m·v = 2 · {m} · {v} = {=2*m*v:1} N·s.", "|I| = |Δp| = 2·m·v = 2 · {m} · {v} = {=2*m*v:1} N·s."),
          ]),
        },
        { // k4 sabit fren kuvveti → durma süresi
          vars: { m: { values: [1000, 1200, 1500, 2000] }, v: { values: [10, 15, 20, 30] }, F: { values: [2000, 3000, 4000, 5000, 6000] } },
          where: "abs(2 * m * v / F - round(2 * m * v / F)) < 0.000001",
          answer: "m * v / F", decimals: 1, unit: "s",
          distractors: ["F * v / m", "m * F / v", "m * v * F", "v / F"],
          figure: (v, f) => {
            const s = f.svg(320, 130), yz = 100;
            s.add(f.zemin("plain", 20, 300, yz), f.car(120, yz - 24, 70, "m"), f.arrow(200, yz - 14, 250, yz - 14, "acc", 8),
              f.arrow(115, yz - 14, 65, yz - 14, "acc", 8), f.text(40, yz - 30, "F = " + f.$("F") + " N", { a: "start", halo: true }),
              f.text(225, yz - 26, "v = " + f.$("v") + " m/s", { halo: true }));
            return s;
          },
          text: X((w) => w("Düz yolda {v} m/s hızla giden {m} kg kütleli bir araç, frenlere basılınca hareket yönüne zıt, sabit {F} N büyüklüğünde bir net kuvvetin etkisiyle duruyor. Araç frenlemenin başlamasından kaç s sonra durur?",
            "A car of mass {m} kg travelling at {v} m/s on a straight road is brought to rest by a constant net braking force of {F} N opposite to its motion. How many seconds after braking begins does the car stop?",
            "Ein Auto der Masse {m} kg fährt mit {v} m/s auf gerader Strecke und wird durch eine konstante Nettobremskraft von {F} N entgegen der Bewegung zum Stehen gebracht. Nach wie vielen Sekunden steht das Auto?")),
          steps: X((w) => [
            w("Durma anında son momentum sıfırdır: F·t = m·v (itmenin büyüklüğü ilk momentuma eşit).", "At rest the final momentum is zero: F·t = m·v (the impulse equals the initial momentum in magnitude).", "Im Stillstand ist der Endimpuls null: F·t = m·v (der Kraftstoß ist betragsgleich dem Anfangsimpuls)."),
            w("t = m·v / F = {m} · {v} / {F} = {=m*v/F:1} s.", "t = m·v / F = {m} · {v} / {F} = {=m*v/F:1} s.", "t = m·v / F = {m} · {v} / {F} = {=m*v/F:1} s."),
          ]),
        },
        { // k5 iki evreli kuvvet–zaman grafiği → hız
          vars: { m: { values: [2, 4, 5, 10] }, F1: { values: [10, 20, 30] }, F2: { values: [5, 15, 25, 40] }, t1: { values: [1, 2, 3] }, t2: { values: [2, 4] } },
          where: "F1 != F2 and abs(2 * (F1 * t1 + F2 * t2) / m - round(2 * (F1 * t1 + F2 * t2) / m)) < 0.000001",
          answer: "(F1 * t1 + F2 * t2) / m", decimals: 1, unit: "m/s",
          distractors: ["(F1 + F2) / m", "(F1 + F2) * (t1 + t2) / (2 * m)", "(F1 * t1 + F2 * t2)", "F2 * (t1 + t2) / m"],
          figure: (v, f) => {
            const s = f.svg(320, 140);
            s.add(f.graph({ x: 50, y: 24, w: 170, h: 90, xmax: v.t1 + v.t2, ymax: Math.max(v.F1, v.F2) * 1.15, xticks: [v.t1, v.t1 + v.t2], yticks: [v.F1, v.F2], yLabel: "F (N)", xLabel: "t (s)",
              pts: [[0, 0], [0, v.F1], [v.t1, v.F1], [v.t1, v.F2], [v.t1 + v.t2, v.F2], [v.t1 + v.t2, 0]] }),
              f.text(250, 40, "m = " + f.$("m") + " kg", { a: "start", halo: true }), f.text(250, 58, "v₀ = 0", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz yatay düzlemde durmakta olan {m} kg kütleli bir cisme, hareket doğrultusunda etki eden net kuvvetin zamana göre değişimi grafikte verilmiştir. Buna göre kuvvetin etkisi bittiğinde cismin hızı kaç m/s'dir?",
            "A body of mass {m} kg is at rest on a frictionless horizontal surface. The graph shows how the net force along its line of motion varies with time. What is the speed of the body when the force has stopped acting, in m/s?",
            "Ein Körper der Masse {m} kg ruht auf einer reibungsfreien waagerechten Fläche. Das Diagramm zeigt den zeitlichen Verlauf der Nettokraft in Bewegungsrichtung. Wie groß ist die Geschwindigkeit des Körpers, wenn die Kraft nicht mehr wirkt, in m/s?")),
          steps: X((w) => [
            w("Grafikte kuvvet–zaman grafiğinin altındaki alan itmeyi verir: I = F₁·t₁ + F₂·t₂.", "The area under the force–time graph is the impulse: I = F₁·t₁ + F₂·t₂.", "Die Fläche unter dem Kraft-Zeit-Diagramm ist der Kraftstoß: I = F₁·t₁ + F₂·t₂."),
            w("I = {F1} · {t1} + {F2} · {t2} = {=F1*t1+F2*t2:0} N·s; I = m·v olduğundan v = {=F1*t1+F2*t2:0} / {m} = {=(F1*t1+F2*t2)/m:1} m/s.", "I = {F1} · {t1} + {F2} · {t2} = {=F1*t1+F2*t2:0} N·s; since I = m·v, v = {=F1*t1+F2*t2:0} / {m} = {=(F1*t1+F2*t2)/m:1} m/s.", "I = {F1} · {t1} + {F2} · {t2} = {=F1*t1+F2*t2:0} N·s; wegen I = m·v ist v = {=F1*t1+F2*t2:0} / {m} = {=(F1*t1+F2*t2)/m:1} m/s."),
          ]),
        },
      ],
    });
  }
})();
