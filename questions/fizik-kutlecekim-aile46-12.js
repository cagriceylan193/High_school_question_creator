// FİZİK · kutlecekim (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-kutlecekim-gun-uzunlugu-acik: gezegenin dönmesi — ekvatorda ağırlıksızlık, tartı farkı, yoğunluk–dönme sınırı ----------
  { // aile kutlecekim-gun-uzunlugu (ekvatorda m·g − N = m·ω²·R; π = 3 alınır)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const K46_DK = L3("dakika", "min", "min"), K46_SA = L3("saat", "h", "h");
    // K46_donme: dönme ekseni (kesikli) + eksen çevresinde dönme yönü oku
    const K46_donme = (f, x, y, R) => f.dashed(x, y - R - 22, x, y + R + 14) + f.path(`M ${x - 12} ${y - R - 12} A 12 4 0 1 0 ${x + 12} ${y - R - 12}`, "thin") + f.arrow(x + 10, y - R - 14, x + 13, y - R - 11, "ln", 5);
    // K46_tarti: yüzeyde tartı + üstünde kişi (dikmenin yönü: ux, uy birim dışa doğru)
    const K46_tarti = (f, x, y, ux, uy) => {
      const px = -uy, py = ux, b = (k, l) => [x + ux * k + px * l, y + uy * k + py * l];
      const [a1, a2] = [b(0, -9), b(0, 9)], [c1, c2] = [b(5, -9), b(5, 9)], h = b(26, 0), bas = b(31, 0), ay = b(5, 0);
      return f.poly([a1, a2, c2, c1], "obj") + f.line(ay[0], ay[1], h[0], h[1], "ln") + f.circle(bas[0], bas[1], 4, "ln");
    };
    const K46_ad = (f, q) => [FC(f, "Dünya", "Earth", "Erde"), FC(f, "Mars", "Mars", "Mars"), FC(f, "Ay", "Moon", "Mond"), FC(f, "Merkür", "Mercury", "Merkur"), FC(f, "Venüs", "Venus", "Venus")][q - 1];
    const figs = {
      1: (v, f) => { // gök cismi (yarıçap ölçekli), ekvatorda bir cisim; dönme hızlanırsa ağırlıksız kalır
        const s = f.svg(340, 220), cx = 130, cy = 116, R = 10 * v.Rm;
        s.add(f.circle(cx, cy, R, "obj"), f.line(cx - R, cy, cx + R, cy, "thin"), K46_donme(f, cx, cy, R), f.rect(cx + R, cy - 6, 10, 12, "thead"), f.rect(cx + R, cy - 6, 10, 12, "ln"),
          f.text(cx + R + 5, cy - 18, "m", { size: 12, cls: "b", halo: true }),
          f.text(220, 60, K46_ad(f, v.q), { a: "start", cls: "b", halo: true }), f.text(220, 86, "R = " + f.n(v.Rm) + "·10⁶ m", { a: "start", size: 12, halo: true }),
          f.text(220, 110, "g = " + f.n(v.g) + " m/s²", { a: "start", size: 12, halo: true }), f.text(220, 148, "T = ?", { a: "start", cls: "b", halo: true }),
          f.text(cx - R - 6, cy, FC(f, "ekvator", "equator", "Äquator"), { a: "end", size: 11, cls: "mut" }));
        return s;
      },
      2: (v, f) => { // gezegen: kutupta ve ekvatorda tartı
        const s = f.svg(340, 220), cx = 120, cy = 124, R = 30 + 0.7 * v.Rm;
        s.add(f.circle(cx, cy, R, "obj"), f.line(cx - R, cy, cx + R, cy, "thin"), f.dashed(cx, cy - R - 26, cx, cy + R + 8),
          K46_tarti(f, cx, cy - R, 0, -1), K46_tarti(f, cx + R, cy, 1, 0),
          f.text(cx + 14, cy - R - 26, FC(f, "kutup", "pole", "Pol"), { a: "start", size: 11, cls: "mut" }), f.text(cx + R + 4, cy + 20, FC(f, "ekvator", "equator", "Äquator"), { a: "start", size: 11, cls: "mut" }),
          f.text(236, 40, v.q === 1 ? FC(f, "Dünya", "Earth", "Erde") : v.q === 2 ? FC(f, "Jüpiter", "Jupiter", "Jupiter") : FC(f, "Satürn", "Saturn", "Saturn"), { a: "start", cls: "b", halo: true }),
          f.text(236, 64, "R = " + f.n(v.Rm) + "·10⁶ m", { a: "start", size: 12, halo: true }), f.text(236, 88, "T = " + f.n(v.T) + " h", { a: "start", size: 12, halo: true }),
          f.text(236, 112, "m = " + f.n(v.m) + " kg", { a: "start", size: 12, halo: true }), f.text(236, 160, "ΔW = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      3: (v, f) => { // iki moloz yığını asteroit: soldaki için en kısa periyot, sağdakinin en küçük yoğunluğu
        const s = f.svg(340, 220), A = (x, y, k) => f.poly([[x - 40 * k, y - 8 * k], [x - 22 * k, y - 30 * k], [x + 8 * k, y - 34 * k], [x + 38 * k, y - 16 * k], [x + 42 * k, y + 12 * k], [x + 18 * k, y + 32 * k], [x - 16 * k, y + 30 * k], [x - 38 * k, y + 16 * k]], "obj");
        s.add(A(90, 110, 1.4), f.circle(70, 96, 6, "ln"), f.circle(102, 128, 8, "ln"), f.circle(112, 92, 5, "ln"), K46_donme(f, 90, 110, 44),
          f.text(90, 186, "ρ = " + f.n(v.rho) + " kg/m³", { size: 12, halo: true }), f.text(90, 206, "T_{min} = ?", { cls: "b", halo: true }),
          A(256, 110, 0.9), f.circle(246, 102, 5, "ln"), f.circle(266, 118, 4, "ln"), K46_donme(f, 256, 110, 30),
          f.text(256, 186, "T = " + f.n(v.P) + " h", { size: 12, halo: true }), f.text(256, 206, "ρ_{min} = ?", { cls: "b", halo: true }),
          f.text(90, 24, "A", { cls: "b" }), f.text(256, 24, "B", { cls: "b" }));
        return s;
      },
      4: (v, f) => { // atarca (nötron yıldızı) ve ışınım demetleri
        const s = f.svg(340, 220), cx = 110, cy = 110, R = 2 * v.R + 6;
        s.add(f.poly([[cx, cy], [cx - 26, cy - 90], [cx + 6, cy - 92]], "thead"), f.poly([[cx, cy], [cx + 26, cy + 90], [cx - 6, cy + 92]], "thead"),
          f.circle(cx, cy, R, "obj"), f.dashed(cx - 40, cy, cx + 40, cy), f.line(cx, cy, cx + R, cy, "thin"), f.text(cx + R / 2, cy - 10, "R", { size: 12, halo: true }),
          f.text(200, 56, FC(f, "nötron yıldızı", "neutron star", "Neutronenstern"), { a: "start", cls: "b", halo: true }),
          f.text(200, 82, "M = " + f.n(v.M) + "·10³⁰ kg", { a: "start", size: 12, halo: true }), f.text(200, 106, "R = " + f.n(v.R) + " km", { a: "start", size: 12, halo: true }),
          f.text(200, 140, "g = ?", { a: "start", cls: "b", halo: true }), f.text(200, 164, "T_{min} = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      5: (v, f) => { // hızlanmış Dünya: kutupta ve ekvatorda tartı okumaları verilmiş
        const s = f.svg(340, 220), cx = 116, cy = 130, R = 62;
        s.add(f.circle(cx, cy, R, "obj"), f.line(cx - R, cy, cx + R, cy, "thin"), f.dashed(cx, cy - R - 30, cx, cy + R + 10), K46_tarti(f, cx + R, cy, 1, 0),
          K46_tarti(f, cx, cy - R, 0, -1),
          f.text(cx - 20, cy - R - 14, "W_p = " + f.n(v.Wp) + " N", { a: "end", size: 12, halo: true }),
          f.text(cx + R + 10, cy + 22, "W_e = " + f.n(v.We) + " N", { a: "start", size: 12, halo: true }),
          f.text(236, 40, "R = 6,4·10⁶ m", { a: "start", size: 12, halo: true }), f.text(236, 64, "g = 10 m/s²", { a: "start", size: 12, halo: true }),
          f.text(236, 166, "T = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
    };
    const K46_pi = ["(π = 3 alınız.)", "(Take π = 3.)", "(π = 3 verwenden.)"];
    QB.add({
      id: "fiz12-kutlecekim-gun-uzunlugu-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-gun-uzunlugu",
      type: "yazili",
      parts: [
        P(K46_DK, "T", 1, ["Ekvatordaki cisimlerin ağırlıksız kalması için bir günün (bir tam dönmenin) süresi kaç dakika olmalıdır?", "How long, in minutes, would a day (one full rotation) have to be for objects at the equator to become weightless?", "Wie lang in Minuten müsste ein Tag (eine volle Umdrehung) sein, damit Körper am Äquator schwerelos werden?"],
          ["Ağırlıksızlıkta yerin tepki kuvveti sıfırdır; kütle çekim kuvvetinin tamamı merkezcil kuvvet olur: m·g = m·ω²·R ⇒ ω = √(g / R). T = 2π / ω = 2π·√(R / g) = 6 · √({Rm}·10⁶ / {g}) = {Ts:0} s ≈ {T:1} dakika.",
            "When weightless, the normal force is zero and all of the gravitational force is the centripetal force: m·g = m·ω²·R ⇒ ω = √(g / R). T = 2π / ω = 2π·√(R / g) = 6 · √({Rm}·10⁶ / {g}) = {Ts:0} s ≈ {T:1} min.",
            "Bei Schwerelosigkeit ist die Normalkraft null, die ganze Gravitationskraft ist Zentripetalkraft: m·g = m·ω²·R ⇒ ω = √(g / R). T = 2π / ω = 2π·√(R / g) = 6 · √({Rm}·10⁶ / {g}) = {Ts:0} s ≈ {T:1} min."]),
        P("km/s", "v", 2, ["Bu durumda ekvatordaki bir noktanın çizgisel sürati kaç km/s olur?", "What would then be the linear speed of a point on the equator, in km/s?", "Wie groß wäre dann die Bahngeschwindigkeit eines Punktes am Äquator, in km/s?"],
          ["m·g = m·v² / R ⇒ v = √(g·R) = √({g} · {Rm}·10⁶) = {=v*1000:0} m/s ≈ {v:2} km/s.", "m·g = m·v² / R ⇒ v = √(g·R) = √({g} · {Rm}·10⁶) = {=v*1000:0} m/s ≈ {v:2} km/s.", "m·g = m·v² / R ⇒ v = √(g·R) = √({g} · {Rm}·10⁶) = {=v*1000:0} m/s ≈ {v:2} km/s."]),
      ],
      scenarios: [
        { // k1: farklı gök cisimleri — ekvatorda ağırlıksızlık için gün uzunluğu ve ekvator sürati
          vars: { q: { values: [1, 2, 3, 4, 5] }, Rm: "pick(q, 6.4, 3.4, 1.7, 2.4, 6)", g: "pick(q, 10, 3.7, 1.6, 3.7, 8.9)", Ts: "6 * sqrt(Rm * 1000000 / g)", T: "Ts / 60", v: "sqrt(g * Rm * 1000000) / 1000" },
          figure: figs[1],
          text: X((w) => w("{if:q == 1|Dünya|{if:q == 2|Mars|{if:q == 3|Ay|{if:q == 4|Merkür|Venüs}}}} küre biçiminde kabul ediliyor; yarıçapı R = {Rm}·10⁶ m, yüzeyindeki kütle çekim ivmesi g = {g} m/s²'dir. Bu gök cismi kendi ekseni çevresinde giderek daha hızlı dönseydi, bir an gelecek ekvatordaki cisimler yüzeye bastırmaz, ağırlıksız kalırdı. " + K46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "{if:q == 1|The Earth|{if:q == 2|Mars|{if:q == 3|The Moon|{if:q == 4|Mercury|Venus}}}} is taken to be a sphere of radius R = {Rm}·10⁶ m with surface gravitational acceleration g = {g} m/s². If this body spun faster and faster about its axis, at some point objects on the equator would no longer press on the surface and would become weightless. " + K46_pi[1] + " Answer the questions below.",
            "{if:q == 1|Die Erde|{if:q == 2|Mars|{if:q == 3|Der Mond|{if:q == 4|Merkur|Venus}}}} wird als Kugel mit dem Radius R = {Rm}·10⁶ m und der Fallbeschleunigung g = {g} m/s² an der Oberfläche angenommen. Würde sich dieser Körper immer schneller um seine Achse drehen, so würden Körper am Äquator irgendwann nicht mehr auf die Oberfläche drücken und schwerelos werden. " + K46_pi[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: gerçek gün uzunluğunda kutup ve ekvator tartı farkı (Dünya, Jüpiter, Satürn)
          vars: { q: { values: [1, 2, 3] }, m: { values: [60, 70, 80] }, Rm: "pick(q, 6.4, 70, 58)", T: "pick(q, 24, 10, 10.5)", a: "round(36 * Rm * 1000000 / (T * 3600) ^ 2, 3)", dW: "m * a" },
          figure: figs[2],
          text: X((w) => w("{if:q == 1|Dünya|{if:q == 2|Jüpiter|Satürn}} kendi ekseni çevresinde T = {T} saatte bir tur atıyor; gezegeni yarıçapı R = {Rm}·10⁶ m olan tam bir küre kabul ediniz. Kütlesi m = {m} kg olan bir cisim önce kutupta, sonra ekvatorda aynı tartıyla tartılıyor (kütle çekim ivmesi iki yerde de aynı alınacak). " + K46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "{if:q == 1|The Earth|{if:q == 2|Jupiter|Saturn}} turns once about its axis in T = {T} hours; treat the planet as a perfect sphere of radius R = {Rm}·10⁶ m. A body of mass m = {m} kg is weighed with the same scale first at the pole and then at the equator (take the gravitational acceleration to be the same at both places). " + K46_pi[1] + " Answer the questions below.",
            "{if:q == 1|Die Erde|{if:q == 2|Jupiter|Saturn}} dreht sich in T = {T} Stunden einmal um ihre Achse; betrachte den Planeten als ideale Kugel mit dem Radius R = {Rm}·10⁶ m. Ein Körper der Masse m = {m} kg wird mit derselben Waage zuerst am Pol und dann am Äquator gewogen (die Gravitationsbeschleunigung an beiden Orten gleich annehmen). " + K46_pi[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "a", 3, ["Ekvatordaki cismin merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the body at the equator, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung des Körpers am Äquator in m/s²?"],
              ["T = {T} · 3600 = {=T*3600} s. a = ω²·R = 4π²·R / T² = 36 · {Rm}·10⁶ / {=T*3600}² ≈ {a:3} m/s².", "T = {T} · 3600 = {=T*3600} s. a = ω²·R = 4π²·R / T² = 36 · {Rm}·10⁶ / {=T*3600}² ≈ {a:3} m/s².", "T = {T} · 3600 = {=T*3600} s. a = ω²·R = 4π²·R / T² = 36 · {Rm}·10⁶ / {=T*3600}² ≈ {a:3} m/s²."]),
            P("N", "dW", 1, ["Kutuptaki ve ekvatordaki tartı okumaları arasındaki fark kaç N'dur?", "What is the difference between the scale readings at the pole and at the equator, in N?", "Wie groß ist der Unterschied der Waagenanzeigen am Pol und am Äquator in N?"],
              ["Kutupta merkezcil ivme yoktur: W<sub>kutup</sub> = m·g. Ekvatorda m·g − W<sub>ekv</sub> = m·a ⇒ ΔW = m·a = {m} · {a:3} = {dW:1} N (ekvatorda tartı daha az gösterir).",
                "At the pole there is no centripetal acceleration: W<sub>pole</sub> = m·g. At the equator m·g − W<sub>eq</sub> = m·a ⇒ ΔW = m·a = {m} · {a:3} = {dW:1} N (the scale reads less at the equator).",
                "Am Pol gibt es keine Zentripetalbeschleunigung: W<sub>Pol</sub> = m·g. Am Äquator gilt m·g − W<sub>Äq</sub> = m·a ⇒ ΔW = m·a = {m} · {a:3} = {dW:1} N (am Äquator zeigt die Waage weniger an)."]),
          ],
        },
        { // k3: model değişir — moloz yığını asteroit: yoğunluktan en kısa dönme periyodu; gözlenen periyottan en küçük yoğunluk
          vars: { rho: { values: [1500, 2000, 2500, 3000] }, P: { values: [3, 4, 5] }, Th: "sqrt(9 / (6.67 * rho) * 100000000000) / 3600", rmin: "9 / (6.67 * (P * 3600) ^ 2) * 100000000000" },
          figure: figs[3],
          text: X((w) => w("Birçok asteroit, yalnız kütle çekimiyle bir arada duran gevşek kaya yığınlarıdır (moloz yığını). Böyle bir asteroit çok hızlı dönerse ekvatorundaki kayalar fırlar. Asteroitleri özkütlesi ρ olan düzgün küreler kabul ediniz; yüzeydeki çekim ivmesi g = (4/3)·π·G·ρ·R olur. A asteroitinin özkütlesi ρ = {rho} kg/m³'tür. B asteroitinin dönme periyodu ise T = {P} saat ölçülmüştür ve dağılmadan dönmektedir. (G = 6,67·10⁻¹¹ N·m²/kg², π = 3 alınız.) Aşağıdaki soruları cevaplayınız.",
            "Many asteroids are loose piles of rock held together only by gravity (rubble piles). If such an asteroid spins too fast, the rocks on its equator fly off. Treat the asteroids as uniform spheres of density ρ; the surface gravitational acceleration is then g = (4/3)·π·G·ρ·R. Asteroid A has density ρ = {rho} kg/m³. Asteroid B has a measured rotation period of T = {P} hours and stays intact. (Take G = 6.67·10⁻¹¹ N·m²/kg² and π = 3.) Answer the questions below.",
            "Viele Asteroiden sind lose Gesteinshaufen, die nur die Gravitation zusammenhält (Schutthaufen). Dreht sich ein solcher Asteroid zu schnell, fliegen die Gesteine am Äquator davon. Betrachte die Asteroiden als homogene Kugeln der Dichte ρ; die Fallbeschleunigung an der Oberfläche ist dann g = (4/3)·π·G·ρ·R. Asteroid A hat die Dichte ρ = {rho} kg/m³. Bei Asteroid B wurde die Rotationsperiode T = {P} Stunden gemessen, und er bleibt zusammen. (G = 6,67·10⁻¹¹ N·m²/kg², π = 3 verwenden.) Beantworte die folgenden Fragen.")),
          parts: [
            P(K46_SA, "Th", 2, ["A asteroiti dağılmadan en kısa kaç saatlik periyotla dönebilir?", "What is the shortest rotation period, in hours, with which asteroid A can spin without breaking up?", "Mit welcher kürzesten Rotationsperiode in Stunden kann sich Asteroid A drehen, ohne zu zerfallen?"],
              ["Sınırda ekvatordaki kaya için ω²·R = g = (4/3)·π·G·ρ·R ⇒ ω² = (4/3)·π·G·ρ (R sadeleşir). T² = 4π² / ω² = 3π / (G·ρ) = 9 / (6,67·10⁻¹¹ · {rho}) ⇒ T = {=Th*3600:0} s ≈ {Th:2} saat.",
                "At the limit, for a rock on the equator ω²·R = g = (4/3)·π·G·ρ·R ⇒ ω² = (4/3)·π·G·ρ (R cancels). T² = 4π² / ω² = 3π / (G·ρ) = 9 / (6.67·10⁻¹¹ · {rho}) ⇒ T = {=Th*3600:0} s ≈ {Th:2} h.",
                "An der Grenze gilt für ein Gestein am Äquator ω²·R = g = (4/3)·π·G·ρ·R ⇒ ω² = (4/3)·π·G·ρ (R kürzt sich). T² = 4π² / ω² = 3π / (G·ρ) = 9 / (6,67·10⁻¹¹ · {rho}) ⇒ T = {=Th*3600:0} s ≈ {Th:2} h."]),
            P("kg/m³", "rmin", 0, ["B asteroitinin özkütlesi en az kaç kg/m³ olmalıdır?", "What is the minimum density of asteroid B, in kg/m³?", "Welche Dichte in kg/m³ muss Asteroid B mindestens haben?"],
              ["B dağılmadığına göre T ≥ √(3π / (G·ρ)) olmalı ⇒ ρ ≥ 3π / (G·T²). T = {P} · 3600 = {=P*3600} s. ρ<sub>min</sub> = 9 / (6,67·10⁻¹¹ · {=P*3600}²) ≈ {rmin:0} kg/m³.",
                "Since B stays intact, T ≥ √(3π / (G·ρ)) ⇒ ρ ≥ 3π / (G·T²). T = {P} · 3600 = {=P*3600} s. ρ<sub>min</sub> = 9 / (6.67·10⁻¹¹ · {=P*3600}²) ≈ {rmin:0} kg/m³.",
                "Da B zusammenbleibt, gilt T ≥ √(3π / (G·ρ)) ⇒ ρ ≥ 3π / (G·T²). T = {P} · 3600 = {=P*3600} s. ρ<sub>min</sub> = 9 / (6,67·10⁻¹¹ · {=P*3600}²) ≈ {rmin:0} kg/m³."]),
          ],
        },
        { // k4: nötron yıldızı — önce yüzey çekim ivmesi, sonra parçalanmadan dönebileceği en kısa periyot (ms)
          vars: { M: { values: [2.4, 2.8, 3] }, R: { values: [10, 12, 14] }, gs: "round(66.7 * M / (R * R), 2)", Tms: "6 * sqrt(R * 1000 / (gs * 1000000000000)) * 1000" },
          figure: figs[4],
          text: X((w) => w("Bir nötron yıldızının kütlesi M = {M}·10³⁰ kg, yarıçapı R = {R} km'dir. Hızla dönen nötron yıldızları (atarcalar) her turda bir ışınım demetini Dünya'ya doğru süpürür. Yıldızın ekvatorundaki maddenin fırlamaması için dönme periyodunun alabileceği en küçük değer aranıyor. (G = 6,67·10⁻¹¹ N·m²/kg², π = 3 alınız.) Aşağıdaki soruları cevaplayınız.",
            "A neutron star has mass M = {M}·10³⁰ kg and radius R = {R} km. Rapidly rotating neutron stars (pulsars) sweep a beam of radiation across the Earth once per turn. We look for the smallest rotation period for which matter at the star's equator is not flung off. (Take G = 6.67·10⁻¹¹ N·m²/kg² and π = 3.) Answer the questions below.",
            "Ein Neutronenstern hat die Masse M = {M}·10³⁰ kg und den Radius R = {R} km. Schnell rotierende Neutronensterne (Pulsare) überstreichen die Erde bei jeder Umdrehung mit einem Strahlungsbündel. Gesucht ist die kleinste Rotationsperiode, bei der Materie am Äquator nicht weggeschleudert wird. (G = 6,67·10⁻¹¹ N·m²/kg², π = 3 verwenden.) Beantworte die folgenden Fragen.")),
          parts: [
            P("× 10¹² m/s²", "gs", 2, ["Yıldızın yüzeyindeki kütle çekim ivmesi kaç × 10¹² m/s²'dir?", "What is the gravitational acceleration at the star's surface, in units of 10¹² m/s²?", "Wie groß ist die Fallbeschleunigung an der Sternoberfläche in Einheiten von 10¹² m/s²?"],
              ["g = G·M / R² = 6,67·10⁻¹¹ · {M}·10³⁰ / ({R}·10³)² = {=6.67*M:3}·10¹⁹ / {=R*R}·10⁶ ≈ {gs:2}·10¹² m/s².",
                "g = G·M / R² = 6.67·10⁻¹¹ · {M}·10³⁰ / ({R}·10³)² = {=6.67*M:3}·10¹⁹ / {=R*R}·10⁶ ≈ {gs:2}·10¹² m/s².",
                "g = G·M / R² = 6,67·10⁻¹¹ · {M}·10³⁰ / ({R}·10³)² = {=6.67*M:3}·10¹⁹ / {=R*R}·10⁶ ≈ {gs:2}·10¹² m/s²."]),
            P("ms", "Tms", 2, ["Yıldızın parçalanmadan dönebileceği en kısa periyot kaç ms'dir?", "What is the shortest period, in ms, with which the star can rotate without losing matter at the equator?", "Mit welcher kürzesten Periode in ms kann sich der Stern drehen, ohne am Äquator Materie zu verlieren?"],
              ["Sınırda ω²·R = g ⇒ T = 2π·√(R / g) = 6 · √({R}·10³ / ({gs:2}·10¹²)) ≈ {=Tms/1000:6} s ≈ {Tms:2} ms.",
                "At the limit ω²·R = g ⇒ T = 2π·√(R / g) = 6 · √({R}·10³ / ({gs:2}·10¹²)) ≈ {=Tms/1000:6} s ≈ {Tms:2} ms.",
                "An der Grenze gilt ω²·R = g ⇒ T = 2π·√(R / g) = 6 · √({R}·10³ / ({gs:2}·10¹²)) ≈ {=Tms/1000:6} s ≈ {Tms:2} ms."]),
          ],
        },
        { // k5: ters — hızlanmış Dünya: kutup ve ekvatordaki tartı okumalarından merkezcil ivme, sonra gün uzunluğu
          vars: { m: { values: [50, 60, 80] }, pc: { values: [50, 75, 84, 91, 96] }, Wp: "10 * m", We: "10 * m * pc / 100", a: "(Wp - We) / m", Td: "6 * sqrt(6400000 / a) / 60" },
          figure: figs[5],
          text: X((w) => w("Bir bilim kurgu öyküsünde Dünya'nın dönmesi hızlanıyor. Kütlesi m = {m} kg olan bir kişi kutupta tartıldığında tartı W<sub>p</sub> = {Wp} N, ekvatorda tartıldığında ise W<sub>e</sub> = {We} N gösteriyor. Dünya'yı yarıçapı R = 6,4·10⁶ m olan bir küre kabul ediniz; kütle çekim ivmesi her yerde g = 10 m/s²'dir. " + K46_pi[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a science-fiction story the Earth's rotation speeds up. A person of mass m = {m} kg is weighed at the pole, where the scale reads W<sub>p</sub> = {Wp} N, and at the equator, where it reads W<sub>e</sub> = {We} N. Treat the Earth as a sphere of radius R = 6.4·10⁶ m; the gravitational acceleration is g = 10 m/s² everywhere. " + K46_pi[1] + " Answer the questions below.",
            "In einer Science-Fiction-Geschichte dreht sich die Erde immer schneller. Eine Person der Masse m = {m} kg wird am Pol gewogen, die Waage zeigt W<sub>p</sub> = {Wp} N, am Äquator zeigt sie W<sub>e</sub> = {We} N. Betrachte die Erde als Kugel mit dem Radius R = 6,4·10⁶ m; die Fallbeschleunigung ist überall g = 10 m/s². " + K46_pi[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "a", 2, ["Ekvatordaki kişinin merkezcil ivmesi kaç m/s²'dir?", "What is the centripetal acceleration of the person at the equator, in m/s²?", "Wie groß ist die Zentripetalbeschleunigung der Person am Äquator in m/s²?"],
              ["Kutupta merkezcil ivme yoktur, tartı m·g'yi gösterir. Ekvatorda m·g − W<sub>e</sub> = m·a ⇒ a = (W<sub>p</sub> − W<sub>e</sub>) / m = ({Wp} − {We}) / {m} = {a:2} m/s².",
                "At the pole there is no centripetal acceleration, so the scale shows m·g. At the equator m·g − W<sub>e</sub> = m·a ⇒ a = (W<sub>p</sub> − W<sub>e</sub>) / m = ({Wp} − {We}) / {m} = {a:2} m/s².",
                "Am Pol gibt es keine Zentripetalbeschleunigung, die Waage zeigt m·g. Am Äquator gilt m·g − W<sub>e</sub> = m·a ⇒ a = (W<sub>p</sub> − W<sub>e</sub>) / m = ({Wp} − {We}) / {m} = {a:2} m/s²."]),
            P(K46_DK, "Td", 0, ["Bu durumda bir gün kaç dakika sürer?", "How many minutes does a day last in this situation?", "Wie viele Minuten dauert dann ein Tag?"],
              ["a = ω²·R ⇒ ω = √(a / R). T = 2π / ω = 6 · √(6,4·10⁶ / {a:2}) = {=Td*60:0} s ≈ {Td:0} dakika.",
                "a = ω²·R ⇒ ω = √(a / R). T = 2π / ω = 6 · √(6.4·10⁶ / {a:2}) = {=Td*60:0} s ≈ {Td:0} min.",
                "a = ω²·R ⇒ ω = √(a / R). T = 2π / ω = 6 · √(6,4·10⁶ / {a:2}) = {=Td*60:0} s ≈ {Td:0} min."]),
          ],
        },
      ],
    });
  }
})();
