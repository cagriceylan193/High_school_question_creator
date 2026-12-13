// FİZİK · kutlecekim (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13; issue #21 parti 2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile33.js) yeniden hesaplar.
// Ortak model: yüzey çekim ivmesi g₀ ve yarıçap R ile G·M = g₀·R² (Dünya: g₀ = 10 m/s², R = 6400 km).
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  // where: cevap ve çeldiriciler d ondalıkta pozitif ve birbirinden farklı
  const ayri = (d, ans, ds) => {
    const K = 10 ** d, R = (e) => `round(${K} * (${e}))`, all = [ans, ...ds], w = all.map((e) => `${R(e)} > 0`);
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) w.push(`${R(all[i])} != ${R(all[j])}`);
    return w;
  };
  const yaz = (f, x, y, s, o = {}) => f.text(x, y, s, { halo: true, size: 11, ...o });
  const st2 = (a, b) => X((w) => [w(a[0], a[1], a[2]), w(b[0], b[1], b[2])]);

  // ---------- fiz12-kc-kacis-hizi-kolay: kaçış sürati v = √(2GM/r) = √(2·g₀·R²/r) ----------
  { // aile kc-kacis-hizi
    const figs = {
      1: (v, f) => { // Dünya ve hayali gezegen yan yana (yarıçaplar ölçekli: Dünya 12 px)
        const s = f.svg(340, 170), Rp = 12 * v.b;
        s.add(f.gezegen(70, 72, 12, ""), yaz(f, 70, 100, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), yaz(f, 70, 118, "M, R"), yaz(f, 70, 136, "v_k = 11,2 km/s".replace("11,2", f.n(11.2))),
          f.gezegen(230, 72, Rp, ""), yaz(f, 230, 72 + Rp + 14, FC(f, "gezegen", "planet", "Planet"), { cls: "b" }), yaz(f, 230, 72 + Rp + 32, f.n(v.a) + "M, " + f.n(v.b) + "R"));
        return s;
      },
      2: (v, f) => { // buzlu uydu, yüzeyde iniş aracı (yarıçap 1 px = 40 km)
        const s = f.svg(340, 190), Rp = v.R / 40, cx = 150, cy = 170 - Rp;
        s.add(f.gezegen(cx, cy, Rp, ""), f.dot(cx, cy, 2), f.line(cx, cy, cx + Rp, cy, "thin"), yaz(f, cx + Rp + 8, cy, "R = " + f.n(v.R) + " km", { a: "start" }),
          f.rect(cx - 7, cy - Rp - 12, 14, 9, "obj", 2), f.line(cx - 6, cy - Rp - 3, cx - 10, cy - Rp), f.line(cx + 6, cy - Rp - 3, cx + 10, cy - Rp), f.arrow(cx, cy - Rp - 16, cx, cy - Rp - 44, "ln", 8),
          yaz(f, cx + 16, cy - Rp - 12, FC(f, "sonda", "probe", "Sonde"), { a: "start" }), yaz(f, 250, 24, "g = " + f.n(v.g) + " m/s²", { a: "start" }));
        return s;
      },
      3: (v, f) => { // küresel asteroit üzerinde astronot (yarıçap ölçekli: 1 km = 3,2 px)
        const s = f.svg(340, 180), r = v.R * 3.2, cx = 140, cy = 174 - r, yt = cy - r;
        s.add(f.gezegen(cx, cy, r, ""), f.kisi(cx, yt, 22, 1), f.arrow(cx + 16, yt - 8, cx + 16, yt - 34, "ln", 7),
          f.line(cx, cy, cx + r, cy, "thin"), yaz(f, cx + r + 6, cy + 4, "R", { a: "start", cls: "mut" }),
          yaz(f, 330, 30, "M = " + f.n(v.M) + "·10¹⁵ kg", { a: "end" }), yaz(f, 330, 50, "R = " + f.n(v.R) + " km", { a: "end" }),
          yaz(f, cx, cy - 12, r > 30 ? FC(f, "asteroit", "asteroid", "Asteroid") : "", { cls: "mut" }));
        return s;
      },
      4: (v, f) => { // Dünya ve uzay istasyonu (yarıçap 36 px = 6400 km)
        const s = f.svg(340, 210), R = 36, hp = (R * v.h) / 6400, cx = 120, cy = 116, yy = f.yuzeyYukseklik(cx, cy, R, hp, 35, "h");
        s.add(f.gezegen(cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), yy.svg, f.uydu(yy.ux, yy.uy, FC(f, "istasyon", "station", "Station")),
          yaz(f, 236, 150, "h = " + f.n(v.h) + " km", { a: "start" }), yaz(f, 236, 168, "R = 6400 km", { a: "start" }), yaz(f, 236, 186, "g_0 = 10 m/s²", { a: "start" }));
        return s;
      },
      5: (v, f) => { // çöken yıldız: önce / sonra (yarıçap ölçekli: 48 px → 48/n px)
        const s = f.svg(340, 170), R1 = 48, R2 = 48 / v.n;
        s.add(f.gezegen(80, 76, R1, "", { yildiz: true }), yaz(f, 80, 150, FC(f, "önce: R", "before: R", "vorher: R")), f.arrow(146, 76, 200, 76, "ln", 9),
          f.gezegen(250, 76, R2, "", { yildiz: true }), yaz(f, 250, 150, FC(f, "sonra: R/" + f.n(v.n), "after: R/" + f.n(v.n), "nachher: R/" + f.n(v.n))),
          yaz(f, 80, 16, "v_k = " + f.n(v.v0) + " km/s"), yaz(f, 250, 16, "v_k' = ?"));
        return s;
      },
    };
    const k1d = ["11.2 * a / b", "11.2 * sqrt(b / a)", "11.2 * sqrt(a / (b * b))", "11.2 * sqrt(a * b)", "11.2 * sqrt(a / b) / sqrt(2)"];
    const k2d = ["sqrt(g * R * 1000) / 1000", "2 * sqrt(g * R * 1000) / 1000", "sqrt(g * R * 1000 / 2) / 1000", "sqrt(2 * g * R) / 1000", "2 * g * R / 1000"];
    const k3d = ["sqrt(66.7 * M / R)", "133.4 * M / R", "sqrt(133.4 * M / (R * R * 1000))", "sqrt(133400 * M / R)"];
    const k4a = "sqrt(2 * 10 * 6400000 * 6400 / (6400 + h)) / 1000";
    const k4d = ["sqrt(2 * 10 * 6400000 * 6400 / h) / 1000", "sqrt(2 * 10 * 6400000) / 1000", "sqrt(2 * 10 * (6400 + h) * 1000) / 1000", "sqrt(10 * 6400000 * 6400 / (6400 + h)) / 1000"];
    const k5d = ["v0 * n", "v0 / sqrt(n)", "v0", "v0 / n"];
    QB.add({
      id: "fiz12-kc-kacis-hizi-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kc-kacis-hizi", celdiriciIsaret: true,
      unit: "km/s", decimals: 2,
      scenarios: [
        { // k1 hayali gezegen: kütle ve yarıçap Dünya'nınkinin katı, Dünya'nın kaçış sürati verilir
          vars: { p: { min: 1, max: 5 }, a: "pick(p, 12, 9, 16, 6, 36)", b: "pick(p, 3, 4, 4, 3, 4)" },
          where: ayri(2, "11.2 * sqrt(a / b)", k1d.slice(0, 4)),
          answer: "11.2 * sqrt(a / b)", distractors: k1d, figure: figs[1],
          text: X((w) => w("Hayali bir gezegenin kütlesi Dünya'nınkinin {a} katı, yarıçapı ise Dünya'nınkinin {b} katıdır. Dünya yüzeyinden kaçış sürati 11,2 km/s olduğuna göre bu gezegenin yüzeyinden kaçış sürati kaç km/s'dir?",
            "An imaginary planet has {a} times the mass of the Earth and {b} times the radius of the Earth. The escape speed from the Earth's surface is 11.2 km/s. What is the escape speed from the surface of this planet, in km/s?",
            "Ein gedachter Planet hat die {a}-fache Masse und den {b}-fachen Radius der Erde. Die Fluchtgeschwindigkeit von der Erdoberfläche beträgt 11,2 km/s. Wie groß ist die Fluchtgeschwindigkeit von der Oberfläche dieses Planeten, in km/s?")),
          steps: st2(["Kaçış sürati v<sub>k</sub> = √(2GM/R) olduğundan v<sub>k</sub> ∝ √(M/R): v<sub>g</sub> / v<sub>D</sub> = √({a} / {b}) = {=sqrt(a/b):3}.", "Kaçış sürati v<sub>k</sub> = √(2GM/R), so v<sub>k</sub> ∝ √(M/R): v<sub>p</sub> / v<sub>E</sub> = √({a} / {b}) = {=sqrt(a/b):3}.", "Fluchtgeschwindigkeit v<sub>k</sub> = √(2GM/R), also v<sub>k</sub> ∝ √(M/R): v<sub>P</sub> / v<sub>E</sub> = √({a} / {b}) = {=sqrt(a/b):3}."],
            ["v<sub>g</sub> = 11,2 · {=sqrt(a/b):3} = {=11.2*sqrt(a/b):2} km/s.", "v<sub>p</sub> = 11.2 · {=sqrt(a/b):3} = {=11.2*sqrt(a/b):2} km/s.", "v<sub>P</sub> = 11,2 · {=sqrt(a/b):3} = {=11.2*sqrt(a/b):2} km/s."]),
        },
        { // k2 buzlu uydunun yüzeyinden kalkan sonda (g ve R verilir)
          vars: { p: { min: 1, max: 5 }, g: "pick(p, 1.6, 1.25, 2.5, 0.9, 2)", R: "pick(p, 1800, 1600, 1250, 1800, 2250)" },
          where: ayri(2, "sqrt(2 * g * R * 1000) / 1000", k2d.slice(0, 4)),
          answer: "sqrt(2 * g * R * 1000) / 1000", distractors: k2d, figure: figs[2],
          text: X((w) => w("Bir uzay sondası, atmosferi olmayan buzlu bir uydunun yüzeyine inmiştir. Uydunun yarıçapı {R} km, yüzeyindeki çekim ivmesi {g} m/s²'dir. Sondanın uydunun çekiminden tamamen kurtulabilmesi için yüzeyden en az kaç km/s süratle fırlatılması gerekir?",
            "A space probe has landed on the surface of an icy moon with no atmosphere. The moon's radius is {R} km and the gravitational acceleration at its surface is {g} m/s². With what least speed, in km/s, must the probe be launched from the surface to escape the moon's gravity completely?",
            "Eine Raumsonde ist auf der Oberfläche eines eisigen Mondes ohne Atmosphäre gelandet. Der Radius des Mondes beträgt {R} km, die Fallbeschleunigung an seiner Oberfläche {g} m/s². Mit welcher Mindestgeschwindigkeit in km/s muss die Sonde von der Oberfläche gestartet werden, um der Anziehung des Mondes vollständig zu entkommen?")),
          steps: st2(["Yüzeyde G·M = g·R² olduğundan v<sub>k</sub> = √(2GM/R) = √(2gR). R = {R} km = {=R*1000} m.", "At the surface G·M = g·R², so v<sub>k</sub> = √(2GM/R) = √(2gR). R = {R} km = {=R*1000} m.", "An der Oberfläche gilt G·M = g·R², also v<sub>k</sub> = √(2GM/R) = √(2gR). R = {R} km = {=R*1000} m."],
            ["v<sub>k</sub> = √(2 · {g} · {=R*1000}) = {=sqrt(2*g*R*1000):0} m/s = {=sqrt(2*g*R*1000)/1000:2} km/s.", "v<sub>k</sub> = √(2 · {g} · {=R*1000}) = {=sqrt(2*g*R*1000):0} m/s = {=sqrt(2*g*R*1000)/1000:2} km/s.", "v<sub>k</sub> = √(2 · {g} · {=R*1000}) = {=sqrt(2*g*R*1000):0} m/s = {=sqrt(2*g*R*1000)/1000:2} km/s."]),
        },
        { // k3 küçük asteroit (G, M, R verilir), astronotun sıçrayarak kaçması — m/s
          vars: { p: { min: 1, max: 5 }, M: "pick(p, 1, 4, 8, 30, 60)", R: "pick(p, 5, 8, 10, 15, 20)" },
          where: ayri(2, "sqrt(133.4 * M / R)", k3d),
          answer: "sqrt(133.4 * M / R)", unit: "m/s", distractors: k3d, figure: figs[3],
          text: X((w) => w("Kütlesi {M}·10¹⁵ kg ve yarıçapı {R} km olan küresel bir asteroitin yüzeyinde bir astronot duruyor. Astronotun bir sıçrayışla asteroitin çekiminden tamamen kurtulabilmesi için yüzeyden en az kaç m/s süratle ayrılması gerekir? (G = 6,67·10⁻¹¹ N·m²/kg²; asteroitin dönmesi ihmal edilecek)",
            "An astronaut stands on the surface of a spherical asteroid of mass {M}·10¹⁵ kg and radius {R} km. With what least speed, in m/s, must the astronaut leave the surface to escape the asteroid's gravity completely with one jump? (G = 6.67·10⁻¹¹ N·m²/kg²; ignore the asteroid's rotation)",
            "Auf der Oberfläche eines kugelförmigen Asteroiden der Masse {M}·10¹⁵ kg und mit dem Radius {R} km steht ein Astronaut. Mit welcher Mindestgeschwindigkeit in m/s muss er die Oberfläche verlassen, um der Anziehung des Asteroiden mit einem Sprung vollständig zu entkommen? (G = 6,67·10⁻¹¹ N·m²/kg²; Rotation des Asteroiden vernachlässigen)")),
          steps: st2(["Kaçış koşulu: ½·m·v² = G·M·m / R ⇒ v<sub>k</sub> = √(2GM/R). R = {R} km = {=R*1000} m.", "Escape condition: ½·m·v² = G·M·m / R ⇒ v<sub>k</sub> = √(2GM/R). R = {R} km = {=R*1000} m.", "Fluchtbedingung: ½·m·v² = G·M·m / R ⇒ v<sub>k</sub> = √(2GM/R). R = {R} km = {=R*1000} m."],
            ["v<sub>k</sub> = √(2 · 6,67·10⁻¹¹ · {M}·10¹⁵ / {=R*1000}) = √{=133.4*M/R:1} ≈ {=sqrt(133.4*M/R):2} m/s.", "v<sub>k</sub> = √(2 · 6.67·10⁻¹¹ · {M}·10¹⁵ / {=R*1000}) = √{=133.4*M/R:1} ≈ {=sqrt(133.4*M/R):2} m/s.", "v<sub>k</sub> = √(2 · 6,67·10⁻¹¹ · {M}·10¹⁵ / {=R*1000}) = √{=133.4*M/R:1} ≈ {=sqrt(133.4*M/R):2} m/s."]),
        },
        { // k4 yörüngedeki uzay istasyonundan kaçış (r = R + h)
          vars: { h: { values: [1600, 3200, 9600, 12800] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, distractors: k4d, figure: figs[4],
          text: X((w) => w("Dünya yüzeyinden {h} km yükseklikte bulunan bir uzay istasyonundan bir araç fırlatılacaktır. Aracın Dünya'nın çekiminden tamamen kurtulabilmesi için o yükseklikte en az kaç km/s sürate ulaşması gerekir? (Dünya'nın yarıçapı R = 6400 km, yüzeyde g<sub>0</sub> = 10 m/s²; Dünya'nın dönmesi ihmal edilecek)",
            "A vehicle is to be launched from a space station {h} km above the Earth's surface. What least speed, in km/s, must the vehicle reach at that height to escape the Earth's gravity completely? (Earth's radius R = 6400 km, g<sub>0</sub> = 10 m/s² at the surface; ignore the Earth's rotation)",
            "Von einer Raumstation {h} km über der Erdoberfläche soll ein Fahrzeug gestartet werden. Welche Mindestgeschwindigkeit in km/s muss es in dieser Höhe erreichen, um der Anziehung der Erde vollständig zu entkommen? (Erdradius R = 6400 km, g<sub>0</sub> = 10 m/s² an der Oberfläche; Erdrotation vernachlässigen)")),
          steps: st2(["Uzaklık merkezden ölçülür: r = R + h = 6400 + {h} = {=6400+h} km. G·M = g<sub>0</sub>·R² olduğundan v<sub>k</sub> = √(2·g<sub>0</sub>·R²/r).", "The distance is measured from the centre: r = R + h = 6400 + {h} = {=6400+h} km. Since G·M = g<sub>0</sub>·R², v<sub>k</sub> = √(2·g<sub>0</sub>·R²/r).", "Der Abstand wird vom Mittelpunkt gemessen: r = R + h = 6400 + {h} = {=6400+h} km. Wegen G·M = g<sub>0</sub>·R² gilt v<sub>k</sub> = √(2·g<sub>0</sub>·R²/r)."],
            ["v<sub>k</sub> = √(2 · 10 · (6,4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(2*10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(2*10*6400000*6400/(6400+h))/1000:2} km/s.", "v<sub>k</sub> = √(2 · 10 · (6.4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(2*10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(2*10*6400000*6400/(6400+h))/1000:2} km/s.", "v<sub>k</sub> = √(2 · 10 · (6,4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(2*10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(2*10*6400000*6400/(6400+h))/1000:2} km/s."]),
        },
        { // k5 kütlesini kaybetmeden çöken yıldız (durum değişimi: R küçülür)
          vars: { v0: { values: [500, 600, 700] }, n: { values: [4, 9, 16] } },
          where: ayri(2, "v0 * sqrt(n)", k5d),
          answer: "v0 * sqrt(n)", distractors: k5d, figure: figs[5],
          text: X((w) => w("Bir yıldızın yüzeyinden kaçış sürati {v0} km/s'dir. Yıldız, kütlesi değişmeden çökerek yarıçapı ilk yarıçapının {n} kat küçüğü olacak biçimde (R' = R/{n}) büzülüyor. Yıldızın yeni yüzeyinden kaçış sürati kaç km/s olur?",
            "The escape speed from the surface of a star is {v0} km/s. Without losing mass, the star collapses until its radius is {n} times smaller than at first (R' = R/{n}). What is the escape speed from the star's new surface, in km/s?",
            "Die Fluchtgeschwindigkeit von der Oberfläche eines Sterns beträgt {v0} km/s. Ohne Masse zu verlieren, fällt der Stern in sich zusammen, bis sein Radius {n}-mal kleiner ist als zu Beginn (R' = R/{n}). Wie groß ist die Fluchtgeschwindigkeit von der neuen Oberfläche, in km/s?")),
          steps: st2(["Kütle aynı kaldığından v<sub>k</sub> = √(2GM/R) ∝ 1/√R: yarıçap {n} kat küçülünce v<sub>k</sub> √{n} = {=sqrt(n)} katına çıkar.", "The mass stays the same, so v<sub>k</sub> = √(2GM/R) ∝ 1/√R: when the radius becomes {n} times smaller, v<sub>k</sub> grows by a factor √{n} = {=sqrt(n)}.", "Die Masse bleibt gleich, also v<sub>k</sub> = √(2GM/R) ∝ 1/√R: Wird der Radius {n}-mal kleiner, wächst v<sub>k</sub> um den Faktor √{n} = {=sqrt(n)}."],
            ["v<sub>k</sub>' = {v0} · {=sqrt(n)} = {=v0*sqrt(n)} km/s.", "v<sub>k</sub>' = {v0} · {=sqrt(n)} = {=v0*sqrt(n)} km/s.", "v<sub>k</sub>' = {v0} · {=sqrt(n)} = {=v0*sqrt(n)} km/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-kc-yorunge-hizi-kolay: dairesel yörünge sürati v = √(GM/r) = √(g₀·R²/r) ----------
  { // aile kc-yorunge-hizi
    const figs = {
      1: (v, f) => { // Dünya ve alçak yörüngedeki uydu (R = 36 px = 6400 km)
        const s = f.svg(340, 220), R = 40, rp = (R * (6400 + v.h)) / 6400, cx = 120, cy = 110, yy = f.yuzeyYukseklik(cx, cy, R, rp - R, 15, "h"), ua = (110 * Math.PI) / 180;
        s.add(f.yorunge(cx, cy, rp), f.gezegen(cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), yy.svg, f.uydu(cx + rp * Math.cos(ua), cy - rp * Math.sin(ua), ""),
          yaz(f, 250, 150, "h = " + f.n(v.h) + " km", { a: "start" }), yaz(f, 250, 168, "R = 6400 km", { a: "start" }), yaz(f, 250, 186, "g_0 = 10 m/s²", { a: "start" }));
        return s;
      },
      2: (v, f) => { // Dünya ve hayali gezegen; ikisinin de yüzeyine yakın yörüngede uydu (yarıçap ölçekli: Dünya 20 px)
        const s = f.svg(340, 180), Rp = 20 * v.b;
        s.add(f.yorunge(75, 76, 26), f.gezegen(75, 76, 20, ""), f.uydu(75 + 26 * 0.71, 76 - 26 * 0.71, ""), yaz(f, 75, 120, FC(f, "Dünya", "Earth", "Erde"), { cls: "b" }), yaz(f, 75, 138, "M, R"), yaz(f, 75, 156, "v = 8 km/s"),
          f.yorunge(235, 76, Rp + 6), f.gezegen(235, 76, Rp, ""), f.uydu(235 + (Rp + 6) * 0.71, 76 - (Rp + 6) * 0.71, ""), yaz(f, 235, 76 + Rp + 22, FC(f, "gezegen", "planet", "Planet"), { cls: "b" }), yaz(f, 235, 76 + Rp + 40, f.n(v.a) + "M, " + f.n(v.b) + "R"));
        return s;
      },
      3: (v, f) => { // yıldız ve ötegezegen yörüngesi (1 AB = 50 px)
        const s = f.svg(340, 240), rp = 50 * v.r, cx = 170, cy = 120, a = 0.6;
        s.add(f.yorunge(cx, cy, rp), f.gezegen(cx, cy, 4 + 2 * Math.cbrt(v.n), "", { yildiz: true }), f.circle(cx + rp * Math.cos(a), cy - rp * Math.sin(a), 4.5),
          f.uzaklik(cx, cy, cx + rp * Math.cos(a), cy - rp * Math.sin(a), "r", 0), yaz(f, 330, 18, "r = " + f.n(v.r) + " " + FC(f, "AB", "AU", "AE"), { a: "end" }),
          yaz(f, 10, 18, FC(f, "yıldız: " + f.n(v.n) + " Güneş kütlesi", "star: " + f.n(v.n) + " solar masses", "Stern: " + f.n(v.n) + " Sonnenmassen"), { a: "start" }));
        return s;
      },
      4: (v, f) => { // dinamometreyle tartı (solda) ve cüce gezegen + yüzeye yakın yörünge (sağda; 1 px = 20 km)
        const s = f.svg(340, 190), Rp = v.R / 20, cx = 250, cy = 100;
        s.add(f.line(30, 170, 30, 14, "ln thick"), f.line(30, 14, 70, 14, "ln thick"), f.dinamometre(70, 14, f.n(v.F) + " N"), f.nesne("block", 56, 88, 28, 22, "4 kg"), f.zemin("plain", 20, 120, 170),
          yaz(f, 104, 150, FC(f, "yüzeyde tartı", "weighing on the surface", "Wägung an der Oberfläche"), { cls: "mut" }),
          f.yorunge(cx, cy, Rp + 6), f.gezegen(cx, cy, Rp, ""), f.uydu(cx, cy - Rp - 6, ""), yaz(f, cx, cy + Rp + 20, "R = " + f.n(v.R) + " km"));
        return s;
      },
      5: (v, f) => { // Jüpiter ve uydusunun yörüngesi (R_J = 7 px)
        const s = f.svg(340, 250), rp = (7 * v.r) / 70000, cx = 170, cy = 125, a = 0.5;
        s.add(f.yorunge(cx, cy, rp), f.gezegen(cx, cy, 7, ""), yaz(f, cx, cy + 18, FC(f, "Jüpiter", "Jupiter", "Jupiter"), { cls: "b" }), f.circle(cx + rp * Math.cos(a), cy - rp * Math.sin(a), 3.5),
          f.uzaklik(cx, cy, cx + rp * Math.cos(a), cy - rp * Math.sin(a), "", 0), yaz(f, cx + rp * Math.cos(a) / 2 + 6, cy - rp * Math.sin(a) / 2 - 12, "r", { cls: "b" }),
          yaz(f, 10, 16, "g_0 = 25 m/s²", { a: "start" }), yaz(f, 10, 34, "R = 70 000 km".replace("70 000", f.n(70000)), { a: "start" }), yaz(f, 330, 16, "r = " + f.n(v.r) + " km", { a: "end" }));
        return s;
      },
    };
    const k1a = "sqrt(10 * 6400000 * 6400 / (6400 + h)) / 1000";
    const k1d = ["sqrt(10 * 6400000 * 6400 / h) / 1000", "sqrt(2 * 10 * 6400000 * 6400 / (6400 + h)) / 1000", "sqrt(10 * 6400000) / 1000", "sqrt(10 * (6400 + h) * 1000) / 1000"];
    const k2d = ["8 * a / b", "8 * sqrt(b / a)", "8 * sqrt(a / (b * b))", "8 * sqrt(a * b)"];
    const k3d = ["30 * n / r", "30 * sqrt(r / n)", "30 * sqrt(n / (r * r))", "30 * sqrt(n * r)"];
    const k4a = "sqrt(F / 4 * R * 1000)";
    const k4d = ["sqrt(2 * F / 4 * R * 1000)", "sqrt(F * R * 1000)", "sqrt(F / 4 * R)", "sqrt(10 * R * 1000)"];
    const k5a = "sqrt(25 * 70000000 * 70000000 / (r * 1000)) / 1000";
    const k5d = ["sqrt(25 * 70000000) / 1000", "sqrt(2 * 25 * 70000000 * 70000000 / (r * 1000)) / 1000", "sqrt(25 * 70000 * 70000 / r) / 1000", "sqrt(25 * 70000000 * 70000000 / ((r + 70000) * 1000)) / 1000"];
    QB.add({
      id: "fiz12-kc-yorunge-hizi-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kc-yorunge-hizi", celdiriciIsaret: true,
      unit: "km/s", decimals: 2,
      scenarios: [
        { // k1 Dünya çevresinde h yükseklikte gözlem uydusu
          vars: { h: { values: [600, 1600, 3600, 9600] } },
          where: ayri(2, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("Bir yer gözlem uydusu, Dünya yüzeyinden {h} km yükseklikteki dairesel bir yörüngede dolanıyor. Uydunun yörünge sürati kaç km/s'dir? (Dünya'nın yarıçapı R = 6400 km, yüzeyde g<sub>0</sub> = 10 m/s²)",
            "An Earth-observation satellite moves on a circular orbit {h} km above the Earth's surface. What is the orbital speed of the satellite, in km/s? (Earth's radius R = 6400 km, g<sub>0</sub> = 10 m/s² at the surface)",
            "Ein Erdbeobachtungssatellit bewegt sich auf einer Kreisbahn {h} km über der Erdoberfläche. Wie groß ist seine Bahngeschwindigkeit, in km/s? (Erdradius R = 6400 km, g<sub>0</sub> = 10 m/s² an der Oberfläche)")),
          steps: st2(["Çekim kuvveti merkezcil kuvveti sağlar: G·M·m/r² = m·v²/r ⇒ v = √(GM/r) = √(g<sub>0</sub>·R²/r); r = R + h = {=6400+h} km.", "Gravity provides the centripetal force: G·M·m/r² = m·v²/r ⇒ v = √(GM/r) = √(g<sub>0</sub>·R²/r); r = R + h = {=6400+h} km.", "Die Gravitation liefert die Zentripetalkraft: G·M·m/r² = m·v²/r ⇒ v = √(GM/r) = √(g<sub>0</sub>·R²/r); r = R + h = {=6400+h} km."],
            ["v = √(10 · (6,4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(10*6400000*6400/(6400+h))/1000:2} km/s.", "v = √(10 · (6.4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(10*6400000*6400/(6400+h))/1000:2} km/s.", "v = √(10 · (6,4·10⁶)² / ({=6400+h}·10³)) ≈ {=sqrt(10*6400000*6400/(6400+h)):0} m/s ≈ {=sqrt(10*6400000*6400/(6400+h))/1000:2} km/s."]),
        },
        { // k2 hayali gezegen: yüzeye çok yakın (sıyırma) yörünge, Dünya'daki 8 km/s'ye göre
          vars: { p: { min: 1, max: 5 }, a: "pick(p, 0.1, 0.25, 3, 5, 0.9)", b: "pick(p, 0.5, 0.5, 1.5, 1.25, 1.6)" },
          where: ayri(2, "8 * sqrt(a / b)", k2d),
          answer: "8 * sqrt(a / b)", distractors: k2d, figure: figs[2],
          text: X((w) => w("Dünya yüzeyine çok yakın dairesel yörüngede dolanan bir uydunun sürati 8 km/s'dir. Kütlesi Dünya'nınkinin {a} katı, yarıçapı Dünya'nınkinin {b} katı olan hayali bir gezegenin yüzeyine çok yakın dairesel yörüngede dolanan bir keşif aracının sürati kaç km/s'dir?",
            "A satellite on a circular orbit just above the Earth's surface moves at 8 km/s. An imaginary planet has {a} times the mass and {b} times the radius of the Earth. What is the speed, in km/s, of an exploration craft on a circular orbit just above this planet's surface?",
            "Ein Satellit auf einer Kreisbahn knapp über der Erdoberfläche bewegt sich mit 8 km/s. Ein gedachter Planet hat die {a}-fache Masse und den {b}-fachen Radius der Erde. Wie schnell bewegt sich eine Erkundungssonde auf einer Kreisbahn knapp über der Oberfläche dieses Planeten, in km/s?")),
          steps: st2(["Yüzeye çok yakın yörüngede r ≈ R olduğundan v = √(GM/R) ∝ √(M/R): v<sub>g</sub> / v<sub>D</sub> = √({a} / {b}) = {=sqrt(a/b):3}.", "On an orbit just above the surface r ≈ R, so v = √(GM/R) ∝ √(M/R): v<sub>p</sub> / v<sub>E</sub> = √({a} / {b}) = {=sqrt(a/b):3}.", "Knapp über der Oberfläche gilt r ≈ R, also v = √(GM/R) ∝ √(M/R): v<sub>P</sub> / v<sub>E</sub> = √({a} / {b}) = {=sqrt(a/b):3}."],
            ["v<sub>g</sub> = 8 · {=sqrt(a/b):3} = {=8*sqrt(a/b):2} km/s.", "v<sub>p</sub> = 8 · {=sqrt(a/b):3} = {=8*sqrt(a/b):2} km/s.", "v<sub>P</sub> = 8 · {=sqrt(a/b):3} = {=8*sqrt(a/b):2} km/s."]),
        },
        { // k3 başka bir yıldızın çevresindeki ötegezegen (Dünya'nın Güneş çevresindeki 30 km/s'sine göre)
          vars: { n: { values: [0.5, 1, 2, 4] }, r: { values: [0.5, 1, 2] } },
          where: ["n != r"].concat(ayri(2, "30 * sqrt(n / r)", k3d)),
          answer: "30 * sqrt(n / r)", distractors: k3d, figure: figs[3],
          text: X((w) => w("Dünya, Güneş çevresinde yarıçapı 1 AB olan yaklaşık dairesel yörüngede 30 km/s süratle dolanır. Kütlesi {n} Güneş kütlesi olan bir yıldızın çevresinde, yarıçapı {r} AB olan dairesel bir yörüngede dolanan bir ötegezegenin sürati kaç km/s'dir? (1 AB: Dünya–Güneş uzaklığı)",
            "The Earth moves around the Sun on a nearly circular orbit of radius 1 AU at 30 km/s. An exoplanet moves on a circular orbit of radius {r} AU around a star of {n} solar masses. What is the speed of the exoplanet, in km/s? (1 AU: Earth–Sun distance)",
            "Die Erde bewegt sich auf einer nahezu kreisförmigen Bahn mit dem Radius 1 AE mit 30 km/s um die Sonne. Ein Exoplanet bewegt sich auf einer Kreisbahn mit dem Radius {r} AE um einen Stern von {n} Sonnenmassen. Wie schnell ist der Exoplanet, in km/s? (1 AE: Abstand Erde–Sonne)")),
          steps: st2(["Yörünge sürati v = √(GM/r) olduğundan v ∝ √(M/r): v / 30 = √({n} / {r}) = {=sqrt(n/r):3}.", "The orbital speed is v = √(GM/r), so v ∝ √(M/r): v / 30 = √({n} / {r}) = {=sqrt(n/r):3}.", "Die Bahngeschwindigkeit ist v = √(GM/r), also v ∝ √(M/r): v / 30 = √({n} / {r}) = {=sqrt(n/r):3}."],
            ["v = 30 · {=sqrt(n/r):3} = {=30*sqrt(n/r):2} km/s.", "v = 30 · {=sqrt(n/r):3} = {=30*sqrt(n/r):2} km/s.", "v = 30 · {=sqrt(n/r):3} = {=30*sqrt(n/r):2} km/s."]),
        },
        { // k4 cüce gezegende dinamometreyle g ölçülür, yüzeye yakın yörüngedeki aracın sürati (m/s)
          vars: { p: { min: 1, max: 5 }, F: "pick(p, 1.2, 2, 1.6, 2.4, 2.8)", R: "pick(p, 500, 800, 800, 1200, 1200)" },
          where: ayri(0, k4a, k4d),
          answer: k4a, unit: "m/s", decimals: 0, distractors: k4d, figure: figs[4],
          text: X((w) => w("Atmosferi olmayan bir cüce gezegene inen bir astronot, 4 kg kütleli bir cismi dinamometreye asıyor ve dinamometre {F} N gösteriyor. Gezegenin yarıçapı {R} km olduğuna göre gezegenin yüzeyine çok yakın dairesel yörüngede dolanan bir aracın sürati kaç m/s'dir?",
            "An astronaut who has landed on a dwarf planet with no atmosphere hangs a body of mass 4 kg on a spring balance, which reads {F} N. The radius of the dwarf planet is {R} km. What is the speed, in m/s, of a craft on a circular orbit just above its surface?",
            "Ein Astronaut, der auf einem Zwergplaneten ohne Atmosphäre gelandet ist, hängt einen Körper der Masse 4 kg an einen Kraftmesser; dieser zeigt {F} N an. Der Radius des Zwergplaneten beträgt {R} km. Wie schnell bewegt sich eine Sonde auf einer Kreisbahn knapp über seiner Oberfläche, in m/s?")),
          steps: st2(["Yüzeydeki çekim ivmesi: g<sub>0</sub> = F / m = {F} / 4 = {=F/4} m/s².", "Gravitational acceleration at the surface: g<sub>0</sub> = F / m = {F} / 4 = {=F/4} m/s².", "Fallbeschleunigung an der Oberfläche: g<sub>0</sub> = F / m = {F} / 4 = {=F/4} m/s²."],
            ["Yüzeye çok yakın yörüngede m·g<sub>0</sub> = m·v²/R ⇒ v = √(g<sub>0</sub>·R) = √({=F/4} · {=R*1000}) ≈ {=sqrt(F/4*R*1000):0} m/s.", "On an orbit just above the surface m·g<sub>0</sub> = m·v²/R ⇒ v = √(g<sub>0</sub>·R) = √({=F/4} · {=R*1000}) ≈ {=sqrt(F/4*R*1000):0} m/s.", "Knapp über der Oberfläche gilt m·g<sub>0</sub> = m·v²/R ⇒ v = √(g<sub>0</sub>·R) = √({=F/4} · {=R*1000}) ≈ {=sqrt(F/4*R*1000):0} m/s."]),
        },
        { // k5 Jüpiter'in bir uydusu (r merkezden, km)
          vars: { r: { values: [420000, 670000, 1070000] } },
          where: ayri(2, k5a, k5d),
          answer: k5a, distractors: k5d, figure: figs[5],
          text: X((w) => w("Jüpiter'in yarıçapı R = 70 000 km, bulut tepelerindeki çekim ivmesi g<sub>0</sub> = 25 m/s² alınıyor. Jüpiter'in merkezinden r = {r} km uzaklıktaki dairesel yörüngede dolanan bir uydusunun yörünge sürati kaç km/s'dir?",
            "Take Jupiter's radius as R = 70 000 km and the gravitational acceleration at its cloud tops as g<sub>0</sub> = 25 m/s². What is the orbital speed, in km/s, of a moon of Jupiter moving on a circular orbit at r = {r} km from Jupiter's centre?",
            "Für Jupiter werden der Radius R = 70 000 km und die Fallbeschleunigung an den Wolkenobergrenzen g<sub>0</sub> = 25 m/s² angenommen. Wie groß ist die Bahngeschwindigkeit eines Jupitermondes auf einer Kreisbahn im Abstand r = {r} km vom Jupitermittelpunkt, in km/s?")),
          steps: st2(["G·M = g<sub>0</sub>·R² = 25 · (7·10⁷)² = 1,225·10¹⁷ m³/s²; v = √(GM/r), r = {r} km = {=r*1000} m.", "G·M = g<sub>0</sub>·R² = 25 · (7·10⁷)² = 1.225·10¹⁷ m³/s²; v = √(GM/r), r = {r} km = {=r*1000} m.", "G·M = g<sub>0</sub>·R² = 25 · (7·10⁷)² = 1,225·10¹⁷ m³/s²; v = √(GM/r), r = {r} km = {=r*1000} m."],
            ["v = √(1,225·10¹⁷ / {=r*1000}) ≈ {=sqrt(25*70000000*70000000/(r*1000)):0} m/s ≈ {=sqrt(25*70000000*70000000/(r*1000))/1000:2} km/s.", "v = √(1.225·10¹⁷ / {=r*1000}) ≈ {=sqrt(25*70000000*70000000/(r*1000)):0} m/s ≈ {=sqrt(25*70000000*70000000/(r*1000))/1000:2} km/s.", "v = √(1,225·10¹⁷ / {=r*1000}) ≈ {=sqrt(25*70000000*70000000/(r*1000)):0} m/s ≈ {=sqrt(25*70000000*70000000/(r*1000))/1000:2} km/s."]),
        },
      ],
    });
  }

  // ---------- fiz12-kc-potansiyel-enerji-kolay: |ΔU| = G·M·m·(1/r₁ − 1/r₂), G·M = g₀·R² ----------
  { // aile kc-potansiyel-enerji
    const figs = {
      1: (v, f) => { // uydu yüzeyden h'ye çıkarılır (R = 40 px = 6400 km)
        const s = f.svg(340, 210), R = 40, hp = (R * v.h) / 6400, cx = 120, cy = 116, yy = f.yuzeyYukseklik(cx, cy, R, hp, 40, "h");
        s.add(f.gezegen(cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), yy.svg, f.circle(yy.sx, yy.sy, 4, "ghost"), f.uydu(yy.ux, yy.uy, ""),
          yaz(f, 236, 132, "m = " + f.n(v.m) + " kg", { a: "start" }), yaz(f, 236, 150, "h = " + f.n(v.h) + " km", { a: "start" }), yaz(f, 236, 168, "R = 6400 km", { a: "start" }), yaz(f, 236, 186, "g_0 = 10 m/s²", { a: "start" }));
        return s;
      },
      2: (v, f) => { // yörüngedeki sonda sonsuza gönderilir
        const s = f.svg(340, 210), R = 36, rp = (R * (6400 + v.h)) / 6400, cx = 110, cy = 110, a = 0.35, ux = cx + rp * Math.cos(a), uy = cy - rp * Math.sin(a);
        s.add(f.yorunge(cx, cy, rp), f.gezegen(cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), f.uydu(ux, uy, ""), f.arrow(ux + 14, uy - 5, 300, uy - 34, "ln", 9), yaz(f, 330, uy - 52, FC(f, "sonsuza", "to infinity", "ins Unendliche"), { a: "end" }),
          yaz(f, 236, 150, "m = " + f.n(v.m) + " kg", { a: "start" }), yaz(f, 236, 168, "h = " + f.n(v.h) + " km", { a: "start" }), yaz(f, 236, 186, "R = 6400 km", { a: "start" }));
        return s;
      },
      3: (v, f) => { // iki dairesel yörünge a·R ve b·R (R = 14 px)
        const s = f.svg(340, 240), R = 18, cx = 130, cy = 120, ra = v.a * R, rb = v.b * R, c = Math.SQRT1_2;
        s.add(f.yorunge(cx, cy, ra), f.yorunge(cx, cy, rb), f.gezegen(cx, cy, R, ""), f.circle(cx + ra * c, cy - ra * c, 4), f.circle(cx + rb * c, cy - rb * c, 4, "ghost"), f.arrow(cx + (ra + 5) * c, cy - (ra + 5) * c, cx + (rb - 5) * c, cy - (rb - 5) * c, "ln", 6),
          yaz(f, cx, cy + ra - 10, "r_1 = " + f.n(v.a) + "R"), yaz(f, cx, cy + rb - 10, "r_2 = " + f.n(v.b) + "R"), yaz(f, 330, 20, "m = " + f.n(v.m) + " kg", { a: "end" }));
        return s;
      },
      4: (v, f) => { // uzaktan gelen göktaşı Ay yüzeyine çarpar
        const s = f.svg(340, 180), R = 50, cx = 90, cy = 110;
        s.add(f.gezegen(cx, cy, R, FC(f, "Ay", "Moon", "Mond")), f.nesne("rock", 278, 30, 14, 10, ""), f.arrow(274, 40, cx + R * 0.8, cy - R * 0.6, "ln", 9), yaz(f, 330, 16, FC(f, "çok uzaktan", "from far away", "aus großer Ferne"), { a: "end" }),
          yaz(f, 200, 132, "m = " + f.n(v.m) + " kg", { a: "start" }), yaz(f, 200, 150, "R = 1700 km", { a: "start" }), yaz(f, 200, 168, "g_0 = 1,6 m/s²".replace("1,6", f.n(1.6)), { a: "start" }));
        return s;
      },
      5: (v, f) => { // Mars yörüngesinden yüzeye inen araç (R = 60 px = 3400 km)
        const s = f.svg(340, 200), R = 60, hp = (R * v.h) / 3400, cx = 110, cy = 120, yy = f.yuzeyYukseklik(cx, cy, R, hp, 30, "h"), ua = (110 * Math.PI) / 180;
        s.add(f.yorunge(cx, cy, R + hp), f.gezegen(cx, cy, R, FC(f, "Mars", "Mars", "Mars")), yy.svg, f.uydu(cx + (R + hp) * Math.cos(ua), cy - (R + hp) * Math.sin(ua), FC(f, "iniş aracı", "lander", "Landemodul")),
          yaz(f, 226, 132, "m = " + f.n(v.m) + " kg", { a: "start" }), yaz(f, 226, 150, "h = " + f.n(v.h) + " km", { a: "start" }), yaz(f, 226, 168, "R = 3400 km", { a: "start" }), yaz(f, 226, 186, "g_0 = 3,7 m/s²".replace("3,7", f.n(3.7)), { a: "start" }));
        return s;
      },
    };
    // Dünya: g₀·R = 6,4·10⁷ J/kg; GJ = 10⁹ J
    const k1a = "10 * 6400000 * m * (1 - 6400 / (6400 + h)) / 1000000000";
    const k1d = ["m * 10 * h * 1000 / 1000000000", "10 * 6400000 * m * 6400 / (6400 + h) / 1000000000", "10 * 6400000 * m / 1000000000", "10 * 6400000 * m * 6400 / h / 1000000000"];
    const k2a = "10 * 6400000 * m * 6400 / (6400 + h) / 1000000000";
    const k2d = ["10 * 6400000 * m / 1000000000", "10 * 6400000 * m * 6400 / h / 1000000000", "0.5 * 10 * 6400000 * m * 6400 / (6400 + h) / 1000000000", "m * 10 * (6400 + h) * 1000 / 1000000000"];
    const k3a = "10 * 6400000 * m * (1 / a - 1 / b) / 1000000000";
    const k3d = ["m * 10 * 6400000 * (b - a) / 1000000000", "10 * 6400000 * m * (1 / (a * a) - 1 / (b * b)) / 1000000000", "10 * 6400000 * m / b / 1000000000", "0.5 * 10 * 6400000 * m * (1 / a - 1 / b) / 1000000000"];
    const k4a = "1.6 * 1700000 * m / 1000000";
    const k4d = ["0.5 * 1.6 * 1700000 * m / 1000000", "2 * 1.6 * 1700000 * m / 1000000", "10 * 1700000 * m / 1000000", "1.6 * 1700 * m / 1000000"];
    const k5a = "3.7 * 3400000 * m * h / (3400 + h) / 1000000";
    const k5d = ["m * 3.7 * h * 1000 / 1000000", "3.7 * 3400000 * m * 3400 / (3400 + h) / 1000000", "3.7 * 3400000 * m / 1000000", "m * 10 * h * 1000 / 1000000"];
    QB.add({
      id: "fiz12-kc-potansiyel-enerji-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kc-potansiyel-enerji", celdiriciIsaret: true,
      unit: "GJ", decimals: 2,
      scenarios: [
        { // k1 uyduyu Dünya yüzeyinden h yüksekliğe çıkarma (ΔU artışı)
          vars: { m: { values: [500, 800, 1000, 1200] }, h: { values: [1600, 3200, 9600] } },
          where: ayri(2, k1a, k1d),
          answer: k1a, distractors: k1d, figure: figs[1],
          text: X((w) => w("{m} kg kütleli bir uydu, Dünya yüzeyinden {h} km yükseklikteki yörünge noktasına çıkarılıyor. Uydunun kütle çekim potansiyel enerjisi kaç GJ artar? (Dünya'nın yarıçapı R = 6400 km, yüzeyde g<sub>0</sub> = 10 m/s²; 1 GJ = 10⁹ J)",
            "A satellite of mass {m} kg is raised from the Earth's surface to an orbital point {h} km above the surface. By how many GJ does its gravitational potential energy increase? (Earth's radius R = 6400 km, g<sub>0</sub> = 10 m/s² at the surface; 1 GJ = 10⁹ J)",
            "Ein Satellit der Masse {m} kg wird von der Erdoberfläche zu einem Bahnpunkt {h} km über der Oberfläche gebracht. Um wie viel GJ nimmt seine potenzielle Gravitationsenergie zu? (Erdradius R = 6400 km, g<sub>0</sub> = 10 m/s² an der Oberfläche; 1 GJ = 10⁹ J)")),
          steps: st2(["U = −G·M·m / r ve G·M = g<sub>0</sub>·R² ⇒ ΔU = g<sub>0</sub>·R²·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h). (Yükseklik R'ye göre küçük olmadığından m·g·h kullanılamaz.)", "U = −G·M·m / r and G·M = g<sub>0</sub>·R² ⇒ ΔU = g<sub>0</sub>·R²·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h). (The height is not small compared with R, so m·g·h cannot be used.)", "U = −G·M·m / r und G·M = g<sub>0</sub>·R² ⇒ ΔU = g<sub>0</sub>·R²·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h). (Die Höhe ist gegenüber R nicht klein, daher gilt m·g·h nicht.)"],
            ["ΔU = 10 · 6,4·10⁶ · {m} · {h} / {=6400+h} ≈ {=10*6400000*m*h/(6400+h):0} J ≈ {=10*6400000*m*h/(6400+h)/1000000000:2} GJ.", "ΔU = 10 · 6.4·10⁶ · {m} · {h} / {=6400+h} ≈ {=10*6400000*m*h/(6400+h):0} J ≈ {=10*6400000*m*h/(6400+h)/1000000000:2} GJ.", "ΔU = 10 · 6,4·10⁶ · {m} · {h} / {=6400+h} ≈ {=10*6400000*m*h/(6400+h):0} J ≈ {=10*6400000*m*h/(6400+h)/1000000000:2} GJ."]),
        },
        { // k2 yörüngedeki sondayı Dünya'nın çekiminden tamamen çıkarma (r → ∞)
          vars: { m: { values: [200, 500, 1000] }, h: { values: [1600, 3200, 9600, 12800] } },
          where: ayri(2, k2a, k2d),
          answer: k2a, distractors: k2d, figure: figs[2],
          text: X((w) => w("Dünya yüzeyinden {h} km yükseklikte dolanan {m} kg kütleli bir sonda, Dünya'nın çekim etkisinden tamamen çıkacak kadar (sonsuz uzaklığa) götürülüyor. Sondanın kütle çekim potansiyel enerjisi kaç GJ artar? (R = 6400 km, yüzeyde g<sub>0</sub> = 10 m/s²; 1 GJ = 10⁹ J)",
            "A probe of mass {m} kg moving {h} km above the Earth's surface is taken completely out of the Earth's gravitational influence (to infinite distance). By how many GJ does its gravitational potential energy increase? (R = 6400 km, g<sub>0</sub> = 10 m/s² at the surface; 1 GJ = 10⁹ J)",
            "Eine Sonde der Masse {m} kg, die {h} km über der Erdoberfläche kreist, wird vollständig aus dem Anziehungsbereich der Erde (ins Unendliche) gebracht. Um wie viel GJ nimmt ihre potenzielle Gravitationsenergie zu? (R = 6400 km, g<sub>0</sub> = 10 m/s² an der Oberfläche; 1 GJ = 10⁹ J)")),
          steps: st2(["Sonsuzda U = 0, yörüngede U = −G·M·m / r; r = R + h = {=6400+h} km. ΔU = G·M·m / r = g<sub>0</sub>·R²·m / r.", "At infinity U = 0, on the orbit U = −G·M·m / r; r = R + h = {=6400+h} km. ΔU = G·M·m / r = g<sub>0</sub>·R²·m / r.", "Im Unendlichen U = 0, auf der Bahn U = −G·M·m / r; r = R + h = {=6400+h} km. ΔU = G·M·m / r = g<sub>0</sub>·R²·m / r."],
            ["ΔU = 10 · (6,4·10⁶)² · {m} / ({=6400+h}·10³) ≈ {=10*6400000*m*6400/(6400+h):0} J ≈ {=10*6400000*m*6400/(6400+h)/1000000000:2} GJ.", "ΔU = 10 · (6.4·10⁶)² · {m} / ({=6400+h}·10³) ≈ {=10*6400000*m*6400/(6400+h):0} J ≈ {=10*6400000*m*6400/(6400+h)/1000000000:2} GJ.", "ΔU = 10 · (6,4·10⁶)² · {m} / ({=6400+h}·10³) ≈ {=10*6400000*m*6400/(6400+h):0} J ≈ {=10*6400000*m*6400/(6400+h)/1000000000:2} GJ."]),
        },
        { // k3 uydu bir dairesel yörüngeden daha yüksek bir yörüngeye aktarılır (r = a·R → b·R)
          vars: { m: { values: [600, 900, 1200] }, p: { min: 1, max: 5 }, a: "pick(p, 2, 3, 2, 3, 4)", b: "pick(p, 3, 4, 5, 5, 6)" },
          where: ayri(2, k3a, k3d),
          answer: k3a, distractors: k3d, figure: figs[3],
          text: X((w) => w("{m} kg kütleli bir haberleşme uydusu, Dünya merkezinden {a}R uzaklıktaki dairesel yörüngeden {b}R uzaklıktaki dairesel yörüngeye aktarılıyor. Uydunun kütle çekim potansiyel enerjisi kaç GJ artar? (R = 6400 km: Dünya'nın yarıçapı, yüzeyde g<sub>0</sub> = 10 m/s²; 1 GJ = 10⁹ J)",
            "A communications satellite of mass {m} kg is transferred from a circular orbit at {a}R from the Earth's centre to a circular orbit at {b}R. By how many GJ does its gravitational potential energy increase? (R = 6400 km: Earth's radius, g<sub>0</sub> = 10 m/s² at the surface; 1 GJ = 10⁹ J)",
            "Ein Kommunikationssatellit der Masse {m} kg wird von einer Kreisbahn im Abstand {a}R vom Erdmittelpunkt auf eine Kreisbahn im Abstand {b}R gebracht. Um wie viel GJ nimmt seine potenzielle Gravitationsenergie zu? (R = 6400 km: Erdradius, g<sub>0</sub> = 10 m/s² an der Oberfläche; 1 GJ = 10⁹ J)")),
          steps: st2(["ΔU = G·M·m·(1/r<sub>1</sub> − 1/r<sub>2</sub>) = g<sub>0</sub>·R²·m·(1/({a}R) − 1/({b}R)) = g<sub>0</sub>·R·m·(1/{a} − 1/{b}).", "ΔU = G·M·m·(1/r<sub>1</sub> − 1/r<sub>2</sub>) = g<sub>0</sub>·R²·m·(1/({a}R) − 1/({b}R)) = g<sub>0</sub>·R·m·(1/{a} − 1/{b}).", "ΔU = G·M·m·(1/r<sub>1</sub> − 1/r<sub>2</sub>) = g<sub>0</sub>·R²·m·(1/({a}R) − 1/({b}R)) = g<sub>0</sub>·R·m·(1/{a} − 1/{b})."],
            ["ΔU = 10 · 6,4·10⁶ · {m} · {=1/a-1/b:4} ≈ {=10*6400000*m*(1/a-1/b):0} J ≈ {=10*6400000*m*(1/a-1/b)/1000000000:2} GJ.", "ΔU = 10 · 6.4·10⁶ · {m} · {=1/a-1/b:4} ≈ {=10*6400000*m*(1/a-1/b):0} J ≈ {=10*6400000*m*(1/a-1/b)/1000000000:2} GJ.", "ΔU = 10 · 6,4·10⁶ · {m} · {=1/a-1/b:4} ≈ {=10*6400000*m*(1/a-1/b):0} J ≈ {=10*6400000*m*(1/a-1/b)/1000000000:2} GJ."]),
        },
        { // k4 çok uzaktan gelen göktaşı Ay yüzeyine düşer (ΔU azalışı; MJ)
          vars: { m: { values: [2, 5, 10, 20] } },
          where: ayri(2, k4a, k4d),
          answer: k4a, unit: "MJ", distractors: k4d, figure: figs[4],
          text: X((w) => w("{m} kg kütleli bir göktaşı, Ay'dan çok uzak (sonsuz sayılabilecek) bir noktadan gelerek Ay'ın yüzeyine çarpıyor. Bu sırada göktaşının kütle çekim potansiyel enerjisi kaç MJ azalır? (Ay'ın yarıçapı R = 1700 km, yüzeyde g<sub>0</sub> = 1,6 m/s²; 1 MJ = 10⁶ J)",
            "A meteoroid of mass {m} kg comes from a point very far from the Moon (effectively infinity) and hits the Moon's surface. By how many MJ does its gravitational potential energy decrease? (Moon's radius R = 1700 km, g<sub>0</sub> = 1.6 m/s² at the surface; 1 MJ = 10⁶ J)",
            "Ein Meteoroid der Masse {m} kg kommt aus sehr großer (praktisch unendlicher) Entfernung und schlägt auf der Mondoberfläche ein. Um wie viel MJ nimmt seine potenzielle Gravitationsenergie ab? (Mondradius R = 1700 km, g<sub>0</sub> = 1,6 m/s² an der Oberfläche; 1 MJ = 10⁶ J)")),
          steps: st2(["Sonsuzda U = 0, yüzeyde U = −G·M·m / R = −g<sub>0</sub>·R·m; azalma |ΔU| = g<sub>0</sub>·R·m.", "At infinity U = 0, at the surface U = −G·M·m / R = −g<sub>0</sub>·R·m; decrease |ΔU| = g<sub>0</sub>·R·m.", "Im Unendlichen U = 0, an der Oberfläche U = −G·M·m / R = −g<sub>0</sub>·R·m; Abnahme |ΔU| = g<sub>0</sub>·R·m."],
            ["|ΔU| = 1,6 · 1,7·10⁶ · {m} = {=1.6*1700000*m} J = {=1.6*1700000*m/1000000:2} MJ.", "|ΔU| = 1.6 · 1.7·10⁶ · {m} = {=1.6*1700000*m} J = {=1.6*1700000*m/1000000:2} MJ.", "|ΔU| = 1,6 · 1,7·10⁶ · {m} = {=1.6*1700000*m} J = {=1.6*1700000*m/1000000:2} MJ."]),
        },
        { // k5 Mars yörüngesinden yüzeye inen iniş aracı (ΔU azalışı; MJ)
          vars: { m: { values: [500, 1000, 2000] }, h: { values: [200, 400, 600] } },
          where: ayri(0, k5a, k5d),
          answer: k5a, unit: "MJ", decimals: 0, distractors: k5d, figure: figs[5],
          text: X((w) => w("{m} kg kütleli bir iniş aracı, Mars yüzeyinden {h} km yükseklikteki yörüngeden ayrılarak Mars'ın yüzeyine iniyor. Aracın kütle çekim potansiyel enerjisi kaç MJ azalır? (Mars'ın yarıçapı R = 3400 km, yüzeyde g<sub>0</sub> = 3,7 m/s²; 1 MJ = 10⁶ J)",
            "A lander of mass {m} kg leaves an orbit {h} km above the surface of Mars and descends to the surface. By how many MJ does its gravitational potential energy decrease? (Radius of Mars R = 3400 km, g<sub>0</sub> = 3.7 m/s² at the surface; 1 MJ = 10⁶ J)",
            "Ein Landemodul der Masse {m} kg verlässt eine Umlaufbahn {h} km über der Marsoberfläche und landet auf der Oberfläche. Um wie viel MJ nimmt seine potenzielle Gravitationsenergie ab? (Marsradius R = 3400 km, g<sub>0</sub> = 3,7 m/s² an der Oberfläche; 1 MJ = 10⁶ J)")),
          steps: st2(["|ΔU| = G·M·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h); R + h = {=3400+h} km.", "|ΔU| = G·M·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h); R + h = {=3400+h} km.", "|ΔU| = G·M·m·(1/R − 1/(R + h)) = g<sub>0</sub>·R·m·h / (R + h); R + h = {=3400+h} km."],
            ["|ΔU| = 3,7 · 3,4·10⁶ · {m} · {h} / {=3400+h} ≈ {=3.7*3400000*m*h/(3400+h):0} J ≈ {=3.7*3400000*m*h/(3400+h)/1000000:0} MJ.", "|ΔU| = 3.7 · 3.4·10⁶ · {m} · {h} / {=3400+h} ≈ {=3.7*3400000*m*h/(3400+h):0} J ≈ {=3.7*3400000*m*h/(3400+h)/1000000:0} MJ.", "|ΔU| = 3,7 · 3,4·10⁶ · {m} · {h} / {=3400+h} ≈ {=3.7*3400000*m*h/(3400+h):0} J ≈ {=3.7*3400000*m*h/(3400+h)/1000000:0} MJ."]),
        },
      ],
    });
  }
})();
