// FİZİK · kuvvet (9. sınıf) — aile 48: açık uçlu iki kalıp (iki denemeden kütle ve karşı kuvvet; hız değişiminden ivme, sonra gereken kuvvet).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "kuvvet-a48" (9 | kuvvet, açık uçlu, orta): iki denemenin kuvvet–ivme değerlerinden kütle ve sabit karşı kuvvet (ters soru) + üçüncü kuvvette ivme ----------
  // Fnet = F − R = m·a (R: sürtünme, su direnci, ağırlık ya da ağırlığın rampa bileşeni). a1 < 0: cisim yavaşlıyor.
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { a1m: "abs(a1)", F1: "R + m * a1", F2: "R + m * a2", a3: "(F3 - R) / m" };
    // üstte düzenek, altta üç satır deneme tablosu
    const tFig = (ciz, yav) => (v, f) => {
      const s = f.svg(320, 206);
      s.add(ciz(f));
      const sat = ["F_1 = " + f.$("F1") + " N  →  a_1 = " + f.$("a1m") + " m/s²" + (yav ? " (" + FC(f, "yavaşlar", "slows down", "bremst") + ")" : ""),
        "F_2 = " + f.$("F2") + " N  →  a_2 = " + f.$("a2") + " m/s²", "F_3 = " + f.$("F3") + " N  →  a_3 = ?"];
      sat.forEach((t, i) => s.add(f.text(160, 150 + 20 * i, t, { halo: true })));
      return s;
    };
    QB.add({
      id: "yazili-kuvvet-iki-deneme-kutle-karsi-kuvvet", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 3, unit: "kg", answer: "m", decimals: 1,
          text: L3("Hareket eden cismin kütlesi kaç kg'dır?", "What is the mass of the moving body, in kg?", "Wie groß ist die Masse des bewegten Körpers in kg?"),
          partial: [{ points: 1, text: L3("İki deneme için F − R = m · a denklemini yazar.", "Writes F − R = m · a for both trials.", "Schreibt F − R = m · a für beide Versuche.") }],
          solution: L3("Her denemede net kuvvet F − R = m · a. İki denklemi çıkarınca R gider: F₂ − F₁ = m · (a₂ − a₁) ⇒ m = ({F2} − {F1}) / ({a2} {if:a1 < 0|+ {a1m}|− {a1}}) = {m} kg.",
            "In each trial the net force is F − R = m · a. Subtracting the two equations eliminates R: F₂ − F₁ = m · (a₂ − a₁) ⇒ m = ({F2} − {F1}) / ({a2} {if:a1 < 0|+ {a1m}|− {a1}}) = {m} kg.",
            "In jedem Versuch gilt F − R = m · a. Subtrahiert man die beiden Gleichungen, fällt R weg: F₂ − F₁ = m · (a₂ − a₁) ⇒ m = ({F2} − {F1}) / ({a2} {if:a1 < 0|+ {a1m}|− {a1}}) = {m} kg.") },
        { kind: "number", points: 3, unit: "N", answer: "R", decimals: 1,
          text: L3("Harekete karşı koyan sabit kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the constant force opposing the motion, in N?", "Wie groß ist der Betrag der konstanten Kraft, die der Bewegung entgegenwirkt, in N?"),
          solution: L3("1. denemeden: R = F₁ − m · a₁ = {F1} {if:a1 < 0|+ {m} · {a1m}|− {m} · {a1}} = {R} N.{if:kurgu == 3| Bu kuvvet yükün ağırlığıdır.|}{if:kurgu == 4| Bu kuvvet ağırlığın rampa boyunca bileşenidir.|}{if:kurgu == 5| İlk denemede motor kuvveti dirençten küçük olduğu için bot yavaşlar.|}",
            "From trial 1: R = F₁ − m · a₁ = {F1} {if:a1 < 0|+ {m} · {a1m}|− {m} · {a1}} = {R} N.{if:kurgu == 3| This force is the weight of the load.|}{if:kurgu == 4| This force is the component of the weight along the ramp.|}{if:kurgu == 5| In trial 1 the engine force is smaller than the drag, so the boat slows down.|}",
            "Aus Versuch 1: R = F₁ − m · a₁ = {F1} {if:a1 < 0|+ {m} · {a1m}|− {m} · {a1}} = {R} N.{if:kurgu == 3| Diese Kraft ist die Gewichtskraft der Last.|}{if:kurgu == 4| Diese Kraft ist die Komponente der Gewichtskraft entlang der Rampe.|}{if:kurgu == 5| Im ersten Versuch ist die Motorkraft kleiner als der Widerstand, daher bremst das Boot ab.|}") },
        { kind: "number", points: 2, unit: "m/s²", answer: "a3", decimals: 2,
          text: L3("F₃ kuvveti uygulandığında cismin ivmesi kaç m/s² olur?", "What is the acceleration of the body when the force F₃ is applied, in m/s²?", "Welche Beschleunigung in m/s² hat der Körper, wenn die Kraft F₃ wirkt?"),
          solution: L3("a₃ = (F₃ − R) / m = ({F3} − {R}) / {m} = {a3} m/s².", "a₃ = (F₃ − R) / m = ({F3} − {R}) / {m} = {a3} m/s².", "a₃ = (F₃ − R) / m = ({F3} − {R}) / {m} = {a3} m/s².") },
      ],
      scenarios: [
        { // k1 laboratuvar: yatay masada tahta blok dinamometreyle iki kez çekiliyor (sürtünme)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(2, 2.5, 3, 4), R: pk(4, 5, 6, 8), a1: pk(1, 0.8, 1, 0.5), a2: pk(3, 2, 2.5, 2), F3: pk(17, 13, 19.5, 19), ...ortak },
          figure: tFig((F) => F.zemin("plain", 30, 290, 112) + F.nesne("block", 110, 80, 64, 32, "") + F.arrow(176, 96, 246, 96, "ln") + F.text(212, 84, "F", { cls: "b", halo: true })),
          text: X((w) => w("Bir laboratuvar deneyinde yatay bir masadaki tahta blok, dinamometreyle yatay olarak iki kez çekiliyor ve ivmesi hareket sensörüyle ölçülüyor: F₁ = {F1} N iken a₁ = {a1} m/s², F₂ = {F2} N iken a₂ = {a2} m/s². Sürtünme kuvveti iki denemede de aynıdır. Sonra blok F₃ = {F3} N'luk kuvvetle çekiliyor. Aşağıdaki soruları cevaplayınız.",
            "In a lab experiment a wooden block on a horizontal table is pulled horizontally twice with a spring scale and its acceleration is measured with a motion sensor: with F₁ = {F1} N, a₁ = {a1} m/s²; with F₂ = {F2} N, a₂ = {a2} m/s². The friction force is the same in both trials. Then the block is pulled with a force F₃ = {F3} N. Answer the questions.",
            "In einem Laborversuch wird ein Holzklotz auf einem waagerechten Tisch zweimal mit einem Kraftmesser waagerecht gezogen, und seine Beschleunigung wird mit einem Bewegungssensor gemessen: bei F₁ = {F1} N ist a₁ = {a1} m/s², bei F₂ = {F2} N ist a₂ = {a2} m/s². Die Reibungskraft ist in beiden Versuchen gleich. Danach wird der Klotz mit F₃ = {F3} N gezogen. Beantworte die Fragen.")),
        },
        { // k2 kızak: önce bir köpek, sonra iki köpek çekiyor (kuvvet katlanıyor), üçüncü durumda üç köpek
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(40, 50, 60, 45), Fk: pk(60, 80, 90, 72), R: pk(36, 55, 66, 36), a1: "(Fk - R) / m", a2: "(2 * Fk - R) / m", F3: "3 * Fk", ...ortak },
          figure: tFig((F) => F.zemin("kar", 20, 300, 112) + F.nesne("sled", 100, 80, 80, 32, "") + F.arrow(182, 92, 250, 92, "ln") + F.text(216, 80, "F", { cls: "b", halo: true })),
          text: X((w) => w("Karla kaplı düz bir alanda üzerinde çocuk bulunan bir kızak, önce bir köpek, sonra iki köpek tarafından yatay olarak çekiliyor. Her köpek {Fk} N'luk yatay kuvvet uyguluyor; kızağın ivmesi bir köpekle a₁ = {a1} m/s², iki köpekle a₂ = {a2} m/s² ölçülüyor. Sürtünme kuvveti iki durumda da aynıdır. Kızağa üç köpek koşulursa toplam çekme kuvveti F₃ = {F3} N olur. Aşağıdaki soruları cevaplayınız.",
            "On a flat snowy field a sled carrying a child is pulled horizontally first by one dog, then by two dogs. Each dog exerts a horizontal force of {Fk} N; the sled's acceleration is a₁ = {a1} m/s² with one dog and a₂ = {a2} m/s² with two dogs. The friction force is the same in both cases. If three dogs are harnessed, the total pulling force is F₃ = {F3} N. Answer the questions.",
            "Auf einer flachen, verschneiten Fläche wird ein Schlitten mit einem Kind zuerst von einem Hund, dann von zwei Hunden waagerecht gezogen. Jeder Hund übt eine waagerechte Kraft von {Fk} N aus; die Beschleunigung des Schlittens beträgt mit einem Hund a₁ = {a1} m/s², mit zwei Hunden a₂ = {a2} m/s². Die Reibungskraft ist in beiden Fällen gleich. Werden drei Hunde eingespannt, beträgt die gesamte Zugkraft F₃ = {F3} N. Beantworte die Fragen.")),
        },
        { // k3 inşaat vinci: yük düşey yukarı iki farklı ip gerilmesiyle hızlandırılıyor (karşı kuvvet = ağırlık)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(200, 300, 400, 250), R: "10 * m", a1: pk(0.5, 0.4, 0.5, 0.2), a2: pk(1.5, 1.2, 1, 0.8), F3: pk(2700, 3450, 5000, 2800), ...ortak },
          figure: tFig((F) => F.tavan(110, 210, 14) + F.line(160, 14, 160, 74) + F.nesne("crate", 134, 74, 52, 40, "") + F.arrow(200, 104, 200, 48, "ln") + F.text(210, 76, "T", { cls: "b", halo: true, a: "start" }) + F.arrow(120, 60, 120, 30, "ln") + F.text(112, 45, "a", { cls: "mut", halo: true, a: "end" })),
          text: X((w) => w("Bir inşaat vinci, ipine bağlı yükü yerden düşey olarak yukarı kaldırıyor. İpteki gerilme kuvveti T₁ = F₁ = {F1} N iken yükün yukarı yönlü ivmesi a₁ = {a1} m/s², T₂ = F₂ = {F2} N iken a₂ = {a2} m/s² ölçülüyor. Hava direnci ihmal edilmektedir. Sonra ip gerilmesi F₃ = {F3} N'a çıkarılıyor. Aşağıdaki soruları cevaplayınız.",
            "A construction crane lifts a load tied to its cable vertically upward from the ground. With a cable tension T₁ = F₁ = {F1} N the upward acceleration of the load is a₁ = {a1} m/s²; with T₂ = F₂ = {F2} N it is a₂ = {a2} m/s². Air resistance is neglected. Then the cable tension is raised to F₃ = {F3} N. Answer the questions.",
            "Ein Baukran hebt eine an seinem Seil befestigte Last senkrecht vom Boden nach oben. Bei einer Seilkraft T₁ = F₁ = {F1} N beträgt die Beschleunigung der Last nach oben a₁ = {a1} m/s², bei T₂ = F₂ = {F2} N beträgt sie a₂ = {a2} m/s². Der Luftwiderstand wird vernachlässigt. Danach wird die Seilkraft auf F₃ = {F3} N erhöht. Beantworte die Fragen.")),
        },
        { // k4 sürtünmesiz rampa (37°): sandık rampa boyunca yukarı çekiliyor (karşı kuvvet = ağırlığın eğim bileşeni)
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(15, 20, 25, 30), R: "6 * m", a1: pk(1, 0.5, 1, 0.5), a2: pk(3, 2, 2, 1.5), F3: pk(165, 172, 210, 246), ...ortak },
          figure: tFig((F) => {
            const o = { x: 80, yb: 122, L: 140, aci: 37, aciEt: "37°", blok: { s: 0.4, w: 34, h: 20 } }, c = 0.8, sn = 0.6;
            const [px, py] = F.egikNokta(o, 0.4), q = (u, n) => [px + u * c - n * sn, py - u * sn - n * c];
            const [x1, y1] = q(20, 10), [x2, y2] = q(62, 10), [lx, ly] = q(44, 24);
            return F.egikDuzlem(o) + F.arrow(x1, y1, x2, y2, "ln") + F.text(lx, ly, "F", { cls: "b", halo: true });
          }),
          text: X((w) => w("Sürtünmesi ihmal edilen, yatayla 37° açı yapan bir yükleme rampasında bir sandık, rampaya paralel bir kuvvetle yukarı doğru çekiliyor. Kuvvet F₁ = {F1} N iken sandığın rampa boyunca yukarı yönlü ivmesi a₁ = {a1} m/s², F₂ = {F2} N iken a₂ = {a2} m/s² oluyor. Sonra sandık F₃ = {F3} N'luk kuvvetle çekiliyor (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "On a frictionless loading ramp inclined at 37° to the horizontal, a crate is pulled up by a force parallel to the ramp. With F₁ = {F1} N the crate's acceleration up the ramp is a₁ = {a1} m/s²; with F₂ = {F2} N it is a₂ = {a2} m/s². Then the crate is pulled with F₃ = {F3} N (g = 10 m/s²). Answer the questions.",
            "Auf einer reibungsfreien Laderampe, die mit der Waagerechten 37° einschließt, wird eine Kiste mit einer zur Rampe parallelen Kraft nach oben gezogen. Bei F₁ = {F1} N beträgt die Beschleunigung der Kiste rampenaufwärts a₁ = {a1} m/s², bei F₂ = {F2} N beträgt sie a₂ = {a2} m/s². Danach wird die Kiste mit F₃ = {F3} N gezogen (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k5 motorlu bot: ilk kademede motor kuvveti su direncinden küçük (yavaşlama), ikinci kademede hızlanma
          vars: { p: { values: [1, 2, 3, 4] }, m: pk(500, 600, 700, 800), R: pk(800, 900, 1050, 1200), a1: pk(-0.5, -0.5, -0.5, -0.25), a2: pk(0.8, 1, 1, 0.5), F3: pk(1500, 1950, 2170, 1800), ...ortak },
          figure: tFig((F) => F.su(20, 300, 96) + F.tekne(150, 96, "", 80) + F.arrow(196, 82, 262, 82, "ln") + F.text(229, 70, "F", { cls: "b", halo: true }), true),
          text: X((w) => w("Durgun bir göldeki motorlu bir botun hızlanmasını su direnci etkiliyor; direnç kuvveti sabit kabul ediliyor. Motorun itme kuvveti F₁ = {F1} N iken ileri giden bot a₁ = {a1m} m/s²'lik ivmeyle yavaşlıyor; F₂ = {F2} N iken a₂ = {a2} m/s²'lik ivmeyle hızlanıyor. Sonra motor F₃ = {F3} N'luk itme kuvvetine ayarlanıyor. Aşağıdaki soruları cevaplayınız.",
            "The motion of a motorboat on a calm lake is opposed by water resistance, which is taken as constant. With an engine thrust F₁ = {F1} N the forward-moving boat slows down with an acceleration of magnitude a₁ = {a1m} m/s²; with F₂ = {F2} N it speeds up at a₂ = {a2} m/s². Then the engine is set to a thrust of F₃ = {F3} N. Answer the questions.",
            "Auf ein Motorboot auf einem ruhigen See wirkt ein als konstant angenommener Wasserwiderstand. Bei einer Schubkraft F₁ = {F1} N bremst das vorwärtsfahrende Boot mit einer Beschleunigung vom Betrag a₁ = {a1m} m/s² ab; bei F₂ = {F2} N wird es mit a₂ = {a2} m/s² schneller. Danach wird der Motor auf eine Schubkraft von F₃ = {F3} N eingestellt. Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
