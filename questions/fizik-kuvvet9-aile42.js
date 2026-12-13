// FİZİK · kuvvet (sınıf alanı 9 = TYT bankası; Maarif 11, zor) — aile-42 (#72), YAZAR B.
//   düşey doğrultuda net kuvvet + kinematik (kuvvet-dusey-net), kütle–ağırlık ayrımı + sürtünme/kinematik (kuvvet-kutle-agirlik),
//   iki evreli kayarak durma (kuvvet-kayarak-durma). Her kurgu iki ayrı fizik adımı ister; steps ikisini ayrı gösterir.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42.js, YAZAR B bölümü) yeniden hesaplar. g = 10 m/s² (Ay'da 1,6 N/kg).
(function () {
  "use strict";
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;

  // ================= 1) kuvvet-dusey-net (zor): kinematikten ivme → Newton (ya da ters) =================
  {
    const { X, FC } = QB.ORTAK;
    const T = (s, a = "start") => ({ a, halo: true, cls: s });
    QB.add({
      id: "fiz9-kuvvet-dusey-net-kuvvet-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-dusey-net", outcome: "FİZ.11.1.5", beceri: ["KB2.14"], celdiriciIsaret: true,
      unit: "N", decimals: 1,
      scenarios: [
        { // k1 kargo dronu: paket durgun hâlden yukarı hızlanıyor (v, t) → ip gerilmesi
          vars: { m: { values: [1, 1.5, 2, 2.5, 3] }, v: { values: [2, 3, 4, 6] }, t: { values: [2, 3, 4] } },
          where: ["v / t >= 0.5", "v / t <= 3", ex("m * (10 + v / t)", 1)],
          answer: "m * (10 + v / t)", distractors: ["m * 10", "m * v / t", "m * (10 - v / t)", "m * (10 + v * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            s.add(f.ground(10, 330, 188), f.dron(100, 40), f.line(100, 44, 100, 104), f.nesne("parcel", 82, 104, 36, 28, ""),
              f.arrow(146, 132, 146, 76), f.text(186, 60, "m = " + f.n(v.m) + " kg", T()), f.text(186, 86, "v_0 = 0", T()),
              f.text(186, 112, "t = " + f.n(v.t) + " s: v = " + f.n(v.v) + " m/s", T()));
            return s;
          },
          text: X((w) => w("Bir kargo dronu, altına iple astığı {m} kg kütleli paketle birlikte havada durgun hâlde bekliyor. Dron düşey doğrultuda yukarı doğru düzgün hızlanarak {t} s sonra {v} m/s sürate ulaşıyor. Bu hızlanma sırasında ipin pakete uyguladığı kuvvet kaç N'dur? (g = 10 m/s², hava direnci önemsiz)",
            "A cargo drone hovers at rest with a {m} kg parcel hanging below it on a rope. The drone speeds up uniformly vertically upwards and reaches a speed of {v} m/s after {t} s. What force does the rope exert on the parcel during this speeding up, in N? (g = 10 m/s², air resistance negligible)",
            "Eine Lastdrohne schwebt in Ruhe, unter ihr hängt an einem Seil ein Paket der Masse {m} kg. Die Drohne wird senkrecht nach oben gleichmäßig schneller und erreicht nach {t} s die Geschwindigkeit {v} m/s. Welche Kraft übt das Seil während dieser Beschleunigung auf das Paket aus, in N? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (kinematik): Paket durgun hâlden düzgün hızlandığından a = Δv / Δt = {v} / {t} = {=v/t:2} m/s² (yukarı).", "Step 1 (kinematics): the parcel speeds up uniformly from rest, so a = Δv / Δt = {v} / {t} = {=v/t:2} m/s² (upwards).", "Schritt 1 (Kinematik): Das Paket wird aus der Ruhe gleichmäßig schneller, also a = Δv / Δt = {v} / {t} = {=v/t:2} m/s² (nach oben)."),
            w("2. adım (Newton): Pakete yukarı ip kuvveti T, aşağı ağırlık G = {m} · 10 = {=10*m:1} N etki eder; T − G = m·a → T = {=10*m:1} + {m} · {=v/t:2} = {=m*(10+v/t):1} N.", "Step 2 (Newton): the rope force T acts upwards and the weight G = {m} · 10 = {=10*m:1} N downwards; T − G = m·a → T = {=10*m:1} + {m} · {=v/t:2} = {=m*(10+v/t):1} N.", "Schritt 2 (Newton): Nach oben wirkt die Seilkraft T, nach unten die Gewichtskraft G = {m} · 10 = {=10*m:1} N; T − G = m·a → T = {=10*m:1} + {m} · {=v/t:2} = {=m*(10+v/t):1} N.")]),
        },
        { // k2 kuyudan kova: yol ve son sürat verili (v² = 2ah) → ip gerilmesi
          vars: { m: { values: [4, 5, 6, 8, 10] }, h: { values: [2, 4, 5, 8] }, v: { values: [1, 2] } },
          where: [ex("m * (10 + v * v / (2 * h))", 1)],
          answer: "m * (10 + v * v / (2 * h))", distractors: ["m * 10", "m * v * v / (2 * h)", "m * (10 + v * v / h)", "m * (10 - v * v / (2 * h))"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yb0 = 160, yf = yb0 - 10 * v.h;
            s.add(f.rect(30, 70, 10, 124, "obj"), f.rect(190, 70, 10, 124, "obj"), f.rect(40, 166, 150, 28, "liq"), f.ground(4, 30, 70), f.ground(200, 336, 70),
              f.line(20, 70, 20, 18), f.line(210, 70, 210, 18), f.line(14, 18, 216, 18, "ln thick"), f.line(150, 18, 150, 22), f.makara(150, 32, 10),
              f.line(140, 32, 140, yb0 - 26), f.nesne("bucket", 126, yb0 - 26, 28, 26, ""), f.kisi(262, 70, 48, -1), f.line(160, 32, 245, 37),
              f.dashed(110, yf, 172, yf), f.dimV(62, yf, yb0, "h = " + f.n(v.h) + " m", false, true),
              f.text(212, 100, "m = " + f.n(v.m) + " kg", T()), f.text(212, 124, "v_0 = 0", T()), f.text(212, 148, FC(f, "üstte: v = ", "top: v = ", "oben: v = ") + f.n(v.v) + " m/s", T()));
            return s;
          },
          text: X((w) => w("Su dolu kütlesi {m} kg olan bir kova, kuyunun dibinde durgun hâldeyken makaradan geçen bir iple düşey doğrultuda yukarı çekiliyor. Kova düzgün hızlanarak {h} m yükseldiğinde sürati {v} m/s oluyor. Bu sırada ipin kovaya uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "A bucket full of water, of total mass {m} kg, is at rest at the bottom of a well and is pulled vertically upwards with a rope over a pulley. The bucket speeds up uniformly and has a speed of {v} m/s when it has risen {h} m. What force does the rope exert on the bucket meanwhile, in N? (g = 10 m/s²)",
            "Ein mit Wasser gefüllter Eimer der Gesamtmasse {m} kg ruht am Grund eines Brunnens und wird mit einem Seil über eine Rolle senkrecht nach oben gezogen. Der Eimer wird gleichmäßig schneller und hat nach {h} m Aufstieg die Geschwindigkeit {v} m/s. Welche Kraft übt das Seil dabei auf den Eimer aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (kinematik): Durgun hâlden düzgün hızlanmada v² = 2·a·h → a = v² / (2·h) = {=v*v} / (2 · {h}) = {=v*v/(2*h):3} m/s² (yukarı).", "Step 1 (kinematics): for uniform speeding up from rest v² = 2·a·h → a = v² / (2·h) = {=v*v} / (2 · {h}) = {=v*v/(2*h):3} m/s² (upwards).", "Schritt 1 (Kinematik): Bei gleichmäßiger Beschleunigung aus der Ruhe gilt v² = 2·a·h → a = v² / (2·h) = {=v*v} / (2 · {h}) = {=v*v/(2*h):3} m/s² (nach oben)."),
            w("2. adım (Newton): T − m·g = m·a → T = {m} · (10 + {=v*v/(2*h):3}) = {=m*(10+v*v/(2*h)):1} N.", "Step 2 (Newton): T − m·g = m·a → T = {m} · (10 + {=v*v/(2*h):3}) = {=m*(10+v*v/(2*h)):1} N.", "Schritt 2 (Newton): T − m·g = m·a → T = {m} · (10 + {=v*v/(2*h):3}) = {=m*(10+v*v/(2*h)):1} N.")]),
        },
        { // k3 maden kafesi AŞAĞI inerken yavaşlayıp duruyor: ivme yukarı → kablo gerilmesi
          decimals: 0,
          vars: { m: { values: [1500, 2000, 2500, 3000] }, v: { values: [4, 5, 6, 8] }, t: { values: [2, 4, 5] } },
          where: ["v / t >= 0.8", "v / t <= 3", ex("m * (10 + v / t)", 0)],
          answer: "m * (10 + v / t)", distractors: ["m * 10", "m * (10 - v / t)", "m * v / t", "m * (10 + t / v)"],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            s.add(f.tavan(80, 200, 12), f.duvar(90, 22, 196, -1), f.duvar(190, 22, 196, 1), f.line(140, 12, 140, 92),
              f.rect(110, 92, 60, 54, "obj", 3), f.line(140, 98, 140, 140, "thin"), f.text(140, 162, "m = " + f.n(v.m) + " kg", T("", "middle")),
              f.arrow(216, 92, 216, 142), f.text(226, 117, "v = " + f.n(v.v) + " m/s", T()), f.text(206, 172, "t = " + f.n(v.t) + " s: v = 0", T()));
            return s;
          },
          text: X((w) => w("Bir madende, madencilerle birlikte kütlesi {m} kg olan kafes, kuyuda düşey doğrultuda aşağı doğru {v} m/s süratle inerken düzgün yavaşlayarak {t} s'de duruyor. Yavaşlama sırasında kablonun kafese uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "In a mine, the cage, of mass {m} kg together with the miners, is moving vertically down the shaft at {v} m/s and slows down uniformly, stopping in {t} s. What force does the cable exert on the cage while it slows down, in N? (g = 10 m/s²)",
            "In einem Bergwerk fährt der Förderkorb, mit den Bergleuten {m} kg schwer, mit {v} m/s senkrecht im Schacht nach unten und bremst gleichmäßig ab, bis er nach {t} s steht. Welche Kraft übt das Seil während des Abbremsens auf den Korb aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (ivmenin yönü): Kafes aşağı inerken yavaşladığından ivme harekete zıt, yani YUKARI yönlüdür: a = {v} / {t} = {=v/t:2} m/s².", "Step 1 (direction of the acceleration): the cage moves down but slows down, so the acceleration is opposite to the motion, i.e. UPWARDS: a = {v} / {t} = {=v/t:2} m/s².", "Schritt 1 (Richtung der Beschleunigung): Der Korb fährt nach unten, wird aber langsamer; die Beschleunigung ist der Bewegung entgegengesetzt, also nach OBEN: a = {v} / {t} = {=v/t:2} m/s²."),
            w("2. adım (Newton): T − m·g = m·a → T = {m} · (10 + {=v/t:2}) = {=m*(10+v/t):0} N; kablo ağırlıktan ({=10*m:0} N) daha büyük kuvvet uygular.", "Step 2 (Newton): T − m·g = m·a → T = {m} · (10 + {=v/t:2}) = {=m*(10+v/t):0} N; the cable pulls with more than the weight ({=10*m:0} N).", "Schritt 2 (Newton): T − m·g = m·a → T = {m} · (10 + {=v/t:2}) = {=m*(10+v/t):0} N; das Seil zieht stärker als die Gewichtskraft ({=10*m:0} N).")]),
        },
        { // k4 TERS: vinç kancasındaki dinamometre okuması → ivme → t sürede yükselme
          unit: "m", decimals: 2,
          vars: { m: { values: [20, 25, 40, 50] }, a: { values: [0.5, 1, 2] }, t: { values: [2, 3, 4] }, F: "m * (10 + a)" },
          where: ["a * t * t / 2 <= 9", ex("a * t * t / 2", 2)],
          answer: "(F / m - 10) * t * t / 2", distractors: ["F * t * t / (2 * m)", "(F / m - 10) * t * t", "(F / m + 10) * t * t / 2", "(F / m - 10) * t / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            s.add(f.line(90, 10, 210, 10, "ln thick"), f.dinamometre(150, 10, "F = " + f.n(v.F) + " N"), f.nesne("parcel", 128, 84, 44, 34, ""),
              f.text(150, 132, "m = " + f.n(v.m) + " kg", T("", "middle")), f.arrow(100, 124, 100, 74), f.ground(10, 330, 188),
              f.text(190, 160, "v_0 = 0;  t = " + f.n(v.t) + " s", T()));
            return s;
          },
          text: X((w) => w("Bir depoda {m} kg kütleli bir koli, vinç kancasına takılı bir dinamometreye asılmıştır. Koli durgun hâldeyken vinç onu düşey yukarı doğru çekmeye başlıyor; hareket boyunca dinamometre sabit {F} N değerini gösteriyor. Koli {t} s'de kaç m yükselir? (g = 10 m/s²)",
            "In a warehouse a box of mass {m} kg hangs from a spring balance attached to a crane hook. Starting from rest, the crane pulls it vertically upwards; throughout the motion the spring balance shows a constant {F} N. How many metres does the box rise in {t} s? (g = 10 m/s²)",
            "In einem Lager hängt ein Karton der Masse {m} kg an einem Kraftmesser am Kranhaken. Aus der Ruhe zieht der Kran ihn senkrecht nach oben; während der Bewegung zeigt der Kraftmesser konstant {F} N. Wie viele Meter steigt der Karton in {t} s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (Newton): Dinamometre ipteki kuvveti gösterir: F − m·g = m·a → a = {F} / {m} − 10 = {=F/m-10:2} m/s² (yukarı).", "Step 1 (Newton): the spring balance shows the rope force: F − m·g = m·a → a = {F} / {m} − 10 = {=F/m-10:2} m/s² (upwards).", "Schritt 1 (Newton): Der Kraftmesser zeigt die Seilkraft: F − m·g = m·a → a = {F} / {m} − 10 = {=F/m-10:2} m/s² (nach oben)."),
            w("2. adım (kinematik): Durgun hâlden h = a·t² / 2 = {=F/m-10:2} · {=t*t} / 2 = {=(F/m-10)*t*t/2:2} m.", "Step 2 (kinematics): from rest h = a·t² / 2 = {=F/m-10:2} · {=t*t} / 2 = {=(F/m-10)*t*t/2:2} m.", "Schritt 2 (Kinematik): Aus der Ruhe h = a·t² / 2 = {=F/m-10:2} · {=t*t} / 2 = {=(F/m-10)*t*t/2:2} m.")]),
        },
        { // k5 TERS: halat gerilmesi ağırlıktan küçük, kova aşağı hızlanıyor → h sonra sürat
          unit: "m/s", decimals: 1,
          vars: { m: { values: [200, 300, 400, 500] }, a: { values: [1, 2, 2.5] }, v: { values: [2, 3, 4, 5] }, h: "v * v / (2 * a)", T: "m * (10 - a)" },
          where: ["v * v / (2 * a) <= 12", ex("v * v / (2 * a)", 1)],
          answer: "sqrt(2 * (10 - T / m) * h)", distractors: ["sqrt(2 * 10 * h)", "sqrt(2 * T * h / m)", "sqrt((10 - T / m) * h)", "2 * (10 - T / m) * h"],
          figure: (v, f) => {
            const s = f.svg(340, 200), yb0 = 72, yf = yb0 + 9 * v.h;
            s.add(f.ground(10, 330, 188), f.kule(46, 16, 188), f.line(30, 22, 262, 22, "ln thick"), f.line(220, 22, 220, 44), f.nesne("bucket", 206, 44, 28, 28, ""),
              f.text(200, 46, "T = " + f.n(v.T) + " N", T("", "end")), f.text(200, 70, "m = " + f.n(v.m) + " kg", T("", "end")), f.text(238, 56, "v_0 = 0", T()),
              f.dashed(196, yf, 244, yf), f.dimV(258, yb0, yf, "h = " + f.n(v.h) + " m", false, true));
            return s;
          },
          text: X((w) => w("Bir inşaatta kule vinç, {m} kg kütleli beton kovasını havada durgun hâldeyken düşey doğrultuda aşağı indirmeye başlıyor. İniş boyunca halatın kovaya uyguladığı kuvvet sabit ve {T} N'dur. Kova {h} m indiğinde sürati kaç m/s olur? (g = 10 m/s², hava direnci önemsiz)",
            "On a building site a tower crane starts lowering a {m} kg concrete bucket vertically from rest in mid-air. During the descent the cable exerts a constant force of {T} N on the bucket. What is the bucket's speed after it has descended {h} m, in m/s? (g = 10 m/s², air resistance negligible)",
            "Auf einer Baustelle beginnt ein Turmdrehkran, einen Betonkübel der Masse {m} kg aus der Ruhe in der Luft senkrecht abzusenken. Während des Absenkens übt das Seil eine konstante Kraft von {T} N auf den Kübel aus. Wie groß ist die Geschwindigkeit des Kübels, nachdem er {h} m abgesenkt wurde, in m/s? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (Newton): Ağırlık G = {m} · 10 = {=10*m} N halat kuvvetinden büyük; net kuvvet aşağı: G − T = m·a → a = ({=10*m} − {T}) / {m} = {=10-T/m:2} m/s² (aşağı).", "Step 1 (Newton): the weight G = {m} · 10 = {=10*m} N is larger than the cable force; the net force is downwards: G − T = m·a → a = ({=10*m} − {T}) / {m} = {=10-T/m:2} m/s² (downwards).", "Schritt 1 (Newton): Die Gewichtskraft G = {m} · 10 = {=10*m} N ist größer als die Seilkraft; die Nettokraft zeigt nach unten: G − T = m·a → a = ({=10*m} − {T}) / {m} = {=10-T/m:2} m/s² (nach unten)."),
            w("2. adım (kinematik): Durgun hâlden v² = 2·a·h = 2 · {=10-T/m:2} · {h} = {=2*(10-T/m)*h:2} → v = {=sqrt(2*(10-T/m)*h):1} m/s.", "Step 2 (kinematics): from rest v² = 2·a·h = 2 · {=10-T/m:2} · {h} = {=2*(10-T/m)*h:2} → v = {=sqrt(2*(10-T/m)*h):1} m/s.", "Schritt 2 (Kinematik): Aus der Ruhe v² = 2·a·h = 2 · {=10-T/m:2} · {h} = {=2*(10-T/m)*h:2} → v = {=sqrt(2*(10-T/m)*h):1} m/s.")]),
        },
      ],
    });
  }

  // ================= 2) kuvvet-kutle-agirlik (zor): ağırlıktan kütle → Newton (sürtünme / kinematik / düşey) =================
  {
    const { X, FC } = QB.ORTAK;
    const H = (a = "start") => ({ a, halo: true });
    QB.add({
      id: "fiz9-kuvvet-kutle-agirlik-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-kutle-agirlik", outcome: "FİZ.11.1.4", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "m/s²", decimals: 1,
      scenarios: [
        { // k1 Ay'da tartılan numune kutusu Dünya'da sürtünmeli zeminde çekiliyor → ivme
          vars: { m: { values: [5, 10, 15, 20] }, GA: "1.6 * m", mu: { values: [0.1, 0.2, 0.3] }, F: { values: [30, 40, 50, 60, 80] } },
          where: ["(F - mu * 10 * m) / m >= 0.5", "(F - mu * 10 * m) / m <= 8", ex("(F - mu * 10 * m) / m", 1)],
          answer: "(F - mu * 10 * GA / 1.6) / (GA / 1.6)", distractors: ["(F - mu * GA) / (GA / 1.6)", "F / (GA / 1.6)", "(F - mu * 10 * GA / 1.6) / (GA / 10)", "(F + mu * 10 * GA / 1.6) / (GA / 1.6)"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.text(70, 14, FC(f, "Ay", "Moon", "Mond"), { cls: "mut" }), f.line(30, 26, 110, 26, "ln thick"), f.dinamometre(70, 26, "G = " + f.n(v.GA) + " N", { sol: false }),
              f.nesne("crate", 56, 100, 28, 24, ""), f.line(160, 10, 160, 180, "thin"),
              f.text(250, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut" }), f.zemin("beton", 176, 334, 130), f.nesne("crate", 206, 102, 34, 28, ""),
              f.arrow(240, 116, 296, 116), f.text(298, 100, "F = " + f.n(v.F) + " N", H("end")), f.text(256, 166, "μ = " + f.n(v.mu), H("middle")));
            return s;
          },
          text: X((w) => w("Ay'da bir dinamometreyle tartılan kaya numunesi kutusunun ağırlığı {GA} N ölçülüyor. Kutu Dünya'ya getiriliyor ve yatay beton bir zeminde {F} N'luk yatay bir kuvvetle çekiliyor. Kutu ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre kutunun ivmesi kaç m/s²'dir? (Ay'da g = 1,6 N/kg, Dünya'da g = 10 N/kg)",
            "A box of rock samples is weighed with a spring balance on the Moon; its weight is {GA} N. The box is brought to Earth and pulled across a level concrete floor with a horizontal force of {F} N. The coefficient of kinetic friction between box and floor is {mu}. What is the box's acceleration, in m/s²? (On the Moon g = 1.6 N/kg, on Earth g = 10 N/kg)",
            "Eine Kiste mit Gesteinsproben wird auf dem Mond mit einem Kraftmesser gewogen; ihre Gewichtskraft beträgt {GA} N. Die Kiste wird zur Erde gebracht und auf einem waagerechten Betonboden mit einer waagerechten Kraft von {F} N gezogen. Die Gleitreibungszahl zwischen Kiste und Boden ist {mu}. Wie groß ist die Beschleunigung der Kiste, in m/s²? (Auf dem Mond g = 1,6 N/kg, auf der Erde g = 10 N/kg)")),
          steps: X((w) => [
            w("1. adım (kütle): Kütle her yerde aynıdır: m = G<sub>Ay</sub> / g<sub>Ay</sub> = {GA} / 1,6 = {=GA/1.6:1} kg.", "Step 1 (mass): mass is the same everywhere: m = G<sub>Moon</sub> / g<sub>Moon</sub> = {GA} / 1.6 = {=GA/1.6:1} kg.", "Schritt 1 (Masse): Die Masse ist überall gleich: m = G<sub>Mond</sub> / g<sub>Mond</sub> = {GA} / 1,6 = {=GA/1.6:1} kg."),
            w("2. adım (Newton, Dünya'da): Sürtünme f = μ·m·g = {mu} · {=GA/1.6:1} · 10 = {=mu*10*GA/1.6:1} N; a = (F − f) / m = ({F} − {=mu*10*GA/1.6:1}) / {=GA/1.6:1} = {=(F-mu*10*GA/1.6)/(GA/1.6):1} m/s².", "Step 2 (Newton, on Earth): friction f = μ·m·g = {mu} · {=GA/1.6:1} · 10 = {=mu*10*GA/1.6:1} N; a = (F − f) / m = ({F} − {=mu*10*GA/1.6:1}) / {=GA/1.6:1} = {=(F-mu*10*GA/1.6)/(GA/1.6):1} m/s².", "Schritt 2 (Newton, auf der Erde): Reibung f = μ·m·g = {mu} · {=GA/1.6:1} · 10 = {=mu*10*GA/1.6:1} N; a = (F − f) / m = ({F} − {=mu*10*GA/1.6:1}) / {=GA/1.6:1} = {=(F-mu*10*GA/1.6)/(GA/1.6):1} m/s².")]),
        },
        { // k2 Dünya'da tartılan konteyner Ay yüzeyinde SABİT hızla sürükleniyor → gereken kuvvet (Ay'ın g'si)
          unit: "N", decimals: 1,
          vars: { G: { values: [400, 600, 800, 1000] }, mu: { values: [0.2, 0.3, 0.4, 0.5] } },
          answer: "mu * (G / 10) * 1.6", distractors: ["mu * G", "G / 10 * 1.6", "mu * G / 1.6", "mu * G / 10"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 132;
            s.add(f.zemin("plain", 10, 330, yz), f.nesne("crate", 60, yz - 36, 50, 36, ""), f.line(110, yz - 18, 216, yz - 36), f.kisi(236, yz, 56, -1),
              f.text(12, 16, FC(f, "Ay yüzeyi: g = 1,6 N/kg", "Moon's surface: g = 1.6 N/kg", "Mondoberfläche: g = 1,6 N/kg"), H()),
              f.text(12, 40, FC(f, "Dünya'daki ağırlık: ", "weight on Earth: ", "Gewichtskraft auf der Erde: ") + f.n(v.G) + " N", H()),
              f.text(85, yz + 24, "μ = " + f.n(v.mu), H("middle")), f.text(300, 60, FC(f, "sabit hız", "constant velocity", "konstante Geschw."), H("end")));
            return s;
          },
          text: X((w) => w("Dünya'da tartıldığında ağırlığı {G} N gelen bir numune konteyneri, Ay yüzeyinde bir astronot tarafından iple yatay olarak sürükleniyor. Konteyner ile Ay toprağı arasındaki kinetik sürtünme katsayısı {mu} ise konteyneri sabit hızla sürüklemek için ipin uygulaması gereken yatay kuvvet kaç N'dur? (Dünya'da g = 10 N/kg, Ay'da g = 1,6 N/kg)",
            "A sample container that weighs {G} N on Earth is dragged horizontally with a rope by an astronaut across the Moon's surface. The coefficient of kinetic friction between the container and the lunar soil is {mu}. What horizontal force must the rope exert to drag the container at constant velocity, in N? (On Earth g = 10 N/kg, on the Moon g = 1.6 N/kg)",
            "Ein Probenbehälter, der auf der Erde {G} N wiegt, wird von einer Astronautin mit einem Seil waagerecht über die Mondoberfläche gezogen. Die Gleitreibungszahl zwischen Behälter und Mondboden ist {mu}. Welche waagerechte Kraft muss das Seil ausüben, damit der Behälter mit konstanter Geschwindigkeit gleitet, in N? (Auf der Erde g = 10 N/kg, auf dem Mond g = 1,6 N/kg)")),
          steps: X((w) => [
            w("1. adım (kütle ve Ay'daki ağırlık): m = {G} / 10 = {=G/10} kg; Ay'da ağırlık (ve zeminin tepkisi) N = m·g<sub>Ay</sub> = {=G/10} · 1,6 = {=G/10*1.6:1} N.", "Step 1 (mass and weight on the Moon): m = {G} / 10 = {=G/10} kg; on the Moon the weight (and the normal force) is N = m·g<sub>Moon</sub> = {=G/10} · 1.6 = {=G/10*1.6:1} N.", "Schritt 1 (Masse und Gewichtskraft auf dem Mond): m = {G} / 10 = {=G/10} kg; auf dem Mond ist die Gewichtskraft (und die Normalkraft) N = m·g<sub>Mond</sub> = {=G/10} · 1,6 = {=G/10*1.6:1} N."),
            w("2. adım (denge): Sabit hızda net kuvvet sıfırdır, ipin kuvveti sürtünmeye eşittir: F = μ·N = {mu} · {=G/10*1.6:1} = {=mu*G/10*1.6:1} N (Dünya'daki ağırlıkla hesaplamak yanlıştır).", "Step 2 (equilibrium): at constant velocity the net force is zero, so the rope force equals the friction: F = μ·N = {mu} · {=G/10*1.6:1} = {=mu*G/10*1.6:1} N (using the Earth weight is wrong).", "Schritt 2 (Gleichgewicht): Bei konstanter Geschwindigkeit ist die Nettokraft null, die Seilkraft gleicht die Reibung aus: F = μ·N = {mu} · {=G/10*1.6:1} = {=mu*G/10*1.6:1} N (mit der Erd-Gewichtskraft zu rechnen ist falsch).")]),
        },
        { // k3 uzay istasyonu (ağırlıksız): itme kuvveti + kazanılan sürat → kütle → Dünya'daki ağırlık
          unit: "N", decimals: 0,
          vars: { F: { values: [10, 20, 30, 40] }, t: { values: [1, 2, 3] }, v: { values: [0.5, 1, 1.5, 2] } },
          where: ["F * t / v >= 5", "F * t / v <= 120", ex("10 * F * t / v", 0)],
          answer: "10 * F * t / v", distractors: ["F * t / v", "10 * F * v / t", "10 * F", "10 * F / (v * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(8, 8, 324, 154, "thin", 10), f.kisi(90, 130, 56, 1), f.nesne("crate", 112, 78, 40, 36, ""), f.arrow(158, 96, 212, 96),
              f.text(214, 80, "F = " + f.n(v.F) + " N", H("start")), f.text(214, 112, "t = " + f.n(v.t) + " s", H("start")),
              f.text(20, 24, FC(f, "uzay istasyonu (ağırlıksız ortam)", "space station (weightless)", "Raumstation (schwerelos)"), H()),
              f.text(20, 148, FC(f, "başta durgun; sonra v = ", "at rest at first; then v = ", "anfangs in Ruhe; dann v = ") + f.n(v.v) + " m/s", H()));
            return s;
          },
          text: X((w) => w("Uluslararası Uzay İstasyonunda, istasyona göre durgun duran bir ekipman kutusunu bir astronot {t} s boyunca {F} N'luk sabit bir kuvvetle itiyor ve kutu {v} m/s sürat kazanıyor. Bu kutu Dünya'da tartılsaydı ağırlığı kaç N gelirdi? (Dünya'da g = 10 N/kg)",
            "On the International Space Station an astronaut pushes an equipment box, initially at rest relative to the station, with a constant force of {F} N for {t} s, and the box gains a speed of {v} m/s. What would the box weigh on Earth, in N? (On Earth g = 10 N/kg)",
            "Auf der Internationalen Raumstation schiebt eine Astronautin eine relativ zur Station ruhende Ausrüstungskiste {t} s lang mit einer konstanten Kraft von {F} N, und die Kiste erreicht {v} m/s. Wie groß wäre die Gewichtskraft der Kiste auf der Erde, in N? (Auf der Erde g = 10 N/kg)")),
          steps: X((w) => [
            w("1. adım (ivme ve kütle): Ağırlıksız ortamda da kütle vardır. a = Δv / Δt = {v} / {t} = {=v/t:3} m/s²; m = F / a = {F} / {=v/t:3} = {=F*t/v:1} kg.", "Step 1 (acceleration and mass): mass exists even in weightlessness. a = Δv / Δt = {v} / {t} = {=v/t:3} m/s²; m = F / a = {F} / {=v/t:3} = {=F*t/v:1} kg.", "Schritt 1 (Beschleunigung und Masse): Auch in der Schwerelosigkeit hat die Kiste Masse. a = Δv / Δt = {v} / {t} = {=v/t:3} m/s²; m = F / a = {F} / {=v/t:3} = {=F*t/v:1} kg."),
            w("2. adım (ağırlık): Dünya'da G = m·g = {=F*t/v:1} · 10 = {=10*F*t/v:0} N.", "Step 2 (weight): on Earth G = m·g = {=F*t/v:1} · 10 = {=10*F*t/v:0} N.", "Schritt 2 (Gewichtskraft): Auf der Erde G = m·g = {=F*t/v:1} · 10 = {=10*F*t/v:0} N.")]),
        },
        { // k4 sabit hız kuvvetinden (sürtünme = μ·G) kütle → büyük kuvvetle t s sonra sürat
          unit: "m/s", decimals: 1,
          vars: { mu: { values: [0.2, 0.25, 0.4] }, m: { values: [20, 30, 40, 50] }, F0: "mu * 10 * m", dF: { values: [20, 30, 40, 60] }, F1: "F0 + dF", t: { values: [2, 3, 4] } },
          where: [ex("F0", 0), "dF / m >= 0.5", "dF * t / m <= 8", ex("dF * t / m", 1)],
          answer: "(F1 - F0) / (F0 / (mu * 10)) * t", distractors: ["F1 / (F0 / (mu * 10)) * t", "(F1 - F0) / (F0 / (mu * 10)) / t", "(F1 - F0) / (F0 / (mu * 10)) * t / 2", "(F1 + F0) / (F0 / (mu * 10)) * t"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yz = 116;
            s.add(f.zemin("parke", 10, 330, yz), f.nesne("wardrobe", 120, yz - 70, 46, 70, ""), f.arrow(168, yz - 36, 226, yz - 36),
              f.text(232, yz - 36, "F_1 = " + f.n(v.F1) + " N", H()), f.text(143, yz + 32, "μ = " + f.n(v.mu), H("middle")),
              f.text(12, 16, FC(f, "sabit hız için: F_0 = ", "for constant velocity: F_0 = ", "für konstante Geschw.: F_0 = ") + f.n(v.F0) + " N", H()),
              f.text(12, 40, FC(f, "durgundan, t = ", "from rest, t = ", "aus der Ruhe, t = ") + f.n(v.t) + " s", H()));
            return s;
          },
          text: X((w) => w("Parke zeminde duran tekerleksiz bir dolabı sabit hızla itmek için {F0} N'luk yatay kuvvet gerekiyor; dolap ile zemin arasındaki kinetik sürtünme katsayısı {mu} değerindedir. Dolap durgun hâldeyken {F1} N'luk yatay bir kuvvetle itilmeye başlanırsa {t} s sonra sürati kaç m/s olur? (g = 10 m/s²; statik sürtünme aşılmış kabul edilir)",
            "A horizontal force of {F0} N is needed to push a wardrobe without wheels across a parquet floor at constant velocity; the coefficient of kinetic friction between wardrobe and floor is {mu}. If the wardrobe, at rest, is pushed with a horizontal force of {F1} N, what is its speed after {t} s, in m/s? (g = 10 m/s²; static friction is assumed to be overcome)",
            "Um einen Schrank ohne Rollen mit konstanter Geschwindigkeit über Parkett zu schieben, ist eine waagerechte Kraft von {F0} N nötig; die Gleitreibungszahl zwischen Schrank und Boden ist {mu}. Wird der ruhende Schrank mit einer waagerechten Kraft von {F1} N geschoben: Wie schnell ist er nach {t} s, in m/s? (g = 10 m/s²; die Haftreibung gilt als überwunden)")),
          steps: X((w) => [
            w("1. adım (ağırlık ve kütle): Sabit hızda itme kuvveti sürtünmeye eşittir: F<sub>0</sub> = μ·G → G = {F0} / {mu} = {=F0/mu:0} N, m = G / g = {=F0/(mu*10):0} kg.", "Step 1 (weight and mass): at constant velocity the push equals the friction: F<sub>0</sub> = μ·G → G = {F0} / {mu} = {=F0/mu:0} N, m = G / g = {=F0/(mu*10):0} kg.", "Schritt 1 (Gewichtskraft und Masse): Bei konstanter Geschwindigkeit ist die Schubkraft gleich der Reibung: F<sub>0</sub> = μ·G → G = {F0} / {mu} = {=F0/mu:0} N, m = G / g = {=F0/(mu*10):0} kg."),
            w("2. adım (Newton + kinematik): a = (F<sub>1</sub> − F<sub>0</sub>) / m = ({F1} − {F0}) / {=F0/(mu*10):0} = {=(F1-F0)/(F0/(mu*10)):2} m/s²; v = a·t = {=(F1-F0)/(F0/(mu*10))*t:1} m/s.", "Step 2 (Newton + kinematics): a = (F<sub>1</sub> − F<sub>0</sub>) / m = ({F1} − {F0}) / {=F0/(mu*10):0} = {=(F1-F0)/(F0/(mu*10)):2} m/s²; v = a·t = {=(F1-F0)/(F0/(mu*10))*t:1} m/s.", "Schritt 2 (Newton + Kinematik): a = (F<sub>1</sub> − F<sub>0</sub>) / m = ({F1} − {F0}) / {=F0/(mu*10):0} = {=(F1-F0)/(F0/(mu*10)):2} m/s²; v = a·t = {=(F1-F0)/(F0/(mu*10))*t:1} m/s.")]),
        },
        { // k5 Ay'da tartılan kaya Dünya'da düşey iple yukarı hızlandırılıyor → ip kuvveti
          unit: "N", decimals: 1,
          vars: { m: { values: [2, 3, 5, 8] }, GA: "1.6 * m", a: { values: [1, 2, 3] } },
          answer: "GA / 1.6 * (10 + a)", distractors: ["GA / 1.6 * 10", "GA + GA / 1.6 * a", "GA / 1.6 * a", "GA / 10 * (10 + a)"],
          figure: (v, f) => {
            const s = f.svg(340, 190);
            s.add(f.text(70, 14, FC(f, "Ay", "Moon", "Mond"), { cls: "mut" }), f.line(30, 26, 110, 26, "ln thick"), f.dinamometre(70, 26, "G = " + f.n(v.GA) + " N"),
              f.nesne("rock", 54, 100, 32, 24, ""), f.line(160, 10, 160, 180, "thin"),
              f.text(250, 14, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut" }), f.line(206, 26, 286, 26, "ln thick"), f.line(246, 26, 246, 96),
              f.nesne("rock", 230, 96, 32, 24, ""), f.arrow(296, 132, 296, 84), f.text(290, 150, "a = " + f.n(v.a) + " m/s²", H("end")), f.ground(176, 334, 176));
            return s;
          },
          text: X((w) => w("Ay'da bir dinamometreye asılan kaya parçası dengede iken dinamometre {GA} N gösteriyor. Kaya Dünya'ya getiriliyor ve bir ipe asılarak düşey doğrultuda yukarı doğru {a} m/s² büyüklüğünde ivmeyle çekiliyor. Bu sırada ipin kayaya uyguladığı kuvvet kaç N'dur? (Ay'da g = 1,6 N/kg, Dünya'da g = 10 N/kg)",
            "A piece of rock hangs at rest from a spring balance on the Moon, and the balance reads {GA} N. The rock is brought to Earth, hung on a rope and pulled vertically upwards with an acceleration of {a} m/s². What force does the rope exert on the rock meanwhile, in N? (On the Moon g = 1.6 N/kg, on Earth g = 10 N/kg)",
            "Ein Gesteinsbrocken hängt auf dem Mond in Ruhe an einem Kraftmesser, der {GA} N anzeigt. Der Brocken wird zur Erde gebracht, an ein Seil gehängt und mit der Beschleunigung {a} m/s² senkrecht nach oben gezogen. Welche Kraft übt das Seil dabei auf den Brocken aus, in N? (Auf dem Mond g = 1,6 N/kg, auf der Erde g = 10 N/kg)")),
          steps: X((w) => [
            w("1. adım (kütle): Dengede dinamometre Ay'daki ağırlığı gösterir: m = {GA} / 1,6 = {=GA/1.6:1} kg (kütle Dünya'da da aynıdır).", "Step 1 (mass): at rest the balance shows the weight on the Moon: m = {GA} / 1.6 = {=GA/1.6:1} kg (the mass is the same on Earth).", "Schritt 1 (Masse): In Ruhe zeigt der Kraftmesser die Gewichtskraft auf dem Mond: m = {GA} / 1,6 = {=GA/1.6:1} kg (die Masse ist auf der Erde dieselbe)."),
            w("2. adım (Newton, Dünya'da): T − m·g = m·a → T = {=GA/1.6:1} · (10 + {a}) = {=GA/1.6*(10+a):1} N.", "Step 2 (Newton, on Earth): T − m·g = m·a → T = {=GA/1.6:1} · (10 + {a}) = {=GA/1.6*(10+a):1} N.", "Schritt 2 (Newton, auf der Erde): T − m·g = m·a → T = {=GA/1.6:1} · (10 + {a}) = {=GA/1.6*(10+a):1} N.")]),
        },
      ],
    });
  }

  // ================= 3) kuvvet-kayarak-durma (zor): iki evre / iki deneme =================
  {
    const { X, FC } = QB.ORTAK;
    const H = (a = "start") => ({ a, halo: true });
    QB.add({
      id: "fiz9-kuvvet-kayarak-durma-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-kayarak-durma", outcome: "FİZ.11.1.6", beceri: ["KB2.7"], celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1 hokey diski: buz bölgesi (μ1, d1) → karlı bölge (μ2): karda kaç m?
          vars: { v0: { values: [6, 8, 10] }, mu1: { values: [0.05, 0.1] }, d1: { values: [5, 10, 15, 20] }, mu2: { values: [0.2, 0.25, 0.4, 0.5] } },
          where: ["v0 * v0 - 2 * mu1 * 10 * d1 >= 4", ex("(v0 * v0 - 2 * mu1 * 10 * d1) / (2 * mu2 * 10)", 1)],
          answer: "(v0 * v0 - 2 * mu1 * 10 * d1) / (2 * mu2 * 10)",
          distractors: ["v0 * v0 / (2 * mu2 * 10)", "(v0 * v0 - 2 * mu1 * 10 * d1) / (mu2 * 10)", "(v0 * v0 - 2 * mu1 * 10 * d1) / (2 * mu2 * 10) + d1", "(v0 * v0 - 2 * mu1 * 10 * d1) / (2 * mu1 * 10)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yz = 104, xb = 40 + 8 * v.d1;
            s.add(f.zemin("buz", 10, xb, yz), f.zemin("kar", xb, 334, yz), f.nesne("puck", 20, yz - 14, 26, 14, ""), f.arrow(50, yz - 26, 88, yz - 26),
              f.text(92, yz - 26, "v_0 = " + f.n(v.v0) + " m/s", H()), f.dimH(33, xb, yz + 30, "d_1 = " + f.n(v.d1) + " m", true, true),
              f.text((10 + xb) / 2, 20, FC(f, "buz: μ_1 = ", "ice: μ_1 = ", "Eis: μ_1 = ") + f.n(v.mu1), H("middle")),
              f.text((xb + 334) / 2, 52, FC(f, "kar: μ_2 = ", "snow: μ_2 = ", "Schnee: μ_2 = ") + f.n(v.mu2), H("middle")));
            return s;
          },
          text: X((w) => w("Bir hokey diski, buz pistinde {v0} m/s süratle kaymaya bırakılıyor. Disk önce kinetik sürtünme katsayısı {mu1} olan buz üzerinde {d1} m yol alıyor, ardından kinetik sürtünme katsayısı {mu2} olan karla kaplı bölgeye geçiyor. Disk karlı bölgede kaç m daha kayarak durur? (g = 10 m/s²; diske sürtünmeden başka yatay kuvvet etki etmiyor)",
            "A hockey puck is set sliding on an ice rink at {v0} m/s. It first travels {d1} m over ice with coefficient of kinetic friction {mu1}, then enters a snow-covered strip with coefficient of kinetic friction {mu2}. How many more metres does the puck slide in the snow before it stops? (g = 10 m/s²; no horizontal force other than friction acts on the puck)",
            "Ein Eishockey-Puck gleitet mit {v0} m/s über eine Eisbahn. Er legt zuerst {d1} m auf Eis mit der Gleitreibungszahl {mu1} zurück und gelangt dann auf einen verschneiten Streifen mit der Gleitreibungszahl {mu2}. Wie viele Meter gleitet der Puck im Schnee noch, bis er stehen bleibt? (g = 10 m/s²; außer der Reibung wirkt keine waagerechte Kraft)")),
          steps: X((w) => [
            w("1. adım (buz): Yavaşlama a<sub>1</sub> = μ<sub>1</sub>·g = {=mu1*10:2} m/s²; kar sınırındaki sürat v<sub>1</sub>² = v<sub>0</sub>² − 2·a<sub>1</sub>·d<sub>1</sub> = {=v0*v0} − 2 · {=mu1*10:2} · {d1} = {=v0*v0-2*mu1*10*d1:1} m²/s².", "Step 1 (ice): deceleration a<sub>1</sub> = μ<sub>1</sub>·g = {=mu1*10:2} m/s²; speed at the edge of the snow v<sub>1</sub>² = v<sub>0</sub>² − 2·a<sub>1</sub>·d<sub>1</sub> = {=v0*v0} − 2 · {=mu1*10:2} · {d1} = {=v0*v0-2*mu1*10*d1:1} m²/s².", "Schritt 1 (Eis): Verzögerung a<sub>1</sub> = μ<sub>1</sub>·g = {=mu1*10:2} m/s²; Geschwindigkeit am Schneerand v<sub>1</sub>² = v<sub>0</sub>² − 2·a<sub>1</sub>·d<sub>1</sub> = {=v0*v0} − 2 · {=mu1*10:2} · {d1} = {=v0*v0-2*mu1*10*d1:1} m²/s²."),
            w("2. adım (kar): a<sub>2</sub> = μ<sub>2</sub>·g = {=mu2*10:1} m/s²; d<sub>2</sub> = v<sub>1</sub>² / (2·a<sub>2</sub>) = {=v0*v0-2*mu1*10*d1:1} / {=2*mu2*10:1} = {=(v0*v0-2*mu1*10*d1)/(2*mu2*10):1} m.", "Step 2 (snow): a<sub>2</sub> = μ<sub>2</sub>·g = {=mu2*10:1} m/s²; d<sub>2</sub> = v<sub>1</sub>² / (2·a<sub>2</sub>) = {=v0*v0-2*mu1*10*d1:1} / {=2*mu2*10:1} = {=(v0*v0-2*mu1*10*d1)/(2*mu2*10):1} m.", "Schritt 2 (Schnee): a<sub>2</sub> = μ<sub>2</sub>·g = {=mu2*10:1} m/s²; d<sub>2</sub> = v<sub>1</sub>² / (2·a<sub>2</sub>) = {=v0*v0-2*mu1*10*d1:1} / {=2*mu2*10:1} = {=(v0*v0-2*mu1*10*d1)/(2*mu2*10):1} m.")]),
        },
        { // k2 otomobil: tepki süresinde sabit hız + kilitli tekerlekle frenleme → toplam durma yolu
          vars: { v: { values: [15, 20, 25, 30] }, tr: { values: [0.5, 0.8, 1] }, mu: { values: [0.5, 0.6, 0.8] } },
          where: [ex("v * tr + v * v / (2 * mu * 10)", 1)],
          answer: "v * tr + v * v / (2 * mu * 10)", distractors: ["v * v / (2 * mu * 10)", "v * tr + v * v / (mu * 10)", "v * tr", "v * tr + v / (mu * 10)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 104;
            s.add(f.ground(10, 330, yz), f.car(24, yz, 60), f.arrow(90, yz - 22, 132, yz - 22), f.text(136, yz - 22, "v = " + f.n(v.v) + " m/s", H()),
              f.nesne("rock", 296, yz - 22, 30, 22, ""), f.text(12, 18, FC(f, "tepki süresi: ", "reaction time: ", "Reaktionszeit: ") + f.n(v.tr) + " s", H()),
              f.text(12, 42, FC(f, "lastik–asfalt: μ = ", "tyre–asphalt: μ = ", "Reifen–Asphalt: μ = ") + f.n(v.mu), H()));
            return s;
          },
          text: X((w) => w("Düz ve yatay bir yolda {v} m/s süratle giden bir otomobilin sürücüsü yolda bir engel görüyor; {tr} s'lik tepki süresinden sonra frene basıyor ve tekerlekler kilitlenerek kayıyor. Lastik ile asfalt arasındaki kinetik sürtünme katsayısı {mu} ise otomobil, sürücünün engeli gördüğü andan durana kadar kaç m yol alır? (g = 10 m/s²)",
            "A car travels at {v} m/s on a straight level road. The driver sees an obstacle, brakes after a reaction time of {tr} s, and the wheels lock and skid. The coefficient of kinetic friction between tyres and asphalt is {mu}. How many metres does the car travel from the moment the driver sees the obstacle until it stops? (g = 10 m/s²)",
            "Ein Auto fährt mit {v} m/s auf einer geraden, waagerechten Straße. Der Fahrer sieht ein Hindernis, bremst nach einer Reaktionszeit von {tr} s, und die Räder blockieren und rutschen. Die Gleitreibungszahl zwischen Reifen und Asphalt ist {mu}. Wie viele Meter legt das Auto vom Erkennen des Hindernisses bis zum Stillstand zurück? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (tepki süresi): Bu sürede araç hâlâ sabit süratle gider: d<sub>1</sub> = v·t = {v} · {tr} = {=v*tr:1} m.", "Step 1 (reaction time): during this time the car still moves at constant speed: d<sub>1</sub> = v·t = {v} · {tr} = {=v*tr:1} m.", "Schritt 1 (Reaktionszeit): In dieser Zeit fährt das Auto noch mit konstanter Geschwindigkeit: d<sub>1</sub> = v·t = {v} · {tr} = {=v*tr:1} m."),
            w("2. adım (kayma): Yavaşlama a = μ·g = {=mu*10:0} m/s²; d<sub>2</sub> = v² / (2·a) = {=v*v} / {=2*mu*10:0} = {=v*v/(2*mu*10):2} m. Toplam d = {=v*tr:1} + {=v*v/(2*mu*10):2} = {=v*tr+v*v/(2*mu*10):1} m.", "Step 2 (skid): deceleration a = μ·g = {=mu*10:0} m/s²; d<sub>2</sub> = v² / (2·a) = {=v*v} / {=2*mu*10:0} = {=v*v/(2*mu*10):2} m. Total d = {=v*tr:1} + {=v*v/(2*mu*10):2} = {=v*tr+v*v/(2*mu*10):1} m.", "Schritt 2 (Rutschen): Verzögerung a = μ·g = {=mu*10:0} m/s²; d<sub>2</sub> = v² / (2·a) = {=v*v} / {=2*mu*10:0} = {=v*v/(2*mu*10):2} m. Gesamt d = {=v*tr:1} + {=v*v/(2*mu*10):2} = {=v*tr+v*v/(2*mu*10):1} m.")]),
        },
        { // k3 sandık sabit hızla itilip bırakılıyor: sürtünme = itme kuvveti → kayma yolu
          decimals: 2,
          vars: { m: { values: [10, 20, 25, 40] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, F0: "mu * 10 * m", v: { values: [1.5, 2.5, 3] } },
          where: [ex("m * v * v / (2 * F0)", 2)],
          answer: "m * v * v / (2 * F0)", distractors: ["m * v * v / F0", "m * v / F0", "m * v / (2 * F0)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yz = 110;
            s.add(f.zemin("parke", 10, 330, yz), f.kisi(70, yz, 56, 1), f.nesne("crate", 90, yz - 40, 46, 40, ""), f.arrow(140, yz - 20, 190, yz - 20),
              f.text(194, yz - 20, "F_0 = " + f.n(v.F0) + " N", H()), f.text(113, yz + 32, "m = " + f.n(v.m) + " kg", H("middle")),
              f.text(12, 16, FC(f, "sabit hız: v = ", "constant velocity: v = ", "konstante Geschw.: v = ") + f.n(v.v) + " m/s", H()));
            return s;
          },
          text: X((w) => w("Bir işçi, parke zeminde {m} kg kütleli bir sandığı {F0} N'luk yatay kuvvetle {v} m/s sabit süratle itiyor. İşçi sandığı bir anda bırakıyor. Sandık bırakıldıktan sonra kaç m kayarak durur? (Sandığa sürtünmeden başka yatay kuvvet etki etmiyor.)",
            "A worker pushes a {m} kg crate across a parquet floor at a constant speed of {v} m/s with a horizontal force of {F0} N. Then the worker suddenly lets go. How many metres does the crate slide after being released before it stops? (No horizontal force other than friction acts on the crate.)",
            "Ein Arbeiter schiebt eine Kiste der Masse {m} kg mit einer waagerechten Kraft von {F0} N mit der konstanten Geschwindigkeit {v} m/s über Parkett. Dann lässt er sie plötzlich los. Wie viele Meter rutscht die Kiste nach dem Loslassen noch, bis sie stehen bleibt? (Außer der Reibung wirkt keine waagerechte Kraft auf die Kiste.)")),
          steps: X((w) => [
            w("1. adım (sürtünme kuvveti): Sabit hızda net kuvvet sıfırdır; kinetik sürtünme itme kuvvetine eşittir: f = F<sub>0</sub> = {F0} N. Bırakılınca yalnız f kalır: a = f / m = {F0} / {m} = {=F0/m:2} m/s² (yavaşlatıcı).", "Step 1 (friction force): at constant velocity the net force is zero, so the kinetic friction equals the push: f = F<sub>0</sub> = {F0} N. After release only f remains: a = f / m = {F0} / {m} = {=F0/m:2} m/s² (slowing down).", "Schritt 1 (Reibungskraft): Bei konstanter Geschwindigkeit ist die Nettokraft null; die Gleitreibung ist gleich der Schubkraft: f = F<sub>0</sub> = {F0} N. Nach dem Loslassen bleibt nur f: a = f / m = {F0} / {m} = {=F0/m:2} m/s² (bremsend)."),
            w("2. adım (durma yolu): d = v² / (2·a) = {=v*v:2} / (2 · {=F0/m:2}) = {=m*v*v/(2*F0):2} m.", "Step 2 (stopping distance): d = v² / (2·a) = {=v*v:2} / (2 · {=F0/m:2}) = {=m*v*v/(2*F0):2} m.", "Schritt 2 (Bremsweg): d = v² / (2·a) = {=v*v:2} / (2 · {=F0/m:2}) = {=m*v*v/(2*F0):2} m.")]),
        },
        { // k4 TERS: kızağın durma yolu ve süresi ölçülüyor → ilk sürat → sürtünme katsayısı
          unit: "", decimals: 2,
          vars: { d: { values: [8, 10, 12, 15, 20] }, t: { values: [4, 5, 6, 8] } },
          where: ["2 * d / (10 * t * t) >= 0.03", "2 * d / (10 * t * t) <= 0.3", ex("2 * d / (10 * t * t)", 2)],
          answer: "2 * d / (10 * t * t)", distractors: ["d / (10 * t * t)", "4 * d / (10 * t * t)", "2 * d / (10 * t)", "d / (10 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 100, x2 = 70 + 11 * v.d;
            s.add(f.zemin("kar", 10, 330, yz), f.nesne("sled", 26, yz - 26, 44, 26, ""), f.dashed(x2, yz - 34, x2, yz), f.dimH(48, x2, yz + 34, "d = " + f.n(v.d) + " m", true, true),
              f.text(12, 18, FC(f, "durana kadar geçen süre: t = ", "time until it stops: t = ", "Zeit bis zum Stillstand: t = ") + f.n(v.t) + " s", H()));
            return s;
          },
          text: X((w) => w("Bir çocuk, yatay karlı bir zeminde kızağını iterek bırakıyor. Kızak, bırakıldığı andan itibaren düzgün yavaşlayarak {t} s'de {d} m yol alıp duruyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²; bırakıldıktan sonra kızağa sürtünmeden başka yatay kuvvet etki etmiyor)",
            "A child pushes a sledge on level snow and lets it go. From that moment the sledge slows down uniformly and stops after travelling {d} m in {t} s. What is the coefficient of kinetic friction between sledge and snow? (g = 10 m/s²; after release no horizontal force other than friction acts on the sledge)",
            "Ein Kind schiebt einen Schlitten auf waagerechtem Schnee an und lässt ihn los. Ab diesem Moment wird der Schlitten gleichmäßig langsamer und bleibt nach {d} m in {t} s stehen. Wie groß ist die Gleitreibungszahl zwischen Schlitten und Schnee? (g = 10 m/s²; nach dem Loslassen wirkt außer der Reibung keine waagerechte Kraft)")),
          steps: X((w) => [
            w("1. adım (kinematik): Düzgün yavaşlamada ortalama sürat v<sub>0</sub> / 2'dir: d = (v<sub>0</sub> / 2)·t → v<sub>0</sub> = 2·{d} / {t} = {=2*d/t:2} m/s; a = v<sub>0</sub> / t = {=2*d/(t*t):3} m/s².", "Step 1 (kinematics): in uniform slowing down the average speed is v<sub>0</sub> / 2: d = (v<sub>0</sub> / 2)·t → v<sub>0</sub> = 2·{d} / {t} = {=2*d/t:2} m/s; a = v<sub>0</sub> / t = {=2*d/(t*t):3} m/s².", "Schritt 1 (Kinematik): Bei gleichmäßiger Verzögerung ist die mittlere Geschwindigkeit v<sub>0</sub> / 2: d = (v<sub>0</sub> / 2)·t → v<sub>0</sub> = 2·{d} / {t} = {=2*d/t:2} m/s; a = v<sub>0</sub> / t = {=2*d/(t*t):3} m/s²."),
            w("2. adım (Newton): Yavaşlatan tek kuvvet sürtünmedir: μ·m·g = m·a → μ = a / g = {=2*d/(t*t):3} / 10 = {=2*d/(10*t*t):2}.", "Step 2 (Newton): friction is the only force slowing it: μ·m·g = m·a → μ = a / g = {=2*d/(t*t):3} / 10 = {=2*d/(10*t*t):2}.", "Schritt 2 (Newton): Nur die Reibung bremst: μ·m·g = m·a → μ = a / g = {=2*d/(t*t):3} / 10 = {=2*d/(10*t*t):2}.")]),
        },
        { // k5 iki deneme: boş koli (v1, d1) → μ; içi dolu koli (başka kütle) v2 ile → yol (kütleden bağımsız)
          vars: { m1: { values: [2, 3, 4] }, m2: { values: [8, 10, 12] }, v1: { values: [2, 3, 4] }, d1: { values: [2, 3, 4] }, v2: { values: [1, 2, 3, 5] } },
          where: ["abs(v2 - v1) > 0.1", "d1 * v2 * v2 / (v1 * v1) <= 12", "d1 * v2 * v2 / (v1 * v1) >= 0.5", ex("d1 * v2 * v2 / (v1 * v1)", 1)],
          answer: "d1 * v2 * v2 / (v1 * v1)", distractors: ["d1 * v2 * v2 * m2 / (v1 * v1 * m1)", "d1 * v2 / v1", "d1 * v2 * v2 * m1 / (v1 * v1 * m2)", "d1 * v2 * m2 / (v1 * m1)"],
          figure: (v, f) => {
            const s = f.svg(340, 206), y1 = 58, y2 = 172;
            s.add(f.zemin("hali", 10, 330, y1), f.zemin("hali", 10, 330, y2), f.nesne("parcel", 24, y1 - 24, 32, 24, ""), f.arrow(62, y1 - 12, 100, y1 - 12),
              f.text(104, y1 - 12, "v_1 = " + f.n(v.v1) + " m/s", H()), f.text(40, y1 - 36, "m_1 = " + f.n(v.m1) + " kg", H("middle")),
              f.dimH(56, 56 + 18 * v.d1, y1 + 26, "d_1 = " + f.n(v.d1) + " m", true, true),
              f.nesne("parcel", 20, y2 - 32, 40, 32, ""), f.arrow(66, y2 - 16, 104, y2 - 16), f.text(108, y2 - 16, "v_2 = " + f.n(v.v2) + " m/s", H()),
              f.text(40, y2 - 44, "m_2 = " + f.n(v.m2) + " kg", H("middle")), f.text(250, y2 - 16, "d_2 = ?", H()));
            return s;
          },
          text: X((w) => w("Halı kaplı yatay bir koridorda {m1} kg kütleli boş bir koli {v1} m/s süratle kaymaya bırakıldığında {d1} m yol alıp duruyor. Aynı koli içine kitaplar konularak kütlesi {m2} kg yapılıyor ve aynı halı üzerinde {v2} m/s süratle kaymaya bırakılıyor. Dolu koli kaç m yol alarak durur? (Kinetik sürtünme katsayısı iki durumda aynıdır; koliye sürtünmeden başka yatay kuvvet etki etmiyor.)",
            "On a level carpeted corridor an empty {m1} kg box set sliding at {v1} m/s travels {d1} m before it stops. Books are put into the same box, making its mass {m2} kg, and it is set sliding on the same carpet at {v2} m/s. How many metres does the full box travel before it stops? (The coefficient of kinetic friction is the same in both cases; no horizontal force other than friction acts on the box.)",
            "In einem waagerechten, mit Teppich ausgelegten Flur rutscht ein leerer Karton der Masse {m1} kg, der mit {v1} m/s losgeschickt wird, {d1} m weit, bis er stehen bleibt. Derselbe Karton wird mit Büchern auf {m2} kg gebracht und auf demselben Teppich mit {v2} m/s losgeschickt. Wie viele Meter rutscht der volle Karton bis zum Stillstand? (Die Gleitreibungszahl ist in beiden Fällen gleich; außer der Reibung wirkt keine waagerechte Kraft.)")),
          steps: X((w) => [
            w("1. adım (ilk deneme → μ): a = μ·m·g / m = μ·g kütleden bağımsızdır. v<sub>1</sub>² = 2·μ·g·d<sub>1</sub> → μ = {=v1*v1} / (2 · 10 · {d1}) = {=v1*v1/(20*d1):3}.", "Step 1 (first trial → μ): a = μ·m·g / m = μ·g does not depend on the mass. v<sub>1</sub>² = 2·μ·g·d<sub>1</sub> → μ = {=v1*v1} / (2 · 10 · {d1}) = {=v1*v1/(20*d1):3}.", "Schritt 1 (erster Versuch → μ): a = μ·m·g / m = μ·g hängt nicht von der Masse ab. v<sub>1</sub>² = 2·μ·g·d<sub>1</sub> → μ = {=v1*v1} / (2 · 10 · {d1}) = {=v1*v1/(20*d1):3}."),
            w("2. adım (dolu koli): Yavaşlama yine a = μ·g = {=v1*v1/(2*d1):3} m/s²; d<sub>2</sub> = v<sub>2</sub>² / (2·a) = {=v2*v2} / {=v1*v1/d1:3} = {=d1*v2*v2/(v1*v1):1} m (kütlenin {m2} kg olması sonucu değiştirmez).", "Step 2 (full box): the deceleration is again a = μ·g = {=v1*v1/(2*d1):3} m/s²; d<sub>2</sub> = v<sub>2</sub>² / (2·a) = {=v2*v2} / {=v1*v1/d1:3} = {=d1*v2*v2/(v1*v1):1} m (the mass of {m2} kg does not change the result).", "Schritt 2 (voller Karton): Die Verzögerung ist wieder a = μ·g = {=v1*v1/(2*d1):3} m/s²; d<sub>2</sub> = v<sub>2</sub>² / (2·a) = {=v2*v2} / {=v1*v1/d1:3} = {=d1*v2*v2/(v1*v1):1} m (die Masse von {m2} kg ändert das Ergebnis nicht).")]),
        },
      ],
    });
  }
})();
