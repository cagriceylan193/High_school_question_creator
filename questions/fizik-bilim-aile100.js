// FİZİK · bilim (9. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz9-bilim-dolayli-olcum-zor: çok sayıda özdeş parçayı birlikte ölçüp tek parçayı bul, sonra türetilmiş niceliği hesapla ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const isInt = (e) => `abs((${e}) - round(${e})) < 0.000001`;
    const ayri = (ans, ex, q = 0.12) => { const all = [ans, ...ex], out = []; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) out.push(`abs((${all[i]}) - (${all[j]})) >= ${q} * (${ans})`); return out; };
    const lbl = (f, x, y, s, a, cls) => f.text(x, y, s, { halo: true, a: a || "middle", cls });
    const D = {
      k1: ["M / N", "M / (N * 0.6)", "M / (N * 0.5)", "M / (N * 0.006)"],
      k2: ["3 * d * d", "3 * d * d / 2", "d * d", "3 * d / 4"],
      k3: ["1000 * V / N", "1000 * V / (0.9 * N)", "90 * V / N", "9000 * V / N"],
      k4: ["10 * t", "10000 * m / (a * b)", "10000 * 2.7 * m / (a * b)", "10000 * m / (2.7 * 2 * (a + b))"],
      k5: ["n * N / L / 1000", "3 * n * L / N / 1000", "n * L / N / 3000", "n * L / N / 2000"],
    };
    QB.add({
      id: "fiz9-bilim-dolayli-olcum-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
      aile: "bilim-dolayli-olcum", celdiriciIsaret: true,
      unit: "g/m²", decimals: 0,
      scenarios: [
        { // k1 kâğıt topu: N yaprağın kütlesi → bir yaprak → 1 m² kütlesi (gramaj)
          vars: { N: { values: [100, 200, 250, 500] }, G: { values: [70, 80, 90, 100, 120] }, M: "N * G * 0.06" },
          where: [isInt("M"), ...ayri("M / (N * 0.06)", D.k1, 0.015)],
          answer: "M / (N * 0.06)", distractors: D.k1,
          figure: (v, f) => {
            const s = f.svg(340, 190), k = 3.6, x = 20, y = 40;
            const yig = 18 + v.N / 25; // yığın yüksekliği yaprak sayısıyla orantılı
            const par = [f.rect(x, y, 30 * k, 20 * k, "ghost"), f.dimH(x, x + 30 * k, y + 20 * k + 14, "30 cm", true, true), f.dimV(x + 30 * k + 12, y, y + 20 * k, "20 cm", false, true),
              lbl(f, x + 15 * k, y - 12, FC(f, "bir yaprak (üstten)", "one sheet (top view)", "ein Blatt (Aufsicht)"), "middle", "mut")];
            const sx = 214, by = 140;
            par.push(f.rect(196, by, 124, 14, "obj"), f.rect(sx, by - yig, 88, yig, "thead"));
            for (let yy = by - yig + 4; yy < by - 2; yy += 4) par.push(f.line(sx + 2, yy, sx + 86, yy, "thin"));
            par.push(lbl(f, 258, by - yig - 10, f.$("N") + FC(f, " yaprak", " sheets", " Blatt")), lbl(f, 258, 174, "M = " + f.$("M") + " g"));
            s.add(...par);
            return s;
          },
          text: X((w) => w("Bir paketteki {N} yaprak kâğıdın tamamı terazide {M} g geliyor. Her yaprak 20 cm × 30 cm boyutundadır. Kâğıdın gramajı, yani 1 m² kâğıdın kütlesi kaç g/m²'dir?",
            "All {N} sheets of paper in a pack together weigh {M} g on a balance. Each sheet measures 20 cm × 30 cm. What is the grammage of the paper, i.e. the mass of 1 m² of paper, in g/m²?",
            "Alle {N} Blatt Papier eines Pakets wiegen zusammen {M} g. Jedes Blatt ist 20 cm × 30 cm groß. Wie groß ist das Flächengewicht des Papiers, also die Masse von 1 m² Papier, in g/m²?")),
          steps: X((w) => [
            w("1. adım (bir yaprak): {M} g / {N} = {=M/N:2} g. Tek yaprak terazinin duyarlılığı için çok hafif olduğundan çok sayıda yaprak birlikte tartılır.", "Step 1 (one sheet): {M} g / {N} = {=M/N:2} g. A single sheet is too light for the balance, so many sheets are weighed together.", "Schritt 1 (ein Blatt): {M} g / {N} = {=M/N:2} g. Ein einzelnes Blatt ist für die Waage zu leicht, daher wiegt man viele zusammen."),
            w("2. adım (alan): 20 cm × 30 cm = 600 cm² = 0,06 m² (1 m² = 10 000 cm²).", "Step 2 (area): 20 cm × 30 cm = 600 cm² = 0.06 m² (1 m² = 10,000 cm²).", "Schritt 2 (Fläche): 20 cm × 30 cm = 600 cm² = 0,06 m² (1 m² = 10 000 cm²)."),
            w("3. adım: gramaj = {=M/N:2} g / 0,06 m² = {=M/(N*0.06)} g/m².", "Step 3: grammage = {=M/N:2} g / 0.06 m² = {=M/(N*0.06)} g/m².", "Schritt 3: Flächengewicht = {=M/N:2} g / 0,06 m² = {=M/(N*0.06)} g/m².")]),
        },
        { // k2 kurşun kaleme sıkı sarılmış tel: L mm'de N sarım → çap → kesit alanı
          unit: "mm²", decimals: 2,
          vars: { N: { values: [20, 25, 30, 40, 50] }, d: { values: [0.4, 0.6, 0.8, 1.2] }, L: "N * d" },
          where: [isInt("L"), "L <= 30", ...ayri("3 * d * d / 4", D.k2)],
          answer: "3 * d * d / 4", distractors: D.k2,
          figure: (v, f) => {
            const s = f.svg(340, 160), k = 8, x0 = 90, y = 62, L = v.L * k;
            const par = [f.rect(20, y, 300, 24, "obj"), f.poly([[320, y], [334, y + 12], [320, y + 24]], "obj")];
            for (let i = 0; i < v.N; i++) { const xx = x0 + (i + 0.5) * L / v.N; par.push(f.line(xx, y - 3, xx, y + 27, "ln")); }
            par.push(f.dimH(x0, x0 + L, y + 44, "L = " + f.$("L") + " mm", true, true), lbl(f, x0 + L / 2, y - 14, f.$("N") + FC(f, " sarım", " turns", " Windungen")),
              lbl(f, 20, 140, FC(f, "kurşun kalem", "pencil", "Bleistift"), "start", "mut"));
            s.add(...par);
            return s;
          },
          text: X((w) => w("İnce bakır bir tel, kurşun kaleme sarımlar arasında boşluk kalmayacak biçimde {N} sarım sarılıyor. Sarımların kalem üzerinde kapladığı uzunluk cetvelle {L} mm ölçülüyor. Telin dik kesit alanı kaç mm²'dir? (π = 3 alınız.)",
            "A thin copper wire is wound {N} times around a pencil with no gaps between the turns. The length covered by the turns on the pencil is measured with a ruler as {L} mm. What is the cross-sectional area of the wire in mm²? (Take π = 3.)",
            "Ein dünner Kupferdraht wird {N}-mal ohne Lücken um einen Bleistift gewickelt. Die Länge der Wicklung wird mit einem Lineal zu {L} mm gemessen. Wie groß ist die Querschnittsfläche des Drahtes in mm²? (π = 3.)")),
          steps: X((w) => [
            w("1. adım (çap): sarımlar yan yana olduğundan d = {L} mm / {N} = {d} mm.", "Step 1 (diameter): the turns lie side by side, so d = {L} mm / {N} = {d} mm.", "Schritt 1 (Durchmesser): Die Windungen liegen dicht nebeneinander, also d = {L} mm / {N} = {d} mm."),
            w("2. adım (kesit): r = d/2 = {=d/2:2} mm, A = π·r² = 3 · {=d/2:2}² = {=3*d*d/4:2} mm².", "Step 2 (cross-section): r = d/2 = {=d/2:2} mm, A = π·r² = 3 · {=d/2:2}² = {=3*d*d/4:2} mm².", "Schritt 2 (Querschnitt): r = d/2 = {=d/2:2} mm, A = π·r² = 3 · {=d/2:2}² = {=3*d*d/4:2} mm².")]),
        },
        { // k3 büretten damla sayma: ΔV'de N damla → bir damlanın hacmi → kütlesi
          unit: "mg",
          vars: { V: { values: [1, 1.5, 2, 3] }, N: { values: [20, 25, 30, 40, 50, 60] } },
          where: [isInt("900 * V / N"), "V / N >= 0.03", "V / N <= 0.06", ...ayri("900 * V / N", D.k3, 0.08)],
          answer: "900 * V / N", distractors: D.k3,
          figure: (v, f) => {
            const s = f.svg(340, 200), x = 150, y = 8, h = 112, px = 30; // 1 mL = 30 px
            const par = [f.rect(x, y, 22, h, "ghost"), f.rect(x + 1, y + 20, 20, h - 20, "liq2")];
            for (let i = 0; i <= 3; i++) par.push(f.line(x, y + 20 + i * px, x + 8, y + 20 + i * px, "thin"));
            par.push(f.line(x + 22, y + 20, x + 46, y + 20, "dash"), f.line(x + 22, y + 20 + v.V * px, x + 46, y + 20 + v.V * px, "dash"),
              f.dimV(x + 52, y + 20, y + 20 + v.V * px, "ΔV = " + f.$("V") + " mL", false, true),
              f.poly([[x, y + h], [x + 22, y + h], [x + 13, y + h + 14], [x + 9, y + h + 14]], "ghost"),
              f.circle(x + 11, y + h + 22, 3, "liq2"), f.circle(x + 11, y + h + 34, 3, "liq2"),
              f.isiKap(x - 14, y + h + 42, 50, 30, "beher", { sivi: 0.3, cls: "liq2" }),
              lbl(f, x - 24, y + h + 30, f.$("N") + FC(f, " damla", " drops", " Tropfen"), "end"),
              lbl(f, x - 24, y + 40, FC(f, "zeytinyağı", "olive oil", "Olivenöl"), "end", "mut"));
            s.add(...par);
            return s;
          },
          text: X((w) => w("Bir büretteki zeytinyağının seviyesi, yağ damla damla akıtılırken izleniyor. Toplam {N} damla düştüğünde büretteki seviyenin {V} mL azaldığı görülüyor. Zeytinyağının özkütlesi 0,9 g/mL olduğuna göre bir damlanın kütlesi kaç mg'dır?",
            "The level of olive oil in a burette is watched while the oil drips out drop by drop. After a total of {N} drops have fallen, the level has dropped by {V} mL. The density of olive oil is 0.9 g/mL. What is the mass of one drop in mg?",
            "In einer Bürette wird der Stand von Olivenöl beobachtet, während das Öl Tropfen für Tropfen ausläuft. Nach insgesamt {N} Tropfen ist der Stand um {V} mL gesunken. Die Dichte von Olivenöl beträgt 0,9 g/mL. Welche Masse hat ein Tropfen in mg?")),
          steps: X((w) => [
            w("1. adım (bir damlanın hacmi): {V} mL / {N} = {=V/N:3} mL.", "Step 1 (volume of one drop): {V} mL / {N} = {=V/N:3} mL.", "Schritt 1 (Volumen eines Tropfens): {V} mL / {N} = {=V/N:3} mL."),
            w("2. adım (kütle): m = ρ·V = 0,9 g/mL · {=V/N:3} mL = {=0.9*V/N:3} g = {=900*V/N} mg (1 g = 1000 mg).", "Step 2 (mass): m = ρ·V = 0.9 g/mL · {=V/N:3} mL = {=0.9*V/N:3} g = {=900*V/N} mg (1 g = 1000 mg).", "Schritt 2 (Masse): m = ρ·V = 0,9 g/mL · {=V/N:3} mL = {=0.9*V/N:3} g = {=900*V/N} mg (1 g = 1000 mg).")]),
        },
        { // k4 alüminyum folyo: kütle → hacim → kalınlık (μm)
          unit: "μm",
          vars: { a: { values: [30, 40, 50] }, b: { values: [20, 30] }, t: { values: [10, 12, 15, 18, 20] }, m: "2.7 * a * b * t / 10000" },
          where: [isInt("100 * m"), ...ayri("10000 * m / (2.7 * a * b)", D.k4)],
          answer: "10000 * m / (2.7 * a * b)", distractors: D.k4,
          figure: (v, f) => {
            const s = f.svg(340, 190), k = 4, x = 76, y = 30;
            s.add(f.rect(x, y, v.a * k, v.b * k, "thead"), f.dimH(x, x + v.a * k, y + v.b * k + 14, f.$("a") + " cm", true, true),
              f.dimV(x - 12, y, y + v.b * k, f.$("b") + " cm", true, true),
              lbl(f, x + v.a * k / 2, y + v.b * k / 2 + 4, FC(f, "folyo", "foil", "Folie"), "middle", "mut"),
              lbl(f, 330, 176, "m = " + f.$("m") + " g", "end"));
            return s;
          },
          text: X((w) => w("Bir rulodan kesilen {a} cm × {b} cm boyutundaki dikdörtgen alüminyum folyo parçasının kütlesi hassas terazide {m} g ölçülüyor. Alüminyumun özkütlesi 2,7 g/cm³ olduğuna göre folyonun kalınlığı kaç μm'dir? (1 cm = 10 000 μm)",
            "A rectangular piece of aluminium foil measuring {a} cm × {b} cm is cut from a roll; its mass on a precision balance is {m} g. The density of aluminium is 2.7 g/cm³. How thick is the foil in μm? (1 cm = 10,000 μm)",
            "Ein rechteckiges Stück Alufolie von {a} cm × {b} cm wird von einer Rolle abgeschnitten; seine Masse auf einer Feinwaage beträgt {m} g. Die Dichte von Aluminium ist 2,7 g/cm³. Wie dick ist die Folie in μm? (1 cm = 10 000 μm)")),
          steps: X((w) => [
            w("1. adım (hacim): V = m / ρ = {m} / 2,7 = {=m/2.7:4} cm³.", "Step 1 (volume): V = m / ρ = {m} / 2.7 = {=m/2.7:4} cm³.", "Schritt 1 (Volumen): V = m / ρ = {m} / 2,7 = {=m/2.7:4} cm³."),
            w("2. adım (kalınlık): V = alan · kalınlık ⇒ kalınlık = {=m/2.7:4} cm³ / {=a*b} cm² = {=m/(2.7*a*b):5} cm = {t} μm.", "Step 2 (thickness): V = area · thickness ⇒ thickness = {=m/2.7:4} cm³ / {=a*b} cm² = {=m/(2.7*a*b):5} cm = {t} μm.", "Schritt 2 (Dicke): V = Fläche · Dicke ⇒ Dicke = {=m/2.7:4} cm³ / {=a*b} cm² = {=m/(2.7*a*b):5} cm = {t} μm.")]),
        },
        { // k5 bisiklet tekerleği: N turda L m → çevre; sayaç n tur → yol (km)
          unit: "km", decimals: 1,
          vars: { c: { values: [1.8, 2, 2.1, 2.2] }, N: { values: [4, 5, 10] }, L: "N * c", n: { values: [2000, 2500, 3000, 4000, 5000] } },
          where: [isInt("10 * L"), isInt("n * c / 100"), ...ayri("n * L / N / 1000", D.k5)],
          answer: "n * L / N / 1000", distractors: D.k5,
          figure: (v, f) => {
            const s = f.svg(340, 170), x1 = 50, k = 250 / 22, x2 = x1 + v.L * k, yg = 110;
            s.add(f.ground(10, 330, yg), f.simgeBuyuk("bike", x1 - 19, yg - 19, 1.6), f.line(x1, yg - 46, x1, yg + 4, "dash"), f.line(x2, yg - 46, x2, yg + 4, "dash"),
              f.dimH(x1, x2, yg + 18, "L = " + f.$("L") + " m", true, true), lbl(f, (x1 + x2) / 2, yg - 52, f.$("N") + FC(f, " tam tur", " full turns", " volle Umdrehungen")),
              lbl(f, 20, 160, FC(f, "sayaç: ", "counter: ", "Zähler: ") + f.$("n") + FC(f, " tur", " turns", " Umdr."), "start", "mut"));
            return s;
          },
          text: X((w) => w("Bir öğrenci bisikletinin ön tekerleğine bir işaret koyup bisikleti düz zeminde yürüterek tekerleğin {N} tam tur attığı yolu şeritmetreyle {L} m ölçüyor. Daha sonra okula giderken tekerleğe bağlı sayaç {n} tur gösteriyor. Öğrenci kaç km yol gitmiştir? (Tekerlek kaymadan dönüyor.)",
            "A student marks the front wheel of a bicycle, walks the bike on level ground and measures with a tape measure that the wheel makes {N} full turns over {L} m. Later, on the way to school, a counter on the wheel shows {n} turns. How many km did the student ride? (The wheel rolls without slipping.)",
            "Eine Schülerin markiert das Vorderrad ihres Fahrrads, schiebt es auf ebenem Boden und misst mit einem Maßband, dass das Rad auf {L} m genau {N} volle Umdrehungen macht. Auf dem Schulweg zeigt ein Zähler am Rad später {n} Umdrehungen. Wie viele km ist sie gefahren? (Das Rad rollt ohne zu rutschen.)")),
          steps: X((w) => [
            w("1. adım (çevre): bir turda tekerlek çevresi kadar ilerler: Ç = {L} m / {N} = {c} m.", "Step 1 (circumference): in one turn the wheel advances by its circumference: C = {L} m / {N} = {c} m.", "Schritt 1 (Umfang): Pro Umdrehung rollt das Rad um seinen Umfang weiter: U = {L} m / {N} = {c} m."),
            w("2. adım (yol): {n} · {c} m = {=n*c} m = {=n*c/1000:1} km.", "Step 2 (distance): {n} · {c} m = {=n*c} m = {=n*c/1000:1} km.", "Schritt 2 (Weg): {n} · {c} m = {=n*c} m = {=n*c/1000:1} km.")]),
        },
      ],
    });
  }
})();
