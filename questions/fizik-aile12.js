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
            const s = f.svg(320, 172), o = { x: 50, yb: 162, L: v.al === 37 ? 190 : 118, aci: v.al, aciEt: f.$("al") + "°", blok: { s: 0.55, et: "m", w: 30 + v.m, h: 22 }, zemin: false };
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

  // ---------- Aile "kuvvet-surtunme-temel" (11 | kuvvet, açık uçlu): N, kinetik sürtünme, ivme ----------
  { // blok kapsamı
    const { X, L3, FC } = QB.ORTAK;
    const etiket = (f, s, satirlar) => satirlar.forEach((t, i) => s.add(f.text(26, 22 + 18 * i, t, { a: "start", cls: "mut", halo: true })));
    QB.add({
      id: "yazili-kuvvet-surtunme-ivme", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "kuvvet-surtunme-temel",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "N", decimals: 0,
          text: L3("Cisimle yüzey arasındaki normal kuvvet kaç N'dur?", "What is the normal force between the object and the surface, in N?", "Wie groß ist die Normalkraft zwischen Körper und Fläche in N?"),
          solution: L3("Yüzeye dik doğrultuda ivme yok: kuvvetler dengelenir ve N = {N} N bulunur.", "There is no acceleration perpendicular to the surface: the forces balance and N = {N} N.", "Senkrecht zur Fläche gibt es keine Beschleunigung: die Kräfte heben sich auf und N = {N} N.") },
        { kind: "number", points: 2, unit: "N", answer: "mu * N", decimals: 1,
          text: L3("Cisme etkiyen kinetik sürtünme kuvveti kaç N'dur?", "What is the kinetic friction force on the object, in N?", "Wie groß ist die Gleitreibungskraft auf den Körper in N?"),
          solution: L3("fₖ = μₖ·N = {mu} · {N} = {=mu*N:1} N.", "fₖ = μₖ·N = {mu} · {N} = {=mu*N:1} N.", "fₖ = μₖ·N = {mu} · {N} = {=mu*N:1} N.") },
        { kind: "number", points: 3, unit: "m/s²", answer: "(Fs - mu * N) / mt", decimals: 2,
          text: L3("Cismin yüzey doğrultusundaki ivmesi kaç m/s²'dir?", "What is the acceleration of the object along the surface, in m/s²?", "Wie groß ist die Beschleunigung des Körpers entlang der Fläche in m/s²?"),
          solution: L3("Yüzey doğrultusundaki net kuvvet {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F_net / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².", "The net force along the surface is {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F_net / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².", "Die Nettokraft entlang der Fläche ist {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F_net / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².") },
        { kind: "text",
          text: L3("Cismi yan yatırıp temas yüzeyinin alanını iki katına çıkarırsanız kinetik sürtünme kuvveti nasıl değişir? Nedenini açıklayınız.", "If you turn the object on its side so that the contact area doubles, how does the kinetic friction force change? Explain why.", "Wie ändert sich die Gleitreibungskraft, wenn man den Körper auf die Seite legt und die Auflagefläche sich verdoppelt? Begründe."),
          model: L3("Kinetik sürtünme kuvveti fₖ = μₖ·N bağıntısıyla bulunur; temas alanı bu bağıntıda yer almaz. Normal kuvvet ve yüzeylerin cinsi değişmediği için sürtünme kuvveti değişmez ({=mu*N:1} N olarak kalır).", "Kinetic friction is given by fₖ = μₖ·N; the contact area does not appear in it. Since the normal force and the surfaces stay the same, the friction force does not change (it remains {=mu*N:1} N).", "Die Gleitreibungskraft ergibt sich aus fₖ = μₖ·N; die Auflagefläche kommt darin nicht vor. Da Normalkraft und Oberflächen gleich bleiben, ändert sich die Reibungskraft nicht (sie bleibt {=mu*N:1} N)."),
          rubric: [
            { points: 1, text: L3("Sürtünme kuvvetinin değişmediğini belirtir.", "States that the friction force does not change.", "Gibt an, dass sich die Reibungskraft nicht ändert.") },
            { points: 1, text: L3("fₖ = μₖ·N bağıntısını gerekçe olarak kullanır.", "Uses fₖ = μₖ·N as the reason.", "Verwendet fₖ = μₖ·N als Begründung.") },
            { points: 1, text: L3("N ve μₖ'nin alanla değişmediğini söyler.", "Says that N and μₖ do not depend on the area.", "Sagt, dass N und μₖ nicht von der Fläche abhängen.") },
          ] },
      ],
      scenarios: [
        { // k1 buzdolabı yatay itme
          vars: { m: { values: [50, 60, 80] }, F: { values: [250, 300, 350, 400] }, mu: { values: [0.3, 0.4] }, N: "m * 10", Fs: "F", mt: "m" },
          where: ["(F - mu * N) / m >= 0.5", "(F - mu * N) / m <= 4"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w = 36 + v.m * 0.3, h = 36 + v.m * 0.5;
            s.add(f.zemin("parke", 20, 300, 100), f.box(150, 100 - h, w, h, "m"), f.arrow(96, 100 - h / 2, 146, 100 - h / 2, "acc", 9), f.text(140, 100 - h / 2 - 12, "F = " + f.$("F") + " N", { a: "end", halo: true }));
            etiket(f, s, ["m = " + f.$("m") + " kg", "μₖ = " + f.$("mu")]);
            return s;
          },
          text: X((w) => w("Düz parke zeminde duran {m} kg kütleli bir buzdolabı, yatay doğrultuda {F} N'luk sabit kuvvetle itilerek kaydırılıyor. Dolap ile zemin arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor (g = 10 m/s²).",
            "A refrigerator of mass {m} kg on a flat parquet floor is slid by a constant horizontal push of {F} N. The coefficient of kinetic friction between refrigerator and floor is {mu} (g = 10 m/s²).",
            "Ein Kühlschrank der Masse {m} kg auf ebenem Parkett wird mit einer konstanten waagerechten Kraft von {F} N geschoben. Die Gleitreibungszahl zwischen Kühlschrank und Boden beträgt {mu} (g = 10 m/s²).")),
        },
        { // k2 yukarı ivmeli asansörde yatay itilen kasa
          vars: { m: { values: [20, 30, 40] }, aa: { values: [2, 4] }, F: { values: [100, 120, 150] }, mu: { values: [0.2, 0.25] }, N: "m * (10 + aa)", Fs: "F", mt: "m" },
          where: ["(F - mu * N) / m >= 0.5", "(F - mu * N) / m <= 5"],
          figure: (v, f) => {
            const s = f.svg(320, 150), w = 34 + v.m, h = 24 + v.m * 0.6;
            s.add(f.rect(30, 14, 190, 126, "ln", 1), f.zemin("plain", 30, 220, 128), f.box(140, 128 - h, w, h, "m"), f.arrow(50, 128 - h / 2, 136, 128 - h / 2, "acc", 9), f.text(54, 128 - h / 2 - 12, "F = " + f.$("F") + " N", { a: "start", halo: true }),
              f.arrow(236, 100, 236, 44, "ln", 9), f.text(244, 72, "a = " + f.$("aa") + " m/s²", { a: "start", halo: true }));
            s.add(f.text(42, 30, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(42, 48, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Düşey doğrultuda yukarı yönlü {aa} m/s² ivmeyle hızlanan bir asansörün yatay zemininde, {m} kg kütleli bir kasa yatay {F} N'luk kuvvetle itilerek kaydırılıyor. Kasa ile asansör zemini arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor (g = 10 m/s²). Kasanın yatay ivmesi, asansöre göre ölçülür.",
            "In an elevator accelerating upward at {aa} m/s², a crate of mass {m} kg on the horizontal floor is slid by a horizontal push of {F} N. The coefficient of kinetic friction between crate and floor is {mu} (g = 10 m/s²). The horizontal acceleration of the crate is measured relative to the elevator.",
            "In einem Aufzug, der mit {aa} m/s² nach oben beschleunigt, wird eine Kiste der Masse {m} kg auf dem waagerechten Boden mit einer waagerechten Kraft von {F} N geschoben. Die Gleitreibungszahl zwischen Kiste und Boden beträgt {mu} (g = 10 m/s²). Die waagerechte Beschleunigung der Kiste wird relativ zum Aufzug gemessen.")),
        },
        { // k3 eğik düzlemde kayan blok
          vars: { m: { values: [10, 20, 30] }, al: { values: [37, 53] }, mu: { values: [0.25, 0.5] }, c: "if(al == 37, 0.8, 0.6)", sn: "if(al == 37, 0.6, 0.8)", N: "m * 10 * c", Fs: "m * 10 * sn", mt: "m" },
          figure: (v, f) => {
            const s = f.svg(320, 172), o = { x: 50, yb: 162, L: v.al === 37 ? 190 : 118, aci: v.al, aciEt: f.$("al") + "°", blok: { s: 0.5, et: "m", w: 24 + v.m * 0.6, h: 22 }, zemin: false };
            s.add(f.egikDuzlem(o), f.text(30, 24, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(30, 42, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Eğim açısı {al}° olan sabit bir rampada durgun halden bırakılan {m} kg kütleli bir tahta blok rampa boyunca aşağı kayıyor. Blok ile rampa arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor (g = 10 m/s²; sin37° = cos53° = 0,6; cos37° = sin53° = 0,8).",
            "A wooden block of mass {m} kg released from rest on a fixed ramp of angle {al}° slides down the ramp. The coefficient of kinetic friction between block and ramp is {mu} (g = 10 m/s²; sin37° = cos53° = 0.6; cos37° = sin53° = 0.8).",
            "Ein Holzblock der Masse {m} kg, der aus der Ruhe auf einer festen Rampe mit dem Neigungswinkel {al}° losgelassen wird, rutscht die Rampe hinab. Die Gleitreibungszahl zwischen Block und Rampe beträgt {mu} (g = 10 m/s²; sin37° = cos53° = 0,6; cos37° = sin53° = 0,8).")),
        },
        { // k4 tahtaya bastırılan silgi: N = F, hareket düşey
          vars: { m: { values: [1, 2, 3] }, Fb: { values: [10, 15, 20, 30] }, mu: { values: [0.1, 0.2, 0.25] }, N: "Fb", Fs: "m * 10", mt: "m" },
          where: ["(m * 10 - mu * Fb) / m >= 3"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.duvar(210, 12, 120, 1), f.box(168, 36, 42, 34, "m"), f.arrow(110, 53, 164, 53, "acc", 9), f.text(136, 41, "F = " + f.$("Fb") + " N", { halo: true }), f.arrow(190, 76, 190, 116, "ln", 9));
            s.add(f.text(240, 30, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }), f.text(240, 48, "μₖ = " + f.$("mu"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Düşey bir yüzeye yatay {Fb} N'luk kuvvetle bastırılan {m} kg kütleli bir cisim, yüzey boyunca aşağı doğru kayıyor. Cisim ile yüzey arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor (g = 10 m/s²).",
            "An object of mass {m} kg pressed against a vertical surface by a horizontal force of {Fb} N slides downward along the surface. The coefficient of kinetic friction between object and surface is {mu} (g = 10 m/s²).",
            "Ein Körper der Masse {m} kg, der mit einer waagerechten Kraft von {Fb} N gegen eine senkrechte Fläche gedrückt wird, rutscht an der Fläche nach unten. Die Gleitreibungszahl zwischen Körper und Fläche beträgt {mu} (g = 10 m/s²).")),
        },
        { // k5 yüklü palet çekiliyor
          vars: { M: { values: [20, 30] }, y: { values: [40, 50, 70] }, F: { values: [250, 300, 350, 400] }, mu: { values: [0.2, 0.25, 0.3] }, N: "(M + y) * 10", Fs: "F", mt: "M + y" },
          where: ["(F - mu * N) / (M + y) >= 0.5", "(F - mu * N) / (M + y) <= 4"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w = 70 + v.M * 0.6;
            s.add(f.zemin("plain", 20, 300, 100), f.rect(120, 90, w, 10, "obj", 2), f.box(130, 62, w - 20, 28, ""), f.arrow(120 + w, 95, 120 + w + 50, 95, "acc", 9), f.text(120 + w + 25, 80, "F = " + f.$("F") + " N", { halo: true }));
            etiket(f, s, [FC(f, "palet", "pallet", "Palette") + " = " + f.$("M") + " kg", FC(f, "yük", "cargo", "Ladung") + " = " + f.$("y") + " kg", "μₖ = " + f.$("mu")]);
            return s;
          },
          text: X((w) => w("Kütlesi {M} kg olan boş bir tahta palet, üzerine konan {y} kg'lık yükle birlikte yatay zeminde yatay doğrultuda {F} N'luk kuvvetle çekilerek kaydırılıyor. Palet ile zemin arasındaki kinetik sürtünme katsayısı {mu} olarak veriliyor; yük palet üzerinde kaymıyor (g = 10 m/s²).",
            "An empty wooden pallet of mass {M} kg, loaded with a {y} kg cargo, is dragged along a horizontal floor by a horizontal force of {F} N. The coefficient of kinetic friction between pallet and floor is {mu}; the cargo does not slip on the pallet (g = 10 m/s²).",
            "Eine leere Holzpalette der Masse {M} kg wird mit einer Ladung von {y} kg von einer waagerechten Kraft von {F} N über den waagerechten Boden gezogen. Die Gleitreibungszahl zwischen Palette und Boden beträgt {mu}; die Ladung rutscht nicht auf der Palette (g = 10 m/s²).")),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-etki-tepki" (11 | kuvvet, kolay): Newton'un 3. yasası, kuvvet çiftinin eşitliği ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-kuvvet-etki-tepki-ivme-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
      aile: "kuvvet-etki-tepki",
      unit: "N", decimals: 1,
      scenarios: [
        { // k1 iki patenci birbirini itiyor: a2 = m1·a1 / m2
          vars: { m1: { values: [40, 50, 60, 80] }, m2: { values: [50, 60, 80] }, a1: { values: [1, 1.5, 2, 3] } },
          where: "m1 != m2 and abs(m1 * a1 / m2 * 10 - round(m1 * a1 / m2 * 10)) < 0.000001",
          answer: "m1 * a1 / m2", decimals: 1, unit: "m/s²",
          distractors: ["m2 * a1 / m1", "a1", "m1 * a1", "(m1 + m2) * a1 / m2"],
          figure: (v, f) => {
            const s = f.svg(320, 138), h1 = 28 + v.m1 * 0.45, h2 = 28 + v.m2 * 0.45, x1 = 120, x2 = x1 + 0.35 * (h1 + h2), a2 = v.m1 * v.a1 / v.m2;
            s.add(f.zemin("buz", 20, 300, 104), f.kisi(x1, 104, h1, 1), f.kisi(x2, 104, h2, -1), f.text(x1, 128, "m₁ = " + f.$("m1") + " kg", { halo: true }), f.text(x2 + 40, 128, "m₂ = " + f.$("m2") + " kg", { halo: true }),
              f.arrow(x1 - 8, 30, x1 - 8 - 16 * v.a1, 30, "acc", 9), f.text(x1 - 6, 14, "a₁ = " + f.$("a1") + " m/s²", { a: "end", halo: true }), f.arrow(x2 + 8, 30, x2 + 8 + 16 * a2, 30, "acc", 9), f.text(x2 + 6, 14, "a₂ = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz buz pistinde yan yana duran m₁ = {m1} kg ve m₂ = {m2} kg kütleli iki patenci, birbirlerini iterek ayrılıyor. İtme sırasında birinci patencinin ivmesi {a1} m/s² büyüklüğündedir. İkinci patencinin ivmesi kaç m/s²'dir?",
            "Two skaters of masses m₁ = {m1} kg and m₂ = {m2} kg stand side by side on a frictionless ice rink and push each other apart. During the push the first skater's acceleration has a magnitude of {a1} m/s². What is the acceleration of the second skater, in m/s²?",
            "Zwei Eisläufer mit den Massen m₁ = {m1} kg und m₂ = {m2} kg stehen nebeneinander auf einer reibungsfreien Eisbahn und stoßen sich voneinander ab. Beim Abstoßen hat der erste Eisläufer eine Beschleunigung vom Betrag {a1} m/s². Wie groß ist die Beschleunigung des zweiten Eisläufers in m/s²?")),
          steps: X((w) => [
            w("Etki-tepki: iki patenci birbirine eşit büyüklükte, zıt yönlü kuvvet uygular: m₁·a₁ = m₂·a₂.", "Action–reaction: the skaters exert forces of equal magnitude and opposite direction on each other: m₁·a₁ = m₂·a₂.", "Actio–Reactio: die Eisläufer üben betragsgleiche, entgegengesetzte Kräfte aufeinander aus: m₁·a₁ = m₂·a₂."),
            w("a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².", "a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².", "a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².")]),
        },
        { // k2 yayla bağlı iki araba bırakılıyor
          vars: { m1: { values: [1, 2, 3] }, m2: { values: [2, 4, 6] }, a1: { values: [2, 4, 6] } },
          where: "m1 != m2 and abs(m1 * a1 / m2 * 10 - round(m1 * a1 / m2 * 10)) < 0.000001",
          answer: "m1 * a1 / m2", decimals: 1, unit: "m/s²",
          distractors: ["m2 * a1 / m1", "a1", "m1 * a1", "(m1 + m2) * a1 / m1"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w1 = 34 + v.m1 * 10, w2 = 34 + v.m2 * 10, xm = 160, a2 = v.m1 * v.a1 / v.m2;
            s.add(f.zemin("plain", 20, 300, 100), f.nesne("cart", xm - 14 - w1, 66, w1, 34, "m₁"), f.nesne("cart", xm + 14, 66, w2, 34, "m₂"), f.yayCiz(xm - 14, 84, xm + 14, 84, 4, 6),
              f.arrow(xm - 14 - w1 / 2, 46, xm - 14 - w1 / 2 - 14 * v.a1, 46, "acc", 9), f.text(xm - 14 - w1 / 2 - 14 * v.a1, 30, "a₁ = " + f.$("a1") + " m/s²", { a: "start", halo: true }),
              f.arrow(xm + 14 + w2 / 2, 46, xm + 14 + w2 / 2 + 14 * a2, 46, "acc", 9), f.text(xm + 14 + w2 / 2 + 14 * a2, 30, "a₂ = ?", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz bir rayda duran m₁ = {m1} kg ve m₂ = {m2} kg kütleli iki araba arasına sıkıştırılmış hafif bir yay konulmuştur. Arabalar serbest bırakıldığında yay uzanırken birinci arabanın ivmesi {a1} m/s² büyüklüğünde oluyor. İkinci arabanın ivmesi kaç m/s²'dir?",
            "A light compressed spring is placed between two carts of masses m₁ = {m1} kg and m₂ = {m2} kg at rest on a frictionless track. When the carts are released and the spring extends, the first cart accelerates with a magnitude of {a1} m/s². What is the acceleration of the second cart, in m/s²?",
            "Zwischen zwei ruhenden Wagen der Massen m₁ = {m1} kg und m₂ = {m2} kg auf einer reibungsfreien Schiene sitzt eine leichte, zusammengedrückte Feder. Beim Loslassen und Entspannen der Feder beschleunigt der erste Wagen mit dem Betrag {a1} m/s². Wie groß ist die Beschleunigung des zweiten Wagens in m/s²?")),
          steps: X((w) => [
            w("Yay iki arabaya aynı büyüklükte, zıt yönlü kuvvet uygular (etki-tepki): m₁·a₁ = m₂·a₂.", "The spring pushes the two carts with forces of equal magnitude in opposite directions (action–reaction): m₁·a₁ = m₂·a₂.", "Die Feder drückt beide Wagen mit betragsgleichen, entgegengesetzten Kräften (Actio–Reactio): m₁·a₁ = m₂·a₂."),
            w("a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².", "a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².", "a₂ = m₁·a₁ / m₂ = {m1} · {a1} / {m2} = {=m1*a1/m2:1} m/s².")]),
        },
        { // k3 astronot duvarı iterken: duvara uyguladığı kuvvet = m·a
          vars: { m: { values: [70, 80, 90] }, a: { values: [1, 1.5, 2, 2.5] } },
          answer: "m * a", decimals: 0, unit: "N",
          distractors: ["m * a * 2", "m * 10", "m / a", "m * (a + 10)"],
          figure: (v, f) => {
            const s = f.svg(320, 130);
            s.add(f.duvar(70, 14, 116, -1), f.kisi(70 + 0.35 * (30 + v.m * 0.4) + 3, 112, 30 + v.m * 0.4, -1), f.arrow(150, 60, 220, 60, "acc", 9), f.text(185, 46, "a = " + f.$("a") + " m/s²", { halo: true }), f.text(240, 100, "m = " + f.$("m") + " kg", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Uzay istasyonunun içinde yüzen {m} kg kütleli bir astronot, ayaklarıyla istasyonun duvarını iterek duvardan uzaklaşıyor ve itme sırasında {a} m/s² büyüklüğünde ivme kazanıyor. Astronotun duvara uyguladığı kuvvetin büyüklüğü kaç N'dur?",
            "An astronaut of mass {m} kg floating inside a space station pushes off the station wall with her feet and gains an acceleration of {a} m/s² during the push. What is the magnitude of the force the astronaut exerts on the wall, in N?",
            "Eine Astronautin der Masse {m} kg schwebt in einer Raumstation und stößt sich mit den Füßen von der Wand ab; beim Abstoßen erfährt sie eine Beschleunigung von {a} m/s². Wie groß ist die Kraft, die sie auf die Wand ausübt, in N?")),
          steps: X((w) => [
            w("Duvarın astronota uyguladığı kuvvet F = m·a = {m} · {a} = {=m*a:0} N.", "The force of the wall on the astronaut is F = m·a = {m} · {a} = {=m*a:0} N.", "Die Kraft der Wand auf die Astronautin ist F = m·a = {m} · {a} = {=m*a:0} N."),
            w("Etki-tepki kuvvetleri eşit büyüklüktedir: astronotun duvara uyguladığı kuvvet de {=m*a:0} N'dur.", "Action and reaction forces have equal magnitude: the astronaut pushes on the wall with {=m*a:0} N as well.", "Actio und Reactio sind betragsgleich: die Astronautin drückt ebenfalls mit {=m*a:0} N auf die Wand.")]),
        },
        { // k4 dinamometrenin iki ucundan çekme
          vars: { F: { values: [30, 40, 50, 60] } },
          answer: "F", decimals: 0, unit: "N",
          distractors: ["2 * F", "F / 2", "F + 20", "3 * F / 2"],
          figure: (v, f) => {
            const s = f.svg(320, 130), yr = 100 - 0.68 * 56;
            s.add(f.zemin("plain", 20, 300, 100), f.kisi(50, 100, 56, 1), f.kisi(270, 100, 56, -1), f.line(70, yr, 105, yr), f.rect(105, yr - 10, 110, 20, "obj", 4), f.text(160, yr, FC(f, "dinamometre", "spring scale", "Federwaage"), { size: 10 }), f.line(215, yr, 250, yr),
              f.arrow(100, 38, 60, 38, "acc", 8), f.text(80, 26, "F = " + f.$("F") + " N", { halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir dinamometrenin bir ucunu bir öğrenci sola doğru {F} N'luk kuvvetle çekiyor; dinamometrenin diğer ucunu ise karşıdaki öğrenci sağa doğru çekiyor ve sistem durgun kalıyor. Dinamometrenin gösterdiği değer kaç N'dur?",
            "One student pulls one end of a horizontal spring scale to the left with a force of {F} N; the student opposite pulls the other end to the right, and the system stays at rest. What does the spring scale read, in N?",
            "Eine Schülerin zieht am einen Ende einer waagerechten Federwaage mit einer Kraft von {F} N nach links; der Schüler gegenüber zieht am anderen Ende nach rechts, und das System bleibt in Ruhe. Was zeigt die Federwaage in N an?")),
          steps: X((w) => [
            w("Dinamometre durgun: uçlarındaki iki çekme kuvveti eşit ve zıt yönlüdür (F₁ = F₂ = {F} N).", "The scale is at rest: the two pulls on its ends are equal and opposite (F₁ = F₂ = {F} N).", "Die Federwaage ruht: die beiden Zugkräfte an den Enden sind gleich groß und entgegengesetzt (F₁ = F₂ = {F} N)."),
            w("Dinamometre yalnız bir ucundaki kuvveti gösterir: okuma {F} N (iki kuvvetin toplamı değil).", "A spring scale shows the force at one end only: the reading is {F} N (not the sum of the two forces).", "Eine Federwaage zeigt nur die Kraft an einem Ende: die Anzeige beträgt {F} N (nicht die Summe beider Kräfte).")]),
        },
        { // k5 Dünya–elma çifti
          vars: { m: { values: [0.2, 0.3, 0.4, 0.5] } },
          answer: "m * 10", decimals: 1, unit: "N",
          distractors: ["m", "m / 10", "m * 10 + 10", "m * 100"],
          figure: (v, f) => {
            const s = f.svg(320, 130), r = 6 + v.m * 16;
            s.add(f.circle(160, 250, 160), f.top(160, 36, r, ""), f.arrow(160, 36 + r + 4, 160, 76, "ln", 8), f.text(184, 36, "m = " + f.$("m") + " kg", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Ağacından kopup serbest düşen {m} kg kütleli bir elmayı Dünya aşağı doğru çekiyor. Elmanın Dünya'ya uyguladığı çekim kuvvetinin büyüklüğü kaç N'dur? (g = 10 m/s²)",
            "An apple of mass {m} kg breaks off its tree and falls freely; the Earth pulls it downward. What is the magnitude of the gravitational force the apple exerts on the Earth, in N? (g = 10 m/s²)",
            "Ein Apfel der Masse {m} kg löst sich vom Baum und fällt frei; die Erde zieht ihn nach unten. Wie groß ist die Gravitationskraft, die der Apfel auf die Erde ausübt, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Dünya'nın elmaya uyguladığı kuvvet elmanın ağırlığıdır: W = m·g = {m} · 10 = {=m*10:1} N.", "The Earth's force on the apple is its weight: W = m·g = {m} · 10 = {=m*10:1} N.", "Die Kraft der Erde auf den Apfel ist seine Gewichtskraft: W = m·g = {m} · 10 = {=m*10:1} N."),
            w("Etki-tepki: elma da Dünya'yı aynı büyüklükte, zıt yönlü bir kuvvetle çeker: {=m*10:1} N.", "Action–reaction: the apple pulls the Earth with a force of the same magnitude in the opposite direction: {=m*10:1} N.", "Actio–Reactio: der Apfel zieht die Erde mit einer gleich großen, entgegengesetzten Kraft: {=m*10:1} N.")]),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-hiz-zaman" (11 | kuvvet, kolay): durgun/hareketli cisme sabit net kuvvet, hız ve yol ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const etk = (f, s, satirlar) => satirlar.forEach((t, i) => s.add(f.text(26, 20 + 18 * i, t, { a: "start", cls: "mut", halo: true })));
    QB.add({
      id: "fiz11-kuvvet-hiz-zaman-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
      aile: "kuvvet-hiz-zaman",
      unit: "m/s", decimals: 1,
      scenarios: [
        { // k1 buzda kızak: v = F·t/m
          vars: { m: { values: [20, 40, 50] }, F: { values: [60, 80, 100, 120] }, t: { values: [2, 3, 4, 5] } },
          where: "abs(F * t / m * 10 - round(F * t / m * 10)) < 0.000001",
          answer: "F * t / m", decimals: 1, unit: "m/s",
          distractors: ["F * t", "F / m", "F * t * m", "F * t / (2 * m)"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w = 44 + v.m * 0.8;
            s.add(f.zemin("buz", 20, 300, 100), f.nesne("sled", 110, 66, w, 34, "m"), f.arrow(110 + w + 6, 82, 110 + w + 56, 82, "acc", 9), f.text(110 + w + 6, 68, "F = " + f.$("F") + " N", { a: "start", halo: true }));
            etk(f, s, ["m = " + f.$("m") + " kg", "t = " + f.$("t") + " s"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz buz pistinde durgun halden harekete başlayan {m} kg kütleli bir kızağa yatay doğrultuda sabit {F} N'luk kuvvet {t} s boyunca uygulanıyor. Kuvvet kalktığı anda kızağın hızı kaç m/s'dir?",
            "A constant horizontal force of {F} N acts for {t} s on a sled of mass {m} kg that starts from rest on a frictionless ice rink. What is the speed of the sled at the moment the force stops, in m/s?",
            "Auf einen aus der Ruhe startenden Schlitten der Masse {m} kg auf reibungsfreier Eisbahn wirkt {t} s lang eine konstante waagerechte Kraft von {F} N. Wie groß ist die Geschwindigkeit des Schlittens in m/s, wenn die Kraft aufhört?")),
          steps: X((w) => [
            w("Net kuvvet F olduğundan ivme a = F / m = {F} / {m} = {=F/m:1} m/s².", "The net force is F, so a = F / m = {F} / {m} = {=F/m:1} m/s².", "Die Nettokraft ist F, also a = F / m = {F} / {m} = {=F/m:1} m/s²."),
            w("Durgun halden: υ = a·t = {=F/m:1} · {t} = {=F*t/m:1} m/s.", "From rest: υ = a·t = {=F/m:1} · {t} = {=F*t/m:1} m/s.", "Aus der Ruhe: υ = a·t = {=F/m:1} · {t} = {=F*t/m:1} m/s.")]),
        },
        { // k2 raylı vagon, sürtünmeli: v = (F − f)·t/m
          vars: { m: { values: [50, 100, 200] }, F: { values: [300, 400, 500] }, f: { values: [100, 150, 200] }, t: { values: [2, 3, 4] } },
          where: ["(F - f) * t / m <= 12", "abs((F - f) * t / m * 10 - round((F - f) * t / m * 10)) < 0.000001"],
          answer: "(F - f) * t / m", decimals: 1, unit: "m/s",
          distractors: ["F * t / m", "(F + f) * t / m", "(F - f) / m", "(F - f) * t"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w = 50 + v.m * 0.3;
            s.add(f.zemin("plain", 20, 300, 100), f.nesne("wagon", 120, 62, w, 38, "m"), f.arrow(120 + w + 6, 80, 120 + w + 52, 80, "acc", 9), f.text(120 + w + 6, 66, "F = " + f.$("F") + " N", { a: "start", halo: true }), f.arrow(114, 94, 70, 94, "acc", 8), f.text(92, 82, "f = " + f.$("f") + " N", { halo: true }));
            etk(f, s, ["m = " + f.$("m") + " kg", "t = " + f.$("t") + " s"]);
            return s;
          },
          text: X((w) => w("Düz raylarda durgun halden harekete başlayan {m} kg kütleli bir vagon, raylar boyunca {F} N'luk sabit kuvvetle çekiliyor; raylar vagona hareketine zıt yönde {f} N'luk sürtünme kuvveti uyguluyor. {t} s sonra vagonun hızı kaç m/s olur?",
            "A wagon of mass {m} kg starting from rest on straight rails is pulled along the rails by a constant force of {F} N while the rails exert a friction force of {f} N opposite to its motion. What is the speed of the wagon after {t} s, in m/s?",
            "Ein Wagen der Masse {m} kg, der auf geraden Schienen aus der Ruhe startet, wird mit einer konstanten Kraft von {F} N gezogen, während die Schienen eine Reibungskraft von {f} N entgegen der Bewegung ausüben. Wie groß ist die Geschwindigkeit des Wagens nach {t} s in m/s?")),
          steps: X((w) => [
            w("Net kuvvet: F_net = F − f = {F} − {f} = {=F-f:0} N; ivme a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s².", "Net force: F_net = F − f = {F} − {f} = {=F-f:0} N; acceleration a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s².", "Nettokraft: F_net = F − f = {F} − {f} = {=F-f:0} N; Beschleunigung a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s²."),
            w("υ = a·t = {=(F-f)/m:2} · {t} = {=(F-f)*t/m:1} m/s.", "υ = a·t = {=(F-f)/m:2} · {t} = {=(F-f)*t/m:1} m/s.", "υ = a·t = {=(F-f)/m:2} · {t} = {=(F-f)*t/m:1} m/s.")]),
        },
        { // k3 vinçle yukarı çekilen yük: v = (T − m·g)·t/m
          vars: { m: { values: [200, 250, 400, 500] }, T: { values: [2400, 2500, 3000, 4800, 5500, 6000] }, t: { values: [2, 3, 4] } },
          where: ["(T - m * 10) / m >= 0.5", "(T - m * 10) / m <= 3", "abs((T - m * 10) * t / m * 10 - round((T - m * 10) * t / m * 10)) < 0.000001"],
          answer: "(T - m * 10) * t / m", decimals: 1, unit: "m/s",
          distractors: ["T * t / m", "(T + m * 10) * t / m", "(T - m * 10) / m", "10 * t"],
          figure: (v, f) => {
            const s = f.svg(320, 150), w = 34 + v.m * 0.05;
            s.add(f.askiIpi(130, 14, 70, 30), f.nesne("weight", 130 - w / 2, 70, w, 36, "m"), f.arrow(176, 100, 176, 46, "acc", 9), f.text(184, 70, "T = " + f.$("T") + " N", { a: "start", halo: true }));
            etk(f, s, ["m = " + f.$("m") + " kg", "t = " + f.$("t") + " s"]);
            return s;
          },
          text: X((w) => w("Bir vinç, {m} kg kütleli bir yükü durgun halden başlayarak halatla yukarı çekiyor; halattaki gerilme kuvveti sabit ve {T} N'dur. Yük {t} s boyunca yükseldikten sonra hızı kaç m/s olur? (g = 10 m/s²)",
            "A crane lifts a load of mass {m} kg upward from rest with a cable whose tension is constant at {T} N. What is the speed of the load after it has been rising for {t} s, in m/s? (g = 10 m/s²)",
            "Ein Kran hebt eine Last der Masse {m} kg aus der Ruhe mit einem Seil nach oben, dessen Zugkraft konstant {T} N beträgt. Wie groß ist die Geschwindigkeit der Last nach {t} s Steigen in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yukarıyı pozitif alırsak: F_net = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N.", "Taking upward as positive: F_net = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N.", "Mit „oben“ als positiv: F_net = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N."),
            w("a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.", "a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.", "a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.")]),
        },
        { // k4 fren: durma yolu x = m·v₀²/(2F)
          vars: { m: { values: [800, 1000, 1200, 1500] }, v0: { values: [10, 15, 20] }, F: { values: [4000, 5000, 6000, 8000] } },
          where: "abs(m * v0 * v0 / (2 * F) * 10 - round(m * v0 * v0 / (2 * F) * 10)) < 0.000001",
          answer: "m * v0 * v0 / (2 * F)", decimals: 1, unit: "m",
          distractors: ["m * v0 / F", "m * v0 * v0 / F", "v0 * v0 / (2 * F)", "m * v0 * v0 / (4 * F)"],
          figure: (v, f) => {
            const s = f.svg(320, 130), w = 36 + v.m * 0.03, x = 130;
            s.add(f.zemin("plain", 20, 300, 100), f.car(x, 100, w, ""), f.arrow(x - 4, 82, x - 50, 82, "acc", 9), f.text(x - 4, 66, "F = " + f.$("F") + " N", { a: "end", halo: true }), f.arrow(x + w + 4, 82, x + w + 38, 82, "ln", 9), f.text(x + w + 4, 66, "υ₀ = " + f.$("v0") + " m/s", { a: "start", halo: true }));
            etk(f, s, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Düz bir yolda {v0} m/s hızla giden {m} kg kütleli bir otomobil, sürücünün frene basmasıyla durana kadar hareketine zıt yönde sabit {F} N'luk bir fren kuvvetinin etkisinde kalıyor. Otomobil frene bastığı noktadan itibaren kaç m yol alarak durur?",
            "A car of mass {m} kg travelling at {v0} m/s on a straight road is acted on by a constant braking force of {F} N opposite to its motion until it stops. How far does the car travel from the point where the brakes are applied until it stops, in m?",
            "Ein Auto der Masse {m} kg fährt mit {v0} m/s auf gerader Straße; bis zum Stillstand wirkt eine konstante Bremskraft von {F} N entgegen der Bewegung. Welche Strecke legt das Auto ab dem Beginn des Bremsens bis zum Stillstand zurück, in m?")),
          steps: X((w) => [
            w("Yavaşlama: a = F / m = {F} / {m} = {=F/m:2} m/s².", "Deceleration: a = F / m = {F} / {m} = {=F/m:2} m/s².", "Verzögerung: a = F / m = {F} / {m} = {=F/m:2} m/s²."),
            w("υ² = υ₀² − 2·a·x ve υ = 0: x = υ₀² / (2a) = {v0}² / (2 · {=F/m:2}) = {=m*v0*v0/(2*F):1} m.", "υ² = υ₀² − 2·a·x with υ = 0: x = υ₀² / (2a) = {v0}² / (2 · {=F/m:2}) = {=m*v0*v0/(2*F):1} m.", "υ² = υ₀² − 2·a·x mit υ = 0: x = υ₀² / (2a) = {v0}² / (2 · {=F/m:2}) = {=m*v0*v0/(2*F):1} m.")]),
        },
        { // k5 sürtünmesiz eğik düzlemde kayma: v = g·sinα·t
          vars: { al: { values: [30, 37, 53] }, t: { values: [2, 3, 4] }, sn: "if(al == 30, 0.5, if(al == 37, 0.6, 0.8))" },
          answer: "10 * sn * t", decimals: 1, unit: "m/s",
          distractors: ["10 * t", "sn * t", "10 * sqrt(1 - sn * sn) * t", "10 * (1 - sn) * t"],
          figure: (v, f) => {
            const s = f.svg(320, 172), o = { x: 50, yb: 162, L: v.al === 53 ? 118 : v.al === 37 ? 190 : 230, aci: v.al, aciEt: f.$("al") + "°", blok: { s: 0.5, et: "", w: 28, h: 20 }, zemin: false };
            s.add(f.egikDuzlem(o), f.text(30, 24, "t = " + f.$("t") + " s", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Eğim açısı {al}° olan sürtünmesiz bir eğik düzlemde durgun halden bırakılan bir blok, düzlem boyunca aşağı kayıyor. Blok bırakıldıktan {t} s sonra hızı kaç m/s olur? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)",
            "A block released from rest on a frictionless inclined plane of angle {al}° slides down along the plane. What is its speed {t} s after release, in m/s? (g = 10 m/s²; sin30° = 0.5; sin37° = 0.6; sin53° = 0.8)",
            "Ein Block, der aus der Ruhe auf einer reibungsfreien schiefen Ebene mit dem Neigungswinkel {al}° losgelassen wird, gleitet die Ebene hinab. Wie groß ist seine Geschwindigkeit {t} s nach dem Loslassen in m/s? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)")),
          steps: X((w) => [
            w("Düzlem boyunca net kuvvet m·g·sin α: a = g·sin α = 10 · {sn} = {=10*sn:1} m/s².", "The net force along the plane is m·g·sin α: a = g·sin α = 10 · {sn} = {=10*sn:1} m/s².", "Die Nettokraft entlang der Ebene ist m·g·sin α: a = g·sin α = 10 · {sn} = {=10*sn:1} m/s²."),
            w("υ = a·t = {=10*sn:1} · {t} = {=10*sn*t:1} m/s.", "υ = a·t = {=10*sn:1} · {t} = {=10*sn*t:1} m/s.", "υ = a·t = {=10*sn:1} · {t} = {=10*sn*t:1} m/s.")]),
        },
      ],
    });
  }

})();
