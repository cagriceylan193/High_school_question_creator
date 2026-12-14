// FİZİK · kuvvet (11) ve madde (9) — aile-12 kalıpları (K14 parti 9, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile12.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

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
          where: "m * 10 > F",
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
          solution: L3("Yüzey doğrultusundaki net kuvvet {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F<sub>net</sub> / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².", "The net force along the surface is {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F<sub>net</sub> / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².", "Die Nettokraft entlang der Fläche ist {Fs} − {=mu*N:1} = {=Fs-mu*N:1} N; a = F<sub>net</sub> / m = {=Fs-mu*N:1} / {mt} = {=(Fs-mu*N)/mt:2} m/s².") },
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
          distractors: ["m", "m * 20", "m * 10 + 10", "m * 100"],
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
            w("Net kuvvet: F<sub>net</sub> = F − f = {F} − {f} = {=F-f:0} N; ivme a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s².", "Net force: F<sub>net</sub> = F − f = {F} − {f} = {=F-f:0} N; acceleration a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s².", "Nettokraft: F<sub>net</sub> = F − f = {F} − {f} = {=F-f:0} N; Beschleunigung a = {=F-f:0} / {m} = {=(F-f)/m:2} m/s²."),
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
            w("Yukarıyı pozitif alırsak: F<sub>net</sub> = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N.", "Taking upward as positive: F<sub>net</sub> = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N.", "Mit „oben“ als positiv: F<sub>net</sub> = T − m·g = {T} − {=m*10:0} = {=T-m*10:0} N."),
            w("a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.", "a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.", "a = {=T-m*10:0} / {m} = {=(T-m*10)/m:2} m/s²; υ = a·t = {=(T-m*10)/m:2} · {t} = {=(T-m*10)*t/m:1} m/s.")]),
        },
        { // k4 fren: durma yolu x = m·v₀²/(2F)
          vars: { m: { values: [800, 1000, 1200, 1500] }, v0: { values: [10, 15, 20] }, F: { values: [4000, 5000, 6000, 8000] } },
          where: "abs(m * v0 * v0 / (2 * F) * 10 - round(m * v0 * v0 / (2 * F) * 10)) < 0.000001",
          answer: "m * v0 * v0 / (2 * F)", decimals: 1, unit: "m",
          distractors: ["m * v0 / F", "m * v0 * v0 / F", "m * v0 / (2 * F)", "m * v0 * v0 / (4 * F)"],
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

  // ---------- Aile "kuvvet-egik-denge" (11 | kuvvet, kolay): sürtünmesiz/dengede eğik düzlem, sin α = h/L ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const rad = (x) => x * 180 / Math.PI;
    const etk = (f, s, satirlar) => satirlar.forEach((t, i) => s.add(f.text(26, 18 + 18 * i, t, { a: "start", cls: "mut", halo: true })));
    // eğik yüzeyin yanına (normal doğrultuda, açıya göre uzaklaşarak) etiket: yon 1 → sol-üst, -1 → sağ-üst
    const yanEt = (f, o, s, et) => {
      const a = o.aci * Math.PI / 180, yon = o.yon || 1, [px, py] = f.egikNokta(o, s), d = 14 + 32 * Math.sin(a);
      return f.text(px - yon * d * Math.sin(a), py - d * Math.cos(a), et, { halo: true });
    };
    QB.add({
      id: "fiz11-kuvvet-egik-denge-kolay", subject: "fizik", topic: "kuvvet", grade: 11, level: 1,
      aile: "kuvvet-egik-denge",
      unit: "N", decimals: 1,
      scenarios: [
        { // k1 ip ile tutulan blok: T = m·g·h/L
          vars: { m: { values: [5, 10, 15, 20] }, L: { values: [5, 10] }, h: { values: [3, 4, 5, 6, 8] } },
          where: "h < L",
          answer: "10 * m * h / L", decimals: 1, unit: "N",
          distractors: ["10 * m * L / h", "10 * m", "10 * m * h", "m * h / L"],
          figure: (v, f) => {
            const px = 15, a = Math.asin(v.h / v.L), o = { x: 40, yb: 156, L: px * v.L * Math.cos(a), aci: rad(a), blok: { s: 0.3, et: "m", w: 26, h: 20 }, zemin: false };
            const s = f.svg(320, 172), [bx, by] = f.egikNokta(o, 0.3), [tx, ty] = f.egikNokta(o, 1), ca = Math.cos(a), sa = Math.sin(a);
            s.add(f.egikDuzlem(o), f.line(bx + 13 * ca - 10 * sa, by - 13 * sa - 10 * ca, tx - 10 * sa, ty - 10 * ca, "thin"), f.circle(tx - 10 * sa, ty - 10 * ca, 3), f.dimV(tx + 14, 156, ty, "h = " + f.$("h") + " m", false, true), yanEt(f, o, 0.68, "L = " + f.$("L") + " m"));
            etk(f, s, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz, {L} m uzunluğunda ve {h} m yüksekliğinde bir rampada duran {m} kg kütleli bir blok, rampaya paralel bir ip ile rampanın tepesindeki bir çiviye bağlanarak kaymadan tutuluyor. İpteki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A block of mass {m} kg rests on a frictionless ramp {L} m long and {h} m high, held in place by a rope parallel to the ramp tied to a peg at the top. What is the tension in the rope, in N? (g = 10 m/s²)",
            "Ein Block der Masse {m} kg liegt auf einer reibungsfreien Rampe von {L} m Länge und {h} m Höhe und wird von einem zur Rampe parallelen Seil gehalten, das an einem Pflock an der Spitze befestigt ist. Wie groß ist die Seilkraft in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Blok durgun: ipteki gerilme, ağırlığın düzleme paralel bileşenine eşittir: T = m·g·sin α.", "The block is at rest: the tension equals the component of the weight along the ramp: T = m·g·sin α.", "Der Block ruht: die Seilkraft ist gleich der Hangabtriebskraft: T = m·g·sin α."),
            w("sin α = h / L = {h} / {L}; T = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.", "sin α = h / L = {h} / {L}; T = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.", "sin α = h / L = {h} / {L}; T = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.")]),
        },
        { // k2 makaradan asılı kütle: m2 = m1·h/L
          vars: { m1: { values: [10, 20, 30, 40] }, L: { values: [5, 10] }, h: { values: [3, 4, 5, 6, 8] } },
          where: "h < L",
          answer: "m1 * h / L", decimals: 1, unit: "kg",
          distractors: ["m1", "m1 * L / h", "m1 * h", "m1 * (L - h) / L"],
          figure: (v, f) => {
            const px = 15, a = Math.asin(v.h / v.L), o = { x: 30, yb: 150, L: px * v.L * Math.cos(a), aci: rad(a), blok: { s: 0.3, et: "m₁", w: 26 + v.m1 * 0.4, h: 22 }, zemin: false };
            const s = f.svg(320, 172), [tx, ty] = f.egikNokta(o, 1), [bx, by] = f.egikNokta(o, 0.3), ca = Math.cos(a), sa = Math.sin(a), cx = tx + 2, cy = ty - 8, wl = 26 + v.m1 * 0.4;
            s.add(f.egikDuzlem(o), f.line(bx + wl / 2 * ca - 11 * sa, by - wl / 2 * sa - 11 * ca, cx - 2, cy + 1, "thin"), f.circle(cx, cy, 6), f.line(cx + 6, cy, cx + 6, 112), f.nesne("weight", cx - 8, 112, 28, 26, "m₂"),
              f.dimV(tx + 50, 150, ty, "h = " + f.$("h") + " m", false, true), yanEt(f, o, 0.68, "L = " + f.$("L") + " m"));
            etk(f, s, ["m₁ = " + f.$("m1") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz, {L} m uzunluğunda ve {h} m yüksekliğinde bir rampada duran {m1} kg kütleli bir blok, rampanın tepesindeki sürtünmesiz bir makaradan geçen hafif bir iple, rampanın dışında asılı duran m₂ kütlesine bağlanıyor. Sistem dengede kaldığına göre asılı kütle kaç kg'dır? (g = 10 m/s²)",
            "A block of mass {m1} kg rests on a frictionless ramp {L} m long and {h} m high. A light rope over a frictionless pulley at the top of the ramp connects it to a mass m₂ hanging beside the ramp. The system stays in equilibrium; what is the hanging mass, in kg? (g = 10 m/s²)",
            "Ein Block der Masse {m1} kg liegt auf einer reibungsfreien Rampe von {L} m Länge und {h} m Höhe. Ein leichtes Seil über eine reibungsfreie Rolle an der Spitze verbindet ihn mit einer neben der Rampe hängenden Masse m₂. Das System bleibt im Gleichgewicht; wie groß ist die hängende Masse in kg? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Denge: asılı kütlenin ağırlığı ip gerilmesine, o da bloğun düzleme paralel ağırlık bileşenine eşittir: m₂·g = m₁·g·sin α.", "Equilibrium: the weight of the hanging mass equals the tension, which equals the component of the block's weight along the ramp: m₂·g = m₁·g·sin α.", "Gleichgewicht: die Gewichtskraft der hängenden Masse gleicht der Seilkraft, diese der Hangabtriebskraft des Blocks: m₂·g = m₁·g·sin α."),
            w("m₂ = m₁·h / L = {m1} · {h} / {L} = {=m1*h/L:1} kg.", "m₂ = m₁·h / L = {m1} · {h} / {L} = {=m1*h/L:1} kg.", "m₂ = m₁·h / L = {m1} · {h} / {L} = {=m1*h/L:1} kg.")]),
        },
        { // k3 yamaçta kaymadan duran kişi: statik sürtünme = m·g·sinα
          vars: { m: { values: [50, 60, 70, 80] }, L: { values: [5, 10] }, h: { values: [3, 4, 5, 6] } },
          where: "h < L",
          answer: "10 * m * h / L", decimals: 0, unit: "N",
          distractors: ["10 * m", "10 * m * L / h", "m * h / L", "10 * m * sqrt(L * L - h * h) / L"],
          figure: (v, f) => {
            const px = 15, a = Math.asin(v.h / v.L), o = { x: 40, yb: 156, L: px * v.L * Math.cos(a), aci: rad(a), zemin: false };
            const s = f.svg(320, 172), [bx, by] = f.egikNokta(o, 0.3), [tx, ty] = f.egikNokta(o, 1);
            s.add(f.egikDuzlem(o), f.kisi(bx, by, 40 + v.m * 0.2, 1), f.dimV(tx + 14, 156, ty, "h = " + f.$("h") + " m", false, true), yanEt(f, o, 0.76, "L = " + f.$("L") + " m"));
            etk(f, s, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Kar tutmuş {L} m uzunluğunda ve {h} m yüksekliğinde bir yamaçta duran {m} kg kütleli bir kişi, ayakkabılarının tutunması sayesinde kaymadan duruyor. Yamacın kişiye uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A person of mass {m} kg stands on a snow-covered slope {L} m long and {h} m high and does not slip because the shoes grip the surface. What is the friction force the slope exerts on the person, in N? (g = 10 m/s²)",
            "Eine Person der Masse {m} kg steht auf einem verschneiten Hang von {L} m Länge und {h} m Höhe und rutscht nicht, weil die Schuhe haften. Wie groß ist die Reibungskraft, die der Hang auf die Person ausübt, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kişi durgun: yamaç boyunca sürtünme kuvveti, ağırlığın yamaca paralel bileşenini dengeler: f = m·g·sin α.", "The person is at rest: friction along the slope balances the component of the weight parallel to the slope: f = m·g·sin α.", "Die Person ruht: die Reibungskraft entlang des Hangs gleicht die Hangabtriebskraft aus: f = m·g·sin α."),
            w("f = {m} · 10 · {h} / {L} = {=10*m*h/L:0} N.", "f = {m} · 10 · {h} / {L} = {=10*m*h/L:0} N.", "f = {m} · 10 · {h} / {L} = {=10*m*h/L:0} N.")]),
        },
        { // k4 yatay itme ile dengede tutulan varil: F = m·g·h/b
          vars: { m: { values: [20, 30, 40] }, h: { values: [3, 6] }, b: { values: [4, 8] } },
          answer: "10 * m * h / b", decimals: 1, unit: "N",
          distractors: ["10 * m", "10 * m * b / h", "10 * m * h / sqrt(h * h + b * b)", "10 * m * b / sqrt(h * h + b * b)"],
          figure: (v, f) => {
            const px = 18, a = Math.atan2(v.h, v.b), o = { x: 80, yb: 134, L: px * v.b, aci: rad(a), blok: { s: 0.45, et: "m", w: 30, h: 26 }, zemin: false };
            const s = f.svg(320, 172), [bx, by] = f.egikNokta(o, 0.45), xr = o.x + o.L;
            s.add(f.egikDuzlem(o), f.arrow(bx - 62, by - 12, bx - 20, by - 12, "acc", 9), f.text(bx - 62, by - 24, "F", { halo: true }), f.dimH(o.x, xr, 150, "b = " + f.$("b") + " m", true, true), f.dimV(xr + 12, 134, 134 - px * v.h, "h = " + f.$("h") + " m", false, true));
            etk(f, s, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz bir rampanın tabanı {b} m, yüksekliği {h} m'dir. Rampanın üzerindeki {m} kg kütleli bir varil, rampaya paralel değil yatay doğrultuda uygulanan bir F kuvvetiyle kaymadan dengede tutuluyor. F kaç N'dur? (g = 10 m/s²)",
            "The base of a frictionless ramp is {b} m and its height is {h} m. A barrel of mass {m} kg on the ramp is held in equilibrium by a force F applied horizontally, not parallel to the ramp. What is F, in N? (g = 10 m/s²)",
            "Die Grundlinie einer reibungsfreien Rampe beträgt {b} m, ihre Höhe {h} m. Ein Fass der Masse {m} kg auf der Rampe wird durch eine waagerecht, nicht parallel zur Rampe wirkende Kraft F im Gleichgewicht gehalten. Wie groß ist F in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Rampa boyunca denge: F·cos α = m·g·sin α, yani F = m·g·tan α.", "Equilibrium along the ramp: F·cos α = m·g·sin α, so F = m·g·tan α.", "Gleichgewicht entlang der Rampe: F·cos α = m·g·sin α, also F = m·g·tan α."),
            w("tan α = h / b = {h} / {b}; F = {m} · 10 · {h} / {b} = {=10*m*h/b:1} N.", "tan α = h / b = {h} / {b}; F = {m} · 10 · {h} / {b} = {=10*m*h/b:1} N.", "tan α = h / b = {h} / {b}; F = {m} · 10 · {h} / {b} = {=10*m*h/b:1} N.")]),
        },
        { // k5 çatı: iki eğik düzlem, aynı yükseklik: m2 = m1·L2/L1
          vars: { m1: { values: [10, 20, 30] }, L1: { values: [5, 8, 10] }, L2: { values: [10, 12, 15] } },
          where: "L1 != L2 and abs(m1 * L2 / L1 * 10 - round(m1 * L2 / L1 * 10)) < 0.000001",
          answer: "m1 * L2 / L1", decimals: 1, unit: "kg",
          distractors: ["m1 * L1 / L2", "m1", "m1 * L2", "m1 + L2 - L1"],
          figure: (v, f) => {
            const px = 13, h = 4, b1 = Math.sqrt(v.L1 * v.L1 - h * h) * px, b2 = Math.sqrt(v.L2 * v.L2 - h * h) * px, yb = 140, x0 = 20;
            const o1 = { x: x0, yb, L: b1, aci: rad(Math.asin(h / v.L1)), aciEt: "", blok: { s: 0.28, et: "m₁", w: 24 + v.m1 * 0.3, h: 20 }, zemin: false }, o2 = { x: x0 + b1, yb, L: b2, yon: -1, aci: rad(Math.asin(h / v.L2)), aciEt: "", blok: { s: 0.28, et: "m₂", w: 26, h: 20 }, zemin: false };
            const s = f.svg(340, 160), [tx, ty] = f.egikNokta(o1, 1), [p1x, p1y] = f.egikNokta(o1, 0.28), [p2x, p2y] = f.egikNokta(o2, 0.28);
            s.add(f.egikDuzlem(o1), f.egikDuzlem(o2), f.circle(tx, ty - 6, 5), f.line(p1x + 6, p1y - 14, tx - 4, ty - 8, "thin"), f.line(p2x - 6, p2y - 14, tx + 4, ty - 8, "thin"),
              yanEt(f, o1, 0.64, "L₁ = " + f.$("L1") + " m"), yanEt(f, o2, 0.64, "L₂ = " + f.$("L2") + " m"));
            etk(f, s, ["m₁ = " + f.$("m1") + " kg"]);
            return s;
          },
          text: X((w) => w("Tepeleri aynı yükseklikte olan, sürtünmesiz iki eğik düzlem çatı gibi yan yana durmaktadır; düzlemlerin yüzey uzunlukları L₁ = {L1} m ve L₂ = {L2} m'dir. Tepedeki sürtünmesiz makaradan geçen hafif bir ip, birinci düzlemdeki {m1} kg kütleli bloğu ikinci düzlemdeki m₂ kütleli bloğa bağlıyor ve sistem dengede kalıyor. m₂ kaç kg'dır?",
            "Two frictionless inclined planes whose tops are at the same height stand side by side like a roof; their surface lengths are L₁ = {L1} m and L₂ = {L2} m. A light rope over a frictionless pulley at the top joins a block of mass {m1} kg on the first plane to a block of mass m₂ on the second plane, and the system stays in equilibrium. What is m₂, in kg?",
            "Zwei reibungsfreie schiefe Ebenen mit gleich hoher Spitze stehen wie ein Dach nebeneinander; ihre Längen betragen L₁ = {L1} m und L₂ = {L2} m. Ein leichtes Seil über eine reibungsfreie Rolle an der Spitze verbindet einen Block der Masse {m1} kg auf der ersten Ebene mit einem Block der Masse m₂ auf der zweiten Ebene, und das System bleibt im Gleichgewicht. Wie groß ist m₂ in kg?")),
          steps: X((w) => [
            w("Her blok için ip gerilmesi, düzlem boyunca ağırlık bileşenine eşittir; sin α = h / L olduğundan m₁·g·h / L₁ = m₂·g·h / L₂ (h ortak).", "For each block the rope tension equals the weight component along its plane; with sin α = h / L: m₁·g·h / L₁ = m₂·g·h / L₂ (h is common).", "Für jeden Block ist die Seilkraft gleich der Hangabtriebskraft; mit sin α = h / L: m₁·g·h / L₁ = m₂·g·h / L₂ (h gemeinsam)."),
            w("m₂ = m₁·L₂ / L₁ = {m1} · {L2} / {L1} = {=m1*L2/L1:1} kg.", "m₂ = m₁·L₂ / L₁ = {m1} · {L2} / {L1} = {=m1*L2/L1:1} kg.", "m₂ = m₁·L₂ / L₁ = {m1} · {L2} / {L1} = {=m1*L2/L1:1} kg.")]),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-egik-denge" (11 | kuvvet, açık uçlu): tutma kuvveti, normal kuvvet, serbest kalınca ivme ----------
  { // blok kapsamı
    const { X, L3, FC } = QB.ORTAK;
    const rad = (x) => x * 180 / Math.PI;
    const etk = (f, s, o, satirlar) => satirlar.forEach((t, i) => s.add(f.text(o.x - 14 + 100 * i, 171, t, { a: "start", cls: "mut", halo: true })));
    const HL = "abs(sqrt(L * L - h * h) - round(sqrt(L * L - h * h))) < 0.000001 and h < L";
    // rampa geometrisi: px/birim ölçeği L'ye göre; o: {x, yb, L(px, taban), aci}
    const rampa = (v, px, x0, yb, blok) => { const a = Math.asin(v.h / v.L); return { a, o: { x: x0, yb, L: px * v.L * Math.cos(a), aci: rad(a), blok, zemin: false } }; };
    QB.add({
      id: "yazili-kuvvet-egik-denge-tutma", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "kuvvet-egik-denge",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "N", answer: "10 * m * h / L", decimals: 1,
          text: L3("Cismi rampa üzerinde dengede tutan, rampaya paralel kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the force, parallel to the ramp, that holds the object in equilibrium on the ramp, in N?", "Wie groß ist die zur Rampe parallele Kraft, die den Körper im Gleichgewicht hält, in N?"),
          solution: L3("sin α = h / L = {h} / {L}; F = m·g·sin α = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.", "sin α = h / L = {h} / {L}; F = m·g·sin α = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.", "sin α = h / L = {h} / {L}; F = m·g·sin α = {m} · 10 · {h} / {L} = {=10*m*h/L:1} N.") },
        { kind: "number", points: 3, unit: "N", answer: "10 * m * sqrt(L * L - h * h) / L", decimals: 1,
          text: L3("Rampanın cisme uyguladığı dik (normal) kuvvet kaç N'dur?", "What is the normal force the ramp exerts on the object, in N?", "Wie groß ist die Normalkraft, die die Rampe auf den Körper ausübt, in N?"),
          solution: L3("cos α = √(L² − h²) / L = {=sqrt(L*L-h*h)/L:2}; N = m·g·cos α = {m} · 10 · {=sqrt(L*L-h*h)/L:2} = {=10*m*sqrt(L*L-h*h)/L:1} N.", "cos α = √(L² − h²) / L = {=sqrt(L*L-h*h)/L:2}; N = m·g·cos α = {m} · 10 · {=sqrt(L*L-h*h)/L:2} = {=10*m*sqrt(L*L-h*h)/L:1} N.", "cos α = √(L² − h²) / L = {=sqrt(L*L-h*h)/L:2}; N = m·g·cos α = {m} · 10 · {=sqrt(L*L-h*h)/L:2} = {=10*m*sqrt(L*L-h*h)/L:1} N.") },
        { kind: "number", points: 3, unit: "m/s²", answer: "10 * h / L", decimals: 1,
          text: L3("Tutan kuvvet bir an için kalkarsa cisim rampa boyunca kaç m/s² ivmeyle kaymaya başlar?", "If the holding force is suddenly removed, with what acceleration does the object start to slide along the ramp, in m/s²?", "Fällt die Haltekraft plötzlich weg, mit welcher Beschleunigung beginnt der Körper entlang der Rampe zu rutschen, in m/s²?"),
          solution: L3("Net kuvvet m·g·sin α olur: a = g·sin α = 10 · {h} / {L} = {=10*h/L:1} m/s².", "The net force becomes m·g·sin α: a = g·sin α = 10 · {h} / {L} = {=10*h/L:1} m/s².", "Die Nettokraft wird m·g·sin α: a = g·sin α = 10 · {h} / {L} = {=10*h/L:1} m/s².") },
        { kind: "text",
          text: L3("Cismin kütlesi iki katına çıkarılırsa, tutan kuvvet kalktıktan sonraki ivme nasıl değişir? Nedenini açıklayınız.", "If the mass of the object is doubled, how does the acceleration after the holding force is removed change? Explain why.", "Wie ändert sich die Beschleunigung nach dem Wegfall der Haltekraft, wenn die Masse des Körpers verdoppelt wird? Begründe."),
          model: L3("İvme değişmez ({=10*h/L:1} m/s² kalır). Düzlem boyunca net kuvvet m·g·sin α'dır; Newton'un ikinci yasasında kütle her iki yanda da bulunur: a = m·g·sin α / m = g·sin α. Kütle sadeleştiği için ivme yalnızca eğim açısına bağlıdır.", "The acceleration does not change (it stays {=10*h/L:1} m/s²). The net force along the plane is m·g·sin α; in Newton's second law the mass appears on both sides: a = m·g·sin α / m = g·sin α. The mass cancels, so the acceleration depends only on the angle of the ramp.", "Die Beschleunigung ändert sich nicht (sie bleibt {=10*h/L:1} m/s²). Die Nettokraft entlang der Ebene ist m·g·sin α; im zweiten Newtonschen Gesetz steht die Masse auf beiden Seiten: a = m·g·sin α / m = g·sin α. Die Masse kürzt sich, die Beschleunigung hängt nur vom Neigungswinkel ab."),
          rubric: [
            { points: 1, text: L3("İvmenin değişmediğini belirtir.", "States that the acceleration does not change.", "Gibt an, dass sich die Beschleunigung nicht ändert.") },
            { points: 1, text: L3("Net kuvveti m·g·sin α olarak yazar.", "Writes the net force as m·g·sin α.", "Schreibt die Nettokraft als m·g·sin α.") },
            { points: 1, text: L3("Kütlenin sadeleştiğini (a = g·sin α) söyler.", "Says that the mass cancels (a = g·sin α).", "Sagt, dass sich die Masse kürzt (a = g·sin α).") },
          ] },
      ],
      scenarios: [
        { // k1 yükleme rampasında kasayı iten işçi
          vars: { m: { values: [20, 30, 40, 50] }, L: { values: [5, 10] }, h: { values: [3, 4, 6, 8] } },
          where: HL,
          figure: (v, f) => {
            const { a, o } = rampa(v, 15, 40, 156, { s: 0.45, et: "m", w: 28 + v.m * 0.3, h: 22 }), s = f.svg(320, 182), [p0x, p0y] = f.egikNokta(o, 0.12), [p1x, p1y] = f.egikNokta(o, 0.3), ca = Math.cos(a), sa = Math.sin(a);
            s.add(f.egikDuzlem(o), f.arrow(p0x - 16 * sa, p0y - 16 * ca, p1x - 16 * sa, p1y - 16 * ca, "acc", 9), f.text(p0x - 16 * sa - 12, p0y - 16 * ca + 8, "F", { halo: true }), f.dimV(o.x + o.L + 14, 156, 156 - 15 * v.h, "h = " + f.$("h") + " m", false, true));
            const [lx, ly] = f.egikNokta(o, 0.78), d = 14 + 32 * sa;
            s.add(f.text(lx - d * sa, ly - d * ca, "L = " + f.$("L") + " m", { halo: true }));
            etk(f, s, o, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz, {L} m uzunluğunda ve {h} m yüksekliğinde bir yükleme rampasının üzerinde duran {m} kg kütleli bir kasa, bir işçinin rampaya paralel doğrultuda uyguladığı kuvvetle kaymadan tutuluyor (g = 10 m/s²).",
            "A crate of mass {m} kg rests on a frictionless loading ramp {L} m long and {h} m high; a worker holds it in place with a force parallel to the ramp (g = 10 m/s²).",
            "Eine Kiste der Masse {m} kg liegt auf einer reibungsfreien Verladerampe von {L} m Länge und {h} m Höhe; ein Arbeiter hält sie mit einer zur Rampe parallelen Kraft fest (g = 10 m/s²).")),
        },
        { // k2 füniküler vagonu halat
          vars: { m: { values: [2000, 2500, 3000] }, L: { values: [50, 100] }, h: { values: [30, 40, 60, 80] } },
          where: HL,
          figure: (v, f) => {
            const { a, o } = rampa(v, 1.5, 30, 156, { s: 0.42, et: "m", w: 44, h: 26 }), s = f.svg(320, 182), [tx, ty] = f.egikNokta(o, 1), [bx, by] = f.egikNokta(o, 0.42), ca = Math.cos(a), sa = Math.sin(a);
            s.add(f.egikDuzlem(o), f.line(bx + 22 * ca - 13 * sa, by - 22 * sa - 13 * ca, tx - 13 * sa, ty - 13 * ca, "thin"), f.circle(tx - 13 * sa, ty - 13 * ca, 4), f.dimV(tx + 14, 156, ty, "h = " + f.$("h") + " m", false, true));
            const [lx, ly] = f.egikNokta(o, 0.8), d = 22 + 32 * sa;
            s.add(f.text(lx - d * sa, ly - d * ca, "L = " + f.$("L") + " m", { halo: true }));
            etk(f, s, o, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz kabul edilen, {L} m uzunluğunda ve {h} m yüksekliğinde bir füniküler hattında duran {m} kg kütleli vagon, hatta paralel bir çelik halatla durağan tutuluyor (g = 10 m/s²).",
            "A funicular car of mass {m} kg on a track assumed frictionless, {L} m long and {h} m high, is held at rest by a steel cable parallel to the track (g = 10 m/s²).",
            "Ein Standseilbahnwagen der Masse {m} kg auf einer als reibungsfrei angenommenen Strecke von {L} m Länge und {h} m Höhe wird von einem zur Strecke parallelen Stahlseil in Ruhe gehalten (g = 10 m/s²).")),
        },
        { // k3 buz yamaçta kızak, tepede tutan çocuk
          vars: { m: { values: [15, 20, 25, 30] }, L: { values: [5, 10] }, h: { values: [3, 4, 6, 8] } },
          where: HL,
          figure: (v, f) => {
            const { a, o } = rampa(v, Math.min(15, 90 / v.h), 40, 156, { s: 0.3, et: "m", w: 28 + v.m * 0.3, h: 20 }), s = f.svg(320, 182), [tx, ty] = f.egikNokta(o, 1), [bx, by] = f.egikNokta(o, 0.3), ca = Math.cos(a), sa = Math.sin(a), hh = 44, hx = tx - 0.35 * hh, hy = ty - 0.68 * hh;
            const wb = 28 + v.m * 0.3;
            s.add(f.zemin("buz", tx, tx + 70, ty), f.egikDuzlem(o), f.kisi(tx + 18, ty, hh, -1), f.line(bx + wb / 2 * ca - 10 * sa, by - wb / 2 * sa - 10 * ca, hx + 18, hy, "thin"), f.dimV(tx + 84, 156, ty, "h = " + f.$("h") + " m", false, true));
            const [lx, ly] = f.egikNokta(o, 0.72), d = 14 + 32 * sa;
            s.add(f.text(lx - d * sa, ly - d * ca, "L = " + f.$("L") + " m", { halo: true }));
            etk(f, s, o, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Buzla kaplı sürtünmesiz bir yamaç {L} m uzunluğunda ve {h} m yüksekliğindedir. Yamaçta duran, {m} kg toplam kütleli kızak ve çocuk, tepedeki bir kişinin yamaca paralel tuttuğu iple kaymadan durduruluyor (g = 10 m/s²).",
            "A frictionless ice-covered slope is {L} m long and {h} m high. A sled with a child, of total mass {m} kg, rests on the slope and is held by a rope, parallel to the slope, in the hands of a person at the top (g = 10 m/s²).",
            "Ein reibungsfreier, vereister Hang ist {L} m lang und {h} m hoch. Ein Schlitten mit Kind, zusammen {m} kg schwer, liegt am Hang und wird von einem Seil gehalten, das eine Person oben parallel zum Hang festhält (g = 10 m/s²).")),
        },
        { // k4 varil + takoz
          vars: { m: { values: [40, 60, 80, 100] }, L: { values: [5, 10] }, h: { values: [3, 4, 6, 8] } },
          where: HL,
          figure: (v, f) => {
            const { a, o } = rampa(v, 15, 40, 156, { s: 0.45, et: "m", w: 36, h: 30 }), s = f.svg(320, 182), [cx, cy] = f.egikNokta(o, 0.45), ca = Math.cos(a), sa = Math.sin(a);
            s.add(f.egikDuzlem(o), f.poly([[-32, 0], [-18, 0], [-18, 12], [-32, 12]].map(([u, w]) => [cx + u * ca - w * sa, cy - u * sa - w * ca]), "obj"), f.dimV(o.x + o.L + 14, 156, 156 - 15 * v.h, "h = " + f.$("h") + " m", false, true));
            const [lx, ly] = f.egikNokta(o, 0.8), d = 14 + 32 * sa;
            s.add(f.text(lx - d * sa, ly - d * ca, "L = " + f.$("L") + " m", { halo: true }));
            etk(f, s, o, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Sürtünmesiz, {L} m uzunluğunda ve {h} m yüksekliğinde bir rampada duran {m} kg kütleli bir varil, rampa boyunca kaymasın diye alt tarafından bir takozla (rampaya paralel bir kuvvet uygulayarak) tutuluyor (g = 10 m/s²).",
            "A barrel of mass {m} kg rests on a frictionless ramp {L} m long and {h} m high; a chock at its lower side holds it from sliding by exerting a force parallel to the ramp (g = 10 m/s²).",
            "Ein Fass der Masse {m} kg liegt auf einer reibungsfreien Rampe von {L} m Länge und {h} m Höhe; ein Bremsklotz an der Unterseite hält es fest, indem er eine zur Rampe parallele Kraft ausübt (g = 10 m/s²).")),
        },
        { // k5 laboratuvarda dinamometreyle tutulan araba
          vars: { m: { values: [0.5, 1, 2] }, L: { values: [50, 100] }, h: { values: [30, 40, 60, 80] } },
          where: HL,
          figure: (v, f) => {
            const { a, o } = rampa(v, 1.5, 40, 156, { s: 0.3, et: "m", w: 40, h: 20 }), s = f.svg(320, 182), [tx, ty] = f.egikNokta(o, 1), [bx, by] = f.egikNokta(o, 0.3), ca = Math.cos(a), sa = Math.sin(a);
            const ex = bx + 20 * ca - 10 * sa, ey = by - 20 * sa - 10 * ca, gx = tx - 10 * sa, gy = ty - 10 * ca, mx = (ex + gx) / 2, my = (ey + gy) / 2, ux = ca, uy = -sa, nx = -sa, ny = -ca;
            const P = (u, w) => [mx + u * ux + w * nx, my + u * uy + w * ny];
            s.add(f.egikDuzlem(o), f.line(ex, ey, P(-16, 0)[0], P(-16, 0)[1], "thin"), f.poly([P(-16, -5), P(16, -5), P(16, 5), P(-16, 5)], "obj"), f.line(P(16, 0)[0], P(16, 0)[1], gx, gy, "thin"), f.circle(gx, gy, 3), f.dimV(tx + 14, 156, ty, "h = " + f.$("h") + " cm", false, true));
            const [lx, ly] = f.egikNokta(o, 0.78), d = 24 + 32 * sa;
            s.add(f.text(lx - d * sa, ly - d * ca, "L = " + f.$("L") + " cm", { halo: true }));
            etk(f, s, o, ["m = " + f.$("m") + " kg"]);
            return s;
          },
          text: X((w) => w("Laboratuvarda sürtünmesiz, {L} cm uzunluğunda ve {h} cm yüksekliğinde bir rampada duran {m} kg kütleli bir deney arabası, rampaya paralel bir dinamometreyle tepedeki bir çiviye bağlanarak kaymadan tutuluyor (g = 10 m/s²).",
            "In a laboratory a {m} kg experiment cart rests on a frictionless ramp {L} cm long and {h} cm high; it is held in place by a spring scale parallel to the ramp tied to a peg at the top (g = 10 m/s²).",
            "Im Labor liegt ein Experimentierwagen der Masse {m} kg auf einer reibungsfreien Rampe von {L} cm Länge und {h} cm Höhe; er wird durch eine zur Rampe parallele Federwaage, die an einem Pflock an der Spitze befestigt ist, festgehalten (g = 10 m/s²).")),
        },
      ],
    });
  }

  // ---------- Aile "madde-geometri-kutle" (9 | madde, kolay): geometrik cisimden hacim, m = d·V ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    // prizma sahnesi: ölçek px/cm; ön yüz w×h, derinlik dz; etiketler a (genişlik), c (yükseklik), b (derinlik)
    const prizmaSahne = (f, o) => {
      const s = f.svg(320, 142), yb = 100, x = o.x != null ? o.x : 90, w = o.w, h = o.h, dz = o.dz;
      s.add(f.prizma(x, yb, w, h, { dz, et: o.et }), f.dimH(x, x + w, yb + 12, o.a, true, true));
      if (o.c) s.add(h > 20 ? f.dimV(x - 8, yb - h, yb, "", true, true) : "", f.text(h > 20 ? x - 16 : x - 6, yb - h / 2 - (h > 20 ? 0 : 5), o.c, { a: "end", halo: true }));
      if (o.b) s.add(f.text(x + w + dz + 6, yb - h - dz / 2, o.b, { a: "start", halo: true }));
      if (o.dd) s.add(f.text(26, 18, o.dd, { a: "start", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "fiz9-madde-kutle-geometri-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
      aile: "madde-geometri-kutle",
      unit: "g", decimals: 1,
      scenarios: [
        { // k1 küp
          vars: { a: { values: [2, 3, 4, 5] }, d: { values: [2.7, 7.8, 8.9] } },
          answer: "d * a * a * a", decimals: 1, unit: "g",
          distractors: ["d * a * a", "d * a", "a * a * a / d", "6 * d * a * a"],
          figure: (v, f) => { const p = 13 * v.a; return prizmaSahne(f, { w: p, h: p, dz: p * 0.3, a: "a = " + f.$("a") + " cm", dd: "d = " + f.$("d") + " g/cm³" }); },
          text: X((w) => w("Özkütlesi {d} g/cm³ olan homojen bir metalden yapılmış, kenar uzunluğu {a} cm olan küp biçimli dolu bir blok vardır. Bloğun kütlesi kaç g'dır?",
            "A solid cube-shaped block with an edge length of {a} cm is made of a homogeneous metal of density {d} g/cm³. What is the mass of the block, in g?",
            "Ein massiver würfelförmiger Block mit der Kantenlänge {a} cm besteht aus einem homogenen Metall der Dichte {d} g/cm³. Wie groß ist die Masse des Blocks in g?")),
          steps: X((w) => [
            w("Küpün hacmi V = a³ = {a}³ = {=a*a*a:0} cm³.", "The volume of the cube is V = a³ = {a}³ = {=a*a*a:0} cm³.", "Das Volumen des Würfels ist V = a³ = {a}³ = {=a*a*a:0} cm³."),
            w("m = d·V = {d} · {=a*a*a:0} = {=d*a*a*a:1} g.", "m = d·V = {d} · {=a*a*a:0} = {=d*a*a*a:1} g.", "m = d·V = {d} · {=a*a*a:0} = {=d*a*a*a:1} g.")]),
        },
        { // k2 tuğla
          vars: { a: { values: [20, 24] }, b: { values: [10, 12] }, c: { values: [5, 6] }, d: { values: [1.5, 1.8, 2] } },
          answer: "d * a * b * c", decimals: 0, unit: "g",
          distractors: ["d * (a + b + c)", "d * a * b", "a * b * c / d", "2 * d * (a * b + b * c + a * c)"],
          figure: (v, f) => prizmaSahne(f, { x: 70, w: v.a * 4, h: v.c * 4, dz: v.b * 2.2, a: "a = " + f.$("a") + " cm", c: "c = " + f.$("c") + " cm", b: "b = " + f.$("b") + " cm", dd: "d = " + f.$("d") + " g/cm³" }),
          text: X((w) => w("Boyutları {a} cm × {b} cm × {c} cm olan dolu bir tuğlanın özkütlesi {d} g/cm³'tür. Tuğlanın kütlesi kaç g'dır?",
            "A solid brick measuring {a} cm × {b} cm × {c} cm has a density of {d} g/cm³. What is the mass of the brick, in g?",
            "Ein massiver Ziegel mit den Maßen {a} cm × {b} cm × {c} cm hat eine Dichte von {d} g/cm³. Wie groß ist die Masse des Ziegels in g?")),
          steps: X((w) => [
            w("Dikdörtgen prizmanın hacmi V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} cm³.", "The volume of the rectangular block is V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} cm³.", "Das Volumen des Quaders ist V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} cm³."),
            w("m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} g.", "m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} g.", "m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} g.")]),
        },
        { // k3 silindir (π = 3)
          vars: { r: { values: [2, 3, 4] }, h: { values: [5, 10] }, d: { values: [7.8, 8.9] } },
          answer: "d * 3 * r * r * h", decimals: 0, unit: "g",
          distractors: ["d * 3 * r * h", "d * 3 * r * r", "d * r * r * h", "d * 3 * 2 * r * h"],
          figure: (v, f) => {
            const s = f.svg(320, 142), pw = 8 * 2 * v.r, ph = 7 * v.h, cx = 150, yb = 104;
            s.add(f.cisimSekli(cx, yb - ph / 2, pw, ph, "silindir", {}), f.line(cx, yb - 6, cx + pw / 2, yb - 6, "thin"), f.text(cx + pw / 2 + 6, yb - 6, "r = " + f.$("r") + " cm", { a: "start", halo: true }), f.dimV(cx - pw / 2 - 8, yb - ph, yb, "", true, true), f.text(cx - pw / 2 - 16, yb - ph / 2, "h = " + f.$("h") + " cm", { a: "end", halo: true }), f.text(26, 18, "d = " + f.$("d") + " g/cm³", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı {r} cm, boyu {h} cm olan dolu silindir biçimli bir metal çubuğun özkütlesi {d} g/cm³'tür. Çubuğun kütlesi kaç g'dır? (π = 3)",
            "A solid cylindrical metal rod of radius {r} cm and length {h} cm has a density of {d} g/cm³. What is the mass of the rod, in g? (π = 3)",
            "Ein massiver zylindrischer Metallstab mit dem Radius {r} cm und der Länge {h} cm hat eine Dichte von {d} g/cm³. Wie groß ist die Masse des Stabes in g? (π = 3)")),
          steps: X((w) => [
            w("Silindirin hacmi V = π·r²·h = 3 · {r}² · {h} = {=3*r*r*h:0} cm³.", "The volume of the cylinder is V = π·r²·h = 3 · {r}² · {h} = {=3*r*r*h:0} cm³.", "Das Volumen des Zylinders ist V = π·r²·h = 3 · {r}² · {h} = {=3*r*r*h:0} cm³."),
            w("m = d·V = {d} · {=3*r*r*h:0} = {=d*3*r*r*h:0} g.", "m = d·V = {d} · {=3*r*r*h:0} = {=d*3*r*r*h:0} g.", "m = d·V = {d} · {=3*r*r*h:0} = {=d*3*r*r*h:0} g.")]),
        },
        { // k4 ahşap levha, kg'a çevirme
          vars: { a: { values: [40, 50] }, b: { values: [20, 30] }, t: { values: [2, 3] }, d: { values: [0.5, 0.6, 0.8] } },
          answer: "d * a * b * t / 1000", decimals: 1, unit: "kg",
          distractors: ["d * a * b * t", "d * a * b * t / 100", "d * a * b / 1000", "d * (a * b + a * t + b * t) / 1000"],
          figure: (v, f) => prizmaSahne(f, { x: 60, w: v.a * 2.6, h: Math.max(5, v.t * 3), dz: v.b * 1.6, a: "a = " + f.$("a") + " cm", b: "b = " + f.$("b") + " cm", c: "t = " + f.$("t") + " cm", dd: "d = " + f.$("d") + " g/cm³" }),
          text: X((w) => w("Uzunluğu {a} cm, genişliği {b} cm ve kalınlığı {t} cm olan dikdörtgen biçimli dolu bir ahşap levhanın özkütlesi {d} g/cm³'tür. Levhanın kütlesi kaç kg'dır?",
            "A solid rectangular wooden board is {a} cm long, {b} cm wide and {t} cm thick, with a density of {d} g/cm³. What is the mass of the board, in kg?",
            "Ein massives rechteckiges Holzbrett ist {a} cm lang, {b} cm breit und {t} cm dick und hat eine Dichte von {d} g/cm³. Wie groß ist die Masse des Brettes in kg?")),
          steps: X((w) => [
            w("V = a·b·t = {a} · {b} · {t} = {=a*b*t:0} cm³.", "V = a·b·t = {a} · {b} · {t} = {=a*b*t:0} cm³.", "V = a·b·t = {a} · {b} · {t} = {=a*b*t:0} cm³."),
            w("m = d·V = {d} · {=a*b*t:0} = {=d*a*b*t:0} g = {=d*a*b*t/1000:1} kg.", "m = d·V = {d} · {=a*b*t:0} = {=d*a*b*t:0} g = {=d*a*b*t/1000:1} kg.", "m = d·V = {d} · {=a*b*t:0} = {=d*a*b*t:0} g = {=d*a*b*t/1000:1} kg.")]),
        },
        { // k5 sıvı tankı, SI (kg/m³, m³)
          vars: { a: { values: [2, 3, 4] }, b: { values: [1, 2, 3] }, c: { values: [1, 2] }, d: { values: [800, 900, 1000] } },
          answer: "d * a * b * c", decimals: 0, unit: "kg",
          distractors: ["d * a * b", "d * a * b * c / 1000", "d * (a + b + c)", "d * (a * b + b * c + a * c)"],
          figure: (v, f) => {
            const s = f.svg(320, 142), yb = 104, w = v.a * 26, h = v.c * 24, dz = v.b * 9, x = 70;
            s.add(f.prizma(x, yb, w, h, { dz, cls: "liq" }), f.dimH(x, x + w, yb + 12, "a = " + f.$("a") + " m", true, true), f.dimV(x - 8, yb - h, yb, "", true, true), f.text(x - 16, yb - h / 2, "c = " + f.$("c") + " m", { a: "end", halo: true }), f.text(x + w + dz + 6, yb - h - dz / 2, "b = " + f.$("b") + " m", { a: "start", halo: true }), f.text(26, 18, "d = " + f.$("d") + " kg/m³", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("İç boyutları {a} m × {b} m × {c} m olan dikdörtgen prizma biçimli bir tank, özkütlesi {d} kg/m³ olan bir sıvıyla tamamen doludur. Tanktaki sıvının kütlesi kaç kg'dır?",
            "A rectangular tank with inner dimensions {a} m × {b} m × {c} m is completely filled with a liquid of density {d} kg/m³. What is the mass of the liquid in the tank, in kg?",
            "Ein quaderförmiger Tank mit den Innenmaßen {a} m × {b} m × {c} m ist vollständig mit einer Flüssigkeit der Dichte {d} kg/m³ gefüllt. Wie groß ist die Masse der Flüssigkeit im Tank in kg?")),
          steps: X((w) => [
            w("Tank tam dolu: V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} m³.", "The tank is full: V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} m³.", "Der Tank ist voll: V = a·b·c = {a} · {b} · {c} = {=a*b*c:0} m³."),
            w("Özkütle kg/m³ olduğundan hacim m³ alınır: m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} kg.", "The density is in kg/m³, so the volume is taken in m³: m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} kg.", "Die Dichte ist in kg/m³ angegeben, also wird das Volumen in m³ genommen: m = d·V = {d} · {=a*b*c:0} = {=d*a*b*c:0} kg.")]),
        },
      ],
    });
  }

  // ---------- Aile "madde-geometri-kutle" (9 | madde, açık uçlu): bileşik/boşluklu/eğri cisimlerde hacim ve kütle ----------
  { // blok kapsamı
    const { X, L3, FC } = QB.ORTAK;
    const dd = (f, s, v) => s.add(f.text(26, 142, "d = " + f.$("d") + " g/cm³", { a: "start", cls: "mut", halo: true }));
    // Seçenek sırası kurguya göre döner (rot): doğru seçeneğin yeri kurgudan kurguya değişir.
    const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
    QB.add({
      id: "yazili-madde-kutle-geometri-bilesik", subject: "fizik", topic: "madde", grade: 9, level: 2,
      aile: "madde-geometri-kutle",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "cm³", answer: "V", decimals: 0,
          text: L3("Cismin malzeme hacmi kaç cm³'tür?", "What is the volume of material of the object, in cm³?", "Wie groß ist das Materialvolumen des Körpers in cm³?"),
          solution: L3("Şekle uygun hacim formülleriyle V = {V} cm³ bulunur.", "Using the volume formulas that fit the shape gives V = {V} cm³.", "Mit den zur Form passenden Volumenformeln ergibt sich V = {V} cm³.") },
        { kind: "number", points: 3, unit: "g", answer: "d * V", decimals: 1,
          text: L3("Cismin kütlesi kaç g'dır?", "What is the mass of the object, in g?", "Wie groß ist die Masse des Körpers in g?"),
          solution: L3("m = d·V = {d} · {V} = {=d*V:1} g.", "m = d·V = {d} · {V} = {=d*V:1} g.", "m = d·V = {d} · {V} = {=d*V:1} g.") },
        { kind: "number", points: 2, unit: "g", answer: "d * V / 2", decimals: 1,
          text: L3("Cisim hacmi ikiye eşit olacak biçimde iki parçaya bölünürse bir parçanın kütlesi kaç g olur?", "If the object is cut into two parts of equal volume, what is the mass of one part, in g?", "Wird der Körper in zwei Teile gleichen Volumens zerschnitten, wie groß ist die Masse eines Teils in g?"),
          solution: L3("Her parçanın hacmi {=V/2:1} cm³'tür: m = {d} · {=V/2:1} = {=d*V/2:1} g (kütlenin yarısı).", "Each part has a volume of {=V/2:1} cm³: m = {d} · {=V/2:1} = {=d*V/2:1} g (half of the mass).", "Jedes Teil hat ein Volumen von {=V/2:1} cm³: m = {d} · {=V/2:1} = {=d*V/2:1} g (die Hälfte der Masse).") },
        { kind: "select", points: 2, options: ROT(L3("Artar", "Increases", "Nimmt zu"), L3("Azalır", "Decreases", "Nimmt ab"), L3("Değişmez", "Does not change", "Bleibt gleich")), answer: "ans",
          text: L3("Cisim iki eşit parçaya bölündüğünde bir parçanın özkütlesi, bütün cismin özkütlesine göre nasıl değişir?", "When the object is cut into two equal parts, how does the density of one part change compared with the density of the whole object?", "Wie ändert sich die Dichte eines Teils im Vergleich zur Dichte des ganzen Körpers, wenn man ihn in zwei gleiche Teile schneidet?"),
          solution: L3("Özkütle maddenin ayırt edici bir özelliğidir; kütle ve hacim birlikte yarıya iner, oranları (özkütle) değişmez.", "Density is a characteristic property of the material; mass and volume are both halved, so their ratio (the density) does not change.", "Die Dichte ist eine Stoffeigenschaft; Masse und Volumen halbieren sich, ihr Verhältnis (die Dichte) bleibt gleich.") },
      ],
      scenarios: [
        { // k1 iki küp birleşik
          vars: { rot: "0", ans: "3", a: { values: [4, 5, 6] }, b: { values: [2, 3] }, d: { values: [2.7, 7.8] }, V: "a * a * a + b * b * b" },
          figure: (v, f) => {
            const s = f.svg(320, 150), yb = 100, pa = 9 * v.a, pb = 9 * v.b, x1 = 60, x2 = x1 + pa + 44;
            s.add(f.prizma(x1, yb, pa, pa, { dz: pa * 0.3 }), f.prizma(x2 + pa * 0.3 - 4, yb, pb, pb, { dz: pb * 0.3 }), f.dimH(x1, x1 + pa, yb + 12, "a = " + f.$("a") + " cm", true, true), f.dimH(x2 + pa * 0.3 - 4, x2 + pa * 0.3 - 4 + pb, yb + 12, "b = " + f.$("b") + " cm", true, true));
            dd(f, s, v);
            return s;
          },
          text: X((w) => w("Aynı homojen metalden yapılmış, kenar uzunlukları {a} cm ve {b} cm olan iki dolu küp yan yana yapıştırılarak bir heykel kaidesi oluşturuluyor. Metalin özkütlesi {d} g/cm³'tür.",
            "A statue base is made by gluing together two solid cubes of the same homogeneous metal with edge lengths {a} cm and {b} cm. The density of the metal is {d} g/cm³.",
            "Ein Statuensockel entsteht, indem zwei massive Würfel aus demselben homogenen Metall mit den Kantenlängen {a} cm und {b} cm zusammengeklebt werden. Die Dichte des Metalls beträgt {d} g/cm³.")),
        },
        { // k2 yatan silindirik kütük, π = 3
          vars: { rot: "1", ans: "2", r: { values: [10, 15] }, h: { values: [100, 120, 150] }, d: { values: [0.6, 0.7, 0.8] }, V: "3 * r * r * h" },
          figure: (v, f) => {
            const s = f.svg(320, 150), pw = v.h, ph = 2 * v.r, cy = 60;
            s.add(f.cisimSekli(160, cy, pw, ph, "kutuk", {}), f.dimH(160 - pw / 2, 160 + pw / 2, cy + ph / 2 + 12, "h = " + f.$("h") + " cm", true, true), f.text(160 + pw / 2 + 8, cy, "r = " + f.$("r") + " cm", { a: "start", halo: true }));
            dd(f, s, v);
            return s;
          },
          text: X((w) => w("Silindir biçimli, yarıçapı {r} cm ve boyu {h} cm olan dolu bir ağaç kütüğünün özkütlesi {d} g/cm³'tür (π = 3).",
            "A solid cylindrical tree log of radius {r} cm and length {h} cm has a density of {d} g/cm³ (π = 3).",
            "Ein massiver zylindrischer Baumstamm mit dem Radius {r} cm und der Länge {h} cm hat eine Dichte von {d} g/cm³ (π = 3).")),
        },
        { // k3 küre, π = 3: V = 4r³
          vars: { rot: "2", ans: "1", r: { values: [1, 2, 3] }, d: { values: [7.8, 8.9, 11.3] }, V: "4 * r * r * r" },
          figure: (v, f) => {
            const s = f.svg(320, 150), R = 14 * v.r + 6, cx = 150, cy = 100 - R;
            s.add(f.cisimSekli(cx, cy, 2 * R, 2 * R, "kure", {}), f.line(cx, cy, cx + R, cy, "thin"), f.dot(cx, cy, 2.5), f.text(cx + R + 8, cy, "r = " + f.$("r") + " cm", { a: "start", halo: true }));
            dd(f, s, v);
            return s;
          },
          text: X((w) => w("Yarıçapı {r} cm olan dolu küre biçimli bir metal bilyenin özkütlesi {d} g/cm³'tür. Kürenin hacmi için V = (4/3)·π·r³ bağıntısı kullanılacaktır (π = 3).",
            "A solid spherical metal ball of radius {r} cm has a density of {d} g/cm³. Use V = (4/3)·π·r³ for the volume of the sphere (π = 3).",
            "Eine massive Metallkugel mit dem Radius {r} cm hat eine Dichte von {d} g/cm³. Für das Kugelvolumen ist V = (4/3)·π·r³ zu verwenden (π = 3).")),
        },
        { // k4 içi boş küp (kalın kutu)
          vars: { rot: "0", ans: "3", a: { values: [6, 8, 10] }, b: { values: [2, 4] }, d: { values: [2.7, 7.8] }, V: "a * a * a - b * b * b" },
          where: "b < a",
          figure: (v, f) => {
            const s = f.svg(320, 150), yb = 100, p = 7 * v.a, x = 90;
            s.add(f.prizma(x, yb, p, p, { dz: p * 0.3, bos: 7 * v.b }), f.dimH(x, x + p, yb + 12, "a = " + f.$("a") + " cm", true, true), f.text(x + p + p * 0.3 + 8, yb - p / 2, FC(f, "boşluk", "cavity", "Hohlraum") + " b = " + f.$("b") + " cm", { a: "start", halo: true }));
            dd(f, s, v);
            return s;
          },
          text: X((w) => w("Dış kenarı {a} cm olan küp biçimli bir metal blokta, merkezinde kenarı {b} cm olan küp biçimli bir boşluk bulunmaktadır. Metalin özkütlesi {d} g/cm³'tür; boşluğun kütlesi ihmal edilir. Hacim olarak yalnızca metalin hacmi sorulmaktadır.",
            "A cube-shaped metal block with an outer edge of {a} cm has a cube-shaped cavity of edge {b} cm at its centre. The density of the metal is {d} g/cm³; the mass of the cavity is negligible. Only the volume of the metal itself is asked for.",
            "Ein würfelförmiger Metallblock mit der Außenkante {a} cm hat in der Mitte einen würfelförmigen Hohlraum mit der Kante {b} cm. Die Dichte des Metalls beträgt {d} g/cm³; die Masse des Hohlraums wird vernachlässigt. Gefragt ist nur das Volumen des Metalls selbst.")),
        },
        { // k5 kare tabanlı piramit
          vars: { rot: "1", ans: "2", a: { values: [6, 9, 12] }, h: { values: [3, 6, 9] }, d: { values: [2.5, 2.7] }, V: "a * a * h / 3" },
          figure: (v, f) => {
            const s = f.svg(320, 150), yb = 104, w = 8 * v.a, H = 8 * v.h + 8, dz = w * 0.3, x = 80;
            s.add(f.poly([[x, yb], [x + w, yb], [x + w / 2 + dz / 2, yb - H]], "obj"), f.poly([[x + w, yb], [x + w + dz, yb - dz], [x + w / 2 + dz / 2, yb - H]], "obj"), f.line(x + w / 2 + dz / 2, yb - H, x + w / 2 + dz / 2, yb, "dash"),
              f.dimH(x, x + w, yb + 12, "a = " + f.$("a") + " cm", true, true), f.dimV(x + w + dz + 12, yb - H, yb, "", false, true), f.text(x + w + dz + 20, yb - H / 2, "h = " + f.$("h") + " cm", { a: "start", halo: true }));
            dd(f, s, v);
            return s;
          },
          text: X((w) => w("Taban kenarı {a} cm ve yüksekliği {h} cm olan kare tabanlı dolu bir taş piramit maketinin özkütlesi {d} g/cm³'tür. Piramidin hacmi V = (1/3)·(taban alanı)·(yükseklik) bağıntısıyla bulunur.",
            "A solid stone model pyramid with a square base of side {a} cm and a height of {h} cm has a density of {d} g/cm³. The volume of a pyramid is V = (1/3)·(base area)·(height).",
            "Ein massives Steinmodell einer Pyramide mit quadratischer Grundfläche der Seitenlänge {a} cm und der Höhe {h} cm hat eine Dichte von {d} g/cm³. Das Pyramidenvolumen ist V = (1/3)·(Grundfläche)·(Höhe).")),
        },
      ],
    });
  }

  // ---------- Aile "madde-silindir-cisim" (9 | madde, kolay): batırılan cismin hacmi ve özkütlesi ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const NICE = (e) => "abs((" + e + ") * 10 - round((" + e + ") * 10)) < 0.000001 and (" + e + ") >= 1.5 and (" + e + ") <= 9";
    // önce / sonra dereceli silindir çifti: o.cisim {kind, et}, o.V1, o.dV
    const ciftSilindir = (f, v, o) => {
      const s = f.svg(320, 150), h = 100, w = 44, yb = 128;
      s.add(f.olcuSilindiri(40, yb, w, h, { max: 100, kat: [{ v: v.V1, cls: o.cls || "liq" }] }), f.olcuSilindiri(190, yb, w, h, { max: 100, kat: [{ v: v.V1, cls: o.cls || "liq" }], cisim: { v: v.dV, kind: o.kind, et: o.et, parca: o.parca } }),
        f.text(62, 142, "V₁ = " + f.$("V1") + " mL", { halo: true }), f.text(212, 142, "V₂ = " + f.$("V2") + " mL", { halo: true }), f.arrow(110, 70, 170, 70, "ln", 9));
      return s;
    };
    QB.add({
      id: "fiz9-madde-silindir-cisim-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
      aile: "madde-silindir-cisim",
      unit: "g/cm³", decimals: 1,
      scenarios: [
        { // k1 taş: d = m / (V2 − V1)
          vars: { V1: { values: [40, 50, 60] }, dV: { values: [20, 25, 30, 40] }, m: { values: [60, 75, 90, 100, 120, 150, 180, 200] }, V2: "V1 + dV" },
          where: [NICE("m / dV"), "V1 + dV <= 100"],
          answer: "m / dV", decimals: 1, unit: "g/cm³",
          distractors: ["m / V2", "m / V1", "m * dV", "dV / m"],
          figure: (v, f) => { const s = ciftSilindir(f, v, { kind: "tas" }); s.add(f.text(212, 14, "m = " + f.$("m") + " g", { halo: true })); return s; },
          text: X((w) => w("Bir dereceli silindirde {V1} mL su vardır. İçine kütlesi {m} g olan bir taş atılıp tamamen suya batırıldığında su seviyesi {V2} mL'ye çıkıyor. Taşın özkütlesi kaç g/cm³'tür? (1 mL = 1 cm³)",
            "A graduated cylinder contains {V1} mL of water. When a stone of mass {m} g is dropped in and completely submerged, the water level rises to {V2} mL. What is the density of the stone, in g/cm³? (1 mL = 1 cm³)",
            "Ein Messzylinder enthält {V1} mL Wasser. Wird ein Stein der Masse {m} g hineingeworfen und vollständig untergetaucht, steigt der Wasserspiegel auf {V2} mL. Wie groß ist die Dichte des Steins in g/cm³? (1 mL = 1 cm³)")),
          steps: X((w) => [
            w("Taşın hacmi, suyun seviye artışına eşittir: V = {V2} − {V1} = {dV} cm³.", "The volume of the stone equals the rise of the water level: V = {V2} − {V1} = {dV} cm³.", "Das Volumen des Steins entspricht dem Anstieg des Wasserspiegels: V = {V2} − {V1} = {dV} cm³."),
            w("d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.", "d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.", "d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.")]),
        },
        { // k2 N özdeş bilye
          vars: { V1: { values: [40, 50, 60] }, dV: { values: [8, 10, 20, 25] }, N: { values: [4, 5, 10] }, m: { values: [5, 10] }, V2: "V1 + dV" },
          where: [NICE("N * m / dV"), "V1 + dV <= 100"],
          answer: "N * m / dV", decimals: 1, unit: "g/cm³",
          distractors: ["m / dV", "N * m / V2", "N * m * dV", "dV / (N * m)"],
          figure: (v, f) => { const s = ciftSilindir(f, v, { kind: "kure", cls: "liq", parca: [{ n: v.N, kind: "kure" }] }); s.add(f.text(212, 14, f.$("N") + " × " + f.$("m") + " g", { halo: true })); return s; },
          text: X((w) => w("Bir dereceli silindirde {V1} mL su vardır. Kütlesi {m} g olan {N} özdeş cam bilye silindire atılıp tamamen suya batırılınca su seviyesi {V2} mL oluyor. Camın özkütlesi kaç g/cm³'tür? (1 mL = 1 cm³)",
            "A graduated cylinder contains {V1} mL of water. {N} identical glass marbles of mass {m} g each are dropped in and completely submerged, and the water level becomes {V2} mL. What is the density of the glass, in g/cm³? (1 mL = 1 cm³)",
            "Ein Messzylinder enthält {V1} mL Wasser. {N} gleiche Glasmurmeln von je {m} g werden hineingeworfen und vollständig untergetaucht; der Wasserspiegel steigt auf {V2} mL. Wie groß ist die Dichte des Glases in g/cm³? (1 mL = 1 cm³)")),
          steps: X((w) => [
            w("Bilyelerin toplam hacmi V = {V2} − {V1} = {dV} cm³; toplam kütle M = {N} · {m} = {=N*m:0} g.", "The total volume of the marbles is V = {V2} − {V1} = {dV} cm³; the total mass is M = {N} · {m} = {=N*m:0} g.", "Das Gesamtvolumen der Murmeln ist V = {V2} − {V1} = {dV} cm³; die Gesamtmasse ist M = {N} · {m} = {=N*m:0} g."),
            w("d = M / V = {=N*m:0} / {dV} = {=N*m/dV:1} g/cm³.", "d = M / V = {=N*m:0} / {dV} = {=N*m/dV:1} g/cm³.", "d = M / V = {=N*m:0} / {dV} = {=N*m/dV:1} g/cm³.")]),
        },
        { // k3 taşırma kabı + ölçü silindiri
          vars: { m: { values: [90, 120, 150, 180, 240] }, V: { values: [20, 30, 40, 50, 60] } },
          where: NICE("m / V"),
          answer: "m / V", decimals: 1, unit: "g/cm³",
          distractors: ["m * V", "V / m", "m + V", "m / (2 * V)"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.tasmaKabi(30, 30, 90, 96, { damla: true }), f.cisimSekli(75, 100, 36, 28, "tas", {}), f.olcuSilindiri(190, 128, 44, 100, { max: 100, kat: [{ v: v.V, cls: "liq" }], okuma: [{ v: v.V, et: "V = " + f.$("V") + " mL" }] }), f.text(26, 14, "m = " + f.$("m") + " g", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Ağzına kadar su dolu bir taşırma kabına kütlesi {m} g olan bir cisim bırakılıp tamamen suya batırılıyor. Kaptan taşan su bir dereceli silindirde toplandığında {V} mL okunuyor. Cismin özkütlesi kaç g/cm³'tür? (1 mL = 1 cm³)",
            "An object of mass {m} g is placed in an overflow can filled to the brim with water and fully submerged. The water that spills over is collected in a graduated cylinder and reads {V} mL. What is the density of the object, in g/cm³? (1 mL = 1 cm³)",
            "Ein Körper der Masse {m} g wird in ein randvolles Überlaufgefäß gelegt und vollständig untergetaucht. Das übergelaufene Wasser wird in einem Messzylinder aufgefangen und zeigt {V} mL an. Wie groß ist die Dichte des Körpers in g/cm³? (1 mL = 1 cm³)")),
          steps: X((w) => [
            w("Taşan suyun hacmi, batan cismin hacmine eşittir: V = {V} cm³.", "The volume of the spilled water equals the volume of the submerged object: V = {V} cm³.", "Das Volumen des übergelaufenen Wassers entspricht dem Volumen des untergetauchten Körpers: V = {V} cm³."),
            w("d = m / V = {m} / {V} = {=m/V:1} g/cm³.", "d = m / V = {m} / {V} = {=m/V:1} g/cm³.", "d = m / V = {m} / {V} = {=m/V:1} g/cm³.")]),
        },
        { // k4 iki aşamalı: K sonra L
          vars: { V1: { values: [30, 40, 50] }, dV1: { values: [10, 15, 20] }, dV2: { values: [10, 15, 20, 25] }, m2: { values: [30, 45, 60, 80, 100, 150] }, V2: "V1 + dV1", V3: "V1 + dV1 + dV2" },
          where: [NICE("m2 / dV2"), "V3 <= 100"],
          answer: "m2 / dV2", decimals: 1, unit: "g/cm³",
          distractors: ["m2 / dV1", "m2 / V3", "m2 / (dV1 + dV2)", "dV2 / m2"],
          figure: (v, f) => {
            const s = f.svg(320, 156), h = 100, w = 40, yb = 126, xs = [30, 118, 206];
            s.add(f.olcuSilindiri(xs[0], yb, w, h, { max: 100, kat: [{ v: v.V1, cls: "liq" }] }), f.olcuSilindiri(xs[1], yb, w, h, { max: 100, kat: [{ v: v.V1, cls: "liq" }], cisim: { v: v.dV1, parca: [{ v: v.dV1, kind: "tas", et: "K" }] } }),
              f.olcuSilindiri(xs[2], yb, w, h, { max: 100, kat: [{ v: v.V1, cls: "liq" }], cisim: { v: v.dV1 + v.dV2, parca: [{ v: v.dV1, kind: "tas", et: "K" }, { v: v.dV2, kind: "tas", et: "L" }] } }),
              f.text(xs[0] + 20, 142, "V₁ = " + f.$("V1") + " mL", { halo: true }), f.text(xs[1] + 20, 142, "V₂ = " + f.$("V2") + " mL", { halo: true }), f.text(xs[2] + 20, 142, "V₃ = " + f.$("V3") + " mL", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir dereceli silindirde {V1} mL su vardır. Önce K cismi atılıp tamamen batırılınca su seviyesi {V2} mL'ye, ardından kütlesi {m2} g olan L cismi de atılıp tamamen batırılınca {V3} mL'ye çıkıyor. L cisminin özkütlesi kaç g/cm³'tür? (1 mL = 1 cm³)",
            "A graduated cylinder contains {V1} mL of water. When object K is dropped in and fully submerged, the level rises to {V2} mL; when object L of mass {m2} g is then also dropped in and fully submerged, it rises to {V3} mL. What is the density of object L, in g/cm³? (1 mL = 1 cm³)",
            "Ein Messzylinder enthält {V1} mL Wasser. Wird zuerst Körper K hineingeworfen und vollständig untergetaucht, steigt der Spiegel auf {V2} mL; wird danach auch Körper L der Masse {m2} g untergetaucht, steigt er auf {V3} mL. Wie groß ist die Dichte von Körper L in g/cm³? (1 mL = 1 cm³)")),
          steps: X((w) => [
            w("L cisminin hacmi yalnızca ikinci seviye artışıdır: V_L = {V3} − {V2} = {dV2} cm³ (K'nin etkisi daha önce okundu).", "The volume of L is only the second rise: V_L = {V3} − {V2} = {dV2} cm³ (the effect of K was already read).", "Das Volumen von L ist nur der zweite Anstieg: V_L = {V3} − {V2} = {dV2} cm³ (der Einfluss von K wurde schon abgelesen)."),
            w("d = m / V = {m2} / {dV2} = {=m2/dV2:1} g/cm³.", "d = m / V = {m2} / {dV2} = {=m2/dV2:1} g/cm³.", "d = m / V = {m2} / {dV2} = {=m2/dV2:1} g/cm³.")]),
        },
        { // k5 dikdörtgen cam kap: V = A·Δh
          vars: { A: { values: [40, 50, 100] }, h1: { values: [10, 12, 15] }, dh: { values: [2, 3, 4, 5] }, m: { values: [150, 200, 250, 300, 400, 500, 600, 750, 900] }, h2: "h1 + dh" },
          where: NICE("m / (A * dh)"),
          answer: "m / (A * dh)", decimals: 1, unit: "g/cm³",
          distractors: ["m / A", "m / (A * h2)", "m / dh", "m * A * dh"],
          figure: (v, f) => {
            const s = f.svg(320, 150), px = 3.4, yb = 118, w = 24 + v.A * 0.66, x2 = 24 + w + 90, ko = (cx, hh, cis) => f.kapSivi(cx, yb - 80, w, 80, hh * px, { kind: "akvaryum" }) + (cis ? f.cisimSekli(cx + w / 2, yb - 12, Math.min(38, w * 0.6), 22, "tas", {}) : "");
            s.add(ko(24, v.h1, false), ko(x2, v.h2, true), f.arrow(24 + w + 14, 60, x2 - 14, 60, "ln", 9), f.text(24 + w / 2, 134, "h₁ = " + f.$("h1") + " cm", { halo: true }), f.text(x2 + w / 2, 134, "h₂ = " + f.$("h2") + " cm", { halo: true }), f.text(26, 14, "A = " + f.$("A") + " cm²", { a: "start", cls: "mut", halo: true }), f.text(140, 14, "m = " + f.$("m") + " g", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Taban alanı {A} cm² olan dikdörtgen prizma biçimli bir cam kapta su yüksekliği {h1} cm'dir. Kütlesi {m} g olan bir metal parça kaba bırakılıp tamamen suya batırılınca su yüksekliği {h2} cm oluyor (su taşmıyor). Metal parçanın özkütlesi kaç g/cm³'tür?",
            "A rectangular glass tank with a base area of {A} cm² holds water to a height of {h1} cm. A metal piece of mass {m} g is dropped in and fully submerged, and the water height becomes {h2} cm (no water spills). What is the density of the metal piece, in g/cm³?",
            "In einem quaderförmigen Glasbecken mit der Grundfläche {A} cm² steht das Wasser {h1} cm hoch. Ein Metallstück der Masse {m} g wird hineingelegt und vollständig untergetaucht; die Wasserhöhe beträgt dann {h2} cm (kein Wasser läuft über). Wie groß ist die Dichte des Metallstücks in g/cm³?")),
          steps: X((w) => [
            w("Cismin hacmi = taban alanı × yükseklik artışı: V = {A} · ({h2} − {h1}) = {=A*dh:0} cm³.", "Volume of the object = base area × rise in height: V = {A} · ({h2} − {h1}) = {=A*dh:0} cm³.", "Volumen des Körpers = Grundfläche × Höhenanstieg: V = {A} · ({h2} − {h1}) = {=A*dh:0} cm³."),
            w("d = m / V = {m} / {=A*dh:0} = {=m/(A*dh):1} g/cm³.", "d = m / V = {m} / {=A*dh:0} = {=m/(A*dh):1} g/cm³.", "d = m / V = {m} / {=A*dh:0} = {=m/(A*dh):1} g/cm³.")]),
        },
      ],
    });
  }

  // ---------- Aile "madde-hal-degisimi" (9 | madde, kolay): erime/donma, kütle korunur, hacim değişir ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    // kap + içerik: icerik "su" (liq, lh px) | "buz" (blok) | "yag" (liq2)
    const kap = (f, x, icerik, o) => {
      const w = 70, h = 96, yb = 120;
      let g = f.kapSivi(x, yb - h, w, h, icerik === "buz" ? 0 : o.lh, { kind: "beher", cls: icerik === "yag" ? "liq2" : "liq" });
      if (icerik === "buz") g += f.cisimSekli(x + w / 2, yb - o.s / 2, o.s, o.s, "buz", {});
      return g;
    };
    QB.add({
      id: "fiz9-madde-buz-su-hacim-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
      aile: "madde-hal-degisimi",
      unit: "cm³", decimals: 0,
      scenarios: [
        { // k1 buz → su: V_su = 0,9·V
          vars: { V: { values: [100, 200, 300, 400] } },
          answer: "0.9 * V", decimals: 0, unit: "cm³",
          distractors: ["V / 0.9", "V", "0.1 * V", "0.9 * V * 0.9"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(kap(f, 30, "buz", { s: 6 * Math.cbrt(v.V) }), kap(f, 200, "su", { lh: v.V * 0.9 * 0.2 }), f.arrow(120, 70, 190, 70, "ln", 9), f.text(65, 140, "V = " + f.$("V") + " cm³", { halo: true }), f.text(235, 140, FC(f, "su", "water", "Wasser"), { halo: true }));
            return s;
          },
          text: X((w) => w("Hacmi {V} cm³ olan bir buz parçası tamamen eriyerek suya dönüşüyor. Buzun özkütlesi 0,9 g/cm³, suyun özkütlesi 1 g/cm³ olduğuna göre oluşan suyun hacmi kaç cm³'tür?",
            "A piece of ice with a volume of {V} cm³ melts completely into water. If the density of ice is 0.9 g/cm³ and that of water is 1 g/cm³, what is the volume of the water formed, in cm³?",
            "Ein Eisstück mit einem Volumen von {V} cm³ schmilzt vollständig zu Wasser. Die Dichte von Eis beträgt 0,9 g/cm³, die von Wasser 1 g/cm³. Wie groß ist das Volumen des entstandenen Wassers in cm³?")),
          steps: X((w) => [
            w("Eriyince kütle değişmez: m = d_buz · V = 0,9 · {V} = {=0.9*V:0} g.", "Mass does not change on melting: m = d_ice · V = 0.9 · {V} = {=0.9*V:0} g.", "Beim Schmelzen bleibt die Masse gleich: m = d_Eis · V = 0,9 · {V} = {=0.9*V:0} g."),
            w("Suyun hacmi V = m / d_su = {=0.9*V:0} / 1 = {=0.9*V:0} cm³ (hacim azalır).", "Volume of the water V = m / d_water = {=0.9*V:0} / 1 = {=0.9*V:0} cm³ (the volume decreases).", "Wasservolumen V = m / d_Wasser = {=0.9*V:0} / 1 = {=0.9*V:0} cm³ (das Volumen nimmt ab).")]),
        },
        { // k2 su → buz: V_buz = V/0,9
          vars: { V: { values: [90, 180, 270, 360, 450] } },
          answer: "V / 0.9", decimals: 0, unit: "cm³",
          distractors: ["0.9 * V", "V", "0.1 * V", "V / 9"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(kap(f, 30, "su", { lh: v.V * 0.2 }), kap(f, 200, "buz", { s: 6 * Math.cbrt(v.V / 0.9) }), f.arrow(120, 70, 190, 70, "ln", 9), f.text(65, 140, "V = " + f.$("V") + " cm³", { halo: true }), f.text(235, 140, FC(f, "buz", "ice", "Eis"), { halo: true }));
            return s;
          },
          text: X((w) => w("Hacmi {V} cm³ olan bir miktar su, bir kapta tamamen donarak buza dönüşüyor (özkütleler: su 1 g/cm³, buz 0,9 g/cm³). Oluşan buzun hacmi kaç cm³'tür?",
            "{V} cm³ of water freezes completely in a container and turns into ice (densities: water 1 g/cm³, ice 0.9 g/cm³). What is the volume of the ice formed, in cm³?",
            "{V} cm³ Wasser gefrieren in einem Gefäß vollständig zu Eis (Dichten: Wasser 1 g/cm³, Eis 0,9 g/cm³). Wie groß ist das Volumen des entstandenen Eises in cm³?")),
          steps: X((w) => [
            w("Donunca kütle değişmez: m = d_su · V = 1 · {V} = {V} g.", "Mass does not change on freezing: m = d_water · V = 1 · {V} = {V} g.", "Beim Gefrieren bleibt die Masse gleich: m = d_Wasser · V = 1 · {V} = {V} g."),
            w("Buzun hacmi V = m / d_buz = {V} / 0,9 = {=V/0.9:0} cm³ (hacim artar).", "Volume of the ice V = m / d_ice = {V} / 0.9 = {=V/0.9:0} cm³ (the volume increases).", "Eisvolumen V = m / d_Eis = {V} / 0,9 = {=V/0.9:0} cm³ (das Volumen nimmt zu).")]),
        },
        { // k3 buz küpü (kenar a) → su hacmi
          vars: { a: { values: [4, 5, 6, 8] } },
          answer: "0.9 * a * a * a", decimals: 1, unit: "cm³",
          distractors: ["a * a * a", "a * a * a / 0.9", "0.9 * a * a", "0.9 * a"],
          figure: (v, f) => {
            const s = f.svg(320, 150), p = 8 * v.a;
            s.add(f.prizma(40, 120, p, p, { dz: p * 0.3 }), f.dimH(40, 40 + p, 132, "a = " + f.$("a") + " cm", true, true), f.arrow(125, 70, 190, 70, "ln", 9), kap(f, 210, "su", { lh: 0.9 * v.a * v.a * v.a * 0.2 }));
            return s;
          },
          text: X((w) => w("Kenar uzunluğu {a} cm olan küp biçimli bir buz kalıbı odada tamamen eriyor. Buzun özkütlesi 0,9 g/cm³, suyun özkütlesi 1 g/cm³ olduğuna göre erimeden sonra oluşan suyun hacmi kaç cm³'tür?",
            "A cube-shaped block of ice with an edge length of {a} cm melts completely in a room. If the density of ice is 0.9 g/cm³ and that of water 1 g/cm³, what is the volume of the water after melting, in cm³?",
            "Ein würfelförmiger Eisblock mit der Kantenlänge {a} cm schmilzt in einem Raum vollständig. Die Dichte von Eis beträgt 0,9 g/cm³, die von Wasser 1 g/cm³. Wie groß ist das Wasservolumen nach dem Schmelzen in cm³?")),
          steps: X((w) => [
            w("Buzun hacmi V = a³ = {a}³ = {=a*a*a:0} cm³ ve kütlesi m = 0,9 · {=a*a*a:0} = {=0.9*a*a*a:1} g.", "The ice has volume V = a³ = {a}³ = {=a*a*a:0} cm³ and mass m = 0.9 · {=a*a*a:0} = {=0.9*a*a*a:1} g.", "Das Eis hat das Volumen V = a³ = {a}³ = {=a*a*a:0} cm³ und die Masse m = 0,9 · {=a*a*a:0} = {=0.9*a*a*a:1} g."),
            w("Kütle korunur; su için V = m / 1 = {=0.9*a*a*a:1} cm³.", "Mass is conserved; for the water V = m / 1 = {=0.9*a*a*a:1} cm³.", "Die Masse bleibt erhalten; für das Wasser gilt V = m / 1 = {=0.9*a*a*a:1} cm³.")]),
        },
        { // k4 kapalı şişe: ΔV = V/9
          vars: { V: { values: [180, 270, 360, 450, 900] } },
          answer: "V / 9", decimals: 0, unit: "cm³",
          distractors: ["V / 0.9", "0.1 * V", "0.9 * V", "V / 10"],
          figure: (v, f) => {
            const s = f.svg(320, 150), h = 76, bw = 46;
            const sise = (x, cls, extra) => f.rect(x + 14, 20, bw - 28, 18, "ghost") + f.polyline([[x + 14, 20], [x + 14, 40], [x, 52], [x, 118], [x + bw, 118], [x + bw, 52], [x + bw - 14, 40], [x + bw - 14, 20]], "ln thick") + f.rect(x + 1, 54, bw - 2, 63, cls) + extra;
            s.add(sise(60, "liq", ""), sise(212, "obj", f.arrow(212 - 4, 85, 212 - 22, 85, "acc", 8) + f.arrow(212 + bw + 4, 85, 212 + bw + 22, 85, "acc", 8)), f.arrow(130, 80, 190, 80, "ln", 9), f.text(83, 138, "V = " + f.$("V") + " cm³", { halo: true }), f.text(235, 138, FC(f, "buz", "ice", "Eis"), { halo: true }));
            return s;
          },
          text: X((w) => w("İçinde {V} cm³ su bulunan, ağzı kapalı ve tamamen dolu bir cam şişe dondurucuda bırakılıyor; su tamamen donuyor (özkütleler: su 1 g/cm³, buz 0,9 g/cm³). Buzun hacmi suyun hacminden kaç cm³ fazladır?",
            "A tightly capped glass bottle completely filled with {V} cm³ of water is left in a freezer and the water freezes completely (densities: water 1 g/cm³, ice 0.9 g/cm³). By how many cm³ is the volume of the ice larger than that of the water?",
            "Eine verschlossene, vollständig mit {V} cm³ Wasser gefüllte Glasflasche bleibt im Gefrierfach und das Wasser gefriert vollständig (Dichten: Wasser 1 g/cm³, Eis 0,9 g/cm³). Um wie viel cm³ ist das Eisvolumen größer als das Wasservolumen?")),
          steps: X((w) => [
            w("Buzun hacmi V_buz = m / d_buz = {V} / 0,9 = {=V/0.9:0} cm³.", "Volume of the ice V_ice = m / d_ice = {V} / 0.9 = {=V/0.9:0} cm³.", "Eisvolumen V_Eis = m / d_Eis = {V} / 0,9 = {=V/0.9:0} cm³."),
            w("Artış: ΔV = {=V/0.9:0} − {V} = {=V/9:0} cm³ (şişe bu yüzden çatlayabilir).", "Increase: ΔV = {=V/0.9:0} − {V} = {=V/9:0} cm³ (this is why the bottle can crack).", "Zunahme: ΔV = {=V/0.9:0} − {V} = {=V/9:0} cm³ (darum kann die Flasche platzen).")]),
        },
        { // k5 mum: katı 0,9 → sıvı 0,75
          vars: { m: { values: [90, 135, 180, 270] } },
          answer: "m / 0.75 - m / 0.9", decimals: 0, unit: "cm³",
          distractors: ["m / 0.75", "m / 0.9", "m * 0.25", "m / 0.75 + m / 0.9"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.cisimSekli(65, 120 - 4 * Math.cbrt(v.m / 0.9) * 1.4, 8 * Math.cbrt(v.m / 0.9) * 1.4 * 0.5, 8 * Math.cbrt(v.m / 0.9) * 1.4, "silindir", {}), kap(f, 200, "yag", { lh: v.m / 0.75 * 0.18 }), f.arrow(120, 70, 190, 70, "ln", 9), f.text(65, 140, "m = " + f.$("m") + " g", { halo: true }), f.text(235, 140, FC(f, "sıvı mum", "liquid wax", "flüssiges Wachs"), { halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} g olan katı bir mum parçası, ısıtılınca tamamen sıvı hâle geçiyor. Katı mumun özkütlesi 0,9 g/cm³, sıvı mumun özkütlesi 0,75 g/cm³ olduğuna göre mumun hacmi erirken kaç cm³ artar?",
            "A solid piece of wax with a mass of {m} g melts completely when heated. If the density of solid wax is 0.9 g/cm³ and that of liquid wax 0.75 g/cm³, by how many cm³ does the volume of the wax increase when it melts?",
            "Ein festes Wachsstück der Masse {m} g schmilzt beim Erhitzen vollständig. Die Dichte von festem Wachs beträgt 0,9 g/cm³, die von flüssigem Wachs 0,75 g/cm³. Um wie viel cm³ nimmt das Wachsvolumen beim Schmelzen zu?")),
          steps: X((w) => [
            w("Kütle korunur. Katı hacmi V₁ = {m} / 0,9 = {=m/0.9:0} cm³; sıvı hacmi V₂ = {m} / 0,75 = {=m/0.75:0} cm³.", "Mass is conserved. Solid volume V₁ = {m} / 0.9 = {=m/0.9:0} cm³; liquid volume V₂ = {m} / 0.75 = {=m/0.75:0} cm³.", "Die Masse bleibt erhalten. Festes Volumen V₁ = {m} / 0,9 = {=m/0.9:0} cm³; flüssiges Volumen V₂ = {m} / 0,75 = {=m/0.75:0} cm³."),
            w("Artış: ΔV = V₂ − V₁ = {=m/0.75:0} − {=m/0.9:0} = {=m/0.75-m/0.9:0} cm³.", "Increase: ΔV = V₂ − V₁ = {=m/0.75:0} − {=m/0.9:0} = {=m/0.75-m/0.9:0} cm³.", "Zunahme: ΔV = V₂ − V₁ = {=m/0.75:0} − {=m/0.9:0} = {=m/0.75-m/0.9:0} cm³.")]),
        },
      ],
    });
  }

  // ---------- Aile "madde-kap-sivi" (9 | madde, kolay): terazi okuması, kap + sıvı (+ cisim) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const NICE1 = (e) => "abs((" + e + ") * 10 - round((" + e + ") * 10)) < 0.000001";
    // o: {lh, lh2, cisim, et (terazi yazısı), ek: [satırlar]}; kap tabanı yb = 104
    const sahne = (f, o, x0) => {
      const w = 70, h = 90, yb = 104, x = x0 != null ? x0 : 110;
      let g = f.kapSivi(x, yb - h, w, h, o.lh, o.lh2 ? { kind: "beher", cls2: "liq2", lh2: o.lh2 } : { kind: "beher", cls: o.cls || "liq" });
      if (o.cisim) g += f.cisimSekli(x + w / 2, yb - 12, 34, 22, "tas", {});
      return g + f.terazi(x, yb, w, o.et);
    };
    const ek = (f, s, satirlar) => satirlar.forEach((t, i) => s.add(f.text(26, 16 + 17 * i, t, { a: "start", cls: "mut", halo: true })));
    QB.add({
      id: "fiz9-madde-kap-sivi-kutle-kolay", subject: "fizik", topic: "madde", grade: 9, level: 1,
      aile: "madde-kap-sivi",
      unit: "g", decimals: 0,
      scenarios: [
        { // k1 boş kap + sıvı → terazi okuması
          vars: { mk: { values: [100, 150, 200, 250] }, V: { values: [200, 300, 400, 500] }, d: { values: [0.8, 1, 1.2] } },
          answer: "mk + d * V", decimals: 0, unit: "g",
          distractors: ["d * V", "mk + V", "mk * d * V", "mk + V / d"],
          figure: (v, f) => { const s = f.svg(320, 150); s.add(sahne(f, { lh: v.V * 0.15, et: "? g" })); ek(f, s, [FC(f, "kap", "container", "Gefäß") + " = " + f.$("mk") + " g", "V = " + f.$("V") + " cm³", "d = " + f.$("d") + " g/cm³"]); return s; },
          text: X((w) => w("Kütlesi {mk} g olan boş bir kaba özkütlesi {d} g/cm³ olan bir sıvıdan {V} cm³ konuluyor ve kap bir teraziye yerleştiriliyor. Terazi kaç g gösterir?",
            "{V} cm³ of a liquid of density {d} g/cm³ is poured into an empty container of mass {mk} g, and the container is placed on a balance. What does the balance read, in g?",
            "In ein leeres Gefäß der Masse {mk} g werden {V} cm³ einer Flüssigkeit der Dichte {d} g/cm³ gefüllt, und das Gefäß wird auf eine Waage gestellt. Was zeigt die Waage in g an?")),
          steps: X((w) => [
            w("Sıvının kütlesi m = d·V = {d} · {V} = {=d*V:0} g.", "The mass of the liquid is m = d·V = {d} · {V} = {=d*V:0} g.", "Die Masse der Flüssigkeit ist m = d·V = {d} · {V} = {=d*V:0} g."),
            w("Terazi kap ile sıvının toplamını gösterir: {mk} + {=d*V:0} = {=mk+d*V:0} g.", "The balance shows the container plus the liquid: {mk} + {=d*V:0} = {=mk+d*V:0} g.", "Die Waage zeigt Gefäß plus Flüssigkeit: {mk} + {=d*V:0} = {=mk+d*V:0} g.")]),
        },
        { // k2 okumadan hacim
          vars: { M: { values: [500, 600, 700, 800] }, mk: { values: [100, 150, 200] }, d: { values: [0.8, 1, 1.2] } },
          where: NICE1("(M - mk) / d"),
          answer: "(M - mk) / d", decimals: 1, unit: "cm³",
          distractors: ["M - mk", "(M - mk) * d", "M / d", "(M + mk) / d"],
          figure: (v, f) => { const s = f.svg(320, 150); s.add(sahne(f, { lh: (v.M - v.mk) / v.d * 0.09, et: f.$("M") + " g" })); ek(f, s, [FC(f, "kap", "container", "Gefäß") + " = " + f.$("mk") + " g", "d = " + f.$("d") + " g/cm³"]); return s; },
          text: X((w) => w("Kütlesi {mk} g olan bir kap, özkütlesi {d} g/cm³ olan bir sıvıyla kısmen doldurulup teraziye konuyor ve terazi {M} g gösteriyor. Kaptaki sıvının hacmi kaç cm³'tür?",
            "A container of mass {mk} g is partly filled with a liquid of density {d} g/cm³ and placed on a balance, which reads {M} g. What is the volume of the liquid in the container, in cm³?",
            "Ein Gefäß der Masse {mk} g wird teilweise mit einer Flüssigkeit der Dichte {d} g/cm³ gefüllt und auf eine Waage gestellt, die {M} g anzeigt. Wie groß ist das Volumen der Flüssigkeit im Gefäß in cm³?")),
          steps: X((w) => [
            w("Sıvının kütlesi, okuma ile kabın kütlesi arasındaki farktır: m = {M} − {mk} = {=M-mk:0} g.", "The mass of the liquid is the difference between the reading and the mass of the container: m = {M} − {mk} = {=M-mk:0} g.", "Die Masse der Flüssigkeit ist die Differenz zwischen Anzeige und Gefäßmasse: m = {M} − {mk} = {=M-mk:0} g."),
            w("V = m / d = {=M-mk:0} / {d} = {=(M-mk)/d:1} cm³.", "V = m / d = {=M-mk:0} / {d} = {=(M-mk)/d:1} cm³.", "V = m / d = {=M-mk:0} / {d} = {=(M-mk)/d:1} cm³.")]),
        },
        { // k3 su + yağ katmanları
          vars: { mk: { values: [100, 150, 200] }, V1: { values: [100, 200, 300] }, V2: { values: [100, 150, 200] } },
          answer: "mk + V1 + 0.8 * V2", decimals: 0, unit: "g",
          distractors: ["mk + V1 + V2", "mk + 0.8 * (V1 + V2)", "V1 + 0.8 * V2", "mk + V1 + V2 / 0.8"],
          figure: (v, f) => { const s = f.svg(320, 150); s.add(sahne(f, { lh: v.V1 * 0.15, lh2: v.V2 * 0.15, et: "? g" })); ek(f, s, [FC(f, "kap", "container", "Gefäß") + " = " + f.$("mk") + " g", FC(f, "su", "water", "Wasser") + " = " + f.$("V1") + " cm³", FC(f, "yağ", "oil", "Öl") + " = " + f.$("V2") + " cm³"]); return s; },
          text: X((w) => w("Kütlesi {mk} g olan boş bir kaba önce {V1} cm³ su (1 g/cm³), sonra su ile karışmayan {V2} cm³ zeytinyağı (0,8 g/cm³) konuluyor. Kap teraziye konulduğunda terazi kaç g gösterir?",
            "First {V1} cm³ of water (1 g/cm³) and then {V2} cm³ of olive oil (0.8 g/cm³), which does not mix with water, are poured into an empty container of mass {mk} g. What does the balance read when the container is placed on it, in g?",
            "In ein leeres Gefäß der Masse {mk} g werden zuerst {V1} cm³ Wasser (1 g/cm³) und dann {V2} cm³ Olivenöl (0,8 g/cm³) gefüllt, das sich nicht mit Wasser mischt. Was zeigt die Waage an, wenn das Gefäß daraufsteht, in g?")),
          steps: X((w) => [
            w("Su: m₁ = 1 · {V1} = {V1} g; yağ: m₂ = 0,8 · {V2} = {=0.8*V2:0} g.", "Water: m₁ = 1 · {V1} = {V1} g; oil: m₂ = 0.8 · {V2} = {=0.8*V2:0} g.", "Wasser: m₁ = 1 · {V1} = {V1} g; Öl: m₂ = 0,8 · {V2} = {=0.8*V2:0} g."),
            w("Terazi: {mk} + {V1} + {=0.8*V2:0} = {=mk+V1+0.8*V2:0} g.", "Balance: {mk} + {V1} + {=0.8*V2:0} = {=mk+V1+0.8*V2:0} g.", "Waage: {mk} + {V1} + {=0.8*V2:0} = {=mk+V1+0.8*V2:0} g.")]),
        },
        { // k4 cisim atılıyor (batar, taşmaz): okuma + cisim kütlesi
          vars: { M1: { values: [400, 500, 600] }, mt: { values: [60, 90, 120, 150] }, Vt: { values: [30, 40, 50] } },
          answer: "M1 + mt", decimals: 0, unit: "g",
          distractors: ["M1", "M1 - mt", "M1 + Vt", "M1 + mt - Vt"],
          figure: (v, f) => { const s = f.svg(320, 150); s.add(sahne(f, { lh: 70, et: f.$("M1") + " g" }, 30), sahne(f, { lh: 70, cisim: true, et: "? g" }, 190), f.arrow(120, 60, 180, 60, "ln", 9)); s.add(f.text(145, 82, FC(f, "taş", "stone", "Stein") + " " + f.$("mt") + " g", { halo: true })); return s; },
          text: X((w) => w("Su dolu bir kap teraziye konulduğunda terazi {M1} g gösteriyor. Kütlesi {mt} g, hacmi {Vt} cm³ olan bir taş kaba bırakılıp tamamen suya batırılıyor; kaptan su taşmıyor. Terazi şimdi kaç g gösterir?",
            "A container of water on a balance reads {M1} g. A stone of mass {mt} g and volume {Vt} cm³ is dropped in and fully submerged; no water spills. What does the balance read now, in g?",
            "Ein Gefäß mit Wasser zeigt auf der Waage {M1} g an. Ein Stein der Masse {mt} g und des Volumens {Vt} cm³ wird hineingelegt und vollständig untergetaucht; es läuft kein Wasser über. Was zeigt die Waage jetzt an, in g?")),
          steps: X((w) => [
            w("Su taşmadığından kaptaki su kütlesi değişmez; eklenen tek kütle taşın kütlesidir.", "No water spills, so the mass of the water does not change; the only added mass is that of the stone.", "Da kein Wasser überläuft, bleibt die Wassermasse gleich; hinzu kommt nur die Masse des Steins."),
            w("Yeni okuma: {M1} + {mt} = {=M1+mt:0} g (taşın hacmi okumayı etkilemez).", "New reading: {M1} + {mt} = {=M1+mt:0} g (the volume of the stone does not affect the reading).", "Neue Anzeige: {M1} + {mt} = {=M1+mt:0} g (das Volumen des Steins beeinflusst die Anzeige nicht).")]),
        },
        { // k5 sıvı boşaltılıyor
          vars: { M1: { values: [500, 600, 700, 800] }, dV: { values: [100, 150, 200, 250] }, d: { values: [0.8, 1, 1.2] } },
          answer: "M1 - d * dV", decimals: 0, unit: "g",
          distractors: ["M1 - dV", "M1 + d * dV", "M1 - d", "d * dV"],
          figure: (v, f) => { const s = f.svg(320, 150); s.add(sahne(f, { lh: 70, et: f.$("M1") + " g" }, 30), sahne(f, { lh: 70 - v.dV * 0.15, et: "? g" }, 190), f.arrow(120, 60, 180, 60, "ln", 9)); s.add(f.text(140, 80, "d = " + f.$("d") + " g/cm³", { halo: true }), f.text(140, 97, "−" + f.$("dV") + " cm³", { halo: true })); return s; },
          text: X((w) => w("Özkütlesi {d} g/cm³ olan bir sıvıyla dolu bir kap teraziye konulduğunda terazi {M1} g gösteriyor. Kaptan {dV} cm³ sıvı boşaltılırsa terazi kaç g gösterir?",
            "A container filled with a liquid of density {d} g/cm³ reads {M1} g on a balance. If {dV} cm³ of the liquid is poured out, what does the balance read, in g?",
            "Ein mit einer Flüssigkeit der Dichte {d} g/cm³ gefülltes Gefäß zeigt auf der Waage {M1} g an. Werden {dV} cm³ der Flüssigkeit ausgegossen, was zeigt die Waage dann an, in g?")),
          steps: X((w) => [
            w("Boşaltılan sıvının kütlesi m = d·ΔV = {d} · {dV} = {=d*dV:0} g.", "The mass of the poured-out liquid is m = d·ΔV = {d} · {dV} = {=d*dV:0} g.", "Die Masse der ausgegossenen Flüssigkeit ist m = d·ΔV = {d} · {dV} = {=d*dV:0} g."),
            w("Yeni okuma: {M1} − {=d*dV:0} = {=M1-d*dV:0} g.", "New reading: {M1} − {=d*dV:0} = {=M1-d*dV:0} g.", "Neue Anzeige: {M1} − {=d*dV:0} = {=M1-d*dV:0} g.")]),
        },
      ],
    });
  }

  // ---------- Aile "madde-silindir-cisim" (9 | madde, açık uçlu): hacim ölçme, özkütle, ikinci cisim ----------
  { // blok kapsamı
    const { X, L3, FC } = QB.ORTAK;
    // önce/sonra dereceli silindir: o {max, adim, ince, cls, kind, et, birim, xs}
    const cift = (f, v, o) => {
      const s = f.svg(320, 150), h = 100, w = 44, yb = 128, mx = o.max || 100, k = h / mx, a = { max: mx, adim: o.adim || 50, ince: o.ince || 10 };
      s.add(f.olcuSilindiri(40, yb, w, h, Object.assign({ kat: [{ v: v.V1, cls: o.cls || "liq" }] }, a)), f.olcuSilindiri(190, yb, w, h, Object.assign({ kat: [{ v: v.V1, cls: o.cls || "liq" }], cisim: { v: v.dV, kind: o.kind, et: o.et } }, a)),
        f.text(62, 142, "V₁ = " + f.$("V1") + " mL", { halo: true }), f.text(212, 142, "V₂ = " + f.$("V2") + " mL", { halo: true }), f.arrow(110, 70, 170, 70, "ln", 9));
      return s;
    };
    QB.add({
      id: "yazili-madde-silindir-cisim-ozkutle", subject: "fizik", topic: "madde", grade: 9, level: 2,
      aile: "madde-silindir-cisim",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "cm³", answer: "dV", decimals: 0,
          text: L3("Cismin hacmi kaç cm³'tür?", "What is the volume of the object, in cm³?", "Wie groß ist das Volumen des Körpers in cm³?"),
          solution: L3("Hacim, su seviyesindeki artışa eşittir: V = {dV} cm³.", "The volume equals the rise of the water level: V = {dV} cm³.", "Das Volumen entspricht dem Anstieg des Wasserspiegels: V = {dV} cm³.") },
        { kind: "number", points: 3, unit: "g/cm³", answer: "m / dV", decimals: 1,
          text: L3("Cismin özkütlesi kaç g/cm³'tür?", "What is the density of the object, in g/cm³?", "Wie groß ist die Dichte des Körpers in g/cm³?"),
          solution: L3("d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.", "d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.", "d = m / V = {m} / {dV} = {=m/dV:1} g/cm³.") },
        { kind: "number", points: 3, unit: "cm³", answer: "V1 + 2 * dV", decimals: 0,
          text: L3("Aynı özellikte ikinci bir cisim de aynı kaba atılıp tamamen batırılırsa sıvı ile iki cismin toplam hacmi kaç cm³ olur? (Sıvı taşmıyor.)", "If a second identical object is also dropped in and fully submerged, what is the total volume of liquid and the two objects, in cm³? (No liquid spills.)", "Wird ein zweiter gleicher Körper ebenfalls hineingegeben und vollständig untergetaucht, wie groß ist dann das Gesamtvolumen von Flüssigkeit und beiden Körpern in cm³? (Es läuft nichts über.)"),
          solution: L3("Her cisim {dV} cm³ ekler: V_toplam = {V1} + 2 · {dV} = {=V1+2*dV:0} cm³.", "Each object adds {dV} cm³: V_total = {V1} + 2 · {dV} = {=V1+2*dV:0} cm³.", "Jeder Körper fügt {dV} cm³ hinzu: V_gesamt = {V1} + 2 · {dV} = {=V1+2*dV:0} cm³.") },
        { kind: "text",
          text: L3("Hacim ölçümünde cismin tamamen sıvıya batmış olması neden gereklidir? Batmayan (yüzen) bir cismin hacmi bu yöntemle neden doğrudan bulunamaz?", "Why must the object be completely submerged in the liquid for this volume measurement? Why can the volume of a floating object not be found directly in this way?", "Warum muss der Körper bei dieser Volumenmessung vollständig in der Flüssigkeit untergetaucht sein? Warum lässt sich das Volumen eines schwimmenden Körpers so nicht direkt bestimmen?"),
          model: L3("Seviye artışı, yalnızca sıvıya batan hacim kadar sıvıyı yer değiştirir. Cisim tamamen batmışsa yer değiştiren sıvının hacmi cismin hacmine eşittir ({dV} cm³). Yüzen cismin yalnızca bir kısmı sıvıdadır; seviye artışı cismin sadece batan kısmının hacmini gösterir, tamamının değil.", "The rise in level equals only the volume of liquid displaced by the submerged part. If the object is fully submerged, the displaced volume equals the volume of the object ({dV} cm³). A floating object is only partly in the liquid, so the rise shows only the volume of its submerged part, not of the whole object.", "Der Anstieg entspricht nur dem Volumen der Flüssigkeit, die vom eingetauchten Teil verdrängt wird. Ist der Körper vollständig untergetaucht, entspricht das verdrängte Volumen dem Körpervolumen ({dV} cm³). Ein schwimmender Körper ist nur teilweise eingetaucht, der Anstieg zeigt also nur das Volumen des eingetauchten Teils, nicht des ganzen Körpers."),
          rubric: [
            { points: 1, text: L3("Seviye artışının yer değiştiren sıvının hacmi olduğunu belirtir.", "States that the rise in level is the volume of displaced liquid.", "Gibt an, dass der Anstieg das Volumen der verdrängten Flüssigkeit ist.") },
            { points: 1, text: L3("Tam batan cisimde yer değiştiren hacmin cismin hacmine eşit olduğunu söyler.", "Says that for a fully submerged object the displaced volume equals its volume.", "Sagt, dass bei vollständig eingetauchtem Körper das verdrängte Volumen seinem Volumen entspricht.") },
            { points: 1, text: L3("Yüzen cisimde yalnızca batan kısmın hacminin ölçüleceğini açıklar.", "Explains that for a floating object only the volume of the submerged part is measured.", "Erklärt, dass bei einem schwimmenden Körper nur das Volumen des eingetauchten Teils gemessen wird.") },
          ] },
      ],
      scenarios: [
        { // k1 tel makarası, su
          vars: { V1: { values: [40, 50] }, dV: { values: [10, 20, 30] }, d: { values: [7.8, 8.9] }, m: "round(d * dV)", V2: "V1 + dV" },
          figure: (v, f) => cift(f, v, { kind: "silindir" }),
          text: X((w) => w("Bir dereceli silindirde {V1} mL su vardır. Kütlesi {m} g olan ince bir metal tel makarası silindire atılıp tamamen suya batırılınca su seviyesi {V2} mL'ye çıkıyor (1 mL = 1 cm³).",
            "A graduated cylinder contains {V1} mL of water. A thin coil of metal wire of mass {m} g is dropped in and fully submerged, and the water level rises to {V2} mL (1 mL = 1 cm³).",
            "Ein Messzylinder enthält {V1} mL Wasser. Eine Rolle dünnen Metalldrahts der Masse {m} g wird hineingegeben und vollständig untergetaucht; der Wasserspiegel steigt auf {V2} mL (1 mL = 1 cm³).")),
        },
        { // k2 zeytinyağı içinde
          vars: { V1: { values: [40, 50, 60] }, dV: { values: [10, 20, 30] }, d: { values: [2.7, 7.8] }, m: "round(d * dV)", V2: "V1 + dV" },
          figure: (v, f) => cift(f, v, { kind: "kure", cls: "liq2" }),
          text: X((w) => w("Bir dereceli silindirde {V1} mL zeytinyağı vardır. Yağda çözünmeyen, kütlesi {m} g olan bir metal bilye silindire bırakılıp tamamen yağa batırılınca yağ seviyesi {V2} mL'ye çıkıyor (1 mL = 1 cm³).",
            "A graduated cylinder contains {V1} mL of olive oil. A metal ball of mass {m} g that does not dissolve in oil is dropped in and fully submerged, and the oil level rises to {V2} mL (1 mL = 1 cm³).",
            "Ein Messzylinder enthält {V1} mL Olivenöl. Eine im Öl unlösliche Metallkugel der Masse {m} g wird hineingegeben und vollständig untergetaucht; der Ölspiegel steigt auf {V2} mL (1 mL = 1 cm³).")),
        },
        { // k3 iple asılı cisim
          vars: { V1: { values: [40, 50, 60] }, dV: { values: [10, 20, 30] }, d: { values: [2.7, 7.8, 8.9] }, m: "round(d * dV)", V2: "V1 + dV" },
          figure: (v, f) => {
            const s = f.svg(320, 150), h = 100, w = 44, yb = 128, k = h / 100;
            s.add(f.olcuSilindiri(40, yb, w, h, { max: 100, kat: [{ v: v.V1, cls: "liq" }] }), f.olcuSilindiri(190, yb, w, h, { max: 100, kat: [{ v: v.V2, cls: "liq" }] }),
              f.line(212, 12, 212, yb - v.V1 * k - 8), f.cisimSekli(212, yb - v.V1 * k - 8 + 12, 22, 24, "blok", {}), f.text(62, 142, "V₁ = " + f.$("V1") + " mL", { halo: true }), f.text(212, 142, "V₂ = " + f.$("V2") + " mL", { halo: true }), f.arrow(110, 70, 170, 70, "ln", 9));
            return s;
          },
          text: X((w) => w("Bir dereceli silindirde {V1} mL su vardır. Kütlesi {m} g olan bir metal blok ince bir iple asılıp tabana değmeden tamamen suya daldırılınca su seviyesi {V2} mL'ye çıkıyor (1 mL = 1 cm³).",
            "A graduated cylinder contains {V1} mL of water. A metal block of mass {m} g is hung from a thin string and lowered completely into the water without touching the bottom, and the water level rises to {V2} mL (1 mL = 1 cm³).",
            "Ein Messzylinder enthält {V1} mL Wasser. Ein Metallblock der Masse {m} g wird an einem dünnen Faden aufgehängt und vollständig, ohne den Boden zu berühren, ins Wasser getaucht; der Wasserspiegel steigt auf {V2} mL (1 mL = 1 cm³).")),
        },
        { // k4 küçük hassas silindir (20 mL)
          vars: { V1: { values: [8, 10] }, dV: { values: [2, 3, 4] }, d: { values: [5, 8] }, m: "d * dV", V2: "V1 + dV" },
          figure: (v, f) => cift(f, v, { kind: "silindir", max: 20, adim: 5, ince: 1 }),
          text: X((w) => w("Hassas bir laboratuvar silindirinde {V1} mL su vardır. Kütlesi {m} g olan küçük bir metal cıvata silindire bırakılıp tamamen suya batırılınca su seviyesi {V2} mL'ye çıkıyor (1 mL = 1 cm³).",
            "A precision laboratory cylinder contains {V1} mL of water. A small metal bolt of mass {m} g is dropped in and fully submerged, and the water level rises to {V2} mL (1 mL = 1 cm³).",
            "Ein Präzisions-Laborzylinder enthält {V1} mL Wasser. Eine kleine Metallschraube der Masse {m} g wird hineingegeben und vollständig untergetaucht; der Wasserspiegel steigt auf {V2} mL (1 mL = 1 cm³).")),
        },
        { // k5 yuvarlak kavanoz: V = 3 r² Δh
          vars: { r: { values: [4, 6] }, h1: { values: [8, 10, 12] }, dh: { values: [1, 2, 3] }, d: { values: [2.5, 5, 7.5] }, dV: "3 * r * r * dh", V1: "3 * r * r * h1", m: "d * dV", h2: "h1 + dh" },
          figure: (v, f) => {
            const s = f.svg(320, 150), w = 10 * v.r, px = 5.4, yb = 118, ko = (x, hh, cis) => f.kapSivi(x, yb - 90, w, 90, hh * px, { kind: "beher" }) + (cis ? f.cisimSekli(x + w / 2, yb - 12, Math.min(34, w * 0.6), 22, "blok", {}) : "");
            s.add(ko(30, v.h1, false), ko(190, v.h2, true), f.arrow(30 + w + 12, 60, 190 - 12, 60, "ln", 9), f.text(30 + w / 2, 134, "h₁ = " + f.$("h1") + " cm", { halo: true }), f.text(190 + w / 2, 134, "h₂ = " + f.$("h2") + " cm", { halo: true }), f.text(26, 12, "r = " + f.$("r") + " cm", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı {r} cm olan silindir biçimli bir kavanozda su yüksekliği {h1} cm'dir. Kütlesi {m} g olan bir metal parça kavanoza bırakılıp tamamen suya batırılınca su yüksekliği {h2} cm oluyor ve su taşmıyor (π = 3; 1 mL = 1 cm³). Su hacmi V₁ = π·r²·h₁ olarak alınacaktır.",
            "A cylindrical jar of radius {r} cm holds water to a height of {h1} cm. A metal piece of mass {m} g is dropped in and fully submerged, and the water height becomes {h2} cm without spilling (π = 3; 1 mL = 1 cm³). Take the water volume as V₁ = π·r²·h₁.",
            "In einem zylindrischen Glas mit dem Radius {r} cm steht das Wasser {h1} cm hoch. Ein Metallstück der Masse {m} g wird hineingegeben und vollständig untergetaucht; die Wasserhöhe beträgt dann {h2} cm, ohne dass etwas überläuft (π = 3; 1 mL = 1 cm³). Das Wasservolumen ist als V₁ = π·r²·h₁ zu nehmen.")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
