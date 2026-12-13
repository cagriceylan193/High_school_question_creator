// FİZİK · kuvvet (sınıf alanı 9 = TYT bankası; Maarif 11, orta) — aile-39 (#69): düşey doğrultuda net kuvvet (ağırlığı unutma yanılgısı),
// kütle–ağırlık ayrımı (başka gezegende Newton'ın 2. yasası) ve sürtünmeyle kayarak durmadan sürtünme katsayısı / ilk sürat.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39.js) yeniden hesaplar. g = 10 N/kg (aksi yazılmadıkça).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ---------- 1) fiz9-kuvvet-dusey-net-kuvvet-orta: F_yukarı − m·g = m·a (ivme yukarı +) ----------
  {
    const { X, FC } = QB.ORTAK;
    // ivme oku (sağda, x; yukarı: yon = −1) + etiket
    const ivmeOk = (f, x, y, yon, et) => f.arrow(x, y, x, y + yon * 34, "ln", 8) + f.text(x + 8, y + (yon * 34) / 2, et, { a: "start", halo: true });
    QB.add({
      id: "fiz9-kuvvet-dusey-net-kuvvet-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-dusey-net", outcome: "FİZ.11.1.5", beceri: ["KB2.14"], celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1 vinç yükü yukarı doğru hızlandırarak kaldırıyor: halat gerilmesi
          vars: { m: { values: [200, 300, 400, 500] }, a: { values: [0.5, 1, 2] } },
          answer: "m * (10 + a)", distractors: ["m * a", "m * 10", "m * (10 - a)"],
          figure: (v, f) => {
            const s = f.svg(360, 190), yb = 176, xr = 210, yk = 118 - 12 * v.a;
            s.add(f.ground(10, 350, yb), f.rect(34, 20, 14, yb - 20, "obj"), f.line(30, 24, 250, 24, "ln thick"), f.line(48, 50, 120, 24, "ln"),
              f.line(xr, 24, xr, yk, "ln"), f.nesne("crate", xr - 24, yk, 48, 36, ""), f.text(xr - 32, yk + 18, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }),
              ivmeOk(f, xr + 44, yk + 34, -1, "a = " + f.n(v.a) + " m/s²"));
            return s;
          },
          text: X((w) => w("Bir inşaatta vinç, {m} kg kütleli bir yük sandığını düşey bir halatla yerden kaldırıyor. Sandık yukarı doğru {a} m/s² büyüklüğünde sabit ivmeyle hızlanırken halatın sandığa uyguladığı kuvvet kaç N'dur? (g = 10 m/s², hava direnci önemsiz)",
            "At a construction site, a crane lifts a {m} kg crate from the ground with a vertical cable. While the crate speeds up upwards with a constant acceleration of {a} m/s², what force does the cable exert on the crate, in N? (g = 10 m/s², air resistance negligible)",
            "Auf einer Baustelle hebt ein Kran eine Kiste der Masse {m} kg mit einem senkrechten Seil vom Boden. Während die Kiste mit der konstanten Beschleunigung {a} m/s² nach oben schneller wird: Welche Kraft übt das Seil auf die Kiste aus, in N? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("Sandığa iki kuvvet etki eder: yukarı halat kuvveti T, aşağı ağırlık G = m·g = {m} · 10 = {=10*m} N. İvme yukarı olduğundan net kuvvet yukarıdır: T − G = m·a.", "Two forces act on the crate: the cable force T upwards and the weight G = m·g = {m} · 10 = {=10*m} N downwards. The acceleration is upwards, so the net force is upwards: T − G = m·a.", "Auf die Kiste wirken zwei Kräfte: die Seilkraft T nach oben und die Gewichtskraft G = m·g = {m} · 10 = {=10*m} N nach unten. Die Beschleunigung zeigt nach oben, also auch die Nettokraft: T − G = m·a."),
            w("T = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (yalnız m·a = {=m*a} N yazmak ağırlığı unutmaktır).", "T = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (writing only m·a = {=m*a} N forgets the weight).", "T = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (nur m·a = {=m*a} N zu schreiben vergisst die Gewichtskraft).")]),
        },
        { // k2 model su roketi kalkışta: itme kuvveti verili, İVME soruluyor
          unit: "m/s²", decimals: 1,
          vars: { m: { values: [0.5, 0.8, 1, 1.5, 2] }, F: { values: [20, 30, 40, 60] } },
          where: ["F / m - 10 >= 5", "F / m - 10 <= 50", isI("F / m - 10", 1)],
          answer: "F / m - 10", distractors: ["F / m", "F / m + 10", "(F - m) / m"],
          figure: (v, f) => {
            const s = f.svg(360, 200), cx = 150, yb = 160;
            s.add(f.ground(30, 300, yb + 24), f.line(cx - 30, yb + 24, cx - 14, yb, "ln"), f.line(cx + 30, yb + 24, cx + 14, yb, "ln"),
              f.rect(cx - 12, yb - 90, 24, 90, "obj", 3), f.poly([[cx - 12, yb - 90], [cx, yb - 116], [cx + 12, yb - 90]]),
              f.poly([[cx - 12, yb - 20], [cx - 24, yb], [cx - 12, yb]]), f.poly([[cx + 12, yb - 20], [cx + 24, yb], [cx + 12, yb]]),
              f.arrow(cx + 50, yb - 30, cx + 50, yb - 100, "acc", 9), f.text(cx + 60, yb - 70, FC(f, "itme ", "thrust ", "Schub ") + "F = " + f.n(v.F) + " N", { a: "start", halo: true }),
              f.text(cx - 26, yb - 60, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} kg olan bir model su roketi düşey olarak fırlatılıyor. Kalkıştan hemen sonra sudan elde edilen itme kuvveti {F} N'dur. Bu anda roketin ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s², hava direnci ve roketin kütle kaybı önemsiz)",
            "A model water rocket of mass {m} kg is launched vertically. Just after lift-off, the thrust produced by the water is {F} N. What is the magnitude of the rocket's acceleration at that moment, in m/s²? (g = 10 m/s², air resistance and loss of mass negligible)",
            "Eine Modell-Wasserrakete der Masse {m} kg wird senkrecht gestartet. Kurz nach dem Abheben beträgt die Schubkraft des Wassers {F} N. Wie groß ist in diesem Moment der Betrag der Beschleunigung der Rakete in m/s²? (g = 10 m/s², Luftwiderstand und Massenverlust vernachlässigbar)")),
          steps: X((w) => [
            w("Rokete yukarı itme F = {F} N, aşağı ağırlık G = {m} · 10 = {=10*m} N etki eder. Net kuvvet F − G = {=F-10*m} N (yukarı).", "Thrust F = {F} N acts upwards and the weight G = {m} · 10 = {=10*m} N downwards. Net force F − G = {=F-10*m} N (upwards).", "Nach oben wirkt der Schub F = {F} N, nach unten die Gewichtskraft G = {m} · 10 = {=10*m} N. Nettokraft F − G = {=F-10*m} N (nach oben)."),
            w("a = (F − G) / m = {=F-10*m} / {m} = {=F/m-10:1} m/s² (F / m = {=F/m:1} m/s² ağırlığı hesaba katmaz).", "a = (F − G) / m = {=F-10*m} / {m} = {=F/m-10:1} m/s² (F / m = {=F/m:1} m/s² ignores the weight).", "a = (F − G) / m = {=F-10*m} / {m} = {=F/m-10:1} m/s² (F / m = {=F/m:1} m/s² lässt die Gewichtskraft weg).")]),
        },
        { // k3 paraşüt açılınca AŞAĞI inerken yavaşlama: hava direnci
          vars: { m: { values: [60, 70, 80, 90] }, a: { values: [2, 3, 4, 5] } },
          answer: "m * (10 + a)", distractors: ["m * (10 - a)", "m * a", "m * 10"],
          figure: (v, f) => {
            const s = f.svg(360, 200), cx = 140, yk = 34, yp = 140;
            s.add(f.path(`M${cx - 60},${yk + 26} Q${cx},${yk - 26} ${cx + 60},${yk + 26} Z`, "obj"),
              f.line(cx - 60, yk + 26, cx - 4, yp - 26, "thin"), f.line(cx + 60, yk + 26, cx + 4, yp - 26, "thin"), f.line(cx - 20, yk + 22, cx - 2, yp - 26, "thin"), f.line(cx + 20, yk + 22, cx + 2, yp - 26, "thin"),
              f.kisi(cx, yp + 20, 48, 1), f.text(cx - 24, yp, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }),
              f.arrow(cx + 70, 56, cx + 70, 110, "ln", 8), f.text(cx + 80, 83, FC(f, "hareket yönü", "motion", "Bewegung"), { a: "start", halo: true }),
              ivmeOk(f, cx + 70, 180, -1, "a = " + f.n(v.a) + " m/s²"));
            return s;
          },
          text: X((w) => w("Donanımıyla birlikte kütlesi {m} kg olan bir paraşütçü düşey doğrultuda aşağı doğru inerken paraşütünü açıyor. Paraşüt açıldıktan sonraki bir anda paraşütçü {a} m/s² büyüklüğünde ivmeyle yavaşlıyor. Bu anda paraşütçüye (paraşüt dâhil) etki eden hava direnci kuvveti kaç N'dur? (g = 10 m/s²)",
            "A parachutist of mass {m} kg including equipment is moving vertically downwards when the parachute opens. At an instant after it opens, the parachutist is slowing down with an acceleration of magnitude {a} m/s². What is the air resistance force on the parachutist (including the parachute) at that instant, in N? (g = 10 m/s²)",
            "Ein Fallschirmspringer der Masse {m} kg samt Ausrüstung bewegt sich senkrecht nach unten, als sich der Schirm öffnet. Kurz danach wird er mit einer Beschleunigung vom Betrag {a} m/s² langsamer. Wie groß ist in diesem Moment die Luftwiderstandskraft auf den Springer (mit Schirm) in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Paraşütçü aşağı giderken yavaşlıyor; yavaşlayan cismin ivmesi hareketin tersine, yani yukarıdır. Yukarıyı + alırsak: R − G = m·a, G = {m} · 10 = {=10*m} N.", "The parachutist moves down while slowing down; the acceleration of a slowing body points against the motion, i.e. upwards. Taking up as +: R − G = m·a, with G = {m} · 10 = {=10*m} N.", "Der Springer bewegt sich nach unten und wird langsamer; die Beschleunigung zeigt gegen die Bewegung, also nach oben. Mit oben als +: R − G = m·a, G = {m} · 10 = {=10*m} N."),
            w("R = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (hava direnci ağırlıktan büyüktür; m·(g − a) = {=m*(10-a)} N yön hatasıdır).", "R = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (the air resistance exceeds the weight; m·(g − a) = {=m*(10-a)} N is a direction error).", "R = G + m·a = {=10*m} + {m} · {a} = {=m*(10+a)} N (der Luftwiderstand ist größer als die Gewichtskraft; m·(g − a) = {=m*(10-a)} N ist ein Richtungsfehler).")]),
        },
        { // k4 kuyuya kova AŞAĞI doğru hızlanarak indiriliyor: ip gerilmesi ağırlıktan küçük
          vars: { m: { values: [5, 8, 10, 12] }, a: { values: [1, 2, 3, 4] } },
          answer: "m * (10 - a)", distractors: ["m * (10 + a)", "m * a", "m * 10"],
          figure: (v, f) => {
            const s = f.svg(360, 200), cx = 150, yz = 70, yk = 120 + 4 * v.a;
            s.add(f.line(60, yz, 112, yz, "ln thick"), f.line(188, yz, 300, yz, "ln thick"), f.line(112, yz, 112, 196, "ln"), f.line(188, yz, 188, 196, "ln"),
              f.line(100, yz, 100, 24, "ln"), f.line(200, yz, 200, 24, "ln"), f.line(96, 24, 204, 24, "ln thick"), f.makara(cx, 36, 10),
              f.line(cx - 10, 36, cx - 10, 58, "ln"), f.line(cx + 10, 36, cx + 10, yk, "ln"), f.nesne("bucket", cx - 6, yk, 32, 34, ""),
              f.text(232, 100, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), ivmeOk(f, 232, 126, 1, "a = " + f.n(v.a) + " m/s²"));
            return s;
          },
          text: X((w) => w("Su dolu kütlesi {m} kg olan bir kova, makaradan geçen bir iple kuyuya indiriliyor. Kova aşağı doğru {a} m/s² büyüklüğünde sabit ivmeyle hızlanırken ipin kovaya uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "A bucket of mass {m} kg (with water) is lowered into a well on a rope passing over a pulley. While the bucket speeds up downwards with a constant acceleration of {a} m/s², what force does the rope exert on the bucket, in N? (g = 10 m/s²)",
            "Ein Eimer der Masse {m} kg (mit Wasser) wird an einem über eine Rolle laufenden Seil in einen Brunnen hinabgelassen. Während der Eimer mit der konstanten Beschleunigung {a} m/s² nach unten schneller wird: Welche Kraft übt das Seil auf den Eimer aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("İvme aşağı olduğundan net kuvvet de aşağıdır. Aşağıyı + alırsak: G − T = m·a, G = {m} · 10 = {=10*m} N.", "The acceleration is downwards, so the net force is downwards too. Taking down as +: G − T = m·a, with G = {m} · 10 = {=10*m} N.", "Die Beschleunigung zeigt nach unten, also auch die Nettokraft. Mit unten als +: G − T = m·a, G = {m} · 10 = {=10*m} N."),
            w("T = G − m·a = {=10*m} − {m} · {a} = {=m*(10-a)} N (ip kuvveti ağırlıktan küçüktür).", "T = G − m·a = {=10*m} − {m} · {a} = {=m*(10-a)} N (the rope force is less than the weight).", "T = G − m·a = {=10*m} − {m} · {a} = {=m*(10-a)} N (die Seilkraft ist kleiner als die Gewichtskraft).")]),
        },
        { // k5 sıcak hava balonu: kaldırma kuvveti ve yukarı ivme verili, toplam KÜTLE soruluyor (ters)
          unit: "kg",
          vars: { m: { values: [400, 450, 500, 600] }, a: { values: [0.5, 1, 1.5] }, F: "m * (10 + a)" },
          answer: "F / (10 + a)", distractors: ["F / 10", "F / a", "F / (10 - a)"],
          figure: (v, f) => {
            const s = f.svg(360, 220), cx = 140, cy = 70;
            s.add(f.path(`M${cx - 18},${cy + 62} C${cx - 70},${cy + 20} ${cx - 62},${cy - 52} ${cx},${cy - 52} C${cx + 62},${cy - 52} ${cx + 70},${cy + 20} ${cx + 18},${cy + 62} Z`, "obj"),
              f.line(cx - 18, cy + 62, cx - 14, cy + 84, "thin"), f.line(cx + 18, cy + 62, cx + 14, cy + 84, "thin"), f.nesne("basket", cx - 20, cy + 74, 40, 30, ""),
              f.arrow(cx + 84, cy + 30, cx + 84, cy - 30, "acc", 9), f.text(cx + 94, cy, FC(f, "F_k", "F_b", "F_A") + " = " + f.n(v.F) + " N", { a: "start", halo: true }),
              ivmeOk(f, cx + 84, cy + 110, -1, "a = " + f.n(v.a) + " m/s²"), f.ground(20, 330, 204));
            return s;
          },
          text: X((w) => w("Yerden kalkan bir sıcak hava balonuna (sepet ve yolcular dâhil) havanın uyguladığı kaldırma kuvveti {F} N'dur. Balon düşey doğrultuda yukarı doğru {a} m/s² büyüklüğünde ivmeyle hızlanıyorsa balonun toplam kütlesi kaç kg'dır? (g = 10 m/s², hava direnci önemsiz)",
            "The buoyant force of the air on a hot-air balloon taking off (including basket and passengers) is {F} N. If the balloon speeds up vertically upwards with an acceleration of {a} m/s², what is its total mass, in kg? (g = 10 m/s², air resistance negligible)",
            "Die Auftriebskraft der Luft auf einen startenden Heißluftballon (mit Korb und Passagieren) beträgt {F} N. Wenn der Ballon mit der Beschleunigung {a} m/s² senkrecht nach oben schneller wird: Wie groß ist seine Gesamtmasse in kg? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("Yukarıyı + alırsak: F<sub>k</sub> − m·g = m·a, yani F<sub>k</sub> = m·(g + a).", "Taking up as +: F<sub>b</sub> − m·g = m·a, so F<sub>b</sub> = m·(g + a).", "Mit oben als +: F<sub>A</sub> − m·g = m·a, also F<sub>A</sub> = m·(g + a)."),
            w("m = F<sub>k</sub> / (g + a) = {F} / {=10+a} = {=F/(10+a)} kg (F<sub>k</sub> / g = {=F/10} kg ivmeyi yok sayar).", "m = F<sub>b</sub> / (g + a) = {F} / {=10+a} = {=F/(10+a)} kg (F<sub>b</sub> / g = {=F/10} kg ignores the acceleration).", "m = F<sub>A</sub> / (g + a) = {F} / {=10+a} = {=F/(10+a)} kg (F<sub>A</sub> / g = {=F/10} kg ignoriert die Beschleunigung).")]),
        },
      ],
    });
  }


  // ---------- 2) fiz9-kuvvet-kutle-agirlik-gezegen-orta: kütle her yerde aynı, ağırlık g ile değişir; ΣF = m·a ----------
  {
    const { X, FC } = QB.ORTAK;
    // yatay itme sahnesi: zemin türü z, nesne türü tur, kuvvet etiketi fEt, üstte bilgi satırları et
    const itme = (f, o) => {
      const s = f.svg(360, 170), yz = 120, x = 130, w = o.w || 60, h = o.h || 40;
      s.add(f.zemin(o.z || "plain", 20, 340, yz), f.nesne(o.tur, x, yz - h, w, h, ""),
        f.arrow(x + w + 4, yz - h / 2, x + w + 74, yz - h / 2, "acc", 9), f.text(x + w + 40, yz - h / 2 - 14, o.fEt, { halo: true }));
      (o.et || []).forEach((t, i) => s.add(f.text(24, 22 + i * 22, t, { a: "start", halo: true })));
      if (o.aEt) s.add(f.text(x + w / 2, yz + 32, o.aEt, { halo: true }));
      return s;
    };
    QB.add({
      id: "fiz9-kuvvet-kutle-agirlik-gezegen-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-kutle-agirlik", outcome: "FİZ.11.1.4", beceri: ["FBAB10"], celdiriciIsaret: true,
      unit: "m/s²", decimals: 2,
      scenarios: [
        { // k1 Ay'da keşif robotu: Dünya'daki ağırlığı verili, Ay'da ivme
          vars: { G: { values: [300, 400, 500, 600] }, F: { values: [30, 40, 60, 80] } },
          where: [isI("10 * F / G", 2)],
          answer: "10 * F / G", distractors: ["F / G", "1.6 * F / G", "62.5 * F / G"],
          figure: (v, f) => itme(f, { tur: "robot", w: 60, h: 44, fEt: "F = " + f.n(v.F) + " N",
            et: [FC(f, "Ay yüzeyi (g = 1,6 N/kg)", "Moon surface (g = 1.6 N/kg)", "Mondoberfläche (g = 1,6 N/kg)"), FC(f, "Dünya'daki ağırlığı: ", "weight on Earth: ", "Gewicht auf der Erde: ") + f.n(v.G) + " N"] }),
          text: X((w) => w("Dünya'da ağırlığı {G} N olan bir keşif robotu Ay'a götürülüyor. Ay yüzeyinde sürtünmesi önemsiz yatay bir düzlemde duran robot, {F} N'luk yatay bir kuvvetle çekiliyor. Robotun ivmesi kaç m/s²'dir? (Dünya'da g = 10 N/kg, Ay'da g = 1,6 N/kg)",
            "An exploration robot that weighs {G} N on Earth is taken to the Moon. Resting on a horizontal frictionless surface there, it is pulled by a horizontal force of {F} N. What is the robot's acceleration, in m/s²? (g = 10 N/kg on Earth, 1.6 N/kg on the Moon)",
            "Ein Erkundungsroboter mit {G} N Gewichtskraft auf der Erde wird zum Mond gebracht. Auf einer waagerechten reibungsfreien Fläche wird er dort mit einer waagerechten Kraft von {F} N gezogen. Wie groß ist seine Beschleunigung in m/s²? (Erde: g = 10 N/kg, Mond: g = 1,6 N/kg)")),
          steps: X((w) => [
            w("Kütle yere göre değişmez: m = G<sub>Dünya</sub> / g<sub>Dünya</sub> = {G} / 10 = {=G/10} kg. Ay'daki küçük g, yatay hareketteki ivmeyi etkilemez.", "Mass does not depend on location: m = G<sub>Earth</sub> / g<sub>Earth</sub> = {G} / 10 = {=G/10} kg. The Moon's smaller g does not affect horizontal acceleration.", "Die Masse hängt nicht vom Ort ab: m = G<sub>Erde</sub> / g<sub>Erde</sub> = {G} / 10 = {=G/10} kg. Das kleinere g des Mondes beeinflusst die waagerechte Beschleunigung nicht."),
            w("a = F / m = {F} / {=G/10} = {=10*F/G:2} m/s² (F / G = {=F/G:2} ağırlığı kütle sanmaktır).", "a = F / m = {F} / {=G/10} = {=10*F/G:2} m/s² (F / G = {=F/G:2} mistakes weight for mass).", "a = F / m = {F} / {=G/10} = {=10*F/G:2} m/s² (F / G = {=F/G:2} verwechselt Gewicht mit Masse).")]),
        },
        { // k2 Mars'ta yerinde tartılmış kutu: istenen ivme için gereken KUVVET
          unit: "N", decimals: 1,
          vars: { G: { values: [74, 111, 148, 185] }, a: { values: [0.5, 1, 2, 3] } },
          answer: "G * a / 3.7", distractors: ["G * a / 10", "G * a", "G * a / 3.7 + G"],
          figure: (v, f) => itme(f, { tur: "crate", w: 50, h: 46, z: "buz", fEt: "F = ?", aEt: "a = " + f.n(v.a) + " m/s²",
            et: [FC(f, "Mars (g = 3,7 N/kg)", "Mars (g = 3.7 N/kg)", "Mars (g = 3,7 N/kg)"), FC(f, "Mars'taki ağırlığı: ", "weight on Mars: ", "Gewicht auf dem Mars: ") + f.n(v.G) + " N"] }),
          text: X((w) => w("Mars'taki bir araştırma üssünde bir alet kutusunun ağırlığı, Mars'ta yapılan tartımda {G} N ölçülüyor. Kutu, sürtünmesi önemsiz yatay bir buz yüzeyinde {a} m/s² ivmeyle hızlandırılmak isteniyor. Kutuya uygulanması gereken yatay kuvvet kaç N'dur? (Mars'ta g = 3,7 N/kg)",
            "At a research base on Mars, a tool box is weighed there and its weight is {G} N. It is to be accelerated at {a} m/s² on a horizontal frictionless ice surface. What horizontal force must be applied to it, in N? (g = 3.7 N/kg on Mars)",
            "In einer Forschungsstation auf dem Mars wird eine Werkzeugkiste dort gewogen; ihre Gewichtskraft beträgt {G} N. Sie soll auf einer waagerechten reibungsfreien Eisfläche mit {a} m/s² beschleunigt werden. Welche waagerechte Kraft ist nötig, in N? (Mars: g = 3,7 N/kg)")),
          steps: X((w) => [
            w("Ağırlık Mars'ta ölçüldüğü için Mars'ın g'si kullanılır: m = {G} / 3,7 = {=G/3.7:0} kg.", "The weight was measured on Mars, so Mars's g is used: m = {G} / 3.7 = {=G/3.7:0} kg.", "Das Gewicht wurde auf dem Mars gemessen, also gilt das g des Mars: m = {G} / 3,7 = {=G/3.7:0} kg."),
            w("F = m·a = {=G/3.7:0} · {a} = {=G*a/3.7:1} N (yatay harekette ağırlık eklenmez).", "F = m·a = {=G/3.7:0} · {a} = {=G*a/3.7:1} N (the weight is not added for horizontal motion).", "F = m·a = {=G/3.7:0} · {a} = {=G*a/3.7:1} N (bei waagerechter Bewegung wird die Gewichtskraft nicht addiert).")]),
        },
        { // k3 uzay istasyonunda kütle ölçer (ağırlıksız ortam): yay kuvveti + ivme → Dünya'daki AĞIRLIK
          unit: "N", decimals: 0,
          vars: { F: { values: [120, 150, 200, 240] }, a: { values: [2, 2.5, 3, 4] } },
          where: ["F / a >= 40", "F / a <= 100", isI("10 * F / a")],
          answer: "10 * F / a", distractors: ["F / a", "F", "F * a"],
          figure: (v, f) => {
            const s = f.svg(360, 170);
            s.add(f.yatayYay({ xW: 30, yZ: 120, xc: 220, bw: 56, bh: 34, tur: "cart", ad: "", zemin: "ray", xEnd: 330 }),
              f.simge("person", 220, 72), f.text(24, 22, FC(f, "uzay istasyonu (ağırlıksız ortam)", "space station (weightless)", "Raumstation (schwerelos)"), { a: "start", halo: true }),
              f.text(120, 150, FC(f, "yay kuvveti ", "spring force ", "Federkraft ") + f.n(v.F) + " N", { halo: true }), f.text(300, 60, "a = " + f.n(v.a) + " m/s²", { halo: true }));
            return s;
          },
          text: X((w) => w("Uluslararası Uzay İstasyonunda astronotların kütlesi, bir yayın astronota uyguladığı kuvvet ve astronotun kazandığı ivme ölçülerek bulunur. Bir ölçümde yay astronota {F} N'luk net kuvvet uygularken astronotun ivmesi {a} m/s² ölçülüyor. Bu astronotun Dünya'daki ağırlığı kaç N'dur? (Dünya'da g = 10 N/kg)",
            "On the International Space Station, an astronaut's mass is found by measuring the force a spring exerts on the astronaut and the acceleration produced. In one measurement the spring exerts a net force of {F} N and the acceleration is {a} m/s². What is this astronaut's weight on Earth, in N? (g = 10 N/kg on Earth)",
            "Auf der Internationalen Raumstation bestimmt man die Masse von Astronauten, indem man die Kraft einer Feder und die entstehende Beschleunigung misst. Bei einer Messung übt die Feder eine Nettokraft von {F} N aus, die Beschleunigung beträgt {a} m/s². Wie groß ist die Gewichtskraft dieses Astronauten auf der Erde in N? (Erde: g = 10 N/kg)")),
          steps: X((w) => [
            w("Ağırlıksız ortamda da eylemsizlik (kütle) vardır: m = F / a = {F} / {a} = {=F/a} kg.", "Inertia (mass) exists even when weightless: m = F / a = {F} / {a} = {=F/a} kg.", "Auch in Schwerelosigkeit gibt es Trägheit (Masse): m = F / a = {F} / {a} = {=F/a} kg."),
            w("Dünya'daki ağırlık G = m·g = {=F/a} · 10 = {=10*F/a} N.", "Weight on Earth G = m·g = {=F/a} · 10 = {=10*F/a} N.", "Gewichtskraft auf der Erde G = m·g = {=F/a} · 10 = {=10*F/a} N.")]),
        },
        { // k4 Ay'da tartılmış kızak Dünya'ya getiriliyor: Dünya'da buz üzerinde ivme
          vars: { G: { values: [32, 48, 64, 80] }, F: { values: [20, 30, 40, 50] } },
          where: [isI("1.6 * F / G", 2)],
          answer: "1.6 * F / G", distractors: ["10 * F / G", "F / G", "16 * F / G"],
          figure: (v, f) => itme(f, { tur: "sled", w: 64, h: 32, z: "buz", fEt: "F = " + f.n(v.F) + " N",
            et: [FC(f, "Dünya'da, sürtünmesiz buz", "on Earth, frictionless ice", "auf der Erde, reibungsfreies Eis"), FC(f, "Ay'daki ağırlığı: ", "weight on the Moon: ", "Gewicht auf dem Mond: ") + f.n(v.G) + " N"] }),
          text: X((w) => w("Ay'daki bir görevde tartıldığında ağırlığı {G} N olan bir yük kızağı Dünya'ya getiriliyor. Kızak, sürtünmesi önemsiz yatay bir buz pistinde {F} N'luk yatay kuvvetle çekiliyor. Kızağın ivmesi kaç m/s²'dir? (Ay'da g = 1,6 N/kg, Dünya'da g = 10 N/kg)",
            "A cargo sled that weighed {G} N when weighed on a Moon mission is brought to Earth. It is pulled across a horizontal frictionless ice rink by a horizontal force of {F} N. What is the sled's acceleration, in m/s²? (g = 1.6 N/kg on the Moon, 10 N/kg on Earth)",
            "Ein Lastschlitten, dessen Gewichtskraft bei einer Mondmission {G} N betrug, wird zur Erde gebracht. Auf einer waagerechten reibungsfreien Eisbahn wird er mit einer waagerechten Kraft von {F} N gezogen. Wie groß ist seine Beschleunigung in m/s²? (Mond: g = 1,6 N/kg, Erde: g = 10 N/kg)")),
          steps: X((w) => [
            w("Kütle Ay'daki ölçümden bulunur ve Dünya'da da aynıdır: m = {G} / 1,6 = {=G/1.6} kg.", "The mass follows from the Moon measurement and is the same on Earth: m = {G} / 1.6 = {=G/1.6} kg.", "Die Masse folgt aus der Mondmessung und ist auf der Erde gleich: m = {G} / 1,6 = {=G/1.6} kg."),
            w("a = F / m = {F} / {=G/1.6} = {=1.6*F/G:2} m/s² (Dünya'nın g'siyle m = {=G/10} kg almak yanlıştır).", "a = F / m = {F} / {=G/1.6} = {=1.6*F/G:2} m/s² (using Earth's g to get m = {=G/10} kg is wrong).", "a = F / m = {F} / {=G/1.6} = {=1.6*F/G:2} m/s² (mit dem g der Erde m = {=G/10} kg zu rechnen ist falsch).")]),
        },
        { // k5 aynı cisim, aynı kuvvet: Dünya'dan Jüpiter'e — yatay ivme DEĞİŞMEZ
          decimals: 1,
          vars: { a1: { values: [2, 3, 4, 5, 6] } },
          answer: "a1", distractors: ["a1 * 2.5", "a1 / 2.5", "a1 * 25"],
          figure: (v, f) => {
            const s = f.svg(360, 170), yz = 110;
            [[20, FC(f, "Dünya (g = 10 N/kg)", "Earth (g = 10 N/kg)", "Erde (g = 10 N/kg)"), "a₁ = " + f.n(v.a1) + " m/s²"], [190, FC(f, "Jüpiter (g = 25 N/kg)", "Jupiter (g = 25 N/kg)", "Jupiter (g = 25 N/kg)"), "a = ?"]].forEach(([x, ad, aEt]) => {
              s.add(f.zemin("buz", x, x + 150, yz), f.nesne("block", x + 30, yz - 34, 40, 34, "m"), f.arrow(x + 72, yz - 17, x + 122, yz - 17, "acc", 9), f.text(x + 97, yz - 30, "F", { halo: true }),
                f.text(x + 75, 22, ad, { halo: true }), f.text(x + 75, yz + 34, aEt, { halo: true }));
            });
            return s;
          },
          text: X((w) => w("Dünya'da sürtünmesiz yatay bir düzlemde duran bir cisme F büyüklüğünde yatay bir kuvvet uygulandığında cisim {a1} m/s² ivme kazanıyor. Aynı cisim, Jüpiter'deki (g = 25 N/kg) sürtünmesiz yatay bir düzleme konup aynı F yatay kuvvetiyle çekilseydi ivmesi kaç m/s² olurdu? (Dünya'da g = 10 N/kg)",
            "On Earth, a horizontal force F applied to a body on a frictionless horizontal surface gives it an acceleration of {a1} m/s². If the same body were placed on a frictionless horizontal surface on Jupiter (g = 25 N/kg) and pulled by the same horizontal force F, what would its acceleration be, in m/s²? (g = 10 N/kg on Earth)",
            "Auf der Erde erhält ein Körper auf einer reibungsfreien waagerechten Fläche durch eine waagerechte Kraft F die Beschleunigung {a1} m/s². Welche Beschleunigung hätte derselbe Körper auf einer reibungsfreien waagerechten Fläche auf dem Jupiter (g = 25 N/kg) mit derselben waagerechten Kraft F, in m/s²? (Erde: g = 10 N/kg)")),
          steps: X((w) => [
            w("Jüpiter'de cismin ağırlığı 2,5 katına çıkar ama kütlesi değişmez. Yatay doğrultuda ağırlık ve zeminin tepkisi birbirini dengeler; yatay net kuvvet yine F'dir.", "On Jupiter the body's weight is 2.5 times larger, but its mass is unchanged. Weight and the normal force balance vertically; the horizontal net force is still F.", "Auf dem Jupiter ist die Gewichtskraft 2,5-mal so groß, die Masse bleibt gleich. Gewichtskraft und Normalkraft heben sich senkrecht auf; die waagerechte Nettokraft ist weiterhin F."),
            w("a = F / m aynı kalır: a = {a1} m/s².", "a = F / m stays the same: a = {a1} m/s².", "a = F / m bleibt gleich: a = {a1} m/s².")]),
        },
      ],
    });
  }


  // ---------- 3) fiz9-kuvvet-kayarak-durma-orta: tek kuvvet kinetik sürtünme → a = μ·g (yavaşlama), sonra hareket denklemi ----------
  {
    const { X, FC } = QB.ORTAK;
    const hizOk = (f, x, y, et) => f.arrow(x, y, x + 50, y, "acc", 9) + f.text(x + 25, y - 13, et, { halo: true });
    QB.add({
      id: "fiz9-kuvvet-kayarak-durma-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-kayarak-durma", outcome: "FİZ.11.1.6", beceri: ["KB2.7"], celdiriciIsaret: true,
      unit: "", decimals: 3,
      scenarios: [
        { // k1 curling taşı: ilk sürat ve DURMA SÜRESİ → μ
          vars: { v0: { values: [2, 2.4, 3] }, t: { values: [15, 20, 24, 25, 30] } },
          where: ["v0 / (10 * t) >= 0.006", "v0 / (10 * t) <= 0.02", isI("v0 / (10 * t)", 3)],
          answer: "v0 / (10 * t)", distractors: ["v0 / t", "10 * t / v0", "v0 / (20 * t)"],
          figure: (v, f) => {
            const s = f.svg(360, 150), yz = 96;
            s.add(f.zemin("buz", 20, 340, yz), f.nesne("stone", 50, yz - 26, 44, 26, ""), hizOk(f, 100, yz - 14, "v₀ = " + f.n(v.v0) + " m/s"),
              f.text(24, 24, FC(f, "curling taşı · ", "curling stone · ", "Curlingstein · ") + FC(f, "durma süresi ", "stopping time ", "Haltezeit ") + f.n(v.t) + " s", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay buz pistinde {v0} m/s ilk süratle bırakılan bir curling taşı, yalnız buzun uyguladığı kinetik sürtünme kuvvetinin etkisiyle düzgün yavaşlayarak {t} s sonra duruyor. Taş ile buz arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s², hava direnci önemsiz)",
            "A curling stone released on a horizontal ice rink with an initial speed of {v0} m/s slows down uniformly under the kinetic friction of the ice alone and stops after {t} s. What is the coefficient of kinetic friction between the stone and the ice? (g = 10 m/s², air resistance negligible)",
            "Ein Curlingstein, der auf einer waagerechten Eisbahn mit {v0} m/s losgelassen wird, wird nur durch die Gleitreibung des Eises gleichmäßig langsamer und hält nach {t} s an. Wie groß ist die Gleitreibungszahl zwischen Stein und Eis? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("Yavaşlama ivmesi a = v₀ / t = {v0} / {t} = {=v0/t:3} m/s².", "Deceleration a = v₀ / t = {v0} / {t} = {=v0/t:3} m/s².", "Verzögerung a = v₀ / t = {v0} / {t} = {=v0/t:3} m/s²."),
            w("Net kuvvet sürtünmedir: μ·m·g = m·a → μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):3} (a'yı μ sanmak g'yi unutmaktır).", "The net force is friction: μ·m·g = m·a → μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):3} (taking a as μ forgets g).", "Die Nettokraft ist die Reibung: μ·m·g = m·a → μ = a / g = {=v0/t:3} / 10 = {=v0/(10*t):3} (a für μ zu halten vergisst g).")]),
        },
        { // k2 hokey diski: ilk sürat ve DURMA MESAFESİ → μ
          vars: { v0: { values: [6, 8, 10] }, x: { values: [20, 25, 40, 50] } },
          where: ["v0 * v0 / (20 * x) <= 0.15", isI("v0 * v0 / (20 * x)", 3)],
          answer: "v0 * v0 / (20 * x)", distractors: ["v0 * v0 / (10 * x)", "v0 * v0 / (2 * x)", "v0 / (20 * x)"],
          figure: (v, f) => {
            const s = f.svg(360, 160), yz = 96, x0 = 40, px = 5 * v.x;
            s.add(f.zemin("buz", 20, 340, yz), f.nesne("puck", x0 - 16, yz - 12, 32, 12, ""), hizOk(f, x0 + 22, yz - 24, "v₀ = " + f.n(v.v0) + " m/s"),
              f.rect(x0 + px - 16, yz - 9, 32, 9, "ghost", 4), f.dimH(x0, x0 + px, yz + 30, "x = " + f.n(v.x) + " m", true, true),
              f.text(24, 22, FC(f, "hokey diski (yandan)", "hockey puck (side view)", "Eishockeypuck (Seitenansicht)"), { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay buz üzerinde {v0} m/s süratle vurulan bir hokey diski, yalnız buzun kinetik sürtünme kuvvetinin etkisiyle düzgün yavaşlayarak {x} m yol aldıktan sonra duruyor. Disk ile buz arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s², hava direnci önemsiz)",
            "A hockey puck hit across horizontal ice at {v0} m/s slows down uniformly under the kinetic friction of the ice alone and stops after travelling {x} m. What is the coefficient of kinetic friction between the puck and the ice? (g = 10 m/s², air resistance negligible)",
            "Ein Eishockeypuck wird auf waagerechtem Eis mit {v0} m/s geschlagen, wird nur durch die Gleitreibung des Eises gleichmäßig langsamer und hält nach {x} m an. Wie groß ist die Gleitreibungszahl zwischen Puck und Eis? (g = 10 m/s², Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("Son sürat 0: 0 = v₀² − 2·a·x → a = v₀² / (2x) = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s².", "Final speed 0: 0 = v₀² − 2·a·x → a = v₀² / (2x) = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s².", "Endgeschwindigkeit 0: 0 = v₀² − 2·a·x → a = v₀² / (2x) = {=v0*v0} / {=2*x} = {=v0*v0/(2*x):2} m/s²."),
            w("Sürtünme tek yatay kuvvettir: μ·g = a → μ = {=v0*v0/(2*x):2} / 10 = {=v0*v0/(20*x):3}.", "Friction is the only horizontal force: μ·g = a → μ = {=v0*v0/(2*x):2} / 10 = {=v0*v0/(20*x):3}.", "Die Reibung ist die einzige waagerechte Kraft: μ·g = a → μ = {=v0*v0/(2*x):2} / 10 = {=v0*v0/(20*x):3}.")]),
        },
        { // k3 kilitli tekerlekle kayan otomobil: fren izi uzunluğu ve μ → İLK SÜRAT
          unit: "m/s", decimals: 1,
          vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, mu: "pick(i, 0.5, 0.5, 0.8, 0.8, 0.6, 0.6, 0.6, 0.8)", x: "pick(i, 10, 40, 25, 16, 12, 27, 48, 36)" },
          answer: "sqrt(20 * mu * x)", distractors: ["sqrt(10 * mu * x)", "20 * mu * x", "sqrt(20 * x)"],
          figure: (v, f) => {
            const s = f.svg(360, 150), yz = 100, x0 = 50, px = 5 * v.x;
            s.add(f.ground(20, 340, yz), f.line(x0, yz - 3, x0 + px, yz - 3, "dash"), f.simge("car", x0 + px + 20, yz - 13),
              f.dimH(x0, x0 + px, yz + 24, FC(f, "fren izi ", "skid mark ", "Bremsspur ") + f.n(v.x) + " m", true, true),
              f.text(24, 24, "μ = " + f.n(v.mu), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Düz ve yatay bir yolda tekerlekleri kilitlenerek kayan bir otomobil, asfaltta {x} m uzunluğunda fren izi bırakarak duruyor. Lastik ile asfalt arasındaki kinetik sürtünme katsayısı {mu} ise otomobilin frenden önceki sürati kaç m/s'dir? (g = 10 m/s², yalnız sürtünme kuvveti yavaşlatıyor)",
            "A car skids with locked wheels on a straight horizontal road and stops, leaving a skid mark {x} m long. If the coefficient of kinetic friction between tyres and asphalt is {mu}, what was the car's speed before braking, in m/s? (g = 10 m/s², only friction slows it down)",
            "Ein Auto rutscht auf gerader waagerechter Straße mit blockierten Rädern und hinterlässt bis zum Stillstand eine {x} m lange Bremsspur. Die Gleitreibungszahl zwischen Reifen und Asphalt ist {mu}. Wie groß war die Geschwindigkeit vor dem Bremsen in m/s? (g = 10 m/s², nur die Reibung bremst)")),
          steps: X((w) => [
            w("Yavaşlama ivmesi kütleden bağımsızdır: a = μ·g = {mu} · 10 = {=10*mu} m/s².", "The deceleration does not depend on mass: a = μ·g = {mu} · 10 = {=10*mu} m/s².", "Die Verzögerung hängt nicht von der Masse ab: a = μ·g = {mu} · 10 = {=10*mu} m/s²."),
            w("v₀² = 2·a·x = 2 · {=10*mu} · {x} = {=20*mu*x} → v₀ = {=sqrt(20*mu*x):1} m/s.", "v₀² = 2·a·x = 2 · {=10*mu} · {x} = {=20*mu*x} → v₀ = {=sqrt(20*mu*x):1} m/s.", "v₀² = 2·a·x = 2 · {=10*mu} · {x} = {=20*mu*x} → v₀ = {=sqrt(20*mu*x):1} m/s.")]),
        },
        { // k4 masada itilip bırakılan kitap: μ ve ilk sürat → DURMA SÜRESİ
          unit: "s", decimals: 2,
          vars: { v0: { values: [1, 1.5, 2, 3] }, mu: { values: [0.2, 0.25, 0.3, 0.4, 0.5] } },
          where: [isI("v0 / (10 * mu)", 2)],
          answer: "v0 / (10 * mu)", distractors: ["v0 / mu", "v0 / (20 * mu)", "10 * mu / v0"],
          figure: (v, f) => {
            const s = f.svg(360, 160), yz = 80;
            s.add(f.rect(30, yz, 300, 10, "obj"), f.line(50, yz + 10, 50, 150, "ln thick"), f.line(310, yz + 10, 310, 150, "ln thick"),
              f.rect(70, yz - 14, 60, 14, "obj", 2), f.line(74, yz - 7, 128, yz - 7, "thin"), hizOk(f, 136, yz - 8, "v₀ = " + f.n(v.v0) + " m/s"),
              f.text(24, 22, FC(f, "masa: μ = ", "table: μ = ", "Tisch: μ = ") + f.n(v.mu), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir masada duran bir kitaba hızlıca vurulup bırakılıyor; kitap {v0} m/s süratle kaymaya başlıyor. Kitap ile masa arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre kitap kaç s sonra durur? (g = 10 m/s², bırakıldıktan sonra yatayda yalnız sürtünme etki ediyor)",
            "A book on a horizontal table is given a quick push and released; it starts sliding at {v0} m/s. If the coefficient of kinetic friction between the book and the table is {mu}, after how many seconds does the book stop? (g = 10 m/s², after release only friction acts horizontally)",
            "Ein Buch auf einem waagerechten Tisch erhält einen kurzen Stoß und rutscht mit {v0} m/s los. Die Gleitreibungszahl zwischen Buch und Tisch ist {mu}. Nach wie vielen Sekunden hält das Buch an? (g = 10 m/s², nach dem Loslassen wirkt waagerecht nur die Reibung)")),
          steps: X((w) => [
            w("Sürtünme kuvveti μ·m·g, net kuvvettir: a = μ·g = {mu} · 10 = {=10*mu} m/s² (yavaşlama).", "The friction force μ·m·g is the net force: a = μ·g = {mu} · 10 = {=10*mu} m/s² (deceleration).", "Die Reibungskraft μ·m·g ist die Nettokraft: a = μ·g = {mu} · 10 = {=10*mu} m/s² (Verzögerung)."),
            w("t = v₀ / a = {v0} / {=10*mu} = {=v0/(10*mu):2} s.", "t = v₀ / a = {v0} / {=10*mu} = {=v0/(10*mu):2} s.", "t = v₀ / a = {v0} / {=10*mu} = {=v0/(10*mu):2} s.")]),
        },
        { // k5 karda kayan kızak: kütle ve sürtünme KUVVETİ verili → DURMA MESAFESİ
          unit: "m", decimals: 1,
          vars: { m: { values: [20, 30, 40] }, fs: { values: [20, 30, 40, 60] }, v0: { values: [2, 3, 4] } },
          where: ["m * v0 * v0 / (2 * fs) >= 1", "m * v0 * v0 / (2 * fs) <= 20", isI("m * v0 * v0 / (2 * fs)", 1)],
          answer: "m * v0 * v0 / (2 * fs)", distractors: ["v0 * v0 / (2 * fs)", "m * v0 * v0 / fs", "m * v0 / (2 * fs)"],
          figure: (v, f) => {
            const s = f.svg(360, 150), yz = 100, xs = 130;
            s.add(f.zemin("kar", 20, 340, yz), f.nesne("sled", xs, yz - 32, 70, 32, ""), hizOk(f, xs + 84, yz - 22, "v₀ = " + f.n(v.v0) + " m/s"),
              f.arrow(xs - 4, yz - 6, xs - 60, yz - 6, "ln", 8), f.text(xs - 32, yz - 20, "f = " + f.n(v.fs) + " N", { halo: true }),
              f.text(xs + 35, 30, "m = " + f.n(v.m) + " kg", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir çocuk, yüküyle birlikte kütlesi {m} kg olan kızağını yatay karlı zeminde {v0} m/s süratle bırakıyor. Kızak kayarken ona etki eden kinetik sürtünme kuvveti {fs} N'dur ve başka yatay kuvvet yoktur. Kızak durana kadar kaç m yol alır?",
            "A child releases a sled, whose mass with its load is {m} kg, on horizontal snow at {v0} m/s. While it slides, the kinetic friction force on it is {fs} N and there is no other horizontal force. How far does the sled travel before it stops, in m?",
            "Ein Kind lässt seinen Schlitten (Masse mit Ladung {m} kg) auf waagerechtem Schnee mit {v0} m/s los. Beim Gleiten wirkt auf ihn eine Gleitreibungskraft von {fs} N und keine andere waagerechte Kraft. Welchen Weg legt der Schlitten bis zum Stillstand zurück, in m?")),
          steps: X((w) => [
            w("Newton'ın 2. yasası: a = f / m = {fs} / {m} = {=fs/m:2} m/s² (yavaşlama).", "Newton's second law: a = f / m = {fs} / {m} = {=fs/m:2} m/s² (deceleration).", "Zweites newtonsches Gesetz: a = f / m = {fs} / {m} = {=fs/m:2} m/s² (Verzögerung)."),
            w("0 = v₀² − 2·a·x → x = v₀² / (2a) = {=v0*v0} / {=2*fs/m:2} = {=m*v0*v0/(2*fs):1} m.", "0 = v₀² − 2·a·x → x = v₀² / (2a) = {=v0*v0} / {=2*fs/m:2} = {=m*v0*v0/(2*fs):1} m.", "0 = v₀² − 2·a·x → x = v₀² / (2a) = {=v0*v0} / {=2*fs/m:2} = {=m*v0*v0/(2*fs):1} m.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
