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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
