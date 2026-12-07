// FİZİK · kuvvet (11) ve madde (9) — aile-12 kalıpları (K14 parti 9, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "kuvvet-surtunme-temel" (11 | kuvvet, kolay): kinetik sürtünme f = μ·N, N'nin farklı kaynakları ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const zeminSahne = (f, ek) => { const s = f.svg(320, 130); s.add(f.zemin(ek && ek.zemin || "plain", 20, 300, 100)); return s; };
    QB.add({
      id: "fiz11-kuvvet-surtunme-kinetik-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
      aile: "kuvvet-surtunme-temel",
      unit: "N", decimals: 1,
      scenarios: [
        { // k1 yatay zeminde kayan sandık: N = m·g
          vars: { m: { values: [20, 30, 40, 50] }, mu: { values: [0.2, 0.25, 0.3, 0.4] } },
          answer: "mu * m * 10", decimals: 0, unit: "N",
          distractors: ["mu * m", "m * 10", "m * 10 / mu", "m * 10 * (1 - mu)"],
          figure: (v, f) => {
            const s = zeminSahne(f), w = 36 + v.m * 0.9, x = 130;
            s.add(f.nesne("crate", x, 62, w, 38, "m"), f.arrow(x + w + 6, 80, x + w + 50, 80, "ln", 9), f.text(x + w + 28, 68, "v", { halo: true }),
              f.arrow(x - 2, 94, x - 44, 94, "acc", 8), f.text(x - 24, 82, "f", { halo: true }),
              f.text(30, 24, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 42, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay zeminde kayan {m} kg kütleli bir sandık ile zemin arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor. Zeminin sandığa uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A crate of mass {m} kg slides on a horizontal floor; the coefficient of kinetic friction between crate and floor is {mu}. What is the friction force the floor exerts on the crate, in N? (g = 10 m/s²)",
            "Eine Kiste der Masse {m} kg gleitet über einen waagerechten Boden; die Gleitreibungszahl zwischen Kiste und Boden beträgt {mu}. Wie groß ist die Reibungskraft des Bodens auf die Kiste in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Zemin yatay ve düşeyde ivme yok: N = m·g = {m} · 10 = {=m*10:0} N.", "The floor is horizontal and there is no vertical acceleration: N = m·g = {m} · 10 = {=m*10:0} N.", "Der Boden ist waagerecht, senkrecht gibt es keine Beschleunigung: N = m·g = {m} · 10 = {=m*10:0} N."),
            w("fₖ = μₖ·N = {mu} · {=m*10:0} = {=mu*m*10:0} N.", "fₖ = μₖ·N = {mu} · {=m*10:0} = {=mu*m*10:0} N.", "fₖ = μₖ·N = {mu} · {=m*10:0} = {=mu*m*10:0} N.")]),
        },
        { // k2 duvara bastırılan blok: N = F (g yok)
          vars: { F: { values: [20, 30, 40, 60] }, mu: { values: [0.2, 0.25, 0.4, 0.5] } },
          answer: "mu * F", decimals: 1, unit: "N",
          distractors: ["F", "F / mu", "F * (1 + mu)", "F - mu"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.duvar(200, 14, 120, 1), f.nesne("block", 150, 40, 50, 40, "m"), f.arrow(96, 60, 146, 60, "acc", 9), f.text(120, 48, "F = " + f.$("F") + " N", { halo: true }),
              f.arrow(176, 86, 176, 120, "ln", 9), f.text(188, 108, "v", { a: "start", halo: true }), f.text(250, 40, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Düşey bir duvara yatay doğrultuda {F} N'luk kuvvetle bastırılan tahta bir blok, duvar boyunca aşağı doğru kayıyor. Blok ile duvar arasındaki kinetik sürtünme katsayısı {mu} ise bloğa etkiyen sürtünme kuvveti kaç N'dur?",
            "A wooden block pressed against a vertical wall by a horizontal force of {F} N slides downward along the wall. If the coefficient of kinetic friction between block and wall is {mu}, what is the friction force on the block, in N?",
            "Ein Holzklotz wird mit einer waagerechten Kraft von {F} N gegen eine senkrechte Wand gedrückt und gleitet an der Wand nach unten. Die Gleitreibungszahl zwischen Klotz und Wand beträgt {mu}. Wie groß ist die Reibungskraft auf den Klotz in N?")),
          steps: X((w) => [
            w("Duvar yüzeye dik kuvveti verir: yatayda ivme yok, bu yüzden N = F = {F} N (ağırlık N'yi belirlemez).", "The wall supplies the force normal to the surface; there is no horizontal acceleration, so N = F = {F} N (the weight does not set N).", "Die Wand liefert die Normalkraft: waagerecht gibt es keine Beschleunigung, also N = F = {F} N (die Gewichtskraft legt N nicht fest)."),
            w("fₖ = μₖ·N = {mu} · {F} = {=mu*F:1} N.", "fₖ = μₖ·N = {mu} · {F} = {=mu*F:1} N.", "fₖ = μₖ·N = {mu} · {F} = {=mu*F:1} N.")]),
        },
        { // k3 kızak + çocuk: N = (m1+m2)·g
          vars: { m1: { values: [10, 15, 20] }, m2: { values: [30, 35, 40] }, mu: { values: [0.1, 0.2, 0.3] } },
          answer: "mu * (m1 + m2) * 10", decimals: 0, unit: "N",
          distractors: ["mu * m1 * 10", "mu * m2 * 10", "(m1 + m2) * 10", "mu * (m1 + m2)"],
          figure: (v, f) => {
            const s = zeminSahne(f, { zemin: "kar" }), w = 40 + v.m1 * 1.6, x = 120;
            s.add(f.nesne("sled", x, 72, w, 28, "m₁"), f.kisi(x + w / 2, 72, 34 + v.m2 * 0.5, 1), f.arrow(x + w + 8, 88, x + w + 52, 88, "ln", 9), f.text(x + w + 30, 76, "v", { halo: true }),
              f.text(30, 24, "m₁ = " + f.$("m1") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 42, "m₂ = " + f.$("m2") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 60, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Kar zeminde kayan kızağın kütlesi {m1} kg'dır. Kızağın üzerinde {m2} kg kütleli bir çocuk oturuyor. Kar ile kızak arasındaki kinetik sürtünme katsayısı {mu} ise kızağa etkiyen sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A sled slides on snow; the sled has a mass of {m1} kg. A child of mass {m2} kg sits on it. If the coefficient of kinetic friction between snow and sled is {mu}, what is the friction force on the sled, in N? (g = 10 m/s²)",
            "Ein Schlitten gleitet über Schnee; seine Masse beträgt {m1} kg. Auf ihm sitzt ein Kind der Masse {m2} kg. Beträgt die Gleitreibungszahl zwischen Schnee und Schlitten {mu}, wie groß ist die Reibungskraft auf den Schlitten in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Zemin kızağa kızak ve çocuğun toplam ağırlığını taşır: N = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N.", "The ground supports the weight of sled and child together: N = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N.", "Der Boden trägt das Gewicht von Schlitten und Kind zusammen: N = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N."),
            w("fₖ = μₖ·N = {mu} · {=(m1+m2)*10:0} = {=mu*(m1+m2)*10:0} N.", "fₖ = μₖ·N = {mu} · {=(m1+m2)*10:0} = {=mu*(m1+m2)*10:0} N.", "fₖ = μₖ·N = {mu} · {=(m1+m2)*10:0} = {=mu*(m1+m2)*10:0} N.")]),
        },
        { // k4 masada blok + elle aşağı bastırma: N = m·g + F
          vars: { m: { values: [4, 5, 8] }, F: { values: [20, 30, 40] }, mu: { values: [0.2, 0.25, 0.5] } },
          answer: "mu * (m * 10 + F)", decimals: 1, unit: "N",
          distractors: ["mu * m * 10", "mu * F", "mu * (m * 10 - F)", "m * 10 + F"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.zemin("parke", 20, 300, 100), f.nesne("block", 130, 56, 56, 44, "m"), f.arrow(158, 14, 158, 52, "acc", 9), f.text(168, 30, "F = " + f.$("F") + " N", { a: "start", halo: true }),
              f.arrow(192, 82, 238, 82, "ln", 9), f.text(215, 70, "v", { halo: true }), f.text(30, 24, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 42, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir masa üzerinde kayan {m} kg kütleli bir bloğa, bir kişi elini düşey doğrultuda aşağı doğru {F} N'luk kuvvetle bastırıyor. Blok ile masa arasındaki kinetik sürtünme katsayısı {mu} ise masanın bloğa uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A {m} kg block slides on a horizontal table while a person presses down on it with a vertical force of {F} N. If the coefficient of kinetic friction between block and table is {mu}, what is the friction force of the table on the block, in N? (g = 10 m/s²)",
            "Ein Block der Masse {m} kg gleitet über einen waagerechten Tisch, während eine Person mit einer senkrechten Kraft von {F} N von oben auf ihn drückt. Die Gleitreibungszahl zwischen Block und Tisch beträgt {mu}. Wie groß ist die Reibungskraft des Tisches auf den Block in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Düşeyde ivme yok: N = m·g + F = {m} · 10 + {F} = {=m*10+F:0} N.", "No vertical acceleration: N = m·g + F = {m} · 10 + {F} = {=m*10+F:0} N.", "Senkrecht keine Beschleunigung: N = m·g + F = {m} · 10 + {F} = {=m*10+F:0} N."),
            w("fₖ = μₖ·N = {mu} · {=m*10+F:0} = {=mu*(m*10+F):1} N.", "fₖ = μₖ·N = {mu} · {=m*10+F:0} = {=mu*(m*10+F):1} N.", "fₖ = μₖ·N = {mu} · {=m*10+F:0} = {=mu*(m*10+F):1} N.")]),
        },
        { // k5 eğik düzlemde kayan kutu: N = m·g·cosα
          vars: { m: { values: [5, 10, 20] }, mu: { values: [0.25, 0.5] }, al: { values: [37, 53] }, c: "if(al == 37, 0.8, 0.6)", sn: "if(al == 37, 0.6, 0.8)" },
          answer: "mu * m * 10 * c", decimals: 1, unit: "N",
          distractors: ["mu * m * 10", "mu * m * 10 * sn", "m * 10 * c", "m * 10 * sn"],
          figure: (v, f) => {
            const s = f.svg(320, 172), o = { x: 50, yb: 160, L: 190, aci: v.al, aciEt: f.$("al") + "°", blok: { s: 0.55, et: "m", w: 30 + v.m, h: 22 }, zemin: false };
            s.add(f.egikDuzlem(o), f.text(30, 24, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 42, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Eğim açısı {al}° olan eğik bir düzlem üzerinde aşağı doğru kayan {m} kg kütleli bir kutu ile düzlem arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor. Düzlemin kutuya uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s², sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)",
            "A box of mass {m} kg slides down an inclined plane of angle {al}°; the coefficient of kinetic friction between box and plane is {mu}. What is the friction force the plane exerts on the box, in N? (g = 10 m/s², sin37° = cos53° = 0.6; cos37° = sin53° = 0.8)",
            "Ein Kasten der Masse {m} kg gleitet eine schiefe Ebene mit dem Neigungswinkel {al}° hinab; die Gleitreibungszahl zwischen Kasten und Ebene beträgt {mu}. Wie groß ist die Reibungskraft der Ebene auf den Kasten in N? (g = 10 m/s², sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)")),
          steps: X((w) => [
            w("Düzleme dik doğrultuda ivme yok: N = m·g·cos α = {m} · 10 · {c} = {=m*10*c:1} N.", "No acceleration perpendicular to the plane: N = m·g·cos α = {m} · 10 · {c} = {=m*10*c:1} N.", "Senkrecht zur Ebene keine Beschleunigung: N = m·g·cos α = {m} · 10 · {c} = {=m*10*c:1} N."),
            w("fₖ = μₖ·N = {mu} · {=m*10*c:1} = {=mu*m*10*c:1} N.", "fₖ = μₖ·N = {mu} · {=m*10*c:1} = {=mu*m*10*c:1} N.", "fₖ = μₖ·N = {mu} · {=m*10*c:1} = {=mu*m*10*c:1} N.")]),
        },
      ],
    });
  }

})();
