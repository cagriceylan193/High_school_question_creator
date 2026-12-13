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

  // ---------- fiz9-madde-kaplama-zor ----------
  { // önce kaplama/katman hacmi (yüzey alanı × kalınlık ya da hacim farkı), sonra kütle / ortalama özkütle / kalınlık
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz9-madde-kaplama-zor", subject: "fizik", topic: "madde", grade: 9, level: 3,
      aile: "madde-kaplama",
      celdiriciIsaret: true,
      unit: "g",
      scenarios: [
        { // k1 altın kaplı alüminyum küp hediyelik: V_k = 6a²t, toplam kütle
          vars: {
            a: { values: [2, 3, 4] }, tu: { values: [20, 50, 100] },
            t: "tu / 10000", mAl: "2.7 * a * a * a", mk: "19.3 * 6 * a * a * t", mt: "mAl + mk",
            d1: "mAl + 19.3 * a * a * t", d2: "mk", d3: "mAl + 19.3 * 6 * a * t", d4: "mAl + 19.3 * 6 * a * a * tu / 1000",
          },
          where: [...FARK("100 * mt", "100 * d1", "100 * d2", "100 * d3", "100 * d4")],
          answer: "mt", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(380, 200), w = 26 * v.a, yb = 170, x = 40;
            s.add(f.prizma(x, yb, w, w, { dz: w * 0.35 }),
              f.dimH(x, x + w, yb + 14, "a = " + f.n(v.a) + " cm", true, true),
              f.text(x + w * 1.35 + 24, 70, FC(f, "alüminyum: 2,7 g/cm³", "aluminium: 2.7 g/cm³", "Aluminium: 2,7 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }),
              f.text(x + w * 1.35 + 24, 94, FC(f, "altın: 19,3 g/cm³", "gold: 19.3 g/cm³", "Gold: 19,3 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }),
              f.text(x + w * 1.35 + 24, 118, FC(f, "kaplama: t = ", "plating: t = ", "Schicht: t = ") + f.n(v.tu) + " µm", { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir hediyelik eşya atölyesinde kenarı a = {a} cm olan dolu alüminyum (2,7 g/cm³) bir küpün altı yüzü de t = {tu} µm kalınlığında altınla (19,3 g/cm³) kaplanıyor. Kaplama çok ince olduğundan hacmi, yüzey alanı × kalınlık alınabilir. Kaplanmış küpün kütlesi kaç g'dır? (1 µm = 0,0001 cm)",
            "In a souvenir workshop all six faces of a solid aluminium (2.7 g/cm³) cube of edge a = {a} cm are plated with gold (19.3 g/cm³) of thickness t = {tu} µm. As the plating is very thin, its volume may be taken as surface area × thickness. What is the mass of the plated cube, in g? (1 µm = 0.0001 cm)",
            "In einer Souvenirwerkstatt werden alle sechs Flächen eines massiven Aluminiumwürfels (2,7 g/cm³) mit der Kante a = {a} cm mit Gold (19,3 g/cm³) der Dicke t = {tu} µm überzogen. Da die Schicht sehr dünn ist, darf ihr Volumen als Oberfläche × Dicke genommen werden. Welche Masse hat der vergoldete Würfel, in g? (1 µm = 0,0001 cm)")),
          steps: X((w) => [
            w("Kaplamanın hacmi: V<sub>k</sub> = 6a²·t = 6·{a}²·{t} = {=6*a*a*t:4} cm³; kütlesi 19,3·{=6*a*a*t:4} = {=mk:2} g.", "Plating volume: V<sub>p</sub> = 6a²·t = 6·{a}²·{t} = {=6*a*a*t:4} cm³; its mass 19.3·{=6*a*a*t:4} = {=mk:2} g.", "Schichtvolumen: V<sub>S</sub> = 6a²·t = 6·{a}²·{t} = {=6*a*a*t:4} cm³; Masse 19,3·{=6*a*a*t:4} = {=mk:2} g."),
            w("Alüminyum küpün kütlesi 2,7·{a}³ = {=mAl:1} g; toplam {=mAl:1} + {=mk:2} = {mt} g.", "Mass of the aluminium cube 2.7·{a}³ = {=mAl:1} g; total {=mAl:1} + {=mk:2} = {mt} g.", "Masse des Aluminiumwürfels 2,7·{a}³ = {=mAl:1} g; insgesamt {=mAl:1} + {=mk:2} = {mt} g."),
          ]),
        },
        { // k2 bakır kablo + PVC yalıtım: kesit alanlarıyla hacim payları, ortalama özkütle
          vars: {
            D1: { values: [2, 3, 4] }, e: { values: [1, 2] }, D2: "D1 + e",
            dort: "(8.9 * D1 * D1 + 1.4 * (D2 * D2 - D1 * D1)) / (D2 * D2)",
            d1: "(8.9 + 1.4) / 2", d2: "(8.9 * D1 + 1.4 * (D2 - D1)) / D2", d3: "(8.9 * D1 * D1 + 1.4 * D2 * D2) / (D2 * D2)", d4: "(8.9 * D1 * D1 + 1.4 * (D2 * D2 - D1 * D1)) / (D2 * D2 - D1 * D1)",
          },
          where: [...FARK("100 * dort", "100 * d1", "100 * d2", "100 * d3", "100 * d4")],
          answer: "dort", decimals: 2, unit: "g/cm³",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(380, 210), k = 14, R1 = k * v.D1 / 2, R2 = k * v.D2 / 2, cx = 270, cy = 92;
            s.add(f.rect(20, cy - R2, 120, 2 * R2, "liq3"), f.rect(140, cy - R1, 40, 2 * R1, "wire"),
              f.text(80, cy + R2 + 18, FC(f, "yandan", "side view", "Seitenansicht"), { size: 11, cls: "mut", halo: true }),
              f.circle(cx, cy, R2, "liq3"), f.circle(cx, cy, R2, "ghost"), f.circle(cx, cy, R1, "wire"),
              f.dimH(cx - R1, cx + R1, cy - R2 - 10, "D₁ = " + f.n(v.D1) + " mm", false, true),
              f.dimH(cx - R2, cx + R2, cy + R2 + 14, "D₂ = " + f.n(v.D2) + " mm", true, true),
              f.text(10, 196, FC(f, "bakır: 8,9 g/cm³; PVC: 1,4 g/cm³", "copper: 8.9 g/cm³; PVC: 1.4 g/cm³", "Kupfer: 8,9 g/cm³; PVC: 1,4 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir elektrik kablosu, çapı D<sub>1</sub> = {D1} mm olan dolu bakır (8,9 g/cm³) telin üzerine, dış çapı D<sub>2</sub> = {D2} mm olacak biçimde sıkıca giydirilmiş PVC (1,4 g/cm³) yalıtkandan oluşuyor. Kablonun ortalama özkütlesi kaç g/cm³'tür?",
            "An electric cable consists of a solid copper (8.9 g/cm³) wire of diameter D<sub>1</sub> = {D1} mm with a tightly fitting PVC (1.4 g/cm³) insulation of outer diameter D<sub>2</sub> = {D2} mm. What is the average density of the cable, in g/cm³?",
            "Ein Elektrokabel besteht aus einem massiven Kupferdraht (8,9 g/cm³) mit dem Durchmesser D<sub>1</sub> = {D1} mm und einer eng anliegenden PVC-Isolierung (1,4 g/cm³) mit dem Außendurchmesser D<sub>2</sub> = {D2} mm. Welche mittlere Dichte hat das Kabel, in g/cm³?")),
          steps: X((w) => [
            w("Aynı uzunlukta hacimler kesit alanlarıyla, alanlar da çapın karesiyle orantılıdır: bakır ∝ {D1}² = {=D1*D1}, PVC ∝ {D2}² − {D1}² = {=D2*D2-D1*D1}, kablo ∝ {D2}² = {=D2*D2}.", "For the same length the volumes are proportional to the cross-sections, i.e. to the diameters squared: copper ∝ {D1}² = {=D1*D1}, PVC ∝ {D2}² − {D1}² = {=D2*D2-D1*D1}, cable ∝ {D2}² = {=D2*D2}.", "Bei gleicher Länge sind die Volumina proportional zu den Querschnitten, also zum Quadrat der Durchmesser: Kupfer ∝ {D1}² = {=D1*D1}, PVC ∝ {D2}² − {D1}² = {=D2*D2-D1*D1}, Kabel ∝ {D2}² = {=D2*D2}."),
            w("Ortalama özkütle = toplam kütle / toplam hacim = (8,9·{=D1*D1} + 1,4·{=D2*D2-D1*D1}) / {=D2*D2} = {dort} g/cm³.", "Average density = total mass / total volume = (8.9·{=D1*D1} + 1.4·{=D2*D2-D1*D1}) / {=D2*D2} = {dort} g/cm³.", "Mittlere Dichte = Gesamtmasse / Gesamtvolumen = (8,9·{=D1*D1} + 1,4·{=D2*D2-D1*D1}) / {=D2*D2} = {dort} g/cm³."),
          ]),
        },
        { // k3 galvanizli çelik sac: iki yüzde çinko katmanı → yüzde kütle artışı
          vars: {
            T: { values: [0.5, 0.8, 1, 1.2] }, tu: { values: [20, 40, 50] },
            yz: "7.1 * 2 * tu / 1000 / (7.8 * T) * 100",
            d1: "yz / 2", d2: "2 * tu / 1000 / T * 100", d3: "7.8 * 2 * tu / 1000 / (7.1 * T) * 100", d4: "7.1 * 2 * tu / 1000 / (7.8 * T + 7.1 * 2 * tu / 1000) * 100",
          },
          where: [...FARK("10 * yz", "10 * d1", "10 * d2", "10 * d3", "10 * d4")],
          answer: "yz", decimals: 1, unit: "%",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(380, 230), k = 100, hT = k * v.T, hz = k * v.tu / 1000, x = 40, w = 180, y0 = 100 - hT / 2;
            s.add(f.rect(x, y0 - hz, w, hz, "liq3"), f.rect(x, y0, w, hT, "obj"), f.rect(x, y0 + hT, w, hz, "liq3"),
              f.dimV(x + w + 16, y0, y0 + hT, "T = " + f.n(v.T) + " mm", false, true),
              f.text(x + w / 2, y0 - hz - 10, FC(f, "çinko, t = ", "zinc, t = ", "Zink, t = ") + f.n(v.tu) + " µm", { size: 11, halo: true }),
              f.text(x + w / 2, y0 + hT + hz + 18, FC(f, "çinko, t = ", "zinc, t = ", "Zink, t = ") + f.n(v.tu) + " µm", { size: 11, halo: true }),
              f.text(x + w / 2, 222, FC(f, "kesit (çelik 7,8 g/cm³; çinko 7,1 g/cm³)", "cross-section (steel 7.8 g/cm³; zinc 7.1 g/cm³)", "Querschnitt (Stahl 7,8 g/cm³; Zink 7,1 g/cm³)"), { size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir çatı ustası, kalınlığı T = {T} mm olan çelik (7,8 g/cm³) sacları kullanmadan önce galvanizletiyor: sacın iki yüzü de t = {tu} µm kalınlığında çinkoyla (7,1 g/cm³) kaplanıyor (kenarlar önemsiz). Sacın kütlesi yüzde kaç artar? (1 mm = 1000 µm)",
            "Before use, a roofer has steel (7.8 g/cm³) sheets of thickness T = {T} mm galvanised: both faces of the sheet are coated with zinc (7.1 g/cm³) of thickness t = {tu} µm (edges negligible). By what percentage does the mass of the sheet increase? (1 mm = 1000 µm)",
            "Ein Dachdecker lässt Stahlbleche (7,8 g/cm³) der Dicke T = {T} mm vor dem Einsatz verzinken: beide Seiten werden mit Zink (7,1 g/cm³) der Dicke t = {tu} µm überzogen (Kanten vernachlässigbar). Um wie viel Prozent nimmt die Masse des Blechs zu? (1 mm = 1000 µm)")),
          steps: X((w) => [
            w("Aynı A alanı için: çelik hacmi A·{T} mm, çinko hacmi A·2·{tu} µm = A·{=2*tu/1000:2} mm.", "For the same area A: steel volume A·{T} mm, zinc volume A·2·{tu} µm = A·{=2*tu/1000:2} mm.", "Für dieselbe Fläche A: Stahlvolumen A·{T} mm, Zinkvolumen A·2·{tu} µm = A·{=2*tu/1000:2} mm."),
            w("Kütle oranı: (7,1·{=2*tu/1000:2}) / (7,8·{T}) = {=yz/100:4} → artış %{yz}.", "Mass ratio: (7.1·{=2*tu/1000:2}) / (7.8·{T}) = {=yz/100:4} → increase {yz} %.", "Massenverhältnis: (7,1·{=2*tu/1000:2}) / (7,8·{T}) = {=yz/100:4} → Zunahme {yz} %."),
          ]),
        },
        { // k4 ters soru: nikel kaplanan çelik plakanın kaplamadan önce/sonra kütlesi → kalınlık (µm)
          vars: {
            i: { values: [1, 2, 3] }, t: { values: [10, 20, 30, 40] },
            a: "pick(i, 10, 8, 12)", b: "5", m1: "7.8 * a * b * 0.2", dm: "8.9 * 2 * a * b * t / 10000", m2: "m1 + dm",
            d1: "2 * t", d2: "t * 8.9 / 7.8", d3: "10 * t", d4: "t / 2",
          },
          where: [...FARK("t", "d1", "d2", "d3", "d4")],
          answer: "t", decimals: 0, unit: "µm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(380, 160), k = 12, w = k * v.a, h = k * v.b, x = 80, y = 50, xt = x + w + 30;
            s.add(f.rect(x, y, w, h, "liq3"), f.dimH(x, x + w, y + h + 14, "a = " + f.n(v.a) + " cm", true, true), f.dimV(x - 14, y, y + h, "b = " + f.n(v.b) + " cm", true, true),
              f.text(xt, 70, FC(f, "önce: ", "before: ", "vorher: ") + f.n(v.m1) + " g", { a: "start", size: 11, halo: true }),
              f.text(xt, 94, FC(f, "sonra: ", "after: ", "nachher: ") + f.n(v.m2) + " g", { a: "start", size: 11, halo: true }),
              f.text(xt, 118, FC(f, "nikel: 8,9 g/cm³", "nickel: 8.9 g/cm³", "Nickel: 8,9 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Kenarları a = {a} cm, b = {b} cm olan ince bir çelik plaka, iki yüzü de aynı kalınlıkta nikelle (8,9 g/cm³) kaplanıyor (kenarlar önemsiz). Plakanın kütlesi kaplamadan önce {m1} g, sonra {m2} g ölçülüyor. Nikel kaplamanın kalınlığı kaç µm'dir? (1 cm = 10 000 µm)",
            "A thin steel plate with sides a = {a} cm and b = {b} cm is plated with nickel (8.9 g/cm³) of the same thickness on both faces (edges negligible). The plate's mass is {m1} g before and {m2} g after plating. What is the thickness of the nickel layer, in µm? (1 cm = 10 000 µm)",
            "Eine dünne Stahlplatte mit den Seiten a = {a} cm und b = {b} cm wird auf beiden Seiten gleich dick vernickelt (8,9 g/cm³; Kanten vernachlässigbar). Die Masse der Platte beträgt vorher {m1} g und nachher {m2} g. Wie dick ist die Nickelschicht, in µm? (1 cm = 10 000 µm)")),
          steps: X((w) => [
            w("Nikelin kütlesi {m2} − {m1} = {=dm:4} g; hacmi {=dm:4} / 8,9 = {=dm/8.9:4} cm³.", "Nickel mass {m2} − {m1} = {=dm:4} g; its volume {=dm:4} / 8.9 = {=dm/8.9:4} cm³.", "Nickelmasse {m2} − {m1} = {=dm:4} g; Volumen {=dm:4} / 8,9 = {=dm/8.9:4} cm³."),
            w("Kaplanan alan 2·{a}·{b} = {=2*a*b} cm²; kalınlık {=dm/8.9:4} / {=2*a*b} = {=t/10000:4} cm = {t} µm.", "Plated area 2·{a}·{b} = {=2*a*b} cm²; thickness {=dm/8.9:4} / {=2*a*b} = {=t/10000:4} cm = {t} µm.", "Beschichtete Fläche 2·{a}·{b} = {=2*a*b} cm²; Dicke {=dm/8.9:4} / {=2*a*b} = {=t/10000:4} cm = {t} µm."),
          ]),
        },
        { // k5 çikolata kaplı fındık: kabuk hacmi 4(R³ − r³) (π = 3), N tanenin çikolata kütlesi
          vars: {
            d: { values: [1, 1.2] }, D: { values: [2, 2.4] }, N: { values: [100, 250, 500] },
            r: "d / 2", R: "D / 2", mc: "4 * (R * R * R - r * r * r) * 1.3 * N",
            d1: "4 * R * R * R * 1.3 * N", d2: "4 * (R - r) * (R - r) * (R - r) * 1.3 * N", d3: "4 / 3 * (R * R * R - r * r * r) * 1.3 * N", d4: "4 * (R * R * R - r * r * r) * N",
          },
          where: [...FARK("mc", "d1", "d2", "d3", "d4")],
          answer: "mc", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(380, 230), k = 60, R = k * v.R, r = k * v.r, cx = 110, cy = 106;
            s.add(f.circle(cx, cy, R, "liq2"), f.circle(cx, cy, R, "ghost"), f.circle(cx, cy, r, "obj"),
              f.dimH(cx - r, cx + r, cy + R + 14, "d = " + f.n(v.d) + " cm", true, true),
              f.dimH(cx - R, cx + R, cy - R - 10, "D = " + f.n(v.D) + " cm", false, true),
              f.text(cx + R + 30, 70, FC(f, "kesit", "cross-section", "Querschnitt"), { a: "start", size: 11, cls: "mut", halo: true }),
              f.text(cx + R + 30, 94, FC(f, "çikolata: 1,3 g/cm³", "chocolate: 1.3 g/cm³", "Schokolade: 1,3 g/cm³"), { a: "start", size: 11, cls: "mut", halo: true }),
              f.text(cx + R + 30, 118, "N = " + f.n(v.N) + FC(f, " adet", " pieces", " Stück"), { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir şekerleme imalathanesinde çapı d = {d} cm olan küre biçimli fındıklar, dış çapı D = {D} cm olan küreler oluşacak biçimde çikolatayla (1,3 g/cm³) kaplanıyor. {N} adet fındığı kaplamak için kaç g çikolata gerekir? (Kürenin hacmi (4/3)·π·r³; π = 3)",
            "In a confectionery, spherical hazelnuts of diameter d = {d} cm are coated with chocolate (1.3 g/cm³) so that spheres of outer diameter D = {D} cm are formed. How many g of chocolate are needed to coat {N} hazelnuts? (Volume of a sphere (4/3)·π·r³; π = 3)",
            "In einer Konditorei werden kugelförmige Haselnüsse mit dem Durchmesser d = {d} cm so mit Schokolade (1,3 g/cm³) überzogen, dass Kugeln mit dem Außendurchmesser D = {D} cm entstehen. Wie viel g Schokolade braucht man für {N} Haselnüsse? (Kugelvolumen (4/3)·π·r³; π = 3)")),
          steps: X((w) => [
            w("π = 3 ile küre hacmi 4r³. Bir taneki çikolata kabuğu: 4·({=R:2}³ − {=r:2}³) = {=4*(R*R*R-r*r*r):3} cm³.", "With π = 3 a sphere's volume is 4r³. Chocolate shell of one piece: 4·({=R:2}³ − {=r:2}³) = {=4*(R*R*R-r*r*r):3} cm³.", "Mit π = 3 ist das Kugelvolumen 4r³. Schokoladenschale eines Stücks: 4·({=R:2}³ − {=r:2}³) = {=4*(R*R*R-r*r*r):3} cm³."),
            w("Kütlesi 1,3·{=4*(R*R*R-r*r*r):3} = {=5.2*(R*R*R-r*r*r):3} g; {N} tane için {N}·{=5.2*(R*R*R-r*r*r):3} = {mc} g.", "Its mass 1.3·{=4*(R*R*R-r*r*r):3} = {=5.2*(R*R*R-r*r*r):3} g; for {N} pieces {N}·{=5.2*(R*R*R-r*r*r):3} = {mc} g.", "Masse 1,3·{=4*(R*R*R-r*r*r):3} = {=5.2*(R*R*R-r*r*r):3} g; für {N} Stück {N}·{=5.2*(R*R*R-r*r*r):3} = {mc} g."),
          ]),
        },
      ],
    });
  }
})();
