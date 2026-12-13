// FİZİK · madde ve özellikleri (9. sınıf, zor) — aile-41 (#71), YAZAR B: oyuk cisim, kaplama, biçim değişiminde hacim korunumu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41.js) yeniden hesaplar.
(function () {
  "use strict";
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${x}) != round(${y})`));

  // ---------- fiz9-madde-oyuk-cisim-zor ----------
  { // önce boşluk hacmi (dış hacim − madde hacmi ya da kütle farkı), sonra doldurma / ortalama özkütle / madde özkütlesi
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz9-madde-oyuk-cisim-zor", subject: "fizik", topic: "madde", grade: 9, level: 3,
      aile: "madde-oyuk-cisim",
      celdiriciIsaret: true,
      unit: "g",
      scenarios: [
        { // k1 içi oyuk metal top: Vb = V − m/d; boşluk suyla doldurulunca toplam kütle m + Vb
          vars: {
            V: { values: [100, 150, 200, 250] }, Vb: { values: [20, 30, 40, 50] },
            m: "8 * (V - Vb)", mt: "m + Vb",
            d1: "m + V", d2: "m + m / 8", d3: "m + 8 * Vb", d4: "m - Vb",
          },
          where: [...FARK("mt", "d1", "d2", "d3", "d4")],
          answer: "mt", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(400, 200), R = 9.5 * Math.cbrt(v.V), Rb = R * Math.cbrt(v.Vb / v.V), cx = 90, cy = 96, xl = 172;
            s.add(f.circle(cx, cy, R, "obj"), f.circle(cx + R * 0.15, cy - R * 0.1, Rb, "ghost"), f.text(cx + R * 0.15, cy - R * 0.1, "?", { size: 11, halo: true }),
              f.text(xl, 70, FC(f, "dış hacim: V = ", "outer volume: V = ", "Außenvolumen: V = ") + f.n(v.V) + " cm³", { a: "start", size: 11, halo: true }),
              f.text(xl, 94, "m = " + f.n(v.m) + " g", { a: "start", size: 11, halo: true }),
              f.text(xl, 118, FC(f, "metal: 8 g/cm³", "metal: 8 g/cm³", "Metall: 8 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }),
              f.text(cx, cy + R + 16, FC(f, "kapalı boşluk", "closed cavity", "geschlossener Hohlraum"), { size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Özkütlesi 8 g/cm³ olan bir metalden yapılmış bir topun dış hacmi V = {V} cm³, kütlesi m = {m} g'dır; topun içinde kapalı bir boşluk vardır. Boşluk, açılan küçük bir delikten tamamen suyla doldurulup delik kapatılıyor. Topun yeni kütlesi kaç g olur? (Suyun özkütlesi 1 g/cm³; delik açılırken metal kaybı önemsiz.)",
            "A ball made of a metal of density 8 g/cm³ has outer volume V = {V} cm³ and mass m = {m} g; there is a closed cavity inside it. Through a small hole the cavity is filled completely with water and the hole is sealed. What is the new mass of the ball, in g? (Density of water 1 g/cm³; metal lost in drilling is negligible.)",
            "Eine Kugel aus einem Metall der Dichte 8 g/cm³ hat das Außenvolumen V = {V} cm³ und die Masse m = {m} g; in ihr ist ein geschlossener Hohlraum. Durch ein kleines Loch wird der Hohlraum vollständig mit Wasser gefüllt und das Loch verschlossen. Welche Masse hat die Kugel nun, in g? (Dichte von Wasser 1 g/cm³; beim Bohren verlorenes Metall vernachlässigbar.)")),
          steps: X((w) => [
            w("Metalin hacmi: V<sub>metal</sub> = m / d = {m} / 8 = {=m/8} cm³. Boşluğun hacmi: V<sub>b</sub> = V − V<sub>metal</sub> = {V} − {=m/8} = {Vb} cm³.", "Volume of metal: V<sub>metal</sub> = m / ρ = {m} / 8 = {=m/8} cm³. Cavity volume: V<sub>c</sub> = V − V<sub>metal</sub> = {V} − {=m/8} = {Vb} cm³.", "Metallvolumen: V<sub>Metall</sub> = m / ρ = {m} / 8 = {=m/8} cm³. Hohlraumvolumen: V<sub>H</sub> = V − V<sub>Metall</sub> = {V} − {=m/8} = {Vb} cm³."),
            w("Boşluğu dolduran suyun kütlesi 1·{Vb} = {Vb} g; yeni kütle {m} + {Vb} = {mt} g.", "The water filling the cavity has mass 1·{Vb} = {Vb} g; new mass {m} + {Vb} = {mt} g.", "Das Wasser im Hohlraum hat die Masse 1·{Vb} = {Vb} g; neue Masse {m} + {Vb} = {mt} g."),
          ]),
        },
        { // k2 bronz heykelcik: taşırma kabıyla dış hacim, terazide kütle → boşluk; zeytinyağıyla doldurulunca ortalama özkütle
          vars: {
            V: { values: [50, 60, 80, 100] }, Vb: { values: [10, 15, 20, 25] },
            m: "8.8 * (V - Vb)", dort: "(m + 0.9 * Vb) / V",
            d1: "m / V", d2: "(m + 0.9 * V) / V", d3: "(m + 0.9 * Vb) / (V - Vb)", d4: "(m + 0.9 * Vb) / (V + Vb)",
          },
          where: ["Vb <= V / 3", ...FARK("100 * dort", "100 * d1", "100 * d2", "100 * d3", "100 * d4")],
          answer: "dort", decimals: 2, unit: "g/cm³",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(360, 240);
            s.add(f.vessel(30, 60, 100, 130, 116, "liq"), f.polyline([[130, 76], [160, 96]]), f.polyline([[130, 82], [158, 100]]),
              f.vessel(150, 196 - 70, 46, 70, 10 + 0.4 * v.V, "liq"),
              f.circle(80, 139, 7, "obj"), f.rect(70, 146, 20, 31, "obj", 4),
              f.text(173, 226, FC(f, "taşan su: ", "overflow: ", "übergelaufen: ") + f.n(v.V) + " cm³", { size: 11, halo: true }),
              f.circle(276, 138, 7, "obj"), f.rect(266, 145, 20, 31, "obj", 4), f.terazi(246, 176, 60, f.n(v.m) + " g"),
              f.text(276, 112, FC(f, "heykelcik", "statuette", "Statuette"), { size: 11, cls: "mut", halo: true }),
              f.text(10, 20, FC(f, "bronz: 8,8 g/cm³; zeytinyağı: 0,9 g/cm³", "bronze: 8.8 g/cm³; olive oil: 0.9 g/cm³", "Bronze: 8,8 g/cm³; Olivenöl: 0,9 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("İçinde kapalı bir boşluk bulunan bronz (8,8 g/cm³) bir heykelcik terazide {m} g geliyor; ağzına kadar su dolu bir taşırma kabına tamamen batırılınca kaptan {V} cm³ su taşıyor. Heykelciğin boşluğu tamamen zeytinyağıyla (0,9 g/cm³) doldurulup kapatılırsa heykelciğin ortalama özkütlesi kaç g/cm³ olur?",
            "A bronze (8.8 g/cm³) statuette containing a closed cavity weighs {m} g on a balance; when it is fully immersed in an overflow can filled to the brim with water, {V} cm³ of water overflows. If the cavity is filled completely with olive oil (0.9 g/cm³) and sealed, what will the statuette's average density be, in g/cm³?",
            "Eine Bronzestatuette (8,8 g/cm³) mit einem geschlossenen Hohlraum zeigt auf der Waage {m} g; ganz in ein randvoll mit Wasser gefülltes Überlaufgefäß getaucht, laufen {V} cm³ Wasser über. Wird der Hohlraum vollständig mit Olivenöl (0,9 g/cm³) gefüllt und verschlossen, welche mittlere Dichte hat die Statuette dann, in g/cm³?")),
          steps: X((w) => [
            w("Taşan su dış hacmi verir: V = {V} cm³. Bronzun hacmi {m} / 8,8 = {=m/8.8} cm³, boşluk V<sub>b</sub> = {V} − {=m/8.8} = {Vb} cm³.", "The overflow gives the outer volume: V = {V} cm³. Bronze volume {m} / 8.8 = {=m/8.8} cm³, cavity V<sub>c</sub> = {V} − {=m/8.8} = {Vb} cm³.", "Das übergelaufene Wasser gibt das Außenvolumen: V = {V} cm³. Bronzevolumen {m} / 8,8 = {=m/8.8} cm³, Hohlraum V<sub>H</sub> = {V} − {=m/8.8} = {Vb} cm³."),
            w("Yağın kütlesi 0,9·{Vb} = {=0.9*Vb} g. Ortalama özkütle = toplam kütle / dış hacim = ({m} + {=0.9*Vb}) / {V} = {dort} g/cm³.", "Oil mass 0.9·{Vb} = {=0.9*Vb} g. Average density = total mass / outer volume = ({m} + {=0.9*Vb}) / {V} = {dort} g/cm³.", "Ölmasse 0,9·{Vb} = {=0.9*Vb} g. Mittlere Dichte = Gesamtmasse / Außenvolumen = ({m} + {=0.9*Vb}) / {V} = {dort} g/cm³."),
          ]),
        },
        { // k3 uçları kapalı çelik boru (silindir): dış hacim πr²h, madde hacmi m/d → boşluk hacmi
          vars: {
            r: { values: [2, 3, 4] }, h: { values: [10, 20, 25] }, p: { values: [20, 25, 40, 50] },
            V: "3 * r * r * h", Vb: "V * p / 100", m: "8 * (V - Vb)",
            d1: "m / 8", d2: "8 * Vb", d3: "12 * r * r * h - m / 8", d4: "V",
          },
          where: [TAM("Vb"), ...FARK("Vb", "d1", "d2", "d3", "d4")],
          answer: "Vb", decimals: 0, unit: "cm³",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(400, 200), k = 8, L = k * v.h, R = k * v.r, x0 = 40, cy = 90;
            s.add(f.rect(x0, cy - R, L, 2 * R, "obj"), f.path(`M${x0},${cy - R} A${R * 0.35},${R} 0 0 0 ${x0},${cy + R}`, "ln"),
              f.path(`M${x0 + L},${cy - R} A${R * 0.35},${R} 0 0 1 ${x0 + L},${cy + R} A${R * 0.35},${R} 0 0 1 ${x0 + L},${cy - R}`, "obj"),
              f.dimH(x0, x0 + L, cy + R + 18, "h = " + f.n(v.h) + " cm", true, true), f.dimV(x0 + L + R * 0.35 + 14, cy - R, cy, "r = " + f.n(v.r) + " cm", false, true),
              f.text(160, 182, "m = " + f.n(v.m) + " g · " + FC(f, "çelik: 8 g/cm³", "steel: 8 g/cm³", "Stahl: 8 g/cm³"), { size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Taban yarıçapı r = {r} cm, boyu h = {h} cm olan iki ucu kapalı, silindir biçimli çelik (8 g/cm³) bir borunun kütlesi m = {m} g'dır. Borunun içindeki kapalı boşluğun hacmi kaç cm³'tür? (π = 3)",
            "A cylindrical steel (8 g/cm³) tube closed at both ends has base radius r = {r} cm, length h = {h} cm and mass m = {m} g. What is the volume of the closed cavity inside the tube, in cm³? (π = 3)",
            "Ein beidseitig verschlossenes, zylindrisches Stahlrohr (8 g/cm³) hat den Radius r = {r} cm, die Länge h = {h} cm und die Masse m = {m} g. Wie groß ist das Volumen des geschlossenen Hohlraums im Rohr, in cm³? (π = 3)")),
          steps: X((w) => [
            w("Borunun dış hacmi: V = π·r²·h = 3·{r}²·{h} = {V} cm³.", "Outer volume of the tube: V = π·r²·h = 3·{r}²·{h} = {V} cm³.", "Außenvolumen des Rohrs: V = π·r²·h = 3·{r}²·{h} = {V} cm³."),
            w("Çeliğin hacmi m / d = {m} / 8 = {=m/8} cm³; boşluk V<sub>b</sub> = {V} − {=m/8} = {Vb} cm³.", "Steel volume m / ρ = {m} / 8 = {=m/8} cm³; cavity V<sub>c</sub> = {V} − {=m/8} = {Vb} cm³.", "Stahlvolumen m / ρ = {m} / 8 = {=m/8} cm³; Hohlraum V<sub>H</sub> = {V} − {=m/8} = {Vb} cm³."),
          ]),
        },
        { // k4 ters soru: kapalı metal küp kutu boşken m₁, (delikten) suyla doluyken m₂ → boşluk m₂ − m₁ → metalin özkütlesi
          vars: {
            a: { values: [4, 5, 6] }, i: { values: [1, 2, 3] }, q: { values: [20, 30, 40] },
            dm: "pick(i, 2.7, 7.8, 8.9)", Vb: "a * a * a * q / 100", m1: "dm * (a * a * a - Vb)", m2: "m1 + Vb",
            d1: "m1 / (a * a * a)", d2: "m2 / (a * a * a)", d3: "m1 / Vb", d4: "m2 / (a * a * a - Vb)",
          },
          where: [TAM("Vb"), `abs(10 * (m1) - round(10 * (m1))) < 0.000001`, ...FARK("10 * dm", "10 * d1", "10 * d2", "10 * d3", "10 * d4")],
          answer: "dm", decimals: 1, unit: "g/cm³",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 200), w = 16 * v.a, yb = 134;
            s.add(f.prizma(90 - w / 2, yb, w, w, { dz: w * 0.3 }), f.terazi(70, yb, 40, f.n(v.m1) + " g"),
              f.prizma(250 - w / 2, yb, w, w, { dz: w * 0.3 }), f.terazi(230, yb, 40, f.n(v.m2) + " g"),
              f.text(98, 186, FC(f, "boş", "empty", "leer"), { size: 11, cls: "mut", halo: true }), f.text(258, 186, FC(f, "su dolu", "full of water", "mit Wasser gefüllt"), { size: 11, cls: "mut", halo: true }),
              f.dimH(90 - w / 2, 90 + w / 2, yb - w - w * 0.3 - 10, "a = " + f.n(v.a) + " cm", false, true));
            return s;
          },
          text: X((w) => w("Dış kenarı a = {a} cm olan küp biçimli kapalı bir metal kutunun içi kısmen boştur. Kutu boşken terazide {m1} g geliyor; küçük bir delikten içindeki boşluk tamamen suyla doldurulunca {m2} g geliyor. Kutunun yapıldığı metalin özkütlesi kaç g/cm³'tür? (Suyun özkütlesi 1 g/cm³)",
            "A closed metal box in the shape of a cube with outer edge a = {a} cm is partly hollow. Empty, it reads {m1} g on a balance; when the cavity is filled completely with water through a small hole, it reads {m2} g. What is the density of the metal the box is made of, in g/cm³? (Density of water 1 g/cm³)",
            "Eine geschlossene, würfelförmige Metalldose mit der Außenkante a = {a} cm ist teilweise hohl. Leer zeigt die Waage {m1} g; wird der Hohlraum durch ein kleines Loch vollständig mit Wasser gefüllt, zeigt sie {m2} g. Welche Dichte hat das Metall der Dose, in g/cm³? (Dichte von Wasser 1 g/cm³)")),
          steps: X((w) => [
            w("Kütle artışı boşluğu dolduran suyun kütlesidir: {m2} − {m1} = {Vb} g → boşluk hacmi V<sub>b</sub> = {Vb} cm³.", "The increase in mass is the water filling the cavity: {m2} − {m1} = {Vb} g → cavity volume V<sub>c</sub> = {Vb} cm³.", "Die Massenzunahme ist das Wasser im Hohlraum: {m2} − {m1} = {Vb} g → Hohlraumvolumen V<sub>H</sub> = {Vb} cm³."),
            w("Metalin hacmi a³ − V<sub>b</sub> = {=a*a*a} − {Vb} = {=a*a*a-Vb} cm³; d = {m1} / {=a*a*a-Vb} = {dm} g/cm³.", "Metal volume a³ − V<sub>c</sub> = {=a*a*a} − {Vb} = {=a*a*a-Vb} cm³; ρ = {m1} / {=a*a*a-Vb} = {dm} g/cm³.", "Metallvolumen a³ − V<sub>H</sub> = {=a*a*a} − {Vb} = {=a*a*a-Vb} cm³; ρ = {m1} / {=a*a*a-Vb} = {dm} g/cm³."),
          ]),
        },
        { // k5 boşluklu beton briket: dış hacim − beton hacmi = boşluk; boşluklar betonla doldurulursa kütle artışı (kg)
          vars: {
            i: { values: [1, 2, 3] }, p: { values: [55, 60, 65] },
            a: "pick(i, 40, 40, 50)", b: "20", c: "pick(i, 20, 15, 20)", V: "a * b * c", Vb: "V * p / 100",
            m: "2.5 * (V - Vb) / 1000", dm: "2.5 * Vb / 1000",
            d1: "2.5 * V / 1000", d2: "2.5 * V / 1000 + m", d3: "Vb / 1000", d4: "2.5 * Vb / 100",
          },
          where: [...FARK("10 * dm", "10 * d1", "10 * d2", "10 * d3", "10 * d4", "10 * m")],
          answer: "dm", decimals: 1, unit: "kg",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(400, 210), k = 4, w = k * v.a, hh = k * v.c, dz = k * v.b * 0.5, x = 40, yb = 170;
            s.add(f.prizma(x, yb, w, hh, { dz }), f.dimH(x, x + w, yb + 14, "a = " + f.n(v.a) + " cm", true, true), f.dimV(x + w + dz + 14, yb - hh - dz, yb - dz, "c = " + f.n(v.c) + " cm", false, true),
              f.text(x + w + dz / 2 + 12, yb - dz / 2 + 14, "b = " + f.n(v.b) + " cm", { a: "start", size: 11, halo: true }),
              f.text(x + w / 2, yb - hh / 2, "m = " + f.n(v.m) + " kg", { size: 11, halo: true }),
              f.text(10, 16, FC(f, "beton: 2,5 g/cm³", "concrete: 2.5 g/cm³", "Beton: 2,5 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Dış boyutları a = {a} cm, b = {b} cm, c = {c} cm olan dikdörtgen prizma biçimli bir beton (2,5 g/cm³) briketin içinde boşluklar vardır; briketin kütlesi m = {m} kg'dır. Briketin boşlukları tamamen aynı betonla doldurulursa kütlesi kaç kg artar?",
            "A concrete (2.5 g/cm³) block in the shape of a rectangular prism with outer dimensions a = {a} cm, b = {b} cm, c = {c} cm has hollows inside; its mass is m = {m} kg. If the hollows are filled completely with the same concrete, by how many kg does its mass increase?",
            "Ein quaderförmiger Betonstein (2,5 g/cm³) mit den Außenmaßen a = {a} cm, b = {b} cm, c = {c} cm hat innen Hohlräume; seine Masse ist m = {m} kg. Um wie viel kg nimmt seine Masse zu, wenn die Hohlräume vollständig mit demselben Beton gefüllt werden?")),
          steps: X((w) => [
            w("Dış hacim V = {a}·{b}·{c} = {V} cm³; betonun hacmi m / d = {=1000*m} g / 2,5 = {=V-Vb} cm³; boşluklar V<sub>b</sub> = {V} − {=V-Vb} = {Vb} cm³.", "Outer volume V = {a}·{b}·{c} = {V} cm³; concrete volume m / ρ = {=1000*m} g / 2.5 = {=V-Vb} cm³; hollows V<sub>h</sub> = {V} − {=V-Vb} = {Vb} cm³.", "Außenvolumen V = {a}·{b}·{c} = {V} cm³; Betonvolumen m / ρ = {=1000*m} g / 2,5 = {=V-Vb} cm³; Hohlräume V<sub>H</sub> = {V} − {=V-Vb} = {Vb} cm³."),
            w("Boşlukları dolduran betonun kütlesi 2,5·{Vb} = {=2.5*Vb} g = {dm} kg.", "The concrete filling the hollows has mass 2.5·{Vb} = {=2.5*Vb} g = {dm} kg.", "Der Beton in den Hohlräumen hat die Masse 2,5·{Vb} = {=2.5*Vb} g = {dm} kg."),
          ]),
        },
      ],
    });
  }
})();
