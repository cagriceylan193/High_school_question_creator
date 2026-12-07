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

})();
