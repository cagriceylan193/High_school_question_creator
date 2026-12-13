// FİZİK · momentum (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // mermi simgesi: (x, y) burnun biraz gerisi; yon: "sag" | "sol" | "yukari"
  const mermi = (f, x, y, yon) => {
    const P = { sag: [[-7, -2.5], [3, -2.5], [7, 0], [3, 2.5], [-7, 2.5]], sol: [[7, -2.5], [-3, -2.5], [-7, 0], [-3, 2.5], [7, 2.5]], yukari: [[-2.5, 7], [-2.5, -3], [0, -7], [2.5, -3], [2.5, 7]] }[yon];
    return f.poly(P.map(([a, b]) => [x + a, y + b]), "head");
  };

  // ---------- Aile momentum-balistik-sarkac · açık uçlu: mermi bir takoza saplanır/takozu deler; çarpışma + sonraki hareket ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const mEt = (f) => "m = " + f.$("mg") + " g", vEt = (f) => "v = " + f.$("v") + " m/s";
    // k1: pürüzlü masada takoz; kesikli takoz durduğu yer
    const masaFig = (v, f) => {
      const s = f.svg(320, 170), yz = 132, x0 = 112, w = 50, dpx = Math.min(150, 58 + 16 * v.d);
      s.add(f.zemin("plain", 8, 312, yz), f.rect(x0 + dpx, yz - 36, w, 36, "ghost"), f.nesne("wood", x0, yz - 36, w, 36),
        mermi(f, 34, yz - 18, "sag"), f.arrow(48, yz - 18, 104, yz - 18, "acc", 8), f.text(70, yz - 32, vEt(f), { halo: true }), f.text(34, yz - 52, mEt(f), { halo: true }),
        f.text(x0 + w / 2, yz - 50, "M = " + f.$("M") + " kg", { halo: true }), f.text(x0 + w + 40, yz + 18, "μ = " + f.$("mu"), { halo: true }),
        f.dimH(x0, x0 + dpx, 30, "d = ?", false, true), f.dashed(x0, 34, x0, yz - 40), f.dashed(x0 + dpx, 34, x0 + dpx, yz - 40));
      return s;
    };
    // k2: duvara yayla bağlı takoz; mermi sağdan gelir
    const yayFig = (v, f) => {
      const s = f.svg(320, 170), yz = 132, x0 = 142, w = 50, yy = yz - 18;
      const zig = [[22, yy]]; for (let i = 1; i <= 10; i++) zig.push([22 + i * 9, yy + (i === 10 ? 0 : i % 2 ? -6 : 6)]);
      s.add(f.duvar(20, 60, yz, -1), f.line(20, yz, 312, yz), f.polyline(zig), f.line(112, yy, x0, yy), f.nesne("wood", x0, yz - 36, w, 36),
        mermi(f, 286, yy, "sol"), f.arrow(274, yy, 202, yy, "acc", 8), f.text(240, yy - 14, vEt(f), { halo: true }), f.text(286, yy - 40, mEt(f), { halo: true }),
        f.text(x0 + w / 2, yz - 50, "M = " + f.$("M") + " kg", { halo: true }), f.text(66, yy - 20, "k = " + f.$("kk") + " N/m", { halo: true }),
        f.text(180, yz + 14, f.t({ tr: "sürtünmesiz", en: "frictionless", de: "reibungsfrei" }), { cls: "mut", halo: true }));
      return s;
    };
    // k3: asılı takozu delip geçen mermi; takozun yükseldiği yer kesikli
    const delenFig = (v, f) => {
      const s = f.svg(320, 160), x0 = 135, w = 50, yt = 18, yb = 124, yy = 107;
      s.add(f.tavan(100, 220, yt), f.line(x0 + 8, yt, x0 + 8, yb - 34), f.line(x0 + w - 8, yt, x0 + w - 8, yb - 34), f.nesne("wood", x0, yb - 34, w, 34),
        f.rect(222, 56, w, 34, "ghost"), f.dashed(150, yt, 230, 56), f.dashed(200, yt, 264, 56),
        mermi(f, 34, yy, "sag"), f.arrow(46, yy, 126, yy, "acc", 8), f.text(80, yy - 14, vEt(f), { halo: true }), f.text(34, yy - 34, mEt(f), { halo: true }),
        mermi(f, 286, yy, "sag"), f.arrow(196, yy, 276, yy, "acc", 8), f.text(236, 140, "v' = " + f.$("vp") + " m/s", { halo: true }),
        f.text(x0 - 4, yb + 14, "M = " + f.$("M") + " kg", { a: "end", halo: true }),
        f.dashed(274, 90, 306, 90), f.dashed(282, yb, 306, yb), f.dimV(300, 90, yb, "h", false, true));
      return s;
    };
    // k4: delikli masa üstündeki blok; mermi alttan düşey yukarı
    const dikeyFig = (v, f) => {
      const s = f.svg(320, 204), ym = 120, x0 = 130, w = 60, xc = 160;
      s.add(f.rect(20, ym, 120, 8), f.rect(180, ym, 120, 8), f.line(28, ym + 8, 28, 198), f.line(292, ym + 8, 292, 198),
        f.nesne("wood", x0, ym - 30, w, 30), f.rect(x0, 34, w, 30, "ghost"), f.dimV(214, 64, ym, "H = ?", false, true),
        f.dashed(x0 + w + 4, 64, 220, 64), f.dashed(x0 + w + 4, ym, 210, ym),
        mermi(f, xc, 186, "yukari"), f.arrow(xc, 174, xc, 136, "acc", 8), f.text(xc + 10, 158, vEt(f), { a: "start", halo: true }), f.text(xc - 10, 184, mEt(f), { a: "end", halo: true }),
        f.text(x0 - 8, ym - 15, "M = " + f.$("M") + " kg", { a: "end", halo: true }));
      return s;
    };
    // k5: uzun araba üstündeki takoz; mermi soldan
    const arabaFig = (v, f) => {
      const s = f.svg(320, 170), yz = 150, xa = 110, wa = 170, ya = yz - 44, xb = 124, wb = 44, hb = 30;
      s.add(f.line(8, yz, 312, yz), f.ground(8, 312, yz), f.nesne("cart", xa, ya, wa, 44, ""), f.text(xa + wa / 2 + 30, ya + 18, "M_2 = " + f.$("M2") + " kg", { halo: true }),
        f.nesne("wood", xb, ya - hb, wb, hb), f.text(xb + wb / 2, ya - hb - 14, "M_1 = " + f.$("M1") + " kg", { halo: true }),
        mermi(f, 34, ya - 15, "sag"), f.arrow(46, ya - 15, 116, ya - 15, "acc", 8), f.text(78, ya - 30, vEt(f), { halo: true }), f.text(34, ya - 52, mEt(f), { halo: true }));
      return s;
    };
    const K1 = [
      P("m/s", "V", 2,
        ["Mermi saplandıktan hemen sonra takoz–mermi sisteminin sürati kaç m/s'dir?", "What is the speed of the block–bullet system just after the bullet is embedded, in m/s?", "Wie groß ist die Geschwindigkeit des Systems Klotz–Geschoss direkt nach dem Einschlag in m/s?"],
        ["Çarpışma çok kısa sürdüğünden sürtünmenin itmesi önemsizdir; yatay momentum korunur: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s.",
          "The collision is very short, so the impulse of friction is negligible and horizontal momentum is conserved: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s.",
          "Der Stoß ist sehr kurz, der Kraftstoß der Reibung ist vernachlässigbar; der waagerechte Impuls bleibt erhalten: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s."]),
      P("m", "d", 2,
        ["Takoz–mermi sistemi durana kadar kaç m kayar?", "How many metres does the block–bullet system slide before stopping?", "Wie viele Meter rutscht das System Klotz–Geschoss, bis es stehen bleibt?"],
        ["Sürtünme kuvvetinin işi kinetik enerjiyi tüketir: μ·(m + M)·g·d = ½·(m + M)·V² → d = V² / (2·μ·g) = {V:2}² / (2 · {mu} · 10) = {d:2} m.",
          "The work of friction removes the kinetic energy: μ·(m + M)·g·d = ½·(m + M)·V² → d = V² / (2·μ·g) = {V:2}² / (2 · {mu} · 10) = {d:2} m.",
          "Die Reibungsarbeit verbraucht die kinetische Energie: μ·(m + M)·g·d = ½·(m + M)·V² → d = V² / (2·μ·g) = {V:2}² / (2 · {mu} · 10) = {d:2} m."]),
      P("J", "Q", 1,
        ["Saplanma sırasında kaç J kinetik enerji ısıya ve başka enerji türlerine dönüşür?", "How many joules of kinetic energy are converted into heat and other forms while the bullet becomes embedded?", "Wie viele Joule kinetische Energie werden beim Eindringen des Geschosses in Wärme und andere Energieformen umgewandelt?"],
        ["Önce: ½·m·v² = {=0.5*mg/1000*v^2:1} J. Hemen sonra: ½·(m + M)·V² = {=0.5*Mt*V^2:2} J. Fark: {Q:1} J.",
          "Before: ½·m·v² = {=0.5*mg/1000*v^2:1} J. Just after: ½·(m + M)·V² = {=0.5*Mt*V^2:2} J. Difference: {Q:1} J.",
          "Vorher: ½·m·v² = {=0.5*mg/1000*v^2:1} J. Direkt danach: ½·(m + M)·V² = {=0.5*Mt*V^2:2} J. Differenz: {Q:1} J."]),
    ];
    QB.add({
      id: "fiz12-momentum-balistik-sarkac-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-balistik-sarkac",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 pürüzlü masadaki takoza saplanma, ardından sürtünmeyle kayıp durma
          vars: { mg: { values: [10, 20, 25, 40] }, Mt: { values: [2, 2.5, 4, 5] }, v: { values: [300, 400, 500] }, mu: { values: [0.2, 0.25, 0.4, 0.5] },
            M: "Mt - mg / 1000", V: "mg / 1000 * v / Mt", d: "V * V / (20 * mu)", Q: "0.5 * mg / 1000 * v * v - 0.5 * Mt * V * V" },
          where: ["V >= 1.5", "V <= 6", "d >= 0.3", "d <= 6"],
          figure: masaFig,
          text: X((w) => w("Yatay ve pürüzlü bir masanın üzerinde duran M = {M} kg kütleli tahta bir takoza, kütlesi m = {mg} g olan bir mermi yatay olarak {v} m/s süratle ateşleniyor ve takozun içinde kalıyor. Takoz ile masa arasındaki kinetik sürtünme katsayısı μ = {mu} olarak veriliyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A bullet of mass m = {mg} g is fired horizontally at {v} m/s into a wooden block of mass M = {M} kg resting on a rough horizontal table and stays inside the block. The coefficient of kinetic friction between block and table is μ = {mu}. (g = 10 m/s²) Answer the questions below.",
            "Ein Geschoss der Masse m = {mg} g wird waagerecht mit {v} m/s in einen Holzklotz der Masse M = {M} kg geschossen, der auf einem rauen waagerechten Tisch liegt, und bleibt darin stecken. Die Gleitreibungszahl zwischen Klotz und Tisch beträgt μ = {mu}. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k2 yayla duvara bağlı takoz: saplanma, ardından yayın en çok sıkışması
          vars: { mg: { values: [10, 20, 25] }, v: { values: [200, 300, 400] }, Mt: { values: [1, 2, 2.5] }, kk: { values: [400, 800, 1000, 1600] },
            M: "Mt - mg / 1000", V: "mg / 1000 * v / Mt", x: "100 * V * sqrt(Mt / kk)", pc: "100 * (mg / 1000) / Mt" },
          where: ["V >= 1", "V <= 6", "x >= 3", "x <= 30"],
          figure: yayFig,
          text: X((w) => w("Sürtünmesiz yatay bir rayda duran M = {M} kg kütleli bir takoz, yay sabiti k = {kk} N/m olan hafif bir yayla duvara bağlıdır; yay başlangıçta ne gerilmiş ne sıkışmıştır. Kütlesi m = {mg} g olan bir mermi, yay doğrultusunda duvara doğru {v} m/s süratle yatay olarak ateşleniyor ve takoza saplanıyor. Aşağıdaki soruları cevaplayınız.",
            "A block of mass M = {M} kg resting on a frictionless horizontal track is attached to a wall by a light spring of spring constant k = {kk} N/m; the spring is initially neither stretched nor compressed. A bullet of mass m = {mg} g is fired horizontally along the spring towards the wall at {v} m/s and becomes embedded in the block. Answer the questions below.",
            "Ein Klotz der Masse M = {M} kg ruht auf einer reibungsfreien waagerechten Schiene und ist über eine leichte Feder mit der Federkonstante k = {kk} N/m mit einer Wand verbunden; die Feder ist anfangs weder gedehnt noch gestaucht. Ein Geschoss der Masse m = {mg} g wird in Richtung der Feder mit {v} m/s waagerecht auf die Wand zu geschossen und bleibt im Klotz stecken. Beantworte die folgenden Fragen.")),
          parts: [
            {},
            P("cm", "x", 1,
              ["Yay en çok kaç cm sıkışır?", "What is the maximum compression of the spring, in cm?", "Um wie viele cm wird die Feder höchstens zusammengedrückt?"],
              ["Saplanmadan sonra mekanik enerji korunur: ½·(m + M)·V² = ½·k·x² → x = V·√((m + M) / k) = {V:2} · √({Mt} / {kk}) = {=x/100:4} m = {x:1} cm.",
                "After the impact mechanical energy is conserved: ½·(m + M)·V² = ½·k·x² → x = V·√((m + M) / k) = {V:2} · √({Mt} / {kk}) = {=x/100:4} m = {x:1} cm.",
                "Nach dem Einschlag bleibt die mechanische Energie erhalten: ½·(m + M)·V² = ½·k·x² → x = V·√((m + M) / k) = {V:2} · √({Mt} / {kk}) = {=x/100:4} m = {x:1} cm."]),
            P("%", "pc", 2,
              ["Merminin ilk kinetik enerjisinin yüzde kaçı yayda esneklik potansiyel enerjisi olarak depolanır?", "What percentage of the bullet's initial kinetic energy is stored in the spring as elastic potential energy?", "Wie viel Prozent der anfänglichen kinetischen Energie des Geschosses werden in der Feder als Spannenergie gespeichert?"],
              ["E<sub>yay</sub> = ½·(m + M)·V² = {=0.5*Mt*V^2:2} J; E<sub>ilk</sub> = ½·m·v² = {=0.5*mg/1000*v^2:1} J. Oran: {=0.5*Mt*V^2:2} / {=0.5*mg/1000*v^2:1} = m / (m + M) → %{pc:2}.",
                "E<sub>spring</sub> = ½·(m + M)·V² = {=0.5*Mt*V^2:2} J; E<sub>initial</sub> = ½·m·v² = {=0.5*mg/1000*v^2:1} J. Ratio: {=0.5*Mt*V^2:2} / {=0.5*mg/1000*v^2:1} = m / (m + M) → {pc:2} %.",
                "E<sub>Feder</sub> = ½·(m + M)·V² = {=0.5*Mt*V^2:2} J; E<sub>Anfang</sub> = ½·m·v² = {=0.5*mg/1000*v^2:1} J. Verhältnis: {=0.5*Mt*V^2:2} / {=0.5*mg/1000*v^2:1} = m / (m + M) → {pc:2} %."]),
          ],
        },
        { // k3 asılı takozu delip geçen mermi: takozun sürati, yükselmesi, ısıya dönüşen enerji
          vars: { mg: { values: [10, 15, 20] }, v: { values: [400, 500, 600] }, vp: { values: [100, 150, 200] }, M: { values: [1.5, 2, 2.5, 3] },
            V: "mg / 1000 * (v - vp) / M", h: "100 * V * V / 20", Q: "0.5 * mg / 1000 * (v * v - vp * vp) - 0.5 * M * V * V" },
          where: ["h >= 5", "h <= 60"],
          figure: delenFig,
          text: X((w) => w("İplerle tavana asılı, M = {M} kg kütleli tahta bir takoza m = {mg} g kütleli bir mermi yatay olarak {v} m/s süratle çarpıyor; mermi takozu delip geçerek diğer yandan aynı doğrultuda v' = {vp} m/s süratle çıkıyor. Mermi geçerken takozun kütlesi değişmiyor ve geçiş çok kısa sürüyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A bullet of mass m = {mg} g hits a wooden block of mass M = {M} kg, hanging from the ceiling on strings, horizontally at {v} m/s; the bullet passes through the block and leaves the other side in the same direction at v' = {vp} m/s. The block's mass does not change and the passage is very short. (g = 10 m/s²) Answer the questions below.",
            "Ein Geschoss der Masse m = {mg} g trifft waagerecht mit {v} m/s auf einen an Fäden von der Decke hängenden Holzklotz der Masse M = {M} kg; es durchschlägt den Klotz und tritt auf der anderen Seite in gleicher Richtung mit v' = {vp} m/s aus. Die Masse des Klotzes ändert sich nicht, und der Durchgang dauert sehr kurz. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "V", 2,
              ["Mermi çıktıktan hemen sonra takozun sürati kaç m/s'dir?", "What is the speed of the block just after the bullet leaves it, in m/s?", "Wie groß ist die Geschwindigkeit des Klotzes direkt nach dem Austritt des Geschosses in m/s?"],
              ["Yatay momentum korunur: m·v = m·v' + M·V → V = m·(v − v') / M = {=mg/1000:3} · ({v} − {vp}) / {M} = {V:2} m/s.",
                "Horizontal momentum is conserved: m·v = m·v' + M·V → V = m·(v − v') / M = {=mg/1000:3} · ({v} − {vp}) / {M} = {V:2} m/s.",
                "Der waagerechte Impuls bleibt erhalten: m·v = m·v' + M·V → V = m·(v − v') / M = {=mg/1000:3} · ({v} − {vp}) / {M} = {V:2} m/s."]),
            P("cm", "h", 1,
              ["Takoz ilk konumundan en çok kaç cm yükselir?", "How many centimetres above its starting position does the block rise at most?", "Wie viele Zentimeter steigt der Klotz höchstens über seine Anfangslage?"],
              ["Salınımda mekanik enerji korunur: ½·M·V² = M·g·h → h = V² / (2g) = {V:2}² / 20 = {=h/100:4} m = {h:1} cm.",
                "Mechanical energy is conserved during the swing: ½·M·V² = M·g·h → h = V² / (2g) = {V:2}² / 20 = {=h/100:4} m = {h:1} cm.",
                "Beim Ausschwingen bleibt die mechanische Energie erhalten: ½·M·V² = M·g·h → h = V² / (2g) = {V:2}² / 20 = {=h/100:4} m = {h:1} cm."]),
            P("J", "Q", 1,
              ["Mermi takozu delerken kaç J kinetik enerji ısıya ve başka enerji türlerine dönüşür?", "How many joules of kinetic energy are converted into heat and other forms as the bullet passes through the block?", "Wie viele Joule kinetische Energie werden beim Durchschlagen des Klotzes in Wärme und andere Energieformen umgewandelt?"],
              ["Önce: ½·m·v² = {=0.5*mg/1000*v^2:1} J. Sonra: ½·m·v'² + ½·M·V² = {=0.5*mg/1000*vp^2:1} + {=0.5*M*V^2:2} J. Fark: {Q:1} J.",
                "Before: ½·m·v² = {=0.5*mg/1000*v^2:1} J. After: ½·m·v'² + ½·M·V² = {=0.5*mg/1000*vp^2:1} + {=0.5*M*V^2:2} J. Difference: {Q:1} J.",
                "Vorher: ½·m·v² = {=0.5*mg/1000*v^2:1} J. Nachher: ½·m·v'² + ½·M·V² = {=0.5*mg/1000*vp^2:1} + {=0.5*M*V^2:2} J. Differenz: {Q:1} J."]),
          ],
        },
        { // k4 düşey: masadaki bloğa alttan saplanan mermi; yükselme ve havada kalma süresi
          vars: { mg: { values: [10, 15, 20] }, v: { values: [300, 350, 400] }, Mt: { values: [1, 1.5, 2] },
            M: "Mt - mg / 1000", V: "mg / 1000 * v / Mt", H: "V * V / 20", tt: "2 * V / 10" },
          where: ["V >= 2", "V <= 6"],
          figure: dikeyFig,
          text: X((w) => w("Ortasında küçük bir delik bulunan yatay bir masanın üzerinde, deliğin tam üstünde M = {M} kg kütleli tahta bir blok duruyor. Masanın altından, delikten geçecek biçimde m = {mg} g kütleli bir mermi düşey yukarı doğru ateşleniyor; mermi bloğa {v} m/s süratle çarpıp içinde kalıyor ve blok–mermi sistemi düşey yukarı fırlıyor. Çarpışma çok kısa sürer; hava direnci önemsizdir. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A wooden block of mass M = {M} kg rests on a horizontal table exactly above a small hole in the table. A bullet of mass m = {mg} g is fired vertically upwards from below the table through the hole; it hits the block at {v} m/s and stays inside, and the block–bullet system is thrown vertically upwards. The collision is very short; air resistance is negligible. (g = 10 m/s²) Answer the questions below.",
            "Auf einem waagerechten Tisch liegt genau über einem kleinen Loch im Tisch ein Holzklotz der Masse M = {M} kg. Von unten wird ein Geschoss der Masse m = {mg} g senkrecht nach oben durch das Loch geschossen; es trifft den Klotz mit {v} m/s, bleibt darin stecken, und das System Klotz–Geschoss fliegt senkrecht nach oben. Der Stoß dauert sehr kurz; der Luftwiderstand ist vernachlässigbar. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "V", 2,
              ["Mermi saplandıktan hemen sonra blok–mermi sisteminin sürati kaç m/s'dir?", "What is the speed of the block–bullet system just after the bullet is embedded, in m/s?", "Wie groß ist die Geschwindigkeit des Systems Klotz–Geschoss direkt nach dem Einschlag in m/s?"],
              ["Çarpışma çok kısa sürdüğünden ağırlıkların itmesi önemsizdir; düşey momentum korunur: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s.",
                "The collision is so short that the impulse of the weights is negligible; vertical momentum is conserved: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s.",
                "Der Stoß ist so kurz, dass der Kraftstoß der Gewichtskräfte vernachlässigbar ist; der senkrechte Impuls bleibt erhalten: m·v = (m + M)·V → V = {=mg/1000:3} · {v} / {Mt} = {V:2} m/s."]),
            P("m", "H", 2,
              ["Blok masadan en çok kaç m yükselir?", "How many metres above the table does the block rise at most?", "Wie viele Meter steigt der Klotz höchstens über den Tisch?"],
              ["Yükselirken mekanik enerji korunur: ½·(m + M)·V² = (m + M)·g·H → H = V² / (2g) = {V:2}² / 20 = {H:2} m.",
                "Mechanical energy is conserved on the way up: ½·(m + M)·V² = (m + M)·g·H → H = V² / (2g) = {V:2}² / 20 = {H:2} m.",
                "Beim Steigen bleibt die mechanische Energie erhalten: ½·(m + M)·V² = (m + M)·g·H → H = V² / (2g) = {V:2}² / 20 = {H:2} m."]),
            P("s", "tt", 2,
              ["Blok, fırladıktan kaç saniye sonra masaya geri düşer?", "How many seconds after being thrown up does the block land back on the table?", "Wie viele Sekunden nach dem Hochfliegen landet der Klotz wieder auf dem Tisch?"],
              ["Çıkış süresi t<sub>ç</sub> = V / g = {V:2} / 10 = {=V/10:3} s; iniş de aynı sürer: t = 2·V / g = {tt:2} s.",
                "Rise time t<sub>up</sub> = V / g = {V:2} / 10 = {=V/10:3} s; the descent takes the same time: t = 2·V / g = {tt:2} s.",
                "Steigzeit t<sub>S</sub> = V / g = {V:2} / 10 = {=V/10:3} s; der Fall dauert genauso lange: t = 2·V / g = {tt:2} s."]),
          ],
        },
        { // k5 arabanın üstündeki takoza saplanma; takoz arabada kayarak ortak hıza ulaşır
          vars: { mg: { values: [10, 20] }, v: { values: [300, 400, 500] }, Mt1: { values: [1, 2] }, M2: { values: [3, 4, 6] },
            M1: "Mt1 - mg / 1000", V: "mg / 1000 * v / Mt1", u: "mg / 1000 * v / (Mt1 + M2)", Q: "0.5 * Mt1 * V * V - 0.5 * (Mt1 + M2) * u * u" },
          where: ["V >= 1.5", "V <= 10"],
          figure: arabaFig,
          text: X((w) => w("Sürtünmesiz yatay bir zeminde duran M<sub>2</sub> = {M2} kg kütleli uzun bir arabanın üzerinde M<sub>1</sub> = {M1} kg kütleli tahta bir takoz durmaktadır; takoz ile araba arasında sürtünme vardır. Kütlesi m = {mg} g olan bir mermi takoza yatay olarak {v} m/s süratle ateşleniyor ve takozda kalıyor. Saplanma çok kısa sürdüğünden bu sırada araba harekete geçmiyor; ardından takoz araba üzerinde kayıyor ve bir süre sonra arabayla birlikte aynı süratle gitmeye başlıyor. Aşağıdaki soruları cevaplayınız.",
            "A wooden block of mass M<sub>1</sub> = {M1} kg rests on a long cart of mass M<sub>2</sub> = {M2} kg standing on a frictionless horizontal floor; there is friction between block and cart. A bullet of mass m = {mg} g is fired horizontally into the block at {v} m/s and stays in it. The impact is so short that the cart does not start moving during it; then the block slides on the cart and after a while moves together with the cart at a common speed. Answer the questions below.",
            "Auf einem langen Wagen der Masse M<sub>2</sub> = {M2} kg, der auf einem reibungsfreien waagerechten Boden steht, liegt ein Holzklotz der Masse M<sub>1</sub> = {M1} kg; zwischen Klotz und Wagen wirkt Reibung. Ein Geschoss der Masse m = {mg} g wird waagerecht mit {v} m/s in den Klotz geschossen und bleibt darin stecken. Der Einschlag ist so kurz, dass sich der Wagen dabei noch nicht bewegt; danach rutscht der Klotz auf dem Wagen und bewegt sich nach einiger Zeit mit gleicher Geschwindigkeit wie der Wagen. Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "V", 2,
              ["Mermi saplandıktan hemen sonra takozun sürati kaç m/s'dir?", "What is the speed of the block just after the bullet is embedded, in m/s?", "Wie groß ist die Geschwindigkeit des Klotzes direkt nach dem Einschlag in m/s?"],
              ["Saplanma anında araba katılmaz: m·v = (m + M<sub>1</sub>)·V → V = {=mg/1000:3} · {v} / {Mt1} = {V:2} m/s.", "The cart takes no part in the impact: m·v = (m + M<sub>1</sub>)·V → V = {=mg/1000:3} · {v} / {Mt1} = {V:2} m/s.", "Der Wagen ist am Einschlag nicht beteiligt: m·v = (m + M<sub>1</sub>)·V → V = {=mg/1000:3} · {v} / {Mt1} = {V:2} m/s."]),
            P("m/s", "u", 2,
              ["Takoz ve araba birlikte hareket etmeye başladığında ortak süratleri kaç m/s'dir?", "What is the common speed of block and cart once they move together, in m/s?", "Wie groß ist die gemeinsame Geschwindigkeit von Klotz und Wagen, wenn sie sich zusammen bewegen, in m/s?"],
              ["Sürtünme iç kuvvettir; takoz + araba sisteminin momentumu korunur: (m + M<sub>1</sub>)·V = (m + M<sub>1</sub> + M<sub>2</sub>)·u → u = {Mt1} · {V:2} / {=Mt1+M2} = {u:2} m/s.",
                "Friction is an internal force; the momentum of the block + cart system is conserved: (m + M<sub>1</sub>)·V = (m + M<sub>1</sub> + M<sub>2</sub>)·u → u = {Mt1} · {V:2} / {=Mt1+M2} = {u:2} m/s.",
                "Die Reibung ist eine innere Kraft; der Impuls des Systems Klotz + Wagen bleibt erhalten: (m + M<sub>1</sub>)·V = (m + M<sub>1</sub> + M<sub>2</sub>)·u → u = {Mt1} · {V:2} / {=Mt1+M2} = {u:2} m/s."]),
            P("J", "Q", 2,
              ["Takozun araba üzerinde kayması sırasında sürtünmeyle kaç J ısı açığa çıkar?", "How many joules of heat are produced by friction while the block slides on the cart?", "Wie viele Joule Wärme entstehen durch Reibung, während der Klotz auf dem Wagen rutscht?"],
              ["Kayma başında: ½·(m + M<sub>1</sub>)·V² = {=0.5*Mt1*V^2:2} J. Sonunda: ½·(m + M<sub>1</sub> + M<sub>2</sub>)·u² = {=0.5*(Mt1+M2)*u^2:2} J. Isı: {Q:2} J.",
                "At the start of sliding: ½·(m + M<sub>1</sub>)·V² = {=0.5*Mt1*V^2:2} J. At the end: ½·(m + M<sub>1</sub> + M<sub>2</sub>)·u² = {=0.5*(Mt1+M2)*u^2:2} J. Heat: {Q:2} J.",
                "Zu Beginn des Rutschens: ½·(m + M<sub>1</sub>)·V² = {=0.5*Mt1*V^2:2} J. Am Ende: ½·(m + M<sub>1</sub> + M<sub>2</sub>)·u² = {=0.5*(Mt1+M2)*u^2:2} J. Wärme: {Q:2} J."]),
          ],
        },
      ],
    });
  }

  // ---------- Aile momentum-carpisma-suresi · açık uçlu: itme = momentum değişimi; temas süresi ve ortalama kuvvet ----------
  {
    const { X, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, text, solution) => ({ unit, answer, decimals, text: L3(...text), solution: L3(...solution) });
    const KGMS = "kg·m/s";
    // k1: yolcu + hava yastığı (yandan)
    const yastikFig = (v, f) => {
      const s = f.svg(320, 170);
      s.add(f.polyline([[80, 72], [90, 134], [150, 136]], "ln thick"), f.line(120, 136, 120, 160), f.line(96, 160, 144, 160), f.circle(92, 58, 11), f.line(88, 70, 100, 124, "ln thick"),
        f.polyline([[100, 124], [150, 128], [158, 158]]), f.line(93, 84, 140, 94), f.rect(226, 66, 86, 40, "obj", 4), f.circle(198, 80, 26, "obj"),
        f.text(198, 80, f.t({ tr: "yastık", en: "airbag", de: "Airbag" }), { cls: "mut", halo: true }),
        f.arrow(84, 28, 150, 28, "acc", 8), f.text(160, 28, "v = " + f.$("kmh") + " km/h", { a: "start", halo: true }),
        f.text(20, 14, "m = " + f.$("m") + " kg", { a: "start", halo: true }), f.text(312, 130, "Δt = " + f.$("dt") + " s", { a: "end", halo: true }));
      return s;
    };
    // k2: duvara çarpıp geri dönen top (önce üstte, sonra altta)
    const duvarFig = (v, f) => {
      const s = f.svg(320, 170), xw = 276;
      s.add(f.duvar(xw, 14, 160, 1), f.text(16, 52, f.t({ tr: "önce", en: "before", de: "vorher" }), { a: "start", cls: "mut", halo: true }),
        f.text(16, 118, f.t({ tr: "sonra", en: "after", de: "nachher" }), { a: "start", cls: "mut", halo: true }),
        f.circle(150, 52, 11), f.arrow(164, 52, 252, 52, "acc", 8), f.text(208, 36, "v_1 = " + f.$("v1") + " m/s", { halo: true }),
        f.circle(262, 118, 11), f.arrow(248, 118, 160, 118, "acc", 8), f.text(204, 136, "v_2 = " + f.$("v2") + " m/s", { halo: true }),
        f.text(16, 156, "m = " + f.$("m") + " kg, Δt = " + f.$("dtm") + " ms", { a: "start", halo: true }));
      return s;
    };
    // k3: kasklı baş düşüyor
    const kaskFig = (v, f) => {
      const s = f.svg(320, 176), yz = 156, cx = 150, cy = 54;
      s.add(f.zemin("beton", 60, 260, yz), f.circle(cx, cy, 15), f.path(`M ${cx - 19} ${cy - 1} A 19 19 0 0 1 ${cx + 19} ${cy - 1} Z`, "obj"),
        f.arrow(cx, cy + 20, cx, cy + 54, "acc", 8), f.dimV(214, cy + 15, yz, "h = " + f.$("h") + " m", false, true), f.dashed(cx + 18, cy + 15, 220, cy + 15),
        f.text(12, 16, "m = " + f.$("m") + " kg", { a: "start", halo: true }), f.text(12, 36, "Δt = " + f.$("dtm") + " ms", { a: "start", halo: true }));
      return s;
    };
    // k4: eldivenle yakalanan top; eldiven s kadar geri gider
    const eldivenFig = (v, f) => {
      const s = f.svg(320, 150), y = 70, xg = 210, sp = 24 + 2 * v.s;
      s.add(f.circle(70, y, 7), f.arrow(82, y, 176, y, "acc", 8), f.text(128, y - 16, "v = " + f.$("v") + " m/s", { halo: true }), f.text(70, y + 22, "m = " + f.$("m") + " kg", { halo: true }),
        f.path(`M ${xg - 6} ${y - 26} Q ${xg + 26} ${y - 30} ${xg + 26} ${y} Q ${xg + 26} ${y + 30} ${xg - 6} ${y + 26} Q ${xg + 8} ${y} ${xg - 6} ${y - 26} Z`, "obj"),
        f.path(`M ${xg + sp - 6} ${y - 26} Q ${xg + sp + 26} ${y - 30} ${xg + sp + 26} ${y} Q ${xg + sp + 26} ${y + 30} ${xg + sp - 6} ${y + 26} Q ${xg + sp + 8} ${y} ${xg + sp - 6} ${y - 26} Z`, "ghost"),
        f.dashed(xg, y + 30, xg, 112), f.dashed(xg + sp, y + 30, xg + sp, 112), f.dimH(xg, xg + sp, 108, "s = " + f.$("s") + " cm", true, true),
        f.text(xg + 10, 22, f.t({ tr: "eldiven", en: "glove", de: "Handschuh" }), { cls: "mut", halo: true }));
      return s;
    };
    // k5: golf sopası ve tee üstündeki top
    const golfFig = (v, f) => {
      const s = f.svg(320, 160), yz = 140, xb = 150, yb = 124;
      s.add(f.zemin("cimen", 8, 312, yz), f.line(xb, yz, xb, yb + 6, "ln thick"), f.circle(xb, yb, 6), f.line(70, 18, 126, 118), f.rect(118, 116, 22, 14, "obj", 3),
        f.arrow(xb + 10, yb, xb + 60, yb, "acc", 8), f.text(xb + 70, yb, "F = " + f.$("F") + " N", { a: "start", halo: true }),
        f.circle(282, 60, 6, "ghost"), f.text(282, 40, "v = ?", { halo: true }), f.text(312, 14, "Δt = " + f.$("dtm") + " ms", { a: "end", halo: true }),
        f.text(xb + 8, yb - 26, "m = " + f.$("m") + " kg", { a: "start", halo: true }));
      return s;
    };
    const K1 = [
      P(KGMS, "dp", 0,
        ["Yolcunun momentumundaki değişmenin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the passenger's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Fahrgasts in kg·m/s?"],
        ["v = {kmh} km/h = {kmh} / 3,6 = {vm:1} m/s; yolcu durduğundan |Δp| = m·v − 0 = {m} · {vm:1} = {dp:0} kg·m/s.", "v = {kmh} km/h = {kmh} / 3.6 = {vm:1} m/s; the passenger stops, so |Δp| = m·v − 0 = {m} · {vm:1} = {dp:0} kg·m/s.", "v = {kmh} km/h = {kmh} / 3,6 = {vm:1} m/s; der Fahrgast kommt zur Ruhe: |Δp| = m·v − 0 = {m} · {vm:1} = {dp:0} kg·m/s."]),
      P("N", "F", 0,
        ["Yolcuya etki eden ortalama kuvvetin büyüklüğü kaç N'dir?", "What is the magnitude of the average force on the passenger, in N?", "Wie groß ist der Betrag der mittleren Kraft auf den Fahrgast in N?"],
        ["İtme = momentum değişimi: F<sub>ort</sub>·Δt = |Δp| → F<sub>ort</sub> = {dp:0} / {dt} = {F:0} N.", "Impulse = change in momentum: F<sub>avg</sub>·Δt = |Δp| → F<sub>avg</sub> = {dp:0} / {dt} = {F:0} N.", "Kraftstoß = Impulsänderung: F<sub>m</sub>·Δt = |Δp| → F<sub>m</sub> = {dp:0} / {dt} = {F:0} N."]),
      P("", "nW", 1,
        ["Bu ortalama kuvvet, yolcunun ağırlığının kaç katıdır?", "How many times the passenger's weight is this average force?", "Das Wievielfache des Gewichts des Fahrgasts ist diese mittlere Kraft?"],
        ["G = m·g = {m} · 10 = {=m*10:0} N; F<sub>ort</sub> / G = {F:0} / {=m*10:0} = {nW:1}.", "W = m·g = {m} · 10 = {=m*10:0} N; F<sub>avg</sub> / W = {F:0} / {=m*10:0} = {nW:1}.", "F<sub>G</sub> = m·g = {m} · 10 = {=m*10:0} N; F<sub>m</sub> / F<sub>G</sub> = {F:0} / {=m*10:0} = {nW:1}."]),
    ];
    QB.add({
      id: "fiz12-momentum-carpisma-suresi-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-carpisma-suresi",
      type: "yazili", celdiriciIsaret: true,
      parts: K1.map((p, i) => ({ kind: "number", points: [3, 3, 3][i], ...p })),
      scenarios: [
        { // k1 çarpışma testinde hava yastığı: duran yolcu, ortalama kuvvet, ağırlığın katı
          vars: { m: { values: [60, 70, 80] }, kmh: { values: [36, 54, 72] }, dt: { values: [0.12, 0.15, 0.2] }, vm: "kmh / 3.6", dp: "m * vm", F: "dp / dt", nW: "F / (m * 10)" },
          figure: yastikFig,
          text: X((w) => w("Bir çarpışma testinde {kmh} km/h süratle giden otomobil bir engele çarpıyor. Kütlesi m = {m} kg olan yolcu (test mankeni), emniyet kemeri ve şişen hava yastığı sayesinde Δt = {dt} s içinde duruyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "In a crash test a car travelling at {kmh} km/h hits a barrier. Thanks to the seat belt and the inflating airbag, the passenger (a test dummy) of mass m = {m} kg comes to rest within Δt = {dt} s. (g = 10 m/s²) Answer the questions below.",
            "Bei einem Crashtest prallt ein Auto mit {kmh} km/h gegen ein Hindernis. Dank Sicherheitsgurt und sich aufblasendem Airbag kommt der Fahrgast (ein Dummy) der Masse m = {m} kg innerhalb von Δt = {dt} s zur Ruhe. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k2 duvardan geri dönen futbol topu: momentum değişimi (yön!), ortalama kuvvet, kaybolan enerji
          vars: { m: { values: [0.41, 0.43, 0.45] }, v1: { values: [12, 15, 18, 20] }, v2: { values: [8, 10, 12] }, dtm: { values: [8, 10, 12] },
            dp: "m * (v1 + v2)", F: "dp / (dtm / 1000)", dE: "0.5 * m * (v1 * v1 - v2 * v2)" },
          where: "v2 < v1",
          figure: duvarFig,
          text: X((w) => w("Kütlesi m = {m} kg olan bir futbol topu, düşey bir duvara yatay olarak v<sub>1</sub> = {v1} m/s süratle dik çarpıyor ve aynı doğrultuda geri, v<sub>2</sub> = {v2} m/s süratle dönüyor. Top duvara Δt = {dtm} ms süreyle temas ediyor. Aşağıdaki soruları cevaplayınız.",
            "A football of mass m = {m} kg hits a vertical wall horizontally and perpendicularly at v<sub>1</sub> = {v1} m/s and bounces straight back at v<sub>2</sub> = {v2} m/s. The ball is in contact with the wall for Δt = {dtm} ms. Answer the questions below.",
            "Ein Fußball der Masse m = {m} kg trifft waagerecht und senkrecht mit v<sub>1</sub> = {v1} m/s auf eine senkrechte Wand und prallt auf derselben Linie mit v<sub>2</sub> = {v2} m/s zurück. Der Ball berührt die Wand Δt = {dtm} ms lang. Beantworte die folgenden Fragen.")),
          parts: [
            P(KGMS, "dp", 2,
              ["Topun momentumundaki değişmenin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the ball's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Balls in kg·m/s?"],
              ["Duvardan uzaklaşan yön pozitif: p<sub>ilk</sub> = −{=m*v1:2}, p<sub>son</sub> = +{=m*v2:2} kg·m/s. Δp = p<sub>son</sub> − p<sub>ilk</sub> = m·(v<sub>2</sub> + v<sub>1</sub>) = {dp:2} kg·m/s (yönler zıt olduğundan süratler toplanır).",
                "Take the direction away from the wall as positive: p<sub>i</sub> = −{=m*v1:2}, p<sub>f</sub> = +{=m*v2:2} kg·m/s. Δp = p<sub>f</sub> − p<sub>i</sub> = m·(v<sub>2</sub> + v<sub>1</sub>) = {dp:2} kg·m/s (the directions are opposite, so the speeds add).",
                "Die Richtung von der Wand weg sei positiv: p<sub>A</sub> = −{=m*v1:2}, p<sub>E</sub> = +{=m*v2:2} kg·m/s. Δp = p<sub>E</sub> − p<sub>A</sub> = m·(v<sub>2</sub> + v<sub>1</sub>) = {dp:2} kg·m/s (entgegengesetzte Richtungen, die Beträge addieren sich)."]),
            P("N", "F", 0,
              ["Duvarın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?", "What is the magnitude of the average force exerted by the wall on the ball, in N?", "Wie groß ist der Betrag der mittleren Kraft der Wand auf den Ball in N?"],
              ["F<sub>ort</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:3} = {F:0} N.", "F<sub>avg</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:3} = {F:0} N.", "F<sub>m</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:3} = {F:0} N."]),
            P("J", "dE", 1,
              ["Çarpışmada topun kinetik enerjisi kaç J azalır?", "By how many joules does the ball's kinetic energy decrease in the collision?", "Um wie viele Joule nimmt die kinetische Energie des Balls beim Aufprall ab?"],
              ["ΔE = ½·m·v<sub>1</sub>² − ½·m·v<sub>2</sub>² = {=0.5*m*v1^2:2} − {=0.5*m*v2^2:2} = {dE:1} J.", "ΔE = ½·m·v<sub>1</sub>² − ½·m·v<sub>2</sub>² = {=0.5*m*v1^2:2} − {=0.5*m*v2^2:2} = {dE:1} J.", "ΔE = ½·m·v<sub>1</sub>² − ½·m·v<sub>2</sub>² = {=0.5*m*v1^2:2} − {=0.5*m*v2^2:2} = {dE:1} J."]),
          ],
        },
        { // k3 bisikletçinin kaskı: düşme sürati, momentum değişimi, zeminin kuvveti (ağırlık dahil)
          vars: { m: { values: [4, 5, 6] }, h: { values: [1.25, 1.8, 2.45] }, dtm: { values: [6, 8, 10, 12] }, vi: "sqrt(20 * h)", dp: "m * vi", F: "dp / (dtm / 1000) + m * 10" },
          figure: kaskFig,
          text: X((w) => w("Bir kask testinde, kaskla birlikte kütlesi m = {m} kg olan bir yapay baş, h = {h} m yükseklikten serbest bırakılıyor ve beton zemine çarpıyor. Kaskın köpük katmanı ezilerek başı Δt = {dtm} ms içinde durduruyor; baş geri sekmiyor. Hava direnci önemsizdir. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "In a helmet test a dummy head, which together with the helmet has a mass of m = {m} kg, is released from a height of h = {h} m and hits a concrete floor. The foam layer of the helmet is crushed and stops the head within Δt = {dtm} ms; the head does not bounce. Air resistance is negligible. (g = 10 m/s²) Answer the questions below.",
            "Bei einem Helmtest wird ein Kunstkopf, der mit Helm die Masse m = {m} kg hat, aus der Höhe h = {h} m losgelassen und prallt auf einen Betonboden. Die Schaumschicht des Helms wird zusammengedrückt und bremst den Kopf innerhalb von Δt = {dtm} ms ab; der Kopf prallt nicht zurück. Der Luftwiderstand ist vernachlässigbar. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s", "vi", 1,
              ["Baş zemine kaç m/s süratle çarpar?", "At what speed, in m/s, does the head hit the floor?", "Mit welcher Geschwindigkeit in m/s trifft der Kopf auf den Boden?"],
              ["Serbest düşmede enerji korunur: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {vi:1} m/s.", "Energy is conserved in free fall: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {vi:1} m/s.", "Beim freien Fall bleibt die Energie erhalten: m·g·h = ½·m·v² → v = √(2·g·h) = √(2 · 10 · {h}) = {vi:1} m/s."]),
            P(KGMS, "dp", 1,
              ["Çarpışmada başın momentumundaki değişmenin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the head's momentum during the impact, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Kopfes beim Aufprall in kg·m/s?"],
              ["Baş durduğundan |Δp| = m·v = {m} · {vi:1} = {dp:1} kg·m/s (yönü yukarı).", "The head stops, so |Δp| = m·v = {m} · {vi:1} = {dp:1} kg·m/s (directed upwards).", "Der Kopf kommt zur Ruhe: |Δp| = m·v = {m} · {vi:1} = {dp:1} kg·m/s (nach oben gerichtet)."]),
            P("N", "F", 0,
              ["Çarpışma süresince zeminin kaska uyguladığı ortalama kuvvet kaç N'dir?", "What is the average force exerted by the floor on the helmet during the impact, in N?", "Wie groß ist die mittlere Kraft des Bodens auf den Helm während des Aufpralls in N?"],
              ["Net kuvvet: F<sub>net</sub> = |Δp| / Δt = {dp:1} / {=dtm/1000:3} = {=dp/(dtm/1000):0} N (yukarı). Zemin kuvveti ağırlığı da yenmelidir: F = F<sub>net</sub> + m·g = {=dp/(dtm/1000):0} + {=m*10:0} = {F:0} N.",
                "Net force: F<sub>net</sub> = |Δp| / Δt = {dp:1} / {=dtm/1000:3} = {=dp/(dtm/1000):0} N (upwards). The floor force must also overcome the weight: F = F<sub>net</sub> + m·g = {=dp/(dtm/1000):0} + {=m*10:0} = {F:0} N.",
                "Resultierende Kraft: F<sub>res</sub> = |Δp| / Δt = {dp:1} / {=dtm/1000:3} = {=dp/(dtm/1000):0} N (nach oben). Die Bodenkraft muss zusätzlich das Gewicht ausgleichen: F = F<sub>res</sub> + m·g = {=dp/(dtm/1000):0} + {=m*10:0} = {F:0} N."]),
          ],
        },
        { // k4 beyzbol yakalayıcısı: eldivenin geri gitme yolundan durma süresi, ortalama kuvvet
          vars: { m: { values: [0.142, 0.145, 0.148] }, v: { values: [30, 35, 40] }, s: { values: [8, 10, 12, 15] }, dp: "m * v", dtm: "1000 * 2 * (s / 100) / v", F: "dp / (dtm / 1000)" },
          figure: eldivenFig,
          text: X((w) => w("Kütlesi m = {m} kg olan bir beyzbol topu yakalayıcının eldivenine yatay olarak {v} m/s süratle geliyor. Yakalayıcı, eldiveni topla birlikte s = {s} cm geri çekerek topu durduruyor; bu sırada topun yavaşlaması düzgün kabul ediliyor. Aşağıdaki soruları cevaplayınız.",
            "A baseball of mass m = {m} kg arrives horizontally at the catcher's glove at {v} m/s. The catcher stops the ball by pulling the glove back by s = {s} cm together with the ball; the deceleration of the ball is taken as uniform. Answer the questions below.",
            "Ein Baseball der Masse m = {m} kg kommt waagerecht mit {v} m/s am Handschuh des Fängers an. Der Fänger bremst den Ball, indem er den Handschuh mit dem Ball um s = {s} cm zurückzieht; die Verzögerung des Balls wird als gleichmäßig angenommen. Beantworte die folgenden Fragen.")),
          parts: [
            P(KGMS, "dp", 2,
              ["Topun momentumundaki değişmenin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the ball's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Balls in kg·m/s?"],
              ["Top durduğundan |Δp| = m·v = {m} · {v} = {dp:2} kg·m/s.", "The ball stops, so |Δp| = m·v = {m} · {v} = {dp:2} kg·m/s.", "Der Ball kommt zur Ruhe: |Δp| = m·v = {m} · {v} = {dp:2} kg·m/s."]),
            P("ms", "dtm", 2,
              ["Top kaç milisaniyede (ms) durur?", "In how many milliseconds (ms) does the ball stop?", "In wie vielen Millisekunden (ms) kommt der Ball zur Ruhe?"],
              ["Düzgün yavaşlamada ortalama sürat v / 2'dir: s = (v / 2)·Δt → Δt = 2s / v = 2 · {=s/100:2} / {v} = {=dtm/1000:5} s = {dtm:2} ms.", "With uniform deceleration the average speed is v / 2: s = (v / 2)·Δt → Δt = 2s / v = 2 · {=s/100:2} / {v} = {=dtm/1000:5} s = {dtm:2} ms.", "Bei gleichmäßiger Verzögerung ist die mittlere Geschwindigkeit v / 2: s = (v / 2)·Δt → Δt = 2s / v = 2 · {=s/100:2} / {v} = {=dtm/1000:5} s = {dtm:2} ms."]),
            P("N", "F", 0,
              ["Eldivenin topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dir?", "What is the magnitude of the average force exerted by the glove on the ball, in N?", "Wie groß ist der Betrag der mittleren Kraft des Handschuhs auf den Ball in N?"],
              ["F<sub>ort</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:5} = {F:0} N.", "F<sub>avg</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:5} = {F:0} N.", "F<sub>m</sub> = |Δp| / Δt = {dp:2} / {=dtm/1000:5} = {F:0} N."]),
          ],
        },
        { // k5 golf vuruşu (ters yön): ortalama kuvvet ve temas süresi → itme, topun sürati, kinetik enerji
          vars: { m: { values: [0.045, 0.046] }, F: { values: [4000, 5000, 6000] }, dtm: { values: [0.4, 0.45, 0.5] }, J: "F * dtm / 1000", vv: "J / m", E: "0.5 * m * vv * vv" },
          where: "vv <= 75",
          figure: golfFig,
          text: X((w) => w("Kütlesi m = {m} kg olan bir golf topu, tee üzerinde durgun hâldeyken sopanın başı topa Δt = {dtm} ms boyunca yatay doğrultuda ortalama F = {F} N büyüklüğünde kuvvet uyguluyor. Bu kısa süre içinde topa etki eden diğer kuvvetler önemsizdir. Aşağıdaki soruları cevaplayınız.",
            "A golf ball of mass m = {m} kg is at rest on a tee when the club head exerts an average horizontal force of F = {F} N on it for Δt = {dtm} ms. All other forces on the ball during this short time are negligible. Answer the questions below.",
            "Ein Golfball der Masse m = {m} kg liegt ruhig auf einem Tee, als der Schlägerkopf Δt = {dtm} ms lang eine mittlere waagerechte Kraft von F = {F} N auf ihn ausübt. Alle anderen Kräfte auf den Ball sind in dieser kurzen Zeit vernachlässigbar. Beantworte die folgenden Fragen.")),
          parts: [
            P("N·s", "J", 2,
              ["Sopanın topa uyguladığı itme kaç N·s'dir?", "What impulse does the club give the ball, in N·s?", "Welchen Kraftstoß überträgt der Schläger auf den Ball, in N·s?"],
              ["I = F<sub>ort</sub>·Δt = {F} · {=dtm/1000:5} = {J:2} N·s.", "I = F<sub>avg</sub>·Δt = {F} · {=dtm/1000:5} = {J:2} N·s.", "I = F<sub>m</sub>·Δt = {F} · {=dtm/1000:5} = {J:2} N·s."]),
            P("m/s", "vv", 1,
              ["Top sopadan kaç m/s süratle ayrılır?", "At what speed, in m/s, does the ball leave the club?", "Mit welcher Geschwindigkeit in m/s verlässt der Ball den Schläger?"],
              ["İtme momentum değişimine eşittir ve top başlangıçta durgundur: I = m·v − 0 → v = {J:2} / {m} = {vv:1} m/s.", "The impulse equals the change in momentum and the ball starts at rest: I = m·v − 0 → v = {J:2} / {m} = {vv:1} m/s.", "Der Kraftstoß ist gleich der Impulsänderung, der Ball ruht anfangs: I = m·v − 0 → v = {J:2} / {m} = {vv:1} m/s."]),
            P("J", "E", 1,
              ["Topun sopadan ayrıldığı andaki kinetik enerjisi kaç J'dür?", "What is the kinetic energy of the ball as it leaves the club, in J?", "Wie groß ist die kinetische Energie des Balls beim Verlassen des Schlägers in J?"],
              ["E = ½·m·v² = 0,5 · {m} · {vv:2}² = {E:1} J.", "E = ½·m·v² = 0.5 · {m} · {vv:2}² = {E:1} J.", "E = ½·m·v² = 0,5 · {m} · {vv:2}² = {E:1} J."]),
          ],
        },
      ],
    });
  }
})();
