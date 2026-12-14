// FİZİK · elektrik (Maarif 10) — aile101 (#156): sigortalı bir hatta en çok kaç özdeş cihaz paralel çalışabilir (orta).
//   Kol akımı (Ohm: I = V/R ya da ölçümden), paralel kolların akımları toplanır, toplam sigorta akımını aşamaz ⇒ aşağı yuvarlanan tam sayı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile101.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const kesir = (e) => "abs(" + e + " - round(" + e + ")) > 0.05"; // sınırda (tam bölünen) değer kalmasın
  const atar = (w) => w(" (Sigorta, içinden geçen akım değerini aştığında hattı keser.)", " (The fuse cuts the line when the current through it exceeds its rating.)", " (Die Sicherung trennt die Leitung, wenn der Strom durch sie ihren Nennwert überschreitet.)");
  const sonAdim = (w, e, n) => w("Toplam akım sigorta değerini aşmamalı: n ≤ " + e + " ⇒ n tam sayı olduğundan aşağı yuvarlanır, en çok " + n + ".", "The total current must not exceed the fuse rating: n ≤ " + e + " ⇒ n is a whole number, so round down: at most " + n + ".", "Der Gesamtstrom darf den Nennwert nicht überschreiten: n ≤ " + e + " ⇒ n ist ganzzahlig, also abrunden: höchstens " + n + ".");

  // ---------- fiz10-elektrik-sigorta-cihaz-sayisi-orta ----------
  QB.add({
    id: "fiz10-elektrik-sigorta-cihaz-sayisi-orta", subject: "fizik", topic: "elektrik", grade: 10, level: 2,
    aile: "a101-elektrik-sigorta", outcome: "FİZ.10.3.6", beceri: ["KB2.6"], unit: "", decimals: 0,
    scenarios: [
      { // k1 mutfak hattı, özdeş ısıtıcılar
        vars: { Is: { values: [16, 20, 25] }, R: { values: [50, 60, 80, 100] }, n: "floor(Is * R / 220)" },
        where: [kesir("Is * R / 220")],
        answer: "n", distractors: ["n + 1", "n - 1", "n + 2", "n - 2"],
        figure: (v, f) => {
          const s = f.svg(440, 190);
          s.add(f.sigortaliHat({ x: 70, y1: 50, y2: 150, kaynak: "220 V", sigorta: v.Is + " A", et: "R = " + v.R + " Ω", dx: 80 }));
          s.add(f.text(250, 18, FC(f, "özdeş ısıtıcılar (paralel)", "identical heaters (parallel)", "gleiche Heizgeräte (parallel)"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir evin 220 V'luk mutfak hattı {Is} A'lik bir sigortayla korunmaktadır. Bu hatta, her birinin direnci {R} Ω olan özdeş elektrikli ısıtıcılar şekildeki gibi paralel bağlanacaktır. Sigorta atmadan en çok kaç ısıtıcı aynı anda çalıştırılabilir?" + atar(w),
          "The 220 V kitchen line of a house is protected by a {Is} A fuse. Identical electric heaters, each with a resistance of {R} Ω, are to be connected to this line in parallel as shown. At most how many heaters can run at the same time without the fuse blowing?" + atar(w),
          "Die 220-V-Küchenleitung eines Hauses ist mit einer {Is}-A-Sicherung abgesichert. An diese Leitung sollen gleiche elektrische Heizgeräte mit je {R} Ω Widerstand wie gezeigt parallel angeschlossen werden. Wie viele Heizgeräte können höchstens gleichzeitig betrieben werden, ohne dass die Sicherung auslöst?" + atar(w))),
        steps: X((w) => [
          w("Her ısıtıcının uçlarında 220 V vardır: I₁ = V / R = 220 / {R} = {=220/R:2} A.", "Each heater has 220 V across it: I₁ = V / R = 220 / {R} = {=220/R:2} A.", "An jedem Heizgerät liegen 220 V: I₁ = U / R = 220 / {R} = {=220/R:2} A."),
          w("n ısıtıcının toplam akımı n·I₁; n·{=220/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/220:2}.", "The total current of n heaters is n·I₁; n·{=220/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/220:2}.", "Der Gesamtstrom von n Geräten ist n·I₁; n·{=220/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/220:2}."),
          sonAdim(w, "{=Is*R/220:2}", "{n}")]),
      },
      { // k2 karavan 12 V aküsü, özdeş lambalar
        vars: { Is: { values: [10, 15] }, R: { values: [5, 7, 9] }, n: "floor(Is * R / 12)" },
        where: [kesir("Is * R / 12")],
        answer: "n", distractors: ["n + 1", "n - 1", "floor(Is * 12 / R)", "n - 2"],
        figure: (v, f) => {
          const s = f.svg(440, 190);
          s.add(f.sigortaliHat({ x: 70, y1: 50, y2: 150, kaynak: "12 V", sigorta: v.Is + " A", tur: "lamba", et: "R = " + v.R + " Ω", dx: 80 }));
          s.add(f.text(250, 18, FC(f, "özdeş lambalar (paralel)", "identical lamps (parallel)", "gleiche Lampen (parallel)"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir karavanın iç aydınlatması, 12 V'luk aküden {Is} A'lik sigortalı bir hatla besleniyor. Hatta, her birinin direnci {R} Ω olan özdeş lambalar şekildeki gibi paralel bağlanıyor. Sigorta atmadan en çok kaç lamba aynı anda yakılabilir? (Akünün iç direnci ve kabloların direnci önemsizdir.)" + atar(w),
          "The interior lighting of a camper van is supplied from a 12 V battery through a line with a {Is} A fuse. Identical lamps, each with a resistance of {R} Ω, are connected to the line in parallel as shown. At most how many lamps can be lit at the same time without the fuse blowing? (The internal resistance of the battery and the resistance of the cables are negligible.)" + atar(w),
          "Die Innenbeleuchtung eines Wohnmobils wird aus einer 12-V-Batterie über eine Leitung mit einer {Is}-A-Sicherung versorgt. An die Leitung werden gleiche Lampen mit je {R} Ω Widerstand wie gezeigt parallel angeschlossen. Wie viele Lampen können höchstens gleichzeitig leuchten, ohne dass die Sicherung auslöst? (Innenwiderstand der Batterie und Widerstand der Kabel sind vernachlässigbar.)" + atar(w))),
        steps: X((w) => [
          w("Bir lambanın akımı: I₁ = V / R = 12 / {R} = {=12/R:2} A.", "Current of one lamp: I₁ = V / R = 12 / {R} = {=12/R:2} A.", "Strom einer Lampe: I₁ = U / R = 12 / {R} = {=12/R:2} A."),
          w("Paralel kolların akımları toplanır: n·{=12/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/12:2}.", "Branch currents add up: n·{=12/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/12:2}.", "Die Zweigströme addieren sich: n·{=12/R:2} ≤ {Is} ⇒ n ≤ {=Is*R/12:2}."),
          sonAdim(w, "{=Is*R/12:2}", "{n}")]),
      },
      { // k3 çoklu priz: zaten takılı bir su ısıtıcı + özdeş havyalar
        vars: { I0: { values: [3.5, 4.5, 5.5] }, R: { values: [500, 600, 800] }, n: "floor((10 - I0) * R / 220)" },
        where: [kesir("(10 - I0) * R / 220")],
        answer: "n", distractors: ["floor(10 * R / 220)", "n + 1", "n - 1", "floor((10 + I0) * R / 220)"],
        figure: (v, f) => {
          const s = f.svg(440, 200);
          s.add(f.sigortaliHat({ x: 70, y1: 50, y2: 150, kaynak: "220 V", sigorta: "10 A", on: [{ et: FC(f, "su ısıtıcısı: " + f.n(v.I0) + " A", "kettle: " + f.n(v.I0) + " A", "Wasserkocher: " + f.n(v.I0) + " A") }], et: "R = " + v.R + " Ω", adet: 2, dx: 90 }));
          s.add(f.text(250, 18, FC(f, "su ısıtıcısı + özdeş havyalar", "kettle + identical soldering irons", "Wasserkocher + gleiche Lötkolben"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir atölyede 220 V'luk prize, en çok 10 A akıma dayanıklı ve sigortalı bir çoklu priz takılmıştır. Çoklu prize takılı bir su ısıtıcısı çalışmakta ve {I0} A akım çekmektedir. Aynı çoklu prize, her birinin direnci {R} Ω olan özdeş lehim havyaları paralel olarak eklenecektir (şekil). Su ısıtıcısı çalışırken sigorta atmadan en çok kaç havya eklenebilir?" + atar(w),
          "In a workshop, a power strip with a fuse rated at 10 A is plugged into a 220 V socket. A kettle plugged into the strip is running and draws {I0} A. Identical soldering irons, each with a resistance of {R} Ω, are to be added to the same strip in parallel (figure). While the kettle is running, at most how many soldering irons can be added without the fuse blowing?" + atar(w),
          "In einer Werkstatt steckt in einer 220-V-Steckdose eine Mehrfachsteckdose mit einer 10-A-Sicherung. Ein daran angeschlossener Wasserkocher läuft und nimmt {I0} A auf. An dieselbe Mehrfachsteckdose sollen gleiche Lötkolben mit je {R} Ω Widerstand parallel angeschlossen werden (Abbildung). Wie viele Lötkolben können höchstens hinzukommen, während der Wasserkocher läuft, ohne dass die Sicherung auslöst?" + atar(w))),
        steps: X((w) => [
          w("Havyalar için kalan akım payı: 10 − {I0} = {=10-I0:1} A. Bir havyanın akımı I₁ = 220 / {R} = {=220/R:3} A.", "Current left for the irons: 10 − {I0} = {=10-I0:1} A. Current of one iron I₁ = 220 / {R} = {=220/R:3} A.", "Verbleibender Strom für die Lötkolben: 10 − {I0} = {=10-I0:1} A. Strom eines Lötkolbens I₁ = 220 / {R} = {=220/R:3} A."),
          w("n·{=220/R:3} ≤ {=10-I0:1} ⇒ n ≤ {=(10-I0)*R/220:2}.", "n·{=220/R:3} ≤ {=10-I0:1} ⇒ n ≤ {=(10-I0)*R/220:2}.", "n·{=220/R:3} ≤ {=10-I0:1} ⇒ n ≤ {=(10-I0)*R/220:2}."),
          sonAdim(w, "{=(10-I0)*R/220:2}", "{n}")]),
      },
      { // k4 festival jeneratörü: her stantta ısıtıcı ∥ lamba
        vars: { Is: { values: [25, 32, 40] }, R1: { values: [44, 55] }, R2: { values: [220, 440] }, Ist: "220 / R1 + 220 / R2", n: "floor(Is / Ist)" },
        where: [kesir("Is / Ist")],
        answer: "n", distractors: ["floor(Is * R1 / 220)", "n - 1", "floor(Is * R2 / 220)", "floor(Is * (R1 + R2) / 220)"],
        figure: (v, f) => {
          const s = f.svg(440, 210);
          s.add(f.sigortaliHat({ x: 70, y1: 50, y2: 150, kaynak: "220 V", sigorta: v.Is + " A", tur: "stant", et: FC(f, "1 stant", "1 stall", "1 Stand") }));
          s.add(f.text(250, 18, FC(f, "jeneratör hattı: özdeş stantlar (paralel)", "generator line: identical stalls (parallel)", "Generatorleitung: gleiche Stände (parallel)"), { cls: "mut" }));
          s.add(f.text(250, 194, FC(f, "her stant: ısıtıcı " + v.R1 + " Ω ∥ lamba " + v.R2 + " Ω", "each stall: heater " + v.R1 + " Ω ∥ lamp " + v.R2 + " Ω", "je Stand: Heizgerät " + v.R1 + " Ω ∥ Lampe " + v.R2 + " Ω"), { halo: true }));
          return s;
        },
        text: X((w) => w("Bir kış festivalinde stantlar, 220 V gerilim veren bir jeneratöre {Is} A'lik sigortalı bir hatla bağlanıyor. Her stantta, birbirine paralel bağlı {R1} Ω'luk bir ısıtıcı ve {R2} Ω'luk bir lamba vardır; stantlar da hatta paralel bağlıdır (şekil). Bütün cihazlar çalışırken sigorta atmadan bu hatta en çok kaç stant bağlanabilir?" + atar(w),
          "At a winter festival the stalls are connected to a generator supplying 220 V through a line with a {Is} A fuse. Each stall has a {R1} Ω heater and a {R2} Ω lamp connected in parallel, and the stalls are connected to the line in parallel (figure). With all devices running, at most how many stalls can be connected to this line without the fuse blowing?" + atar(w),
          "Auf einem Winterfest werden die Stände über eine Leitung mit einer {Is}-A-Sicherung an einen Generator mit 220 V angeschlossen. Jeder Stand hat ein {R1}-Ω-Heizgerät und eine {R2}-Ω-Lampe, die parallel geschaltet sind; die Stände sind parallel an die Leitung angeschlossen (Abbildung). Wie viele Stände können höchstens angeschlossen werden, wenn alle Geräte laufen, ohne dass die Sicherung auslöst?" + atar(w))),
        steps: X((w) => [
          w("Bir stantın akımı: ısıtıcı 220 / {R1} = {=220/R1:1} A, lamba 220 / {R2} = {=220/R2:1} A; paralel oldukları için I<sub>stant</sub> = {=Ist:1} A.", "Current of one stall: heater 220 / {R1} = {=220/R1:1} A, lamp 220 / {R2} = {=220/R2:1} A; in parallel, so I<sub>stall</sub> = {=Ist:1} A.", "Strom eines Standes: Heizgerät 220 / {R1} = {=220/R1:1} A, Lampe 220 / {R2} = {=220/R2:1} A; parallel, also I<sub>Stand</sub> = {=Ist:1} A."),
          w("n·{=Ist:1} ≤ {Is} ⇒ n ≤ {=Is/Ist:2}.", "n·{=Ist:1} ≤ {Is} ⇒ n ≤ {=Is/Ist:2}.", "n·{=Ist:1} ≤ {Is} ⇒ n ≤ {=Is/Ist:2}."),
          sonAdim(w, "{=Is/Ist:2}", "{n}")]),
      },
      { // k5 sınıf aydınlatması: ampermetre okuması → kaç lamba daha eklenebilir
        vars: { n0: { values: [4, 5, 6] }, Ic: { values: [0.3, 0.4, 0.45] }, Is: { values: [6, 10] }, I0: "n0 * Ic", n: "floor(Is / Ic) - n0" },
        where: [kesir("Is / Ic")],
        answer: "n", distractors: ["floor(Is / Ic)", "n + 1", "n - 1", "floor(Is / I0)"],
        figure: (v, f) => {
          const s = f.svg(440, 200);
          s.add(f.sigortaliHat({ x: 60, y1: 50, y2: 150, kaynak: "220 V", sigorta: v.Is + " A", ampermetre: "A", tur: "lamba", dx: 64 }));
          s.add(f.text(150, 30, f.n(Math.round(v.I0 * 100) / 100) + " A", { cls: "b", halo: true }));
          s.add(f.text(250, 182, FC(f, "yanan özdeş lamba sayısı: " + v.n0, "identical lamps lit: " + v.n0, "brennende gleiche Lampen: " + v.n0), { halo: true }));
          return s;
        },
        text: X((w) => w("Bir sınıfın aydınlatma hattı {Is} A'lik bir sigortayla korunmaktadır ve hatta özdeş lambalar paralel bağlıdır. {n0} lamba yanarken ana hattaki ampermetre {=I0:2} A gösteriyor (şekil). Hatta aynı lambalardan paralel olarak en çok kaç tane daha eklenip yakılabilir?" + atar(w),
          "The lighting line of a classroom is protected by a {Is} A fuse, and identical lamps are connected to it in parallel. With {n0} lamps lit, the ammeter in the main line reads {=I0:2} A (figure). At most how many more of the same lamps can be added in parallel and lit?" + atar(w),
          "Die Beleuchtungsleitung eines Klassenzimmers ist mit einer {Is}-A-Sicherung abgesichert; gleiche Lampen sind parallel angeschlossen. Wenn {n0} Lampen brennen, zeigt der Strommesser in der Hauptleitung {=I0:2} A an (Abbildung). Wie viele gleiche Lampen können höchstens zusätzlich parallel angeschlossen und eingeschaltet werden?" + atar(w))),
        steps: X((w) => [
          w("Özdeş paralel lambalar akımı eşit paylaşır: bir lambanın akımı I₁ = {=I0:2} / {n0} = {=Ic:2} A.", "Identical parallel lamps share the current equally: current of one lamp I₁ = {=I0:2} / {n0} = {=Ic:2} A.", "Gleiche parallele Lampen teilen den Strom gleichmäßig: Strom einer Lampe I₁ = {=I0:2} / {n0} = {=Ic:2} A."),
          w("Toplam lamba sayısı N için N·{=Ic:2} ≤ {Is} ⇒ N ≤ {=Is/Ic:2}, yani en çok {=floor(Is/Ic)} lamba.", "For a total of N lamps, N·{=Ic:2} ≤ {Is} ⇒ N ≤ {=Is/Ic:2}, so at most {=floor(Is/Ic)} lamps.", "Für insgesamt N Lampen gilt N·{=Ic:2} ≤ {Is} ⇒ N ≤ {=Is/Ic:2}, also höchstens {=floor(Is/Ic)} Lampen."),
          w("Eklenebilecek lamba: {=floor(Is/Ic)} − {n0} = {n}.", "Lamps that can be added: {=floor(Is/Ic)} − {n0} = {n}.", "Zusätzliche Lampen: {=floor(Is/Ic)} − {n0} = {n}.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
