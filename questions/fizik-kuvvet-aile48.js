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

  // ---------- Aile "kuvvet-a48" (9 | kuvvet, açık uçlu, zor): 1. adım hız değişiminden ivme, 2. adım serbest cisim diyagramından gereken kuvvet ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    // solda düzenek, sağda kısa veri listesi (sembol + değer)
    const vFig = (ciz, ek) => (v, f) => {
      const s = f.svg(320, 180);
      s.add(ciz(f));
      const sat = ["m = " + f.$("m") + " kg", "v_1 = " + f.$("v1") + " m/s", "v_2 = " + f.$("v2") + " m/s", "Δt = " + f.$("t") + " s", ...(ek ? ek(f) : [])];
      sat.forEach((t, i) => s.add(f.text(214, 36 + 22 * i, t, { a: "start", halo: true })));
      return s;
    };
    const buyut = (x, y, k, g) => `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${g}</g>`;
    QB.add({
      id: "yazili-kuvvet-hiz-degisimi-ivme-gereken-kuvvet", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Cismin ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the body's acceleration, in m/s²?", "Wie groß ist der Betrag der Beschleunigung des Körpers in m/s²?"),
          solution: L3("1. adım (hareket): a = |v₂ − v₁| / Δt = |{v2} − {v1}| / {t} = {a} m/s². {if:dir > 0|İvme yukarı yönlüdür.|}{if:dir < 0|İvme aşağı yönlüdür.|}{if:dir == 0|İvme hareket yönündedir.|}",
            "Step 1 (motion): a = |v₂ − v₁| / Δt = |{v2} − {v1}| / {t} = {a} m/s². {if:dir > 0|The acceleration points upward.|}{if:dir < 0|The acceleration points downward.|}{if:dir == 0|The acceleration points in the direction of motion.|}",
            "1. Schritt (Bewegung): a = |v₂ − v₁| / Δt = |{v2} − {v1}| / {t} = {a} m/s². {if:dir > 0|Die Beschleunigung zeigt nach oben.|}{if:dir < 0|Die Beschleunigung zeigt nach unten.|}{if:dir == 0|Die Beschleunigung zeigt in Bewegungsrichtung.|}") },
        { kind: "number", points: 2, unit: "N", answer: "Fn", decimals: 1,
          text: L3("Cisme etki eden net kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the net force on the body, in N?", "Wie groß ist der Betrag der resultierenden Kraft auf den Körper in N?"),
          solution: L3("F<sub>net</sub> = m · a = {m} · {a} = {Fn} N.", "F<sub>net</sub> = m · a = {m} · {a} = {Fn} N.", "F<sub>res</sub> = m · a = {m} · {a} = {Fn} N.") },
        { kind: "number", points: 4, unit: "N", answer: "F", decimals: 1,
          text: L3("Metinde F ile gösterilen kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the force denoted F in the text, in N?", "Wie groß ist der Betrag der im Text mit F bezeichneten Kraft in N?"),
          partial: [{ points: 2, text: L3("Cisme etki eden kuvvetleri (serbest cisim diyagramı) doğru yönleriyle gösterir.", "Shows the forces on the body (free-body diagram) with correct directions.", "Zeichnet die Kräfte auf den Körper (Freikörperbild) mit richtigen Richtungen.") }],
          solution: L3("2. adım (kuvvetler): {if:kurgu == 1|Yukarı ivme: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 2|Blok yukarı giderken yavaşlıyor, ivme aşağı: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}{if:kurgu == 3|Yatayda F − f = m · a ⇒ F = {Fn} + {f} = {F} N.|}{if:kurgu == 4|Kova aşağı giderken yavaşlıyor, ivme yukarı: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 5|Dron aşağı doğru hızlanıyor, ivme aşağı: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}",
            "Step 2 (forces): {if:kurgu == 1|Upward acceleration: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 2|The block slows down while moving up, so the acceleration points down: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}{if:kurgu == 3|Horizontally F − f = m · a ⇒ F = {Fn} + {f} = {F} N.|}{if:kurgu == 4|The bucket slows down while moving down, so the acceleration points up: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 5|The drone speeds up downward, so the acceleration points down: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}",
            "2. Schritt (Kräfte): {if:kurgu == 1|Beschleunigung nach oben: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 2|Der Block wird beim Aufwärtsfahren langsamer, die Beschleunigung zeigt nach unten: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}{if:kurgu == 3|Waagerecht gilt F − f = m · a ⇒ F = {Fn} + {f} = {F} N.|}{if:kurgu == 4|Der Eimer wird beim Abwärtsfahren langsamer, die Beschleunigung zeigt nach oben: F − m · g = m · a ⇒ F = m · (g + a) = {m} · (10 + {a}) = {F} N.|}{if:kurgu == 5|Die Drohne wird nach unten schneller, die Beschleunigung zeigt nach unten: m · g − F = m · a ⇒ F = m · (g − a) = {m} · (10 − {a}) = {F} N.|}") },
      ],
      scenarios: [
        { // k1 yukarı hızlanan asansörde baskül üstündeki öğrenci (F = baskülün gösterdiği tepki)
          vars: { p: { values: [1, 2, 3, 4] }, dir: 1, m: pk(50, 60, 45, 55), v1: 0, v2: pk(2, 3, 2.4, 1.8), t: pk(2, 2.5, 1.5, 1.2), a: "abs(v2 - v1) / t", Fn: "m * a", F: "m * (10 + a)" },
          figure: vFig((F) => F.rect(40, 14, 120, 136, "ln") + F.rect(76, 136, 48, 10, "obj", 2) + F.insan(100, 136, "") + F.arrow(178, 110, 178, 60, "ln") + F.text(186, 85, "a", { cls: "mut", halo: true, a: "start" })),
          text: X((w) => w("Bir asansörün tabanındaki baskülün üzerinde {m} kg kütleli bir öğrenci duruyor. Durmakta olan asansör yukarı doğru harekete geçiyor ve {t} s içinde hızı düzgün olarak artıyor (v₁ = {v1}, v₂ = {v2} m/s). Bu sürede baskülün gösterdiği değer (öğrenciye uyguladığı tepki kuvveti) F'dir (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A student of mass {m} kg stands on a bathroom scale on the floor of a lift. The lift starts from rest and moves upward; within {t} s its speed rises uniformly (v₁ = {v1}, v₂ = {v2} m/s). During this time the scale reading (the normal force on the student) is F (g = 10 m/s²). Answer the questions.",
            "Ein Schüler der Masse {m} kg steht auf einer Waage am Boden eines Aufzugs. Der ruhende Aufzug fährt nach oben an; in {t} s steigt seine Geschwindigkeit gleichmäßig an (v₁ = {v1}, v₂ = {v2} m/s). In dieser Zeit zeigt die Waage den Wert F an (Normalkraft auf den Schüler) (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k2 vinçle yukarı çıkan beton blok yavaşlayarak duruyor (F = ip gerilmesi, ivme aşağı)
          vars: { p: { values: [1, 2, 3, 4] }, dir: -1, m: pk(400, 500, 600, 800), v1: pk(1.5, 1.5, 1.8, 1), v2: 0, t: pk(3, 2, 3, 2.5), a: "abs(v2 - v1) / t", Fn: "m * a", F: "m * (10 - a)" },
          figure: vFig((F) => F.tavan(50, 170, 14) + F.line(110, 14, 110, 80) + F.nesne("block", 80, 80, 60, 40, "") + F.arrow(160, 120, 160, 70, "ln") + F.text(168, 95, "v", { cls: "mut", halo: true, a: "start" }) + F.text(118, 46, "F", { cls: "b", halo: true, a: "start" })),
          text: X((w) => w("Bir inşaat vinci, {m} kg kütleli bir beton bloğu ipiyle düşey olarak yukarı taşıyor. Blok v₁ = {v1} m/s hızla yukarı çıkarken vinç yavaşlatılıyor ve blok {t} s içinde düzgün yavaşlayarak duruyor (v₂ = {v2}). Bu sürede ipteki gerilme kuvveti F'dir; hava direnci ihmal edilmektedir (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A construction crane carries a {m} kg concrete block vertically upward on its cable. While the block rises at v₁ = {v1} m/s the crane is slowed down, and the block decelerates uniformly to rest within {t} s (v₂ = {v2}). During this time the cable tension is F; air resistance is neglected (g = 10 m/s²). Answer the questions.",
            "Ein Baukran hebt einen Betonblock der Masse {m} kg an seinem Seil senkrecht nach oben. Während der Block mit v₁ = {v1} m/s steigt, wird der Kran abgebremst, und der Block kommt in {t} s gleichmäßig zum Stillstand (v₂ = {v2}). In dieser Zeit beträgt die Seilkraft F; der Luftwiderstand wird vernachlässigt (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k3 karda iple çekilen kızak hızlanıyor; sürtünme kuvveti verilmiş (F = çekme kuvveti, yatay)
          vars: { p: { values: [1, 2, 3, 4] }, dir: 0, m: pk(30, 40, 25, 35), f: pk(30, 48, 20, 42), v1: pk(1, 2, 0.5, 1.5), v2: pk(2.5, 4.8, 3.2, 2.3), t: pk(5, 4, 3, 4), a: "abs(v2 - v1) / t", Fn: "m * a", F: "Fn + f" },
          figure: vFig((F) => F.zemin("kar", 14, 200, 120) + F.nesne("sled", 66, 90, 76, 30, "") + F.arrow(144, 102, 196, 102, "ln") + F.text(170, 90, "F", { cls: "b", halo: true }) + F.arrow(64, 116, 26, 116, "ln") + F.text(45, 104, "f", { cls: "b", halo: true }), (f) => ["f = " + f.$("f") + " N"]),
          text: X((w) => w("Karla kaplı yatay bir yolda bir kızak, yatay bir iple F kuvvetiyle çekiliyor. Kızağın kütlesi {m} kg, kızağa etki eden sürtünme kuvveti f = {f} N'dur. Kızağın hızı {t} s içinde düzgün olarak v₁ = {v1} m/s'den v₂ = {v2} m/s'ye çıkıyor. Aşağıdaki soruları cevaplayınız.",
            "On a horizontal snowy track a sled is pulled by a horizontal rope with a force F. The sled's mass is {m} kg and the friction force on it is f = {f} N. Within {t} s its speed rises uniformly from v₁ = {v1} m/s to v₂ = {v2} m/s. Answer the questions.",
            "Auf einem waagerechten, verschneiten Weg wird ein Schlitten an einem waagerechten Seil mit der Kraft F gezogen. Der Schlitten hat die Masse {m} kg, die Reibungskraft auf ihn beträgt f = {f} N. In {t} s steigt seine Geschwindigkeit gleichmäßig von v₁ = {v1} m/s auf v₂ = {v2} m/s. Beantworte die Fragen.")),
        },
        { // k4 kuyuya makarayla indirilen dolu kova aşağı giderken yavaşlatılıyor (F = ip gerilmesi, ivme yukarı)
          vars: { p: { values: [1, 2, 3, 4] }, dir: 1, m: pk(12, 15, 20, 10), v1: pk(3, 4, 5, 3), v2: 0, t: pk(4, 2, 4, 5), a: "abs(v2 - v1) / t", Fn: "m * a", F: "m * (10 + a)" },
          figure: vFig((F) => F.line(60, 26, 160, 26, "ln thick") + F.makara(110, 40, 12) + F.line(122, 40, 122, 92) + F.line(98, 40, 70, 40) + F.nesne("bucket", 106, 92, 32, 34, "") + F.arrow(166, 74, 166, 124, "ln") + F.text(174, 99, "v", { cls: "mut", halo: true, a: "start" }) + F.text(130, 66, "F", { cls: "b", halo: true, a: "start" })),
          text: X((w) => w("Bir bahçe kuyusunda {m} kg kütleli, su dolu bir kova makaradan geçen bir iple aşağı indiriliyor. Kova v₁ = {v1} m/s hızla aşağı inerken ip tutularak yavaşlatılıyor ve kova {t} s içinde düzgün yavaşlayarak duruyor (v₂ = {v2}). Bu sürede ipteki gerilme kuvveti F'dir; hava direnci ihmal edilmektedir (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "At a garden well a water-filled bucket of mass {m} kg is lowered on a rope running over a pulley. While the bucket moves down at v₁ = {v1} m/s, the rope is held back and the bucket decelerates uniformly to rest within {t} s (v₂ = {v2}). During this time the rope tension is F; air resistance is neglected (g = 10 m/s²). Answer the questions.",
            "An einem Gartenbrunnen wird ein mit Wasser gefüllter Eimer der Masse {m} kg an einem Seil über eine Rolle hinabgelassen. Während der Eimer mit v₁ = {v1} m/s nach unten fährt, wird das Seil gebremst, und der Eimer kommt in {t} s gleichmäßig zum Stillstand (v₂ = {v2}). In dieser Zeit beträgt die Seilkraft F; der Luftwiderstand wird vernachlässigt (g = 10 m/s²). Beantworte die Fragen.")),
        },
        { // k5 kargo dronu aşağı doğru hızlanarak alçalıyor (F = pervanelerin toplam itme kuvveti, ivme aşağı)
          vars: { p: { values: [1, 2, 3, 4] }, dir: -1, m: pk(2, 2.5, 3, 4), v1: pk(0, 1, 0, 0), v2: pk(3.6, 4.6, 4.2, 4.8), t: pk(2, 1.5, 3, 1.5), a: "abs(v2 - v1) / t", Fn: "m * a", F: "m * (10 - a)" },
          figure: vFig((F) => buyut(100, 50, 1.8, F.dron(100, 50, "")) + F.rect(90, 60, 20, 16, "obj", 2) + F.arrow(160, 70, 160, 124, "ln") + F.text(168, 97, "v", { cls: "mut", halo: true, a: "start" }) + F.zemin("plain", 30, 190, 150)),
          text: X((w) => w("Paketiyle birlikte kütlesi {m} kg olan bir kargo dronu teslimat için düşey olarak alçalıyor. Dronun aşağı yönlü hızı {t} s içinde düzgün olarak v₁ = {v1} m/s'den v₂ = {v2} m/s'ye çıkıyor. Bu sürede pervanelerin toplam (yukarı yönlü) itme kuvveti F'dir; hava direnci ihmal edilmektedir (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
            "A cargo drone with its parcel, of total mass {m} kg, descends vertically for a delivery. Within {t} s its downward speed rises uniformly from v₁ = {v1} m/s to v₂ = {v2} m/s. During this time the total (upward) thrust of the propellers is F; air resistance is neglected (g = 10 m/s²). Answer the questions.",
            "Eine Lieferdrohne mit Paket (Gesamtmasse {m} kg) sinkt für eine Zustellung senkrecht ab. In {t} s steigt ihre Geschwindigkeit nach unten gleichmäßig von v₁ = {v1} m/s auf v₂ = {v2} m/s. In dieser Zeit beträgt die gesamte (nach oben gerichtete) Schubkraft der Propeller F; der Luftwiderstand wird vernachlässigt (g = 10 m/s²). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
