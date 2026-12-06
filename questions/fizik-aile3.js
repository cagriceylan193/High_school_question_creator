// FİZİK · hareket (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile3.js) yeniden hesaplar.
(function () {
  "use strict";

    // ---------- Aile "hareket-ivmeli-arac" (11 | hareket, kolay): sabit ivmeyle hız v = v₀ + a·t ----------
  { // blok kapsamı: yardımcılar bu bloğa özel
    const { X, FC } = QB.ORTAK;
    // yol sahnesi: nes(f, yz) nesneyi çizer; o: {zemin, v0 (etiket), a (etiket), t (etiket), yon (+1 sağa, -1 sola ivme oku)}
    const yol = (f, o) => {
      const s = f.svg(320, 130), yz = 100;
      s.add(f.zemin(o.zemin || "plain", 20, 300, yz), o.nes(f, yz));
      if (o.a) s.add(f.arrow(o.xa || 190, yz - 14, (o.xa || 190) + 56, yz - 14, "acc", 9), f.text((o.xa || 190) + 28, yz - 24, o.a, { halo: true }));
      if (o.v0) s.add(f.text(o.xv || 60, 24, o.v0, { cls: "mut", halo: true }));
      if (o.t) s.add(f.text(o.xt || 230, 24, o.t, { cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz11-hareket-ivmeli-hiz", subject: "fizik", topic: "hareket", grade: 11, level: 1,
      aile: "hareket-ivmeli-arac",
      unit: "m/s",
      scenarios: [
        { // k1 hızlanan araç: v = v0 + a t
          vars: { v0: { values: [10, 15, 20, 25] }, a: { values: [2, 3, 4, 5] }, t: { values: [3, 5, 6, 8] } },
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + a + t", "v0 + a * t / 2", "v0 * a * t"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.car(70, yz - 24, 70, "m"), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Düz bir yolda {v0} m/s hızla giden bir araç, sabit {a} m/s² ivmeyle hızlanmaya başlıyor. Hızlanma başladıktan {t} s sonra aracın hızı kaç m/s olur?",
            "A car travelling at {v0} m/s on a straight road starts to speed up with a constant acceleration of {a} m/s². What is its speed {t} s after the acceleration begins, in m/s?",
            "Ein Auto fährt mit {v0} m/s auf gerader Strecke und beschleunigt mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit {t} s nach Beginn der Beschleunigung in m/s?")),
          steps: X((w) => [
            w("Sabit ivmeli harekette v = v₀ + a·t.", "For constant acceleration v = v₀ + a·t.", "Bei konstanter Beschleunigung gilt v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
        { // k2 yavaşlayan bisikletçi: v = v0 − a t
          vars: { v0: { values: [12, 14, 16, 18] }, a: { values: [1, 2, 3] }, t: { values: [2, 3, 4] } },
          answer: "v0 - a * t", decimals: 0, unit: "m/s",
          distractors: ["v0 + a * t", "a * t", "v0 - a", "v0 - a * t / 2"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("bike", 90, yz - 20, 1.4), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", xa: 40, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("{v0} m/s hızla giden bir bisikletçi, pedal çevirmeyi bırakıp sürtünme ve hava direnci nedeniyle hareket yönüne zıt yönde {a} m/s² büyüklüğünde sabit bir ivmeyle yavaşlıyor. Pedalı bıraktıktan {t} s sonra hızı kaç m/s olur?",
            "A cyclist moving at {v0} m/s stops pedalling and, because of friction and air drag, slows down with a constant acceleration of magnitude {a} m/s² opposite to the motion. What is the speed {t} s after she stops pedalling, in m/s?",
            "Eine Radfahrerin mit {v0} m/s hört auf zu treten und wird durch Reibung und Luftwiderstand mit einer konstanten Verzögerung vom Betrag {a} m/s² entgegen der Bewegung langsamer. Wie groß ist ihre Geschwindigkeit {t} s nach dem Aufhören des Tretens in m/s?")),
          steps: X((w) => [
            w("İvme hareket yönüne zıttır: v = v₀ − a·t.", "The acceleration is opposite to the motion: v = v₀ − a·t.", "Die Beschleunigung ist der Bewegung entgegengerichtet: v = v₀ − a·t."),
            w("v = {v0} − {a} · {t} = {=v0-a*t:0} m/s.", "v = {v0} − {a} · {t} = {=v0-a*t:0} m/s.", "v = {v0} − {a} · {t} = {=v0-a*t:0} m/s."),
          ]),
        },
        { // k3 buzda durgun kızak: v = a t
          vars: { a: { values: [0.5, 1, 1.5, 2] }, t: { values: [4, 6, 8, 10] } },
          where: "abs(a * t - round(a * t)) < 0.000001",
          answer: "a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t * t", "a / t", "a + t", "2 * a * t"],
          figure: (v, f) => yol(f, { zemin: "buz", nes: (f, yz) => f.nesne("sled", 80, yz - 30, 64, 30, "m"), v0: "v₀ = 0", a: "a = " + f.$("a") + " m/s²", xa: 170, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("Buz yüzeyinde durmakta olan bir kızak, itilince sabit {a} m/s² ivmeyle hareket ediyor. İtmenin başlamasından {t} s sonra kızağın hızı kaç m/s olur?",
            "A sled at rest on ice moves with a constant acceleration of {a} m/s² once it is pushed. What is the speed of the sled {t} s after the push begins, in m/s?",
            "Ein Schlitten ruht auf dem Eis und bewegt sich nach dem Anschieben mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit {t} s nach Beginn des Anschiebens in m/s?")),
          steps: X((w) => [
            w("Başlangıç hızı sıfır olduğundan v = a·t.", "The initial speed is zero, so v = a·t.", "Die Anfangsgeschwindigkeit ist null, also v = a·t."),
            w("v = {a} · {t} = {=a*t:0} m/s.", "v = {a} · {t} = {=a*t:0} m/s.", "v = {a} · {t} = {=a*t:0} m/s."),
          ]),
        },
        { // k4 hızlanan tren, hız km/h değil m/s; çıkış hızı verilmiş
          vars: { v0: { values: [4, 6, 8, 10] }, a: { values: [0.2, 0.4, 0.5, 0.8] }, t: { values: [10, 20, 25, 30] } },
          where: "abs(a * t - round(a * t)) < 0.000001",
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + a * t * t", "v0 + a / t", "v0 + 2 * a * t"],
          figure: (v, f) => yol(f, { nes: (f, yz) => f.simgeBuyuk("train", 90, yz - 20, 1.6), v0: "v₀ = " + f.$("v0") + " m/s", a: "a = " + f.$("a") + " m/s²", xa: 170, t: "t = " + f.$("t") + " s" }),
          text: X((w) => w("İstasyondan yeni ayrılan ve {v0} m/s hıza ulaşmış olan bir tren, rayların düz bölümünde sabit {a} m/s² ivmeyle hızlanıyor. {t} s sonra trenin hızı kaç m/s olur?",
            "A train that has just left a station and reached {v0} m/s accelerates at a constant {a} m/s² along a straight section of track. What is its speed after {t} s, in m/s?",
            "Ein Zug, der den Bahnhof gerade verlassen und {v0} m/s erreicht hat, beschleunigt auf einem geraden Gleisabschnitt mit konstanten {a} m/s². Wie groß ist seine Geschwindigkeit nach {t} s in m/s?")),
          steps: X((w) => [
            w("İvme sabit olduğundan v = v₀ + a·t.", "The acceleration is constant, so v = v₀ + a·t.", "Die Beschleunigung ist konstant, also v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
        { // k5 düşey: yukarı hızlanan dron (net ivme verilmiş)
          vars: { v0: { values: [1, 2, 3, 4] }, a: { values: [1, 2, 3] }, t: { values: [2, 3, 4, 5] } },
          answer: "v0 + a * t", decimals: 0, unit: "m/s",
          distractors: ["a * t", "v0 + (a + 10) * t", "v0 + a", "v0 + a * t / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.zemin("plain", 20, 300, 118), f.dron(160, 56, "m"), f.arrow(214, 80, 214, 30, "acc", 9), f.text(222, 56, "a = " + f.$("a") + " m/s²", { a: "start", halo: true }),
              f.text(40, 24, "v₀ = " + f.$("v0") + " m/s", { a: "start", cls: "mut", halo: true }), f.text(40, 44, "t = " + f.$("t") + " s", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Havada yukarı doğru {v0} m/s hızla yükselen bir dron, motorlarının etkisiyle yukarı yönde sabit {a} m/s² net ivme kazanıyor. {t} s sonra dronun yukarı yöndeki hızı kaç m/s olur?",
            "A drone climbing at {v0} m/s gains a constant net upward acceleration of {a} m/s² from its motors. What is its upward speed {t} s later, in m/s?",
            "Eine Drohne steigt mit {v0} m/s und erfährt durch ihre Motoren eine konstante nach oben gerichtete Netto-Beschleunigung von {a} m/s². Wie groß ist ihre Aufwärtsgeschwindigkeit {t} s später in m/s?")),
          steps: X((w) => [
            w("Verilen ivme net ivmedir (yerçekimi dahil); v = v₀ + a·t.", "The given acceleration is the net acceleration (gravity included); v = v₀ + a·t.", "Die gegebene Beschleunigung ist die Netto-Beschleunigung (Schwerkraft eingeschlossen); v = v₀ + a·t."),
            w("v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s.", "v = {v0} + {a} · {t} = {=v0+a*t:0} m/s."),
          ]),
        },
      ],
    });
  }

})();
