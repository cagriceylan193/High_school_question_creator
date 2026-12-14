// FİZİK · tork (11. sınıf) — K14 aile-50 (#108).
//   kol-aktarim (zor): kolda/dişlide tork dengesi ile iletilen kuvvet, ardından ikinci bir ilişki (sürtünme, Hooke yasası,
//                      kaldırma kuvveti, basınç, ikinci bir dişlide tork dengesi). Her kurgu iki ayrı adımdır.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar.
(function () {
  "use strict";

  // ================= fiz11-tork-kol-aktarim-zor =================
  // İki ayrı adım: (1) kolda tork dengesi ile kolun ilettiği kuvvet → (2) ikinci yasa/ilişki
  // (sürtünme f = μ·N, Hooke F = k·x, kaldırma kuvveti, basınç P = F/A, ikinci bir dişlide tork).
  {
    const { X, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const mentese = (f, x, y) => f.poly([[x, y], [x - 10, y + 16], [x + 10, y + 16]], "obj") + f.line(x - 16, y + 16, x + 16, y + 16) + f.dot(x, y, 3);
    const yayParca = (f, cx, cy, R, a1, a2) => { // yalnız görünen yay (derece; 0 sağ, saat yönünün tersi)
      const p = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    };
    const fig = (kind) => (v, f) => {
      if (kind === "fren") { // pabuçlu fren levyesi: O menteşe, pabuç b'de tambura bastırır, F a'da
        const s = f.svg(340, 192), y = 64, xr = 300, xb = 40 + 260 * v.b / v.a, R = 32;
        s.add(f.rect(40, y - 4, 260, 8, "obj"), mentese(f, 40, y + 4), lg(f, 26, y - 12, "O", "middle", "b"));
        s.add(f.rect(xb - 14, y + 4, 28, 10, "obj", 2), yayParca(f, xb, y + 14 + R, R, 0, 180), f.line(xb - R, y + 14 + R, xb + R, y + 14 + R, "dash"), f.dot(xb, y + 14 + R, 2.5));
        s.add(lg(f, xb + R + 8, y + 34, FC(f, "tambur", "drum", "Trommel")), f.arrow(xr, y - 50, xr, y - 6, "acc", 8), lg(f, xr - 10, y - 38, "F = " + f.$("F") + " N", "end", "b"));
        // b ölçüsü kısa olabilir: etiketi ölçü çizgisinin altına boşlukla yazılır (uç çizgilerine binmesin)
        s.add(f.dimH(40, xb, 124, "", true, true), lg(f, (40 + xb) / 2, 144, "b = " + f.$("b") + " cm", "middle"), f.dimH(40, xr, 166, "a = " + f.$("a") + " cm", true, true));
        return s;
      }
      if (kind === "yay") { // duvara menteşeli türdeş çubuk, tavana bağlı düşey yayla yatay tutuluyor
        const s = f.svg(340, 194), y = 112, W = 240 * v.L / 1.5, xd = 40 + W * v.d / v.L;
        s.add(f.duvar(40, 40, 150, -1), f.rect(40, y - 4, W, 8, "obj"), f.dot(40, y, 3), f.tavan(xd - 34, xd + 34, 26), f.yayCiz(xd, 26, xd, y - 4, 8, 7));
        s.add(lg(f, xd + 14, 58, "k = " + f.$("k") + " N/m"), lg(f, xd + 14, 82, "x = ?", "start", "b"), lg(f, 52, y - 18, "M = " + f.$("M") + " kg"), lg(f, 28, y + 2, "O", "end", "b"));
        s.add(f.dimH(40, xd, 140, "d = " + f.$("d") + " m", true, true), f.dimH(40, 40 + W, 166, "L = " + f.$("L") + " m", true, true));
        return s;
      }
      if (kind === "suda") { // dayanak üzerinde ağırlığı önemsiz çubuk; sol uçtaki taş suya batık
        const s = f.svg(340, 206), y = 66, cx = 150, xl = cx - 110 * v.a, xr = cx + 110 * v.b;
        s.add(f.rect(xl, y - 3, xr - xl, 6, "obj"), f.poly([[cx, y + 3], [cx - 10, y + 19], [cx + 10, y + 19]], "obj"), lg(f, cx + 14, y + 14, "O", "start", "b"));
        s.add(f.vessel(xl - 40, 116, 80, 78, 60), f.line(xl, y + 3, xl, 156), f.rect(xl - 18, 156, 36, 28, "obj", 3), lg(f, xl + 46, 188, FC(f, "su", "water", "Wasser")));
        s.add(f.arrow(xr, y + 8, xr, y + 52, "acc", 8), lg(f, xr + 8, y + 40, "F = ?", "start", "b"));
        s.add(f.dimH(xl, cx, 34, "a = " + f.$("a") + " m", false, true), f.dimH(cx, xr, 34, "b = " + f.$("b") + " m", false, true));
        return s;
      }
      if (kind === "pedal") { // fren pedalı: üstte mil, b'de itme çubuğu ana silindirin pistonuna, a'da ayak kuvveti
        const k = 4.2, y0 = 26, x0 = 130, yb = y0 + k * v.b, ya = y0 + k * v.a, s = f.svg(340, ya + 32);
        s.add(f.rect(x0 - 3, y0, 6, ya - y0, "obj"), f.rect(x0 - 3, ya - 4, 26, 8, "obj", 2), f.dot(x0, y0, 3.5), f.line(x0 - 18, y0 - 8, x0 + 18, y0 - 8), f.line(x0, y0 - 8, x0, y0));
        s.add(f.line(x0 + 3, yb, 224, yb, "ln thick"), f.rect(220, yb - 20, 100, 40, "obj", 3), f.rect(224, yb - 16, 8, 32, "obj"), lg(f, 276, yb, "P = ?", "middle", "b"));
        s.add(lg(f, 270, yb + 34, "A = " + f.$("A") + " cm²", "middle"), f.arrow(70, ya, x0 - 6, ya, "acc", 8), lg(f, 96, ya + 18, "F = " + f.$("F") + " N", "middle", "b"));
        s.add(f.dimV(110, y0, yb, "b = " + f.$("b") + " cm", true, true), f.dimV(40, y0, ya - 10, "a = " + f.$("a") + " cm", false, true));
        return s;
      }
      // bisiklet: pedal kolu → ön dişli → zincir → arka dişli → teker
      const k = 3, xf = 150, xw = 262, yc = 86, r1 = k * v.r1, r2 = k * v.r2, R = k * v.R, xp = xf - k * v.a, yg = yc + R, s = f.svg(340, yg + 34);
      s.add(f.circle(xf, yc, r1, "obj"), f.circle(xw, yc, r2, "obj"), f.line(xf, yc - r1, xw, yc - r2), f.line(xf, yc + r1, xw, yc + r2), f.dot(xf, yc, 3), f.dot(xw, yc, 3));
      s.add(f.line(xf, yc, xp, yc, "ln thick"), f.rect(xp - 10, yc - 3, 20, 6, "obj", 2), f.arrow(xp, yc + 8, xp, yc + 48, "acc", 8), lg(f, xp - 8, yc + 40, "F = " + f.$("F") + " N", "end", "b"));
      s.add(lg(f, xf - r1 - 6, yc - 14, "a = " + f.$("a") + " cm", "end"), lg(f, xf, yc - r1 - 14, "r_1 = " + f.$("r1") + " cm", "middle"), lg(f, xw + r2 + 8, yc - 12, "r_2 = " + f.$("r2") + " cm"));
      s.add(yayParca(f, xw, yc, R, 225, 315), f.line(xw - 80, yg, 336, yg), f.dashed(xw, yc + r2 + 4, xw, yg), lg(f, xw + 8, yc + R * 0.62, "R = " + f.$("R") + " cm"));
      s.add(f.arrow(xw, yg + 14, xw - 44, yg + 14, "acc", 8), lg(f, xw - 52, yg + 14, FC(f, "yerin itmesi = ?", "push of ground = ?", "Schub des Bodens = ?"), "end", "b"));
      return s;
    };
    QB.add({
      id: "fiz11-tork-kol-aktarim-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
      aile: "tork-kol-aktarim", outcome: "FİZ.12.1.2", celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 pabuçlu fren levyesi: tork dengesi → pabucun bastırma kuvveti, sonra sürtünme kuvveti
          vars: { F: { values: [20, 30, 40, 50] }, a: { values: [40, 50, 60, 80] }, b: { values: [10, 15, 20] }, mu: { values: [0.3, 0.4, 0.5] },
            N: "F * a / b", fs: "mu * N" },
          where: [ex("fs", 1)],
          answer: "fs", decimals: 1, unit: "N",
          distractors: ["mu * F", "mu * F * b / a", "N", "F * a / (mu * b)"],
          figure: fig("fren"),
          text: X((w) => w("Bir atölyede dönen bir tamburu durdurmak için ağırlığı önemsiz bir fren levyesi kullanılıyor. Levye O menteşesi çevresinde dönebiliyor; işçi, O'dan a = {a} cm uzaktaki uca düşey F = {F} N kuvvet uyguluyor. O'dan b = {b} cm uzaktaki fren pabucu tambura düşey doğrultuda bastırıyor (şekil). Pabuç ile tambur arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre tambura etkiyen sürtünme kuvveti kaç N'dir?",
            "In a workshop a lever of negligible weight is used to stop a rotating drum. The lever can turn about hinge O; a worker applies a vertical force F = {F} N at the end, a = {a} cm from O. The brake shoe, b = {b} cm from O, presses vertically on the drum (figure). If the coefficient of kinetic friction between shoe and drum is {mu}, what is the friction force on the drum, in N?",
            "In einer Werkstatt wird eine sich drehende Trommel mit einem Bremshebel vernachlässigbaren Gewichts angehalten. Der Hebel ist um das Gelenk O drehbar; ein Arbeiter übt am Ende, a = {a} cm von O entfernt, die senkrechte Kraft F = {F} N aus. Der Bremsklotz, b = {b} cm von O entfernt, drückt senkrecht auf die Trommel (Abbildung). Wie groß ist die Reibungskraft auf die Trommel, in N, wenn die Gleitreibungszahl zwischen Klotz und Trommel {mu} beträgt?")),
          steps: X((w) => [
            w("1. adım (tork dengesi, O'ya göre): F·a = N·b → N = {F}·{a} / {b} = {=N:1} N (pabucun tambura bastırma kuvveti).",
              "Step 1 (torque balance about O): F·a = N·b → N = {F}·{a} / {b} = {=N:1} N (force of the shoe on the drum).",
              "1. Schritt (Drehmomentgleichgewicht um O): F·a = N·b → N = {F}·{a} / {b} = {=N:1} N (Andruckkraft des Klotzes)."),
            w("2. adım (sürtünme): f = μ·N = {mu}·{=N:1} = {=fs:1} N.",
              "Step 2 (friction): f = μ·N = {mu}·{=N:1} = {=fs:1} N.",
              "2. Schritt (Reibung): F<sub>R</sub> = μ·F<sub>N</sub> = {mu}·{=N:1} = {=fs:1} N.")]),
        },
        { // k2 menteşeli türdeş çubuk + düşey yay: tork dengesinden yay kuvveti, Hooke yasasından uzama
          vars: { M: { values: [2, 3, 4, 5] }, L: { values: [1, 1.2, 1.5] }, d: { values: [0.6, 0.8, 1] }, k: { values: [400, 500, 600, 800] },
            Fy: "M * 10 * (L / 2) / d", x: "100 * Fy / k" },
          where: ["d < L", "abs(L - 2 * d) > 0.01", ex("x", 1), "x >= 2", "x <= 30"],
          answer: "x", decimals: 1, unit: "cm",
          distractors: ["100 * M * 10 / k", "100 * M * 10 * d / (L / 2) / k", "100 * M * 10 * L / d / k", "100 * M * 10 * (L - d) / d / k"],
          figure: fig("yay"),
          text: X((w) => w("Kütlesi M = {M} kg, uzunluğu L = {L} m olan türdeş bir çubuğun bir ucu duvardaki O menteşesine bağlıdır. Çubuk, O'dan d = {d} m uzaktaki noktasına bağlanan ve tavana asılı olan düşey bir yayla yatay dengede tutuluyor (şekil). Yay sabiti k = {k} N/m olduğuna göre yay kaç cm uzamıştır? (g = 10 m/s²)",
            "One end of a uniform rod of mass M = {M} kg and length L = {L} m is attached to hinge O on a wall. The rod is held horizontal in equilibrium by a vertical spring hanging from the ceiling and attached to the rod d = {d} m from O (figure). If the spring constant is k = {k} N/m, by how many cm is the spring stretched? (g = 10 m/s²)",
            "Ein Ende eines homogenen Stabs der Masse M = {M} kg und der Länge L = {L} m ist am Wandgelenk O befestigt. Der Stab wird von einer senkrechten, an der Decke hängenden Feder, die d = {d} m von O entfernt am Stab angreift, waagerecht im Gleichgewicht gehalten (Abbildung). Um wie viele cm ist die Feder gedehnt, wenn die Federkonstante k = {k} N/m beträgt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (tork dengesi, O'ya göre): ağırlık çubuğun ortasından etkir: M·g·(L/2) = F<sub>yay</sub>·d → F<sub>yay</sub> = {=M*10}·{=L/2:2} / {d} = {=Fy:1} N.",
              "Step 1 (torque balance about O): the weight acts at the middle of the rod: M·g·(L/2) = F<sub>spring</sub>·d → F<sub>spring</sub> = {=M*10}·{=L/2:2} / {d} = {=Fy:1} N.",
              "1. Schritt (Drehmomentgleichgewicht um O): Die Gewichtskraft greift in der Stabmitte an: M·g·(L/2) = F<sub>Feder</sub>·d → F<sub>Feder</sub> = {=M*10}·{=L/2:2} / {d} = {=Fy:1} N."),
            w("2. adım (Hooke yasası): F<sub>yay</sub> = k·x → x = {=Fy:1} / {k} = {=x/100:3} m = {=x:1} cm.",
              "Step 2 (Hooke's law): F<sub>spring</sub> = k·x → x = {=Fy:1} / {k} = {=x/100:3} m = {=x:1} cm.",
              "2. Schritt (Hookesches Gesetz): F<sub>Feder</sub> = k·x → x = {=Fy:1} / {k} = {=x/100:3} m = {=x:1} cm.")]),
        },
        { // k3 dayanaklı çubuk + suya batık taş: kaldırma kuvvetinden ip gerilmesi, tork dengesinden gereken kuvvet
          vars: { m: { values: [6, 8, 10, 12] }, V: { values: [2, 3, 4] }, a: { values: [0.4, 0.5, 0.6] }, b: { values: [0.8, 1, 1.2] },
            T: "10 * m - 10 * V", F: "T * a / b" },
          where: ["m / V >= 2", "m / V <= 4", ex("F", 1)],
          answer: "F", decimals: 1, unit: "N",
          distractors: ["10 * m * a / b", "(10 * m + 10 * V) * a / b", "T * b / a", "10 * V * a / b"],
          figure: fig("suda"),
          text: X((w) => w("Ağırlığı önemsiz bir çubuk, O dayanağı üzerinde yatay dengededir. Çubuğun O'dan a = {a} m uzaktaki ucuna bağlı ipin ucunda, kütlesi {m} kg ve hacmi {V} L olan bir taş asılıdır ve taş tamamen suya batmış olarak kabın tabanına değmeden duruyor. Çubuğun O'dan b = {b} m uzaktaki diğer ucuna düşey F kuvveti uygulanıyor (şekil). F kaç N'dir? (g = 10 m/s², suyun özkütlesi 1000 kg/m³)",
            "A rod of negligible weight is balanced horizontally on support O. From its end, a = {a} m from O, a rope holds a stone of mass {m} kg and volume {V} L, fully submerged in water without touching the bottom. A vertical force F is applied at the other end, b = {b} m from O (figure). What is F, in N? (g = 10 m/s², density of water 1000 kg/m³)",
            "Ein Stab vernachlässigbaren Gewichts liegt waagerecht im Gleichgewicht auf der Stütze O. An seinem Ende, a = {a} m von O entfernt, hängt an einem Seil ein Stein der Masse {m} kg und des Volumens {V} L, der ganz ins Wasser eintaucht, ohne den Boden zu berühren. Am anderen Ende, b = {b} m von O entfernt, wirkt die senkrechte Kraft F (Abbildung). Wie groß ist F, in N? (g = 10 m/s², Dichte von Wasser 1000 kg/m³)")),
          steps: X((w) => [
            w("1. adım (kaldırma kuvveti): F<sub>k</sub> = ρ·V·g = 1000·{=V/1000:3}·10 = {=10*V} N; ipteki gerilme T = m·g − F<sub>k</sub> = {=10*m} − {=10*V} = {=T} N.",
              "Step 1 (buoyant force): F<sub>b</sub> = ρ·V·g = 1000·{=V/1000:3}·10 = {=10*V} N; rope tension T = m·g − F<sub>b</sub> = {=10*m} − {=10*V} = {=T} N.",
              "1. Schritt (Auftrieb): F<sub>A</sub> = ρ·V·g = 1000·{=V/1000:3}·10 = {=10*V} N; Seilkraft T = m·g − F<sub>A</sub> = {=10*m} − {=10*V} = {=T} N."),
            w("2. adım (tork dengesi, O'ya göre): T·a = F·b → F = {=T}·{a} / {b} = {=F:1} N.",
              "Step 2 (torque balance about O): T·a = F·b → F = {=T}·{a} / {b} = {=F:1} N.",
              "2. Schritt (Drehmomentgleichgewicht um O): T·a = F·b → F = {=T}·{a} / {b} = {=F:1} N.")]),
        },
        { // k4 fren pedalı: tork dengesinden itme çubuğunun kuvveti, sonra pistondaki basınç
          vars: { F: { values: [100, 150, 200, 250] }, a: { values: [24, 30, 32] }, b: { values: [6, 8] }, A: { values: [4, 5, 8] },
            Fp: "F * a / b", P: "Fp * 10 / A" },
          where: [ex("P", 0)],
          answer: "P", decimals: 0, unit: "kPa",
          distractors: ["F * 10 / A", "F * b / a * 10 / A", "Fp", "P / 10"],
          figure: fig("pedal"),
          text: X((w) => w("Bir otomobilin ağırlığı önemsiz fren pedalı, üst ucundaki mil çevresinde dönebiliyor. Sürücü, milden a = {a} cm uzaktaki pedal tablasına F = {F} N'luk yatay kuvvet uyguluyor. Milden b = {b} cm uzaktan bağlı yatay itme çubuğu, kesit alanı A = {A} cm² olan ana silindirin pistonunu itiyor (şekil). Pistonun hidrolik sıvıya uyguladığı basınç kaç kPa'dır?",
            "A car's brake pedal of negligible weight can turn about an axle at its upper end. The driver applies a horizontal force F = {F} N to the pedal pad, a = {a} cm from the axle. A horizontal push rod attached b = {b} cm from the axle pushes the piston of the master cylinder, of cross-sectional area A = {A} cm² (figure). What pressure does the piston exert on the hydraulic fluid, in kPa?",
            "Das Bremspedal eines Autos (Gewicht vernachlässigbar) ist um eine Achse an seinem oberen Ende drehbar. Der Fahrer übt auf die Pedalplatte, a = {a} cm von der Achse entfernt, die waagerechte Kraft F = {F} N aus. Eine waagerechte Druckstange, b = {b} cm von der Achse entfernt befestigt, drückt den Kolben des Hauptzylinders mit der Querschnittsfläche A = {A} cm² (Abbildung). Welchen Druck übt der Kolben auf die Hydraulikflüssigkeit aus, in kPa?")),
          steps: X((w) => [
            w("1. adım (tork dengesi, mile göre): F·a = F<sub>ç</sub>·b → F<sub>ç</sub> = {F}·{a} / {b} = {=Fp:1} N (itme çubuğunun kuvveti).",
              "Step 1 (torque balance about the axle): F·a = F<sub>r</sub>·b → F<sub>r</sub> = {F}·{a} / {b} = {=Fp:1} N (force of the push rod).",
              "1. Schritt (Drehmomentgleichgewicht um die Achse): F·a = F<sub>S</sub>·b → F<sub>S</sub> = {F}·{a} / {b} = {=Fp:1} N (Kraft der Druckstange)."),
            w("2. adım (basınç): A = {A} cm² = {A}·10⁻⁴ m²; P = F<sub>ç</sub> / A = {=Fp:1} / ({A}·10⁻⁴) = {=P*1000:0} Pa = {=P:0} kPa.",
              "Step 2 (pressure): A = {A} cm² = {A}·10⁻⁴ m²; P = F<sub>r</sub> / A = {=Fp:1} / ({A}·10⁻⁴) = {=P*1000:0} Pa = {=P:0} kPa.",
              "2. Schritt (Druck): A = {A} cm² = {A}·10⁻⁴ m²; p = F<sub>S</sub> / A = {=Fp:1} / ({A}·10⁻⁴) = {=P*1000:0} Pa = {=P:0} kPa.")]),
        },
        { // k5 bisiklet aktarması: pedal torkundan zincir kuvveti, arka dişlideki torktan yerin tekere itmesi
          vars: { F: { values: [300, 400, 500, 600] }, a: { values: [15, 17, 18] }, r1: { values: [10, 12] }, r2: { values: [4, 5, 6] }, R: { values: [34, 35] },
            T: "F * a / r1", Fy: "T * r2 / R" },
          where: [ex("Fy", 1)],
          answer: "Fy", decimals: 1, unit: "N",
          distractors: ["F * a / R", "T", "F * a * r1 / (r2 * R)", "T * R / r2"],
          figure: fig("bisiklet"),
          text: X((w) => w("Bir bisikletçi, a = {a} cm uzunluğundaki yatay pedal koluna düşey F = {F} N kuvvet uyguluyor. Pedal kolu, yarıçapı r<sub>1</sub> = {r1} cm olan ön dişliyi döndürüyor; zincir, yarıçapı r<sub>2</sub> = {r2} cm olan arka dişliyi, o da yarıçapı R = {R} cm olan arka tekerleği döndürüyor (şekil). Sürtünmeler önemsiz ve dişliler ile tekerlek dengedeymiş gibi düşünülürse (sabit hız), yerin arka tekerleğe uyguladığı ileri yönlü itme kuvveti kaç N'dir?",
            "A cyclist applies a vertical force F = {F} N to a horizontal pedal crank of length a = {a} cm. The crank turns the front sprocket of radius r<sub>1</sub> = {r1} cm; the chain turns the rear sprocket of radius r<sub>2</sub> = {r2} cm, which turns the rear wheel of radius R = {R} cm (figure). Neglecting friction in the drive and treating the sprockets and the wheel as in rotational equilibrium (constant speed), what forward push does the ground exert on the rear wheel, in N?",
            "Ein Radfahrer übt auf die waagerechte Tretkurbel der Länge a = {a} cm die senkrechte Kraft F = {F} N aus. Die Kurbel dreht das vordere Kettenblatt mit dem Radius r<sub>1</sub> = {r1} cm; die Kette dreht das hintere Ritzel mit dem Radius r<sub>2</sub> = {r2} cm und dieses das Hinterrad mit dem Radius R = {R} cm (Abbildung). Reibung im Antrieb wird vernachlässigt, Kettenrad und Hinterrad werden als im Drehgleichgewicht betrachtet (konstante Geschwindigkeit). Wie groß ist die nach vorn gerichtete Schubkraft des Bodens auf das Hinterrad, in N?")),
          steps: X((w) => [
            w("1. adım (ön dişlide tork dengesi): F·a = T·r<sub>1</sub> → zincir kuvveti T = {F}·{a} / {r1} = {=T:1} N.",
              "Step 1 (torque balance on the front sprocket): F·a = T·r<sub>1</sub> → chain force T = {F}·{a} / {r1} = {=T:1} N.",
              "1. Schritt (Drehmomentgleichgewicht am Kettenblatt): F·a = T·r<sub>1</sub> → Kettenkraft T = {F}·{a} / {r1} = {=T:1} N."),
            w("2. adım (arka tekerde tork dengesi): T·r<sub>2</sub> = F<sub>yer</sub>·R → F<sub>yer</sub> = {=T:1}·{r2} / {R} = {=Fy:1} N.",
              "Step 2 (torque balance on the rear wheel): T·r<sub>2</sub> = F<sub>ground</sub>·R → F<sub>ground</sub> = {=T:1}·{r2} / {R} = {=Fy:1} N.",
              "2. Schritt (Drehmomentgleichgewicht am Hinterrad): T·r<sub>2</sub> = F<sub>Boden</sub>·R → F<sub>Boden</sub> = {=T:1}·{r2} / {R} = {=Fy:1} N.")]),
        },
      ],
    });
  }
})();
