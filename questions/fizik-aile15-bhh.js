// FİZİK · bhh (12. sınıf) — kolay kalıplar (K14 parti 12, aile-15, 2026-12-07). Aile adları aile-13 açık uçlularla aynı.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile15-bhh.js) yeniden hesaplar. π = 3, g = 10 m/s² (metinde belirtilir).
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const olcekYok = (f, y, tr, en, de) => f.text(170, y, FC(f, tr, en, de), { halo: true, cls: "mut", size: 11 });

  // ---------- fiz12-bhh-yay-enerji-kolay: toplam mekanik / depolanan enerji E = ½·k·A² ----------
  { // aile bhh-yay-enerji
    const kEt = (f, v) => "k = " + f.n(v.k) + " N/m";
    const yayNot = (f, y) => olcekYok(f, y, "(yay ölçekli değil)", "(spring not to scale)", "(Feder nicht maßstäblich)");
    const figs = {
      1: (v, f) => { // hava rayında araba, yay gerilmiş (4 px/cm)
        const s = f.svg(340, 148), xO = 170, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO + Ap, bw: 46, bh: 28, tur: "cart", ad: FC(f, "araba", "cart", "Wagen"), zemin: "plain", xEnd: 330, xO, adO: "x = 0", A: Ap, adA: "A = " + f.n(v.A) + " cm" }), f.text(90, 54, kEt(f, v), { halo: true }), yayNot(f, 142));
        return s;
      },
      2: (v, f) => { // sıkıştırılmış yaylı kızak, kar (4 px/cm)
        const s = f.svg(340, 148), xO = 190, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO - Ap, bw: 50, bh: 26, tur: "sled", ad: FC(f, "kızak", "sled", "Schlitten"), zemin: "kar", xEnd: 330, xO, adO: "x = 0" }), f.dimH(xO - Ap, xO, 62, "A = " + f.n(v.A) + " cm", false, true), f.text(90, 40, kEt(f, v), { halo: true }), yayNot(f, 142));
        return s;
      },
      3: (v, f) => { // vagon tamponu, yay A kadar sıkışmış (4 px/cm)
        const s = f.svg(340, 148), xO = 210, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO - Ap, bw: 60, bh: 30, tur: "wagon", ad: FC(f, "vagon", "wagon", "Waggon"), zemin: "ray", xEnd: 330, xO, adO: "x = 0" }), f.dimH(xO - Ap, xO, 50, "A = " + f.n(v.A) + " cm", false, true), f.text(86, 24, kEt(f, v), { halo: true }), yayNot(f, 142));
        return s;
      },
      4: (v, f) => { // buz üstünde disk, yay gerilmiş (4 px/cm)
        const s = f.svg(340, 148), xO = 160, Ap = v.A * 4;
        s.add(f.yatayYay({ xW: 20, yZ: 94, xc: xO + Ap, bw: 44, bh: 22, tur: "puck", ad: FC(f, "disk", "puck", "Puck"), zemin: "buz", xEnd: 330, xO, adO: "x = 0", A: Ap, adA: "A = " + f.n(v.A) + " cm" }), f.text(90, 54, kEt(f, v), { halo: true }), yayNot(f, 142));
        return s;
      },
      5: (v, f) => { // dikey yay: tavandan asılı kova (3 px/cm)
        const s = f.svg(340, 226), Ap = v.A * 3, yO = 100;
        s.add(f.duseyYay({ cx: 150, yT: 14, yc: yO + Ap, bw: 36, bh: 30, tur: "bucket", ad: FC(f, "kova", "bucket", "Eimer"), yO: yO, A: Ap, adA: "A = " + f.n(v.A) + " cm", adO: "x = 0" }), f.text(200, 40, kEt(f, v), { halo: true, a: "start" }), yayNot(f, 218));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-yay-enerji-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-yay-enerji",
      vars: { k: { values: [100, 200, 400, 500, 800] }, A: { values: [5, 10, 20, 25] } },
      where: [ex("0.5 * k * A * A / 10000", 2)],
      answer: "0.5 * k * A * A / 10000", unit: "J",
      distractors: ["0.5 * k * A / 100", "k * A * A / 10000", "0.5 * k * A * A", "k * A / 100"],
      steps: X((w) => [
        w("Uç noktada cisim bir an durur; bu anda tüm enerji yay enerjisidir. Genliği metreye çevir: A = {A} cm = {=A/100:2} m.", "At the end point the body is momentarily at rest, so all the energy is spring energy. Convert the amplitude to metres: A = {A} cm = {=A/100:2} m.", "Am Umkehrpunkt ruht der Körper kurz, die gesamte Energie ist also Federenergie. Rechne die Amplitude in Meter um: A = {A} cm = {=A/100:2} m."),
        w("E = ½·k·A² = ½ · {k} · {=A/100:2}² = {=0.5*k*A*A/10000:2} J.", "E = ½·k·A² = ½ · {k} · {=A/100:2}² = {=0.5*k*A*A/10000:2} J.", "E = ½·k·A² = ½ · {k} · {=A/100:2}² = {=0.5*k*A*A/10000:2} J.")]),
      scenarios: [
        { // k1: hava rayında araba, yay gerilmiş
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz bir hava rayında, yay sabiti k = {k} N/m olan yatay bir yaya bağlı araba denge konumundan A = {A} cm uzağa çekilip bırakılıyor ve basit harmonik hareket yapıyor. Sistemin toplam mekanik enerjisi kaç J'dür?",
            "On a frictionless air track a cart attached to a horizontal spring of spring constant k = {k} N/m is pulled A = {A} cm from its equilibrium position and released, performing simple harmonic motion. What is the total mechanical energy of the system, in J?",
            "Auf einer reibungsfreien Luftkissenbahn wird ein an einer waagerechten Feder (Federkonstante k = {k} N/m) befestigter Wagen um A = {A} cm aus der Gleichgewichtslage ausgelenkt und losgelassen; er führt eine harmonische Schwingung aus. Wie groß ist die mechanische Gesamtenergie des Systems, in J?")),
        },
        { // k2: sıkıştırılmış yaylı kızak
          figure: figs[2],
          text: X((w) => w("Karla kaplı sürtünmesiz düz bir yüzeyde duran kızak, k = {k} N/m'lik yatay bir yayı doğal boyundan A = {A} cm sıkıştıracak biçimde duvara dayanmıştır ve henüz bırakılmamıştır. Yayda depolanan enerji kaç J'dür?",
            "On a frictionless level snow surface a sled is held against a wall so that it compresses a horizontal spring of k = {k} N/m by A = {A} cm from its natural length; it has not been released yet. How much energy is stored in the spring, in J?",
            "Auf einer reibungsfreien ebenen Schneefläche wird ein Schlitten an einer Wand so gehalten, dass er eine waagerechte Feder (k = {k} N/m) um A = {A} cm gegenüber ihrer natürlichen Länge zusammendrückt; er ist noch nicht losgelassen. Wie viel Energie ist in der Feder gespeichert, in J?")),
        },
        { // k3: vagon tamponu
          figure: figs[3],
          text: X((w) => w("Bir hat sonundaki tampon yayı (k = {k} N/m), ona çarpan vagon tarafından en fazla A = {A} cm sıkıştırılıyor; o anda vagon bir an durur ve kinetik enerjisinin tamamı yayda depolanmıştır. Bu enerji kaç J'dür? (Sürtünme yok.)",
            "A buffer spring (k = {k} N/m) at the end of a track is compressed by at most A = {A} cm by a wagon hitting it; at that instant the wagon is momentarily at rest and all of its kinetic energy is stored in the spring. How large is this energy, in J? (No friction.)",
            "Eine Pufferfeder (k = {k} N/m) am Gleisende wird von einem aufprallenden Waggon höchstens um A = {A} cm zusammengedrückt; in diesem Augenblick steht der Waggon kurz still und seine gesamte kinetische Energie ist in der Feder gespeichert. Wie groß ist diese Energie, in J? (Keine Reibung.)")),
        },
        { // k4: buz üstünde disk
          figure: figs[4],
          text: X((w) => w("Buz pistinde yay sabiti k = {k} N/m olan yatay bir yaya bağlı disk, denge konumundan A = {A} cm çekilip serbest bırakılıyor; sürtünme önemsizdir. Hareket boyunca değişmeyen toplam mekanik enerji kaç J'dür?",
            "On an ice rink a puck attached to a horizontal spring of spring constant k = {k} N/m is pulled A = {A} cm from its equilibrium position and released; friction is negligible. How large is the total mechanical energy, which stays constant during the motion, in J?",
            "Auf einer Eisfläche wird ein Puck, der an einer waagerechten Feder (Federkonstante k = {k} N/m) hängt, um A = {A} cm aus der Gleichgewichtslage gezogen und losgelassen; die Reibung ist vernachlässigbar. Wie groß ist die mechanische Gesamtenergie, die während der Bewegung konstant bleibt, in J?")),
        },
        { // k5: dikey yay, asılı kova
          figure: figs[5],
          text: X((w) => w("Tavandan sarkan k = {k} N/m'lik bir yayın ucundaki kova, denge konumundan A = {A} cm aşağı çekilip bırakılınca düşey doğrultuda basit harmonik hareket yapıyor. Denge konumuna göre hareketin toplam enerjisi E = ½·k·A² ile verilir; E kaç J'dür?",
            "A bucket on the end of a ceiling spring with k = {k} N/m is pulled A = {A} cm below its equilibrium position and released, performing simple harmonic motion in the vertical direction. Relative to the equilibrium position the total energy of the motion is E = ½·k·A². What is E, in J?",
            "Ein Eimer am Ende einer Deckenfeder mit k = {k} N/m wird um A = {A} cm unter die Gleichgewichtslage gezogen und losgelassen und führt eine harmonische Schwingung in senkrechter Richtung aus. Bezogen auf die Gleichgewichtslage ist die Gesamtenergie der Bewegung E = ½·k·A². Wie groß ist E, in J?")),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-sarkac-acisal-frekans-kolay: basit sarkacın açısal frekansı ω = √(g/L) ----------
  { // aile bhh-sarkac
    const sark = (f, px, py, Lp, r, adL) => {
      const a = Math.PI / 18, bx0 = px + Lp * Math.sin(a), by0 = py + Lp * Math.cos(a);
      return f.sarkac({ px, py, L: Lp, aci: 10, r, iki: true }) + f.uzaklik(px, py, bx0, by0, "", -16) + f.text((px + bx0) / 2 + 24, (py + by0) / 2, adL, { a: "start", cls: "mut", halo: true });
    };
    const not = (f, y) => olcekYok(f, y, "(genlik ölçekli değil)", "(amplitude not to scale)", "(Amplitude nicht maßstäblich)");
    const Lm = (f, v) => "L = " + f.n(v.L) + " m";
    const figs = {
      1: (v, f) => { // duvar saati (60 px/m + 20)
        const s = f.svg(340, 200), Lp = v.L * 60 + 20;
        s.add(f.rect(70, 8, 200, Lp + 76, "obj", 6), f.rect(90, 12, 160, 16, "thin", 3), sark(f, 170, 36, Lp, 9, Lm(f, v)), not(f, Lp + 98));
        return s;
      },
      2: (v, f) => { // Ay yüzeyi: sehpa (boy ölçekli değil)
        const s = f.svg(340, 216), Lp = 110;
        s.add(f.ground(10, 330, 176), f.line(80, 176, 80, 28), f.line(80, 28, 224, 28), sark(f, 190, 28, Lp, 9, Lm(f, v)), f.text(14, 14, FC(f, "Ay yüzeyi: g = ", "Lunar surface: g = ", "Mondoberfläche: g = ") + f.n(v.g) + " m/s²", { halo: true, a: "start" }), not(f, 208));
        return s;
      },
      3: (v, f) => { // Mars yüzeyi
        const s = f.svg(340, 216), Lp = 110;
        s.add(f.ground(10, 330, 176), f.line(80, 176, 80, 28), f.line(80, 28, 224, 28), sark(f, 190, 28, Lp, 9, Lm(f, v)), f.text(14, 14, FC(f, "Mars yüzeyi: g = ", "Martian surface: g = ", "Marsoberfläche: g = ") + f.n(v.g) + " m/s²", { halo: true, a: "start" }), not(f, 208));
        return s;
      },
      4: (v, f) => { // Foucault sarkacı: tavan–zemin (boy ölçekli değil)
        const s = f.svg(340, 216), Lp = 130;
        s.add(sark(f, 170, 12, Lp, 12, Lm(f, v)), f.ground(40, 300, 172), not(f, 200));
        return s;
      },
      5: (v, f) => { // salıncak (40 px/m)
        const s = f.svg(340, 160), Lp = v.L * 40;
        s.add(f.salincak({ cx: 170, yT: 12, L: Lp, w: 34, aci: 12, tavanW: 56 }), f.ground(30, 310, 12 + Lp + 40), f.dimV(244, 12, 12 + Lp, Lm(f, v), false, true), not(f, 152));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-sarkac-acisal-frekans-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-sarkac",
      answer: "sqrt(g / L)", unit: "rad/s",
      distractors: ["sqrt(L / g)", "g / L", "6 * sqrt(L / g)", "sqrt(g * L)"],
      steps: X((w) => [
        w("Küçük genlikli basit sarkacın açısal frekansı yalnız boya ve yerçekimi ivmesine bağlıdır: ω = √(g/L).", "For a simple pendulum of small amplitude the angular frequency depends only on the length and the gravitational acceleration: ω = √(g/L).", "Bei einem einfachen Pendel kleiner Amplitude hängt die Kreisfrequenz nur von Länge und Fallbeschleunigung ab: ω = √(g/L)."),
        w("ω = √({g} / {L}) = {=sqrt(g/L):2} rad/s.", "ω = √({g} / {L}) = {=sqrt(g/L):2} rad/s.", "ω = √({g} / {L}) = {=sqrt(g/L):2} rad/s.")]),
      scenarios: [
        { // k1: duvar saati
          vars: { L: { values: [0.4, 0.625, 1.6, 2.5] }, g: "10" }, where: [ex("sqrt(g / L)", 2)], figure: figs[1],
          text: X((w) => w("Bir duvar saatinin sarkacı, {L} m boyunda hafif bir çubuğun ucundaki küçük bir bobinden oluşur ve küçük açılarla salınır (g = 10 m/s²). Sarkacın açısal frekansı ω kaç rad/s'dir? (ω = √(g/L))",
            "The pendulum of a wall clock is a small bob on the end of a light rod {L} m long and swings through small angles (g = 10 m/s²). What is the angular frequency ω of the pendulum, in rad/s? (ω = √(g/L))",
            "Das Pendel einer Wanduhr besteht aus einem kleinen Gewicht am Ende einer leichten Stange von {L} m Länge und schwingt mit kleinen Winkeln (g = 10 m/s²). Wie groß ist die Kreisfrequenz ω des Pendels, in rad/s? (ω = √(g/L))")),
        },
        { // k2: Ay yüzeyi
          vars: { L: { values: [0.1, 0.4, 1.6, 6.4] }, g: "1.6" }, where: [ex("sqrt(g / L)", 2), "L != g"], figure: figs[2],
          text: X((w) => w("Bir astronot, Ay yüzeyinde (g = {g} m/s²) boyu {L} m olan bir sarkacı küçük açıyla salındırıyor. Sarkacın açısal frekansı ω kaç rad/s'dir? (ω = √(g/L))",
            "An astronaut sets a pendulum of length {L} m swinging through a small angle on the surface of the Moon (g = {g} m/s²). What is the angular frequency ω of the pendulum, in rad/s? (ω = √(g/L))",
            "Ein Astronaut lässt auf der Mondoberfläche (g = {g} m/s²) ein Pendel der Länge {L} m mit kleinem Winkel schwingen. Wie groß ist die Kreisfrequenz ω des Pendels, in rad/s? (ω = √(g/L))")),
        },
        { // k3: Mars yüzeyi
          vars: { L: { values: [0.225, 0.9, 3.6] }, g: "3.6" }, where: [ex("sqrt(g / L)", 2), "L != g"], figure: figs[3],
          text: X((w) => w("Mars yüzeyinde yerçekimi ivmesi yaklaşık {g} m/s²'dir. Burada {L} m boyunda bir sarkaç küçük açılarla salındırılıyor. Sarkacın açısal frekansı ω kaç rad/s'dir? (ω = √(g/L))",
            "On the surface of Mars the gravitational acceleration is about {g} m/s². A pendulum {L} m long is set swinging here through small angles. What is the angular frequency ω of the pendulum, in rad/s? (ω = √(g/L))",
            "Auf der Marsoberfläche beträgt die Fallbeschleunigung etwa {g} m/s². Hier wird ein Pendel der Länge {L} m mit kleinen Winkeln zum Schwingen gebracht. Wie groß ist die Kreisfrequenz ω des Pendels, in rad/s? (ω = √(g/L))")),
        },
        { // k4: Foucault sarkacı
          vars: { L: { values: [22.5, 40, 62.5, 160] }, g: "10" }, where: [ex("sqrt(g / L)", 2)], figure: figs[4],
          text: X((w) => w("Bir müzenin kubbesinden, {L} m uzunluğunda ince bir telle ağır bir küre (Foucault sarkacı) asılmıştır ve küçük genlikle salınır (g = 10 m/s²). Sarkacın açısal frekansı ω kaç rad/s'dir? (ω = √(g/L))",
            "A heavy sphere (a Foucault pendulum) hangs from the dome of a museum on a thin wire {L} m long and swings with a small amplitude (g = 10 m/s²). What is the angular frequency ω of the pendulum, in rad/s? (ω = √(g/L))",
            "Von der Kuppel eines Museums hängt an einem dünnen Draht der Länge {L} m eine schwere Kugel (Foucault-Pendel), die mit kleiner Amplitude schwingt (g = 10 m/s²). Wie groß ist die Kreisfrequenz ω des Pendels, in rad/s? (ω = √(g/L))")),
        },
        { // k5: salıncak
          vars: { L: { values: [1.6, 2.5, 0.625] }, g: "10" }, where: [ex("sqrt(g / L)", 2)], figure: figs[5],
          text: X((w) => w("Bir oyun parkındaki salıncağın zincirleri çocuğun ağırlık merkezine kadar {L} m uzunluğundadır; salıncak küçük genlikli bir sarkaç gibi salınır (g = 10 m/s²). Salınımın açısal frekansı ω kaç rad/s'dir? (ω = √(g/L))",
            "The chains of a playground swing reach the child's centre of mass over a length of {L} m, and the swing moves like a pendulum of small amplitude (g = 10 m/s²). What is the angular frequency ω of the motion, in rad/s? (ω = √(g/L))",
            "Die Ketten einer Spielplatzschaukel reichen bis zum Schwerpunkt des Kindes über eine Länge von {L} m, und die Schaukel schwingt wie ein Pendel kleiner Amplitude (g = 10 m/s²). Wie groß ist die Kreisfrequenz ω der Bewegung, in rad/s? (ω = √(g/L))")),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-xt-denklem-kolay: x = A·sin(ωt) denkleminden periyodu okuma (T = 2π/ω, π = 3) ----------
  { // aile bhh-xt-denklem
    const eq = (f, v, fn, bir) => "x = " + f.n(v.A) + "·" + fn + "(" + f.n(v.w) + "t)  [" + bir + "]";
    const figs = {
      1: (v, f) => { // buz üstünde yay–blok
        const s = f.svg(340, 146), xO = 170;
        s.add(f.yatayYay({ xW: 20, yZ: 100, xc: xO, bw: 46, bh: 28, tur: "crate", ad: "m", zemin: "buz", xEnd: 330, xO, adO: "x = 0", A: 60, adA: "A", iki: true }), f.arrow(250, 52, 300, 52, "ln", 8), f.text(305, 52, "x", { a: "start", cls: "b", halo: true }), f.text(170, 14, eq(f, v, "sin", "m"), { halo: true }));
        return s;
      },
      2: (v, f) => { // hoparlör zarı
        const s = f.svg(340, 150), cx = 130, cy = 80;
        s.add(f.rect(cx - 70, cy - 40, 50, 80, "obj", 4), f.poly([[cx - 20, cy - 14], [cx + 40, cy - 40], [cx + 40, cy + 40], [cx - 20, cy + 14]]), f.line(cx + 40, cy - 40, cx + 40, cy + 40, "dash"), f.arrow(cx + 70, cy, cx + 150, cy, "ln", 8), f.text(cx + 158, cy, "x", { a: "start", cls: "b", halo: true }),
          f.text(cx + 40, cy + 54, FC(f, "zar (x = 0)", "cone (x = 0)", "Membran (x = 0)"), { halo: true }), f.text(170, 14, eq(f, v, "cos", "mm"), { halo: true }));
        return s;
      },
      3: (v, f) => { // gökdelen
        const s = f.svg(340, 190), cx = 130;
        s.add(f.ground(30, 250, 156), f.poly([[cx - 22, 156], [cx - 16, 40], [cx + 16, 40], [cx + 22, 156]]), f.poly([[cx - 22 + 38, 156], [cx - 16 + 38, 40], [cx + 16 + 38, 40], [cx + 22 + 38, 156]], "ghost"), f.line(cx, 40, cx, 156, "dash"),
          f.arrow(cx + 70, 40, cx + 130, 40, "ln", 8), f.text(cx + 136, 40, "x", { a: "start", cls: "b", halo: true }), f.text(cx, 174, FC(f, "denge konumu (ölçekli değil)", "equilibrium (not to scale)", "Gleichgewicht (nicht maßstäblich)"), { halo: true, cls: "mut" }), f.text(170, 14, eq(f, v, "sin", "cm"), { halo: true }));
        return s;
      },
      4: (v, f) => { // motor pistonu
        const s = f.svg(340, 160), yc = 88;
        s.add(f.rect(40, yc - 34, 150, 68, "obj", 3), f.rect(100, yc - 28, 24, 56, "obj", 2), f.line(124, yc, 210, yc, "ln thick"), f.circle(250, yc, 26), f.dot(250, yc, 3), f.line(250, yc, 266, yc - 14), f.line(210, yc, 266, yc - 14),
          f.line(112, yc - 40, 112, yc + 40, "dash"), f.text(112, yc + 52, "x = 0", { cls: "b", halo: true }), f.arrow(60, 34, 130, 34, "ln", 8), f.text(138, 34, "x", { a: "start", cls: "b", halo: true }), f.text(170, 12, eq(f, v, "cos", "cm"), { halo: true }));
        return s;
      },
      5: (v, f) => { // dalgada şamandıra
        const s = f.svg(340, 180), y0 = 100;
        s.add(f.su(20, 300, y0 + 8), f.circle(160, y0 - 6, 10), f.line(160, y0 - 16, 160, y0 - 34), f.line(150, y0 + 5, 170, y0 + 5, "thin"), f.line(60, y0, 290, y0, "dash"), f.text(296, y0, "x = 0", { a: "start", halo: true, cls: "b" }),
          f.arrow(60, y0 + 50, 60, y0 - 50, "ln", 8), f.text(60, y0 - 62, "x", { cls: "b", halo: true }), f.text(200, 14, eq(f, v, "sin", "m"), { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-xt-denklem-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-xt-denklem",
      answer: "6 / w", unit: "s",
      where: [ex("6 / w", 1), "w != 6"],
      distractors: ["w / 6", "1 / w", "6 * w", "w"],
      steps: X((w) => [
        w("Denklem x = A·sin(ωt) (ya da A·cos(ωt)) biçimindedir; t'nin katsayısı açısal frekanstır: ω = {w} rad/s.", "The equation has the form x = A·sin(ωt) (or A·cos(ωt)); the coefficient of t is the angular frequency: ω = {w} rad/s.", "Die Gleichung hat die Form x = A·sin(ωt) (oder A·cos(ωt)); der Koeffizient von t ist die Kreisfrequenz: ω = {w} rad/s."),
        w("T = 2π/ω = 2 · 3 / {w} = {=6/w:1} s.", "T = 2π/ω = 2 · 3 / {w} = {=6/w:1} s.", "T = 2π/ω = 2 · 3 / {w} = {=6/w:1} s.")]),
      scenarios: [
        { // k1: buz üstünde yay–blok
          vars: { A: { values: [0.1, 0.2, 0.25, 0.5] }, w: { values: [1, 1.5, 2, 3, 4, 12] } }, figure: figs[1],
          text: X((w) => w("Sürtünmesiz buz yüzeyinde yaya bağlı bir bloğun konumu, denge noktasından ölçüldüğünde x = {A}·sin({w}t) denklemiyle verilir (x metre, t saniye). Bloğun periyodu kaç s'dir? (π = 3)",
            "The position of a block attached to a spring on frictionless ice, measured from the equilibrium point, is given by x = {A}·sin({w}t) (x in metres, t in seconds). What is the period of the block, in s? (π = 3)",
            "Die Lage eines an einer Feder befestigten Blocks auf reibungsfreiem Eis ist, vom Gleichgewichtspunkt aus gemessen, durch x = {A}·sin({w}t) gegeben (x in Metern, t in Sekunden). Wie groß ist die Periodendauer des Blocks, in s? (π = 3)")),
        },
        { // k2: hoparlör zarı
          vars: { A: { values: [0.5, 1, 1.5, 2] }, w: { values: [1, 1.5, 2, 3, 4, 12] } }, figure: figs[2],
          text: X((w) => w("Bir hoparlörün zarının denge konumundan uzaklığı x = {A}·cos({w}t) denklemiyle verilir (x milimetre, t saniye). Zarın titreşim periyodu kaç s'dir? (π = 3)",
            "The displacement of a loudspeaker cone from its rest position is given by x = {A}·cos({w}t) (x in millimetres, t in seconds). What is the period of vibration of the cone, in s? (π = 3)",
            "Die Auslenkung einer Lautsprechermembran aus ihrer Ruhelage ist durch x = {A}·cos({w}t) gegeben (x in Millimetern, t in Sekunden). Wie groß ist die Schwingungsdauer der Membran, in s? (π = 3)")),
        },
        { // k3: gökdelen
          vars: { A: { values: [10, 15, 20, 30] }, w: { values: [1, 1.5, 2, 3] } }, figure: figs[3],
          text: X((w) => w("Rüzgârda sallanan yüksek bir binanın tepesinin denge konumundan yatay uzaklığı x = {A}·sin({w}t) denklemiyle modelleniyor (x santimetre, t saniye). Bu salınımın periyodu kaç s'dir? (π = 3)",
            "The horizontal displacement of the top of a tall building swaying in the wind from its equilibrium position is modelled by x = {A}·sin({w}t) (x in centimetres, t in seconds). What is the period of this oscillation, in s? (π = 3)",
            "Die waagerechte Auslenkung der Spitze eines hohen, im Wind schwankenden Gebäudes aus der Gleichgewichtslage wird durch x = {A}·sin({w}t) modelliert (x in Zentimetern, t in Sekunden). Wie groß ist die Periodendauer dieser Schwingung, in s? (π = 3)")),
        },
        { // k4: motor pistonu
          vars: { A: { values: [3, 4, 5, 6] }, w: { values: [3, 4, 12] } }, figure: figs[4],
          text: X((w) => w("Bir motordaki pistonun silindir ortasından uzaklığı x = {A}·cos({w}t) denklemiyle verilir (x santimetre, t saniye). Pistonun bir tam gidiş–dönüşünün süresi (periyot) kaç s'dir? (π = 3)",
            "The distance of a piston in an engine from the middle of the cylinder is given by x = {A}·cos({w}t) (x in centimetres, t in seconds). How long does one complete back-and-forth stroke of the piston take (the period), in s? (π = 3)",
            "Der Abstand eines Motorkolbens von der Zylindermitte ist durch x = {A}·cos({w}t) gegeben (x in Zentimetern, t in Sekunden). Wie lange dauert ein vollständiges Hin und Her des Kolbens (die Periodendauer), in s? (π = 3)")),
        },
        { // k5: dalgada şamandıra
          vars: { A: { values: [0.5, 1, 1.5] }, w: { values: [1, 1.5, 2, 3] } }, figure: figs[5],
          text: X((w) => w("Denizde dalgalarla inip çıkan bir şamandıranın deniz seviyesinden yüksekliği x = {A}·sin({w}t) denklemiyle verilir (x metre, t saniye). Şamandıranın periyodu kaç s'dir? (π = 3)",
            "The height of a buoy bobbing on sea waves above sea level is given by x = {A}·sin({w}t) (x in metres, t in seconds). What is the period of the buoy, in s? (π = 3)",
            "Die Höhe einer auf Meereswellen auf und ab schwankenden Boje über dem Meeresspiegel ist durch x = {A}·sin({w}t) gegeben (x in Metern, t in Sekunden). Wie groß ist die Periodendauer der Boje, in s? (π = 3)")),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
