// FİZİK · kutlecekim (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-kutlecekim-uydu-enerji-acik: dairesel yörüngede enerji — E_k = GMm/2r, E_p = −GMm/r, E = −GMm/2r ----------
  { // aile kutlecekim-uydu-enerji (Dünya: g = 10 m/s², R = 6400 km ⇒ GM = g·R²; Ay: g = 1,6 m/s², R = 1700 km)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // K45_yay: merkezi (cx, cy) olan yörünge yayı (b1·π … b2·π, kesikli), viewBox içinde kalır
    const K45_yay = (f, cx, cy, rr, b1, b2, cls) => {
      const P0 = (b) => [cx + rr * Math.cos(b * Math.PI), cy + rr * Math.sin(b * Math.PI)], [x1, y1] = P0(b1), [x2, y2] = P0(b2);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rr} ${rr} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`, cls || "dash");
    };
    const K45_dunya = (f, cx, cy, R, ad) => f.gezegen(cx, cy, R, ad) + f.path(`M ${cx - R * 0.7} ${cy - R * 0.3} Q ${cx} ${cy - R * 0.55} ${cx + R * 0.7} ${cy - R * 0.3}`, "thin");
    const figs = {
      1: (v, f) => { // Dünya + tek yörünge (ölçekli), uydu
        const s = f.svg(340, 230), cx = 50, cy = 110, R = 36, rr = R * v.a;
        s.add(K45_dunya(f, cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), K45_yay(f, cx, cy, rr, -0.3, 0.3), f.uydu(cx + rr, cy, ""),
          f.text(cx + rr + 20, cy, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.line(cx + R, cy, cx + rr - 14, cy, "dash"),
          f.dimH(cx, cx + rr, cy + 52, "r = " + f.n(v.a) + "R", true, true),
          f.text(334, 190, "R = 6400 km", { a: "end", size: 12, halo: true }), f.text(334, 210, "g = 10 m/s²", { a: "end", size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // uzay aracı: yalnız sürat ölçülmüş, yarıçap bilinmiyor
        const s = f.svg(340, 230), cx = 56, cy = 116, R = 30, rr = R * 8 / v.v * 8 / v.v * 1.6;
        s.add(K45_dunya(f, cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), K45_yay(f, cx, cy, rr, -0.3, 0.3), f.uydu(cx + rr, cy, "", {}),
          f.arrow(cx + rr, cy - 12, cx + rr, cy - 56, "acc", 8), f.text(cx + rr + 10, cy - 40, "v = " + f.n(v.v) + " km/s", { a: "start", cls: "b", halo: true }),
          f.text(cx + rr + 10, cy + 18, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text((cx + cx + rr) / 2, cy + 34, "r = ?", { cls: "mut", halo: true }),
          f.line(cx + R, cy, cx + rr - 14, cy, "dash"));
        return s;
      },
      3: (v, f) => { // yörünge yükseltme: iki yörünge, iç → dış
        const s = f.svg(340, 230), cx = 46, cy = 100, R = 30, r1 = R * v.a, r2 = R * v.b;
        s.add(K45_dunya(f, cx, cy, R, FC(f, "Dünya", "Earth", "Erde")), K45_yay(f, cx, cy, r1, -0.3, 0.3), K45_yay(f, cx, cy, r2, -0.27, 0.27),
          f.uydu(cx + r1, cy, "1", { yon: 1 }), f.uydu(cx + r2, cy, "2", { yon: 1 }), f.arrow(cx + r1 + 16, cy - 16, cx + r2 - 16, cy - 16, "acc", 8),
          f.dimH(cx, cx + r1, cy + 50, "r_1 = " + f.n(v.a) + "R", true, true), f.dimH(cx, cx + r2, cy + 82, "r_2 = " + f.n(v.b) + "R", true, true),
          f.text(334, 20, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // yakın çekim: Dünya yüzeyi yayı, atmosfer sürtünmesiyle alçalan uydu
        const s = f.svg(340, 200), cx = 170, cy = 1180, R = 1000, k = R / 6400, r1 = R + v.h1 * k * 0.75, r2 = R + v.h2 * k * 0.75;
        const P0 = (rr, b) => [cx + rr * Math.cos(b * Math.PI), cy + rr * Math.sin(b * Math.PI)];
        const [ax, ay] = P0(r1, -0.54), [bx, by] = P0(r2, -0.47);
        const yay = (rr, cls) => { const o = Math.asin(164 / rr) / Math.PI; return K45_yay(f, cx, cy, rr, -0.5 - o, -0.5 + o, cls); };
        s.add(yay(R, "ln thick"), yay(R + 30, "thin"), yay(r1), yay(r2),
          f.uydu(ax, ay, "", { ac: -10 }), f.path(`M ${(ax + 16).toFixed(1)} ${(ay + 4).toFixed(1)} Q ${((ax + bx) / 2).toFixed(1)} ${((ay + by) / 2 - 6).toFixed(1)} ${(bx - 14).toFixed(1)} ${(by - 2).toFixed(1)}`, "acc"),
          f.uydu(bx, by, "", { ac: 10 }), f.arrow(bx - 22, by - 4, bx - 14, by - 2, "acc", 7),
          f.text(14, 18, "h_1 = " + f.n(v.h1) + " km", { a: "start", halo: true }), f.text(14, 38, "h_2 = " + f.n(v.h2) + " km", { a: "start", halo: true }),
          f.text(326, 18, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }),
          f.text(cx, 190, FC(f, "Dünya yüzeyi (ölçeksiz)", "Earth's surface (not to scale)", "Erdoberfläche (nicht maßstäblich)"), { size: 12, cls: "mut", halo: true }));
        return s;
      },
      5: (v, f) => { // Ay'ın yüzeyinden yörüngeye çıkarılan sonda
        const s = f.svg(340, 230), cx = 60, cy = 110, R = 44, rr = R * (1 + v.h / 1700);
        s.add(f.gezegen(cx, cy, R, FC(f, "Ay", "Moon", "Mond")), f.circle(cx - 18, cy + 22, 6, "thin"), f.circle(cx + 18, cy - 24, 4, "thin"),
          K45_yay(f, cx, cy, rr, -0.3, 0.3), f.uydu(cx + rr, cy, ""), f.text(cx + rr + 20, cy, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.rect(cx - 4, cy - R - 8, 8, 8, "obj"), f.path(`M ${cx + 6} ${cy - R - 6} Q ${cx + rr * 0.8} ${cy - R - 10} ${cx + rr - 2} ${cy - 14}`, "acc"), f.arrow(cx + rr - 5, cy - 24, cx + rr - 2, cy - 14, "acc", 7),
          f.line(cx + R, cy, cx + rr - 14, cy, "dash"), f.dimH(cx + R, cx + rr, cy + 56, "h = " + f.n(v.h) + " km", true, true),
          f.text(334, 194, FC(f, "R_{Ay} = 1700 km", "R_{Moon} = 1700 km", "R_{Mond} = 1700 km"), { a: "end", size: 12, halo: true }),
          f.text(334, 214, FC(f, "g_{Ay} = 1,6 m/s²", "g_{Moon} = 1.6 m/s²", "g_{Mond} = 1,6 m/s²"), { a: "end", size: 12, halo: true }));
        return s;
      },
    };
    const notD = ["(Dünya'nın yarıçapı R = 6400 km, yüzeyindeki çekim ivmesi g = 10 m/s²; GM = g·R² kullanınız. Dünya'nın dönmesini ve atmosferin etkisini (aksi belirtilmedikçe) ihmal ediniz.)",
      "(Earth's radius is R = 6400 km and the gravitational acceleration at its surface is g = 10 m/s²; use GM = g·R². Neglect Earth's rotation and, unless stated otherwise, the atmosphere.)",
      "(Der Erdradius ist R = 6400 km, die Fallbeschleunigung an der Erdoberfläche g = 10 m/s²; verwende GM = g·R². Vernachlässige die Erddrehung und, falls nicht anders angegeben, die Atmosphäre.)"];
    const GMtr = "GM = g·R² = 10 · (6,4·10⁶)² = 4,096·10¹⁴ m³/s². ", GMen = "GM = g·R² = 10 · (6.4·10⁶)² = 4.096·10¹⁴ m³/s². ";
    QB.add({
      id: "fiz12-kutlecekim-uydu-enerji-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-uydu-enerji",
      type: "yazili",
      parts: [
        P("GJ", "Ek", 2, ["Uydunun kinetik enerjisi kaç GJ'dir?", "What is the kinetic energy of the satellite, in GJ?", "Wie groß ist die kinetische Energie des Satelliten in GJ?"],
          [GMtr + "Çekim kuvveti merkezcil kuvveti sağlar: GMm/r² = m·v²/r ⇒ m·v² = GMm/r. E<sub>k</sub> = ½·m·v² = GMm/(2r) = 4,096·10¹⁴ · {m} / (2 · {a} · 6,4·10⁶) = {=Ek*1e9:4} J ≈ {Ek:2} GJ.",
            GMen + "Gravity provides the centripetal force: GMm/r² = m·v²/r ⇒ m·v² = GMm/r. E<sub>k</sub> = ½·m·v² = GMm/(2r) = 4.096·10¹⁴ · {m} / (2 · {a} · 6.4·10⁶) = {=Ek*1e9:4} J ≈ {Ek:2} GJ.",
            GMtr + "Die Gravitationskraft liefert die Zentripetalkraft: GMm/r² = m·v²/r ⇒ m·v² = GMm/r. E<sub>k</sub> = ½·m·v² = GMm/(2r) = 4,096·10¹⁴ · {m} / (2 · {a} · 6,4·10⁶) = {=Ek*1e9:4} J ≈ {Ek:2} GJ."]),
        P("GJ", "E", 2, ["Uydunun toplam mekanik enerjisi kaç GJ'dir?", "What is the total mechanical energy of the satellite, in GJ?", "Wie groß ist die mechanische Gesamtenergie des Satelliten in GJ?"],
          ["Potansiyel enerji: E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> = {=-2*Ek:2} GJ. Toplam enerji: E = E<sub>k</sub> + E<sub>p</sub> = {Ek:2} + ({=-2*Ek:2}) = {E:2} GJ = −GMm/(2r). Enerji eksi olduğundan uydu Dünya'ya bağlıdır.",
            "Potential energy: E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> = {=-2*Ek:2} GJ. Total energy: E = E<sub>k</sub> + E<sub>p</sub> = {Ek:2} + ({=-2*Ek:2}) = {E:2} GJ = −GMm/(2r). The negative energy means the satellite is bound to the Earth.",
            "Potentielle Energie: E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> = {=-2*Ek:2} GJ. Gesamtenergie: E = E<sub>k</sub> + E<sub>p</sub> = {Ek:2} + ({=-2*Ek:2}) = {E:2} GJ = −GMm/(2r). Die negative Energie bedeutet, dass der Satellit an die Erde gebunden ist."]),
      ],
      scenarios: [
        { // k1: haberleşme uydusu r = aR — kinetik ve toplam enerji
          vars: { m: { values: [500, 800, 1000, 1500, 2000] }, a: { values: [1.5, 2, 3, 4] }, Ek: "4.096e14 * m / (2 * a * 6.4e6) / 1e9", E: "-Ek" },
          figure: figs[1],
          text: X((w) => w("Kütlesi m = {m} kg olan bir haberleşme uydusu, Dünya'nın merkezine uzaklığı r = {a}R olan dairesel bir yörüngede dolanıyor. " + notD[0] + " Aşağıdaki soruları cevaplayınız.",
            "A communications satellite of mass m = {m} kg moves on a circular orbit at a distance r = {a}R from the centre of the Earth. " + notD[1] + " Answer the questions below.",
            "Ein Kommunikationssatellit der Masse m = {m} kg umkreist die Erde auf einer Kreisbahn im Abstand r = {a}R vom Erdmittelpunkt. " + notD[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: yalnız sürati ölçülmüş uzay aracı — E_k doğrudan, E_p = −2E_k (yarıçap gerekmeden)
          vars: { m: { values: [2000, 4000, 5000] }, v: { values: [5, 6, 7] }, Ek: "m * v * v / 2000", Ep: "-2 * Ek" },
          figure: figs[2],
          text: X((w) => w("Kütlesi m = {m} kg olan bir kargo uzay aracı Dünya çevresinde dairesel bir yörüngede dolanıyor. Yer istasyonu aracın yörünge süratini v = {v} km/s olarak ölçüyor; yörünge yarıçapı ise bilinmiyor. (Dünya'nın dönmesini ve atmosferi ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A cargo spacecraft of mass m = {m} kg moves on a circular orbit around the Earth. A ground station measures its orbital speed as v = {v} km/s; the orbital radius is not known. (Neglect Earth's rotation and the atmosphere.) Answer the questions below.",
            "Ein Frachtraumschiff der Masse m = {m} kg umkreist die Erde auf einer Kreisbahn. Eine Bodenstation misst seine Bahngeschwindigkeit zu v = {v} km/s; der Bahnradius ist unbekannt. (Vernachlässige die Erddrehung und die Atmosphäre.) Beantworte die folgenden Fragen.")),
          parts: [
            P("GJ", "Ek", 2, ["Aracın kinetik enerjisi kaç GJ'dir?", "What is the kinetic energy of the spacecraft, in GJ?", "Wie groß ist die kinetische Energie des Raumschiffs in GJ?"],
              ["E<sub>k</sub> = ½·m·v² = ½ · {m} · ({v}·10³)² = {=Ek*1e9:4} J = {Ek:2} GJ.", "E<sub>k</sub> = ½·m·v² = ½ · {m} · ({v}·10³)² = {=Ek*1e9:4} J = {Ek:2} GJ.", "E<sub>k</sub> = ½·m·v² = ½ · {m} · ({v}·10³)² = {=Ek*1e9:4} J = {Ek:2} GJ."]),
            P("GJ", "Ep", 2, ["Aracın kütle çekim potansiyel enerjisi kaç GJ'dir?", "What is the gravitational potential energy of the spacecraft, in GJ?", "Wie groß ist die potentielle Energie des Raumschiffs im Gravitationsfeld in GJ?"],
              ["Dairesel yörüngede GMm/r² = m·v²/r ⇒ GMm/r = m·v². Böylece E<sub>p</sub> = −GMm/r = −m·v² = −2·E<sub>k</sub> = −2 · {Ek:2} = {Ep:2} GJ. Yarıçapı bilmek gerekmez; E<sub>k</sub> : |E<sub>p</sub>| = 1 : 2.",
                "On a circular orbit GMm/r² = m·v²/r ⇒ GMm/r = m·v². Hence E<sub>p</sub> = −GMm/r = −m·v² = −2·E<sub>k</sub> = −2 · {Ek:2} = {Ep:2} GJ. The radius is not needed; E<sub>k</sub> : |E<sub>p</sub>| = 1 : 2.",
                "Auf einer Kreisbahn gilt GMm/r² = m·v²/r ⇒ GMm/r = m·v². Also E<sub>p</sub> = −GMm/r = −m·v² = −2·E<sub>k</sub> = −2 · {Ek:2} = {Ep:2} GJ. Der Radius wird nicht gebraucht; E<sub>k</sub> : |E<sub>p</sub>| = 1 : 2."]),
          ],
        },
        { // k3: yörünge yükseltme — kinetik enerji azalır, verilmesi gereken enerji = ΔE
          vars: { m: { values: [400, 600, 1000] }, p: { values: [1, 2, 3, 4, 5] }, a: "pick(p, 2, 2, 1.5, 3, 1.5)", b: "pick(p, 3, 4, 3, 6, 2)",
            dEk: "4.096e14 * m / 2 / 6.4e6 * (1 / b - 1 / a) / 1e9", W: "-dEk" },
          figure: figs[3],
          text: X((w) => w("Kütlesi m = {m} kg olan bir gözlem uydusu, Dünya'nın merkezine uzaklığı r<sub>1</sub> = {a}R olan dairesel yörüngeden r<sub>2</sub> = {b}R olan dairesel yörüngeye motorlarıyla taşınıyor. " + notD[0] + " Aşağıdaki soruları cevaplayınız.",
            "An observation satellite of mass m = {m} kg is moved by its engines from a circular orbit of radius r<sub>1</sub> = {a}R (measured from Earth's centre) to a circular orbit of radius r<sub>2</sub> = {b}R. " + notD[1] + " Answer the questions below.",
            "Ein Beobachtungssatellit der Masse m = {m} kg wird mit seinen Triebwerken von einer Kreisbahn mit dem Radius r<sub>1</sub> = {a}R (vom Erdmittelpunkt aus) auf eine Kreisbahn mit dem Radius r<sub>2</sub> = {b}R gebracht. " + notD[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("GJ", "dEk", 2, ["Uydunun kinetik enerjisi kaç GJ değişir? (Azalma ise eksi işaretiyle yazınız.)", "By how many GJ does the kinetic energy of the satellite change? (Write a decrease with a minus sign.)", "Um wie viele GJ ändert sich die kinetische Energie des Satelliten? (Eine Abnahme mit Minuszeichen angeben.)"],
              [GMtr + "E<sub>k</sub> = GMm/(2r) ve GMm/(2R) = 4,096·10¹⁴ · {m} / (2 · 6,4·10⁶) = {=0.032*m:2} GJ. ΔE<sub>k</sub> = {=0.032*m:2} · (1/{b} − 1/{a}) = {dEk:2} GJ. Yörünge büyüyünce sürat ve kinetik enerji azalır.",
                GMen + "E<sub>k</sub> = GMm/(2r) and GMm/(2R) = 4.096·10¹⁴ · {m} / (2 · 6.4·10⁶) = {=0.032*m:2} GJ. ΔE<sub>k</sub> = {=0.032*m:2} · (1/{b} − 1/{a}) = {dEk:2} GJ. In a larger orbit the speed and the kinetic energy are smaller.",
                GMtr + "E<sub>k</sub> = GMm/(2r) und GMm/(2R) = 4,096·10¹⁴ · {m} / (2 · 6,4·10⁶) = {=0.032*m:2} GJ. ΔE<sub>k</sub> = {=0.032*m:2} · (1/{b} − 1/{a}) = {dEk:2} GJ. Auf der größeren Bahn sind Geschwindigkeit und kinetische Energie kleiner."]),
            P("GJ", "W", 2, ["Motorların uyduya vermesi gereken en az enerji kaç GJ'dir?", "What is the minimum energy the engines must give the satellite, in GJ?", "Welche Energie müssen die Triebwerke dem Satelliten mindestens zuführen, in GJ?"],
              ["Gereken enerji toplam enerjideki artıştır: E = −GMm/(2r) ⇒ W = E<sub>2</sub> − E<sub>1</sub> = {=0.032*m:2} · (1/{a} − 1/{b}) = {W:2} GJ. (Potansiyel enerji 2·{W:2} = {=2*W:2} GJ artar, kinetik enerji {W:2} GJ azalır.)",
                "The energy needed is the increase in total energy: E = −GMm/(2r) ⇒ W = E<sub>2</sub> − E<sub>1</sub> = {=0.032*m:2} · (1/{a} − 1/{b}) = {W:2} GJ. (The potential energy rises by 2·{W:2} = {=2*W:2} GJ while the kinetic energy falls by {W:2} GJ.)",
                "Die nötige Energie ist die Zunahme der Gesamtenergie: E = −GMm/(2r) ⇒ W = E<sub>2</sub> − E<sub>1</sub> = {=0.032*m:2} · (1/{a} − 1/{b}) = {W:2} GJ. (Die potentielle Energie steigt um 2·{W:2} = {=2*W:2} GJ, die kinetische Energie sinkt um {W:2} GJ.)"]),
          ],
        },
        { // k4: durum değişimi — atmosfer sürtünmesiyle alçalan uydu: kinetik enerji artar, potansiyel enerji iki katı azalır
          vars: { m: { values: [500, 1000, 2000] }, h1: { values: [700, 800, 1000] }, h2: { values: [300, 400, 500] }, r1: "6400 + h1", r2: "6400 + h2",
            dEk: "4.096e14 * m / 2 * (1 / (r2 * 1000) - 1 / (r1 * 1000)) / 1e9", dEp: "-2 * dEk" },
          figure: figs[4],
          text: X((w) => w("Görev süresi dolmuş, kütlesi m = {m} kg olan bir uydu, yerden h<sub>1</sub> = {h1} km yükseklikteki dairesel yörüngesinden üst atmosferin sürtünmesiyle yavaş yavaş alçalıyor ve yerden h<sub>2</sub> = {h2} km yükseklikteki dairesel yörüngeye iniyor (iniş boyunca yörüngesi hep dairesel kabul edilecektir). (Dünya'nın yarıçapı R = 6400 km, yüzeyindeki çekim ivmesi g = 10 m/s²; GM = g·R² kullanınız.) Aşağıdaki soruları cevaplayınız.",
            "A retired satellite of mass m = {m} kg slowly loses height because of friction with the upper atmosphere, dropping from a circular orbit h<sub>1</sub> = {h1} km above the ground to a circular orbit h<sub>2</sub> = {h2} km above the ground (assume its orbit stays circular throughout). (Earth's radius is R = 6400 km and the gravitational acceleration at its surface is g = 10 m/s²; use GM = g·R².) Answer the questions below.",
            "Ein ausgedienter Satellit der Masse m = {m} kg sinkt durch die Reibung in der oberen Atmosphäre langsam von einer Kreisbahn in h<sub>1</sub> = {h1} km Höhe auf eine Kreisbahn in h<sub>2</sub> = {h2} km Höhe (die Bahn soll dabei stets kreisförmig sein). (Der Erdradius ist R = 6400 km, die Fallbeschleunigung an der Erdoberfläche g = 10 m/s²; verwende GM = g·R².) Beantworte die folgenden Fragen.")),
          parts: [
            P("GJ", "dEk", 2, ["Alçalma sırasında uydunun kinetik enerjisi kaç GJ değişir? (Azalma ise eksi işaretiyle yazınız.)", "By how many GJ does the satellite's kinetic energy change during the descent? (Write a decrease with a minus sign.)", "Um wie viele GJ ändert sich die kinetische Energie des Satelliten beim Absinken? (Eine Abnahme mit Minuszeichen angeben.)"],
              [GMtr + "Yörünge yarıçapları r<sub>1</sub> = {r1} km, r<sub>2</sub> = {r2} km. E<sub>k</sub> = GMm/(2r) ⇒ ΔE<sub>k</sub> = (GMm/2)·(1/r<sub>2</sub> − 1/r<sub>1</sub>) = (4,096·10¹⁴ · {m} / 2) · (1/{r2}·10³ − 1/{r1}·10³) ≈ {dEk:2} GJ. Sürtünmeye rağmen uydu hızlanır.",
                GMen + "Orbital radii r<sub>1</sub> = {r1} km, r<sub>2</sub> = {r2} km. E<sub>k</sub> = GMm/(2r) ⇒ ΔE<sub>k</sub> = (GMm/2)·(1/r<sub>2</sub> − 1/r<sub>1</sub>) = (4.096·10¹⁴ · {m} / 2) · (1/{r2}·10³ − 1/{r1}·10³) ≈ {dEk:2} GJ. Despite the friction the satellite speeds up.",
                GMtr + "Bahnradien r<sub>1</sub> = {r1} km, r<sub>2</sub> = {r2} km. E<sub>k</sub> = GMm/(2r) ⇒ ΔE<sub>k</sub> = (GMm/2)·(1/r<sub>2</sub> − 1/r<sub>1</sub>) = (4,096·10¹⁴ · {m} / 2) · (1/{r2}·10³ − 1/{r1}·10³) ≈ {dEk:2} GJ. Trotz der Reibung wird der Satellit schneller."]),
            P("GJ", "dEp", 2, ["Alçalma sırasında uydunun potansiyel enerjisi kaç GJ değişir? (Azalma ise eksi işaretiyle yazınız.)", "By how many GJ does the satellite's potential energy change during the descent? (Write a decrease with a minus sign.)", "Um wie viele GJ ändert sich die potentielle Energie des Satelliten beim Absinken? (Eine Abnahme mit Minuszeichen angeben.)"],
              ["E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> ⇒ ΔE<sub>p</sub> = −2·ΔE<sub>k</sub> = −2 · {dEk:2} = {dEp:2} GJ. Potansiyel enerjideki azalmanın yarısı kinetik enerjiye, kalan {dEk:2} GJ'lük kısmı sürtünmeyle ısıya dönüşür (ΔE = ΔE<sub>k</sub> + ΔE<sub>p</sub> = {=dEk+dEp:2} GJ).",
                "E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> ⇒ ΔE<sub>p</sub> = −2·ΔE<sub>k</sub> = −2 · {dEk:2} = {dEp:2} GJ. Half of the loss of potential energy goes into kinetic energy; the other {dEk:2} GJ is turned into heat by friction (ΔE = ΔE<sub>k</sub> + ΔE<sub>p</sub> = {=dEk+dEp:2} GJ).",
                "E<sub>p</sub> = −GMm/r = −2·E<sub>k</sub> ⇒ ΔE<sub>p</sub> = −2·ΔE<sub>k</sub> = −2 · {dEk:2} = {dEp:2} GJ. Die Hälfte der Abnahme der potentiellen Energie wird zu kinetischer Energie, die übrigen {dEk:2} GJ werden durch Reibung zu Wärme (ΔE = ΔE<sub>k</sub> + ΔE<sub>p</sub> = {=dEk+dEp:2} GJ)."]),
          ],
        },
        { // k5: Ay'ın yüzeyinden yörüngeye — yörüngedeki toplam enerji ve yüzeyden yörüngeye çıkarmak için gereken enerji
          vars: { m: { values: [300, 500, 800] }, h: { values: [170, 340, 850, 1700] }, a: "1 + h / 1700", E: "-1.6 * 1.7e6 * m / (2 * a) / 1e6", W: "1.6 * 1.7e6 * m / 1e6 + E" },
          figure: figs[5],
          text: X((w) => w("Kütlesi m = {m} kg olan bir keşif sondası, Ay'ın yüzeyinden kalkarak yüzeyden h = {h} km yükseklikteki dairesel bir yörüngeye yerleştiriliyor. (Ay'ın yarıçapı R<sub>Ay</sub> = 1700 km, yüzeyindeki çekim ivmesi g<sub>Ay</sub> = 1,6 m/s²; GM<sub>Ay</sub> = g<sub>Ay</sub>·R<sub>Ay</sub>² kullanınız. Ay'ın dönmesini ihmal ediniz; Ay'ın atmosferi yoktur.) Aşağıdaki soruları cevaplayınız.",
            "A probe of mass m = {m} kg lifts off from the surface of the Moon and is placed on a circular orbit h = {h} km above the surface. (The Moon's radius is R<sub>Moon</sub> = 1700 km and the gravitational acceleration at its surface is g<sub>Moon</sub> = 1.6 m/s²; use GM<sub>Moon</sub> = g<sub>Moon</sub>·R<sub>Moon</sub>². Neglect the Moon's rotation; the Moon has no atmosphere.) Answer the questions below.",
            "Eine Sonde der Masse m = {m} kg startet von der Mondoberfläche und wird auf eine Kreisbahn in h = {h} km Höhe über der Oberfläche gebracht. (Der Mondradius ist R<sub>Mond</sub> = 1700 km, die Fallbeschleunigung an der Mondoberfläche g<sub>Mond</sub> = 1,6 m/s²; verwende GM<sub>Mond</sub> = g<sub>Mond</sub>·R<sub>Mond</sub>². Vernachlässige die Drehung des Mondes; der Mond hat keine Atmosphäre.) Beantworte die folgenden Fragen.")),
          parts: [
            P("MJ", "E", 1, ["Sondanın yörüngedeki toplam mekanik enerjisi kaç MJ'dir?", "What is the total mechanical energy of the probe in orbit, in MJ?", "Wie groß ist die mechanische Gesamtenergie der Sonde auf der Umlaufbahn in MJ?"],
              ["Yörünge yarıçapı r = R<sub>Ay</sub> + h = {=1700+h} km = {a:1}·R<sub>Ay</sub>. GM<sub>Ay</sub>·m/R<sub>Ay</sub> = g<sub>Ay</sub>·R<sub>Ay</sub>·m = 1,6 · 1,7·10⁶ · {m} = {=2.72*m:1} MJ. E = −GM<sub>Ay</sub>·m/(2r) = −{=2.72*m:1} / (2 · {a:1}) = {E:1} MJ.",
                "Orbital radius r = R<sub>Moon</sub> + h = {=1700+h} km = {a:1}·R<sub>Moon</sub>. GM<sub>Moon</sub>·m/R<sub>Moon</sub> = g<sub>Moon</sub>·R<sub>Moon</sub>·m = 1.6 · 1.7·10⁶ · {m} = {=2.72*m:1} MJ. E = −GM<sub>Moon</sub>·m/(2r) = −{=2.72*m:1} / (2 · {a:1}) = {E:1} MJ.",
                "Bahnradius r = R<sub>Mond</sub> + h = {=1700+h} km = {a:1}·R<sub>Mond</sub>. GM<sub>Mond</sub>·m/R<sub>Mond</sub> = g<sub>Mond</sub>·R<sub>Mond</sub>·m = 1,6 · 1,7·10⁶ · {m} = {=2.72*m:1} MJ. E = −GM<sub>Mond</sub>·m/(2r) = −{=2.72*m:1} / (2 · {a:1}) = {E:1} MJ."]),
            P("MJ", "W", 1, ["Sondayı yüzeyden bu yörüngeye yerleştirmek için gereken en az enerji kaç MJ'dir?", "What is the minimum energy needed to take the probe from the surface into this orbit, in MJ?", "Welche Energie ist mindestens nötig, um die Sonde von der Oberfläche auf diese Bahn zu bringen, in MJ?"],
              ["Yüzeyde duran sondanın enerjisi yalnız potansiyeldir: E<sub>0</sub> = −GM<sub>Ay</sub>·m/R<sub>Ay</sub> = −{=2.72*m:1} MJ. Gereken enerji: W = E − E<sub>0</sub> = {E:1} − (−{=2.72*m:1}) = {W:1} MJ.",
                "At rest on the surface the probe has only potential energy: E<sub>0</sub> = −GM<sub>Moon</sub>·m/R<sub>Moon</sub> = −{=2.72*m:1} MJ. Energy needed: W = E − E<sub>0</sub> = {E:1} − (−{=2.72*m:1}) = {W:1} MJ.",
                "Ruhend auf der Oberfläche hat die Sonde nur potentielle Energie: E<sub>0</sub> = −GM<sub>Mond</sub>·m/R<sub>Mond</sub> = −{=2.72*m:1} MJ. Nötige Energie: W = E − E<sub>0</sub> = {E:1} − (−{=2.72*m:1}) = {W:1} MJ."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-denge-noktasi-acik: iki kütle arasında net çekim kuvvetinin sıfır olduğu nokta — x/(d − x) = √(M₁/M₂) ----------
  { // aile kutlecekim-denge-noktasi
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // K45_nokta: iki cisim arasında sıfır noktası (çarpı işareti + ad)
    const K45_nokta = (f, x, y, ad) => f.line(x - 5, y - 5, x + 5, y + 5, "ln thick") + f.line(x - 5, y + 5, x + 5, y - 5, "ln thick") + (ad ? f.text(x, y - 16, ad, { cls: "b", halo: true }) : "");
    const figs = {
      1: (v, f) => { // Dünya–Ay: aradaki noktada uzay aracı
        const s = f.svg(340, 170), y = 66, xD = 40, xA = 316, xN = xD + 0.9 * (xA - xD);
        s.add(f.gezegen(xD, y, 26, ""), f.path(`M ${xD - 18} ${y - 8} Q ${xD} ${y - 16} ${xD + 18} ${y - 8}`, "thin"), f.text(xD + 32, y - 22, FC(f, "Dünya", "Earth", "Erde"), { a: "start", cls: "b", halo: true }),
          f.gezegen(xA, y, 7, ""), f.text(xA, y - 22, FC(f, "Ay", "Moon", "Mond"), { cls: "b", halo: true }), f.line(xD + 26, y, xA - 7, y, "dash"),
          f.uydu(xN, y, "", {}), f.text(xN - 12, y - 22, "m = " + f.n(v.m) + " kg", { a: "end", size: 12, halo: true }),
          f.dimH(xD, xN, 104, "x = ?", true, true), f.dimH(xD, xA, 140, "d = " + f.n(v.d) + " km", true, true),
          f.text(334, 14, FC(f, "ölçeksiz", "not to scale", "nicht maßstäblich"), { a: "end", size: 12, cls: "mut", halo: true }));
        return s;
      },
      2: (v, f) => { // ikili yıldız: önce ve sonra (kütle aktarımı)
        const s = f.svg(340, 220), x1 = 50, x2 = 290, rr = (q) => 8 + 4 * Math.sqrt(q), rA = rr(v.k), rB = rr(1), mB2 = (v.k + 1) / (v.j + 1), rA2 = rr(v.j * mB2), rB2 = rr(mB2);
        const xa = x1 + (x2 - x1) * v.x1 / v.d, xb = x1 + (x2 - x1) * v.x2 / v.d;
        s.add(f.text(8, 14, FC(f, "Önce: M_A = " + f.n(v.k) + " M_B", "Before: M_A = " + f.n(v.k) + " M_B", "Vorher: M_A = " + f.n(v.k) + " M_B"), { a: "start", cls: "b", halo: true }),
          f.gezegen(x1, 56, rA, "A", { yildiz: true }), f.gezegen(x2, 56, rB, "B", { yildiz: true }), f.line(x1 + rA + 10, 56, x2 - rB - 10, 56, "dash"), K45_nokta(f, xa, 56, "N_1"),
          f.dimH(x1, x2, 92, "d = " + f.n(v.d) + " au", true, true), f.dashed(6, 116, 334, 116),
          f.text(8, 132, FC(f, "Sonra: M_A' = " + f.n(v.j) + " M_B'", "After: M_A' = " + f.n(v.j) + " M_B'", "Nachher: M_A' = " + f.n(v.j) + " M_B'"), { a: "start", cls: "b", halo: true }),
          f.gezegen(x1, 176, rA2, "A", { yildiz: true }), f.gezegen(x2, 176, rB2, "B", { yildiz: true }),
          f.line(x1 + rA2 + 10, 176, x2 - rB2 - 10, 176, "dash"), K45_nokta(f, xb, 176, "N_2"));
        return s;
      },
      3: (v, f) => { // laboratuvar: iki kurşun küre ve test kütlesi (yandan)
        const s = f.svg(340, 190), x1 = 60, x2 = 280, y = 90, r1 = 12 + 0.12 * v.m1, r2 = 8 + 0.3 * v.m2, xm = (x1 + x2) / 2;
        s.add(f.rect(10, y + 40, 320, 8, "obj"), f.line(x1, y + r1, x1, y + 40, "ln thick"), f.line(x2, y + r2, x2, y + 40, "ln thick"),
          f.circle(x1, y, r1, "obj"), f.text(x1, y, "m_1", { cls: "b", halo: true }), f.circle(x2, y, r2, "obj"), f.text(x2, y, "m_2", { cls: "b", halo: true }),
          f.line(xm, 18, xm, y - 6, "thin"), f.circle(xm, y, 6, "thead"), f.circle(xm, y, 6, "ln"), f.text(xm + 10, y - 18, "m_0", { a: "start", cls: "b", halo: true }),
          f.dimH(x1, x2, 166, "d = " + f.n(v.d) + " cm", true, true),
          f.text(8, 14, "m_1 = " + f.n(v.m1) + " kg", { a: "start", size: 12, halo: true }), f.text(332, 14, "m_2 = " + f.n(v.m2) + " kg", { a: "end", size: 12, halo: true }),
          f.text(xm, 14, "m_0 = " + f.n(v.m0) + " kg", { size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // ters: gezegen X ve uydusu Y; sonda sıfır noktasında, uzaklıklar ölçülmüş
        const s = f.svg(340, 180), y = 70, xX = 40, xY = 316, xN = xX + (xY - xX) * v.q / (v.q + 1), RX = 12 + 2 * v.n, RY = 12;
        s.add(f.gezegen(xX, y, RX, "X"), f.gezegen(xY, y, RY, "Y"), f.line(xX + RX, y, xY - RY, y, "dash"), f.uydu(xN, y, "", {}),
          f.text(xN, y - 20, FC(f, "sonda", "probe", "Sonde"), { size: 12, halo: true }),
          f.dimH(xX, xN, y + 44, "d_1 = " + f.n(v.d1) + " km", true, true), f.dimH(xN, xY, y + 78, "", true, true),
          f.text(334, y + 92, "d_2 = " + f.n(v.d2) + " km", { a: "end", cls: "mut", halo: true }),
          f.text(xX, 14, "R_X = " + f.n(v.n) + " R_Y", { a: "start", size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // Güneş–Dünya hattı: Güneş solda (yay), nokta Dünya'ya çok yakın
        const s = f.svg(340, 170), y = 76, xE = 300, xN = 252;
        s.add(f.path(`M 0 ${y - 70} A 90 90 0 0 1 0 ${y + 70}`, "obj"), f.text(20, y, FC(f, "Güneş", "Sun", "Sonne"), { a: "start", cls: "b", halo: true }),
          f.gezegen(xE, y, 8, ""), f.text(xE, y + 26, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true }), f.line(66, y, xE - 8, y, "dash"),
          K45_nokta(f, xN, y, "N"), f.path(`M 150 ${y - 6} l 8 6 l -8 6 M 162 ${y - 6} l 8 6 l -8 6`, "thin"),
          f.dimH(4, xE, 140, FC(f, "d = " + f.n(v.d) + " milyon km", "d = " + f.n(v.d) + " million km", "d = " + f.n(v.d) + " Mio. km"), true, true),
          f.dimH(xN, xE, y - 30, "x = ?", false, true), f.text(332, 14, FC(f, "ölçeksiz", "not to scale", "nicht maßstäblich"), { a: "end", size: 12, cls: "mut", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-denge-noktasi-acik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
      aile: "kutlecekim-denge-noktasi",
      type: "yazili",
      parts: [
        P("km", "x", 0, ["Uzay aracının bulunduğu noktanın Dünya'nın merkezine uzaklığı (x) kaç km'dir?", "How far from the centre of the Earth is the point where the spacecraft is (x), in km?", "Wie weit ist der Punkt, an dem sich das Raumschiff befindet, vom Erdmittelpunkt entfernt (x), in km?"],
          ["Net kuvvet sıfır: G·M<sub>D</sub>·m/x² = G·M<sub>Ay</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>D</sub>/M<sub>Ay</sub>) = √81 = 9 ⇒ x = 9d/10 = 0,9 · {d} = {x:0} km.",
            "Zero net force: G·M<sub>E</sub>·m/x² = G·M<sub>Moon</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>E</sub>/M<sub>Moon</sub>) = √81 = 9 ⇒ x = 9d/10 = 0.9 · {d} = {x:0} km.",
            "Nettokraft null: G·M<sub>E</sub>·m/x² = G·M<sub>Mond</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>E</sub>/M<sub>Mond</sub>) = √81 = 9 ⇒ x = 9d/10 = 0,9 · {d} = {x:0} km."]),
        P("N", "F", 2, ["Bu noktada Dünya'nın uzay aracına uyguladığı çekim kuvveti kaç N'dur?", "At this point, what gravitational force does the Earth exert on the spacecraft, in N?", "Welche Gravitationskraft übt die Erde an diesem Punkt auf das Raumschiff aus, in N?"],
          ["GM<sub>D</sub> = g·R² olduğundan F = G·M<sub>D</sub>·m/x² = m·g·(R/x)² = {m} · 10 · (6400 / {x:0})² = {F:2} N. Ay da araca aynı büyüklükte, ters yönde kuvvet uygular.",
            "Since GM<sub>E</sub> = g·R², F = G·M<sub>E</sub>·m/x² = m·g·(R/x)² = {m} · 10 · (6400 / {x:0})² = {F:2} N. The Moon pulls the spacecraft with a force of the same size in the opposite direction.",
            "Wegen GM<sub>E</sub> = g·R² gilt F = G·M<sub>E</sub>·m/x² = m·g·(R/x)² = {m} · 10 · (6400 / {x:0})² = {F:2} N. Der Mond zieht das Raumschiff mit gleich großer Kraft in die Gegenrichtung."]),
      ],
      scenarios: [
        { // k1: Dünya–Ay (yer berisi/ortalama/yer ötesi uzaklık) — nokta ve oradaki çekim kuvveti
          vars: { d: { values: [363000, 384000, 405000] }, m: { values: [500, 1000, 2000] }, x: "0.9 * d", F: "m * 10 * (6400 / x) * (6400 / x)" },
          figure: figs[1],
          text: X((w) => w("Ay ile Dünya'nın merkezleri arasındaki uzaklık d = {d} km iken, kütlesi m = {m} kg olan bir uzay aracı iki cismin merkezlerini birleştiren doğru üzerinde, Dünya'nın ve Ay'ın çekim kuvvetlerinin bileşkesinin sıfır olduğu noktadan geçiyor. Dünya'nın kütlesi Ay'ın kütlesinin 81 katıdır. (Dünya'nın yarıçapı R = 6400 km, yüzeyindeki çekim ivmesi g = 10 m/s²; başka gök cisimlerinin etkisini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "When the distance between the centres of the Earth and the Moon is d = {d} km, a spacecraft of mass m = {m} kg on the line joining the two centres passes the point where the resultant of the Earth's and the Moon's gravitational forces is zero. The Earth's mass is 81 times the Moon's mass. (Earth's radius is R = 6400 km and the gravitational acceleration at its surface is g = 10 m/s²; neglect all other bodies.) Answer the questions below.",
            "Wenn der Abstand der Mittelpunkte von Erde und Mond d = {d} km beträgt, passiert ein Raumschiff der Masse m = {m} kg auf der Verbindungslinie der beiden Mittelpunkte den Punkt, an dem die resultierende Gravitationskraft von Erde und Mond null ist. Die Erdmasse ist das 81-Fache der Mondmasse. (Der Erdradius ist R = 6400 km, die Fallbeschleunigung an der Erdoberfläche g = 10 m/s²; andere Himmelskörper vernachlässigen.) Beantworte die folgenden Fragen.")),
        },
        { // k2: durum değişimi — ikili yıldızda kütle aktarımı: önce ve sonra sıfır noktasının A'ya uzaklığı
          vars: { k: { values: [4, 9, 16] }, j: { values: [1, 2.25] }, d: { values: [2, 3, 4, 5] }, x1: "d * sqrt(k) / (1 + sqrt(k))", x2: "d * sqrt(j) / (1 + sqrt(j))" },
          figure: figs[2],
          text: X((w) => w("Bir ikili yıldız sisteminde A yıldızının kütlesi B yıldızının kütlesinin {k} katıdır ve yıldızların merkezleri arasındaki uzaklık d = {d} au'dur (au: astronomik birim). Zamanla A yıldızı B'ye madde aktarıyor; toplam kütle ve aradaki uzaklık değişmeden A'nın kütlesi B'ninkinin {j} katına iniyor. (Yıldızları noktasal kütle sayınız; başka cisimlerin etkisini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "In a binary star system the mass of star A is {k} times the mass of star B, and the distance between their centres is d = {d} au (au: astronomical unit). Over time star A transfers matter to B; with the total mass and the separation unchanged, A's mass drops to {j} times B's mass. (Treat the stars as point masses; neglect all other bodies.) Answer the questions below.",
            "In einem Doppelsternsystem ist die Masse des Sterns A das {k}-Fache der Masse des Sterns B, und der Abstand ihrer Mittelpunkte beträgt d = {d} au (au: astronomische Einheit). Mit der Zeit gibt A Materie an B ab; bei gleicher Gesamtmasse und gleichem Abstand sinkt die Masse von A auf das {j}-Fache der Masse von B. (Sterne als Punktmassen betrachten; andere Körper vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("au", "x1", 2, ["Aktarımdan önce, iki yıldızın çekim kuvvetlerinin bileşkesinin sıfır olduğu N<sub>1</sub> noktası A'nın merkezinden kaç au uzaktadır?", "Before the transfer, how far from the centre of A is the point N<sub>1</sub> where the resultant gravitational force of the two stars is zero, in au?", "Wie weit ist vor dem Massentransfer der Punkt N<sub>1</sub>, an dem die resultierende Gravitationskraft beider Sterne null ist, vom Mittelpunkt von A entfernt, in au?"],
              ["G·M<sub>A</sub>·m/x² = G·M<sub>B</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>A</sub>/M<sub>B</sub>) = √{k} = {=sqrt(k)} ⇒ x<sub>1</sub> = d·√{k} / (1 + √{k}) = {d} · {=sqrt(k)} / {=1+sqrt(k)} = {x1:2} au. Nokta küçük kütleli B'ye daha yakındır.",
                "G·M<sub>A</sub>·m/x² = G·M<sub>B</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>A</sub>/M<sub>B</sub>) = √{k} = {=sqrt(k)} ⇒ x<sub>1</sub> = d·√{k} / (1 + √{k}) = {d} · {=sqrt(k)} / {=1+sqrt(k)} = {x1:2} au. The point lies closer to the less massive star B.",
                "G·M<sub>A</sub>·m/x² = G·M<sub>B</sub>·m/(d − x)² ⇒ x/(d − x) = √(M<sub>A</sub>/M<sub>B</sub>) = √{k} = {=sqrt(k)} ⇒ x<sub>1</sub> = d·√{k} / (1 + √{k}) = {d} · {=sqrt(k)} / {=1+sqrt(k)} = {x1:2} au. Der Punkt liegt näher am masseärmeren Stern B."]),
            P("au", "x2", 2, ["Aktarımdan sonra yeni sıfır noktası N<sub>2</sub>, A'nın merkezinden kaç au uzaktadır?", "After the transfer, how far from the centre of A is the new zero point N<sub>2</sub>, in au?", "Wie weit ist nach dem Transfer der neue Nullpunkt N<sub>2</sub> vom Mittelpunkt von A entfernt, in au?"],
              ["Yeni oran √(M<sub>A</sub>'/M<sub>B</sub>') = √{j} = {=sqrt(j)} ⇒ x<sub>2</sub> = {d} · {=sqrt(j)} / {=1+sqrt(j)} = {x2:2} au. Nokta A'ya {=x1-x2:2} au yaklaşmıştır.",
                "New ratio √(M<sub>A</sub>'/M<sub>B</sub>') = √{j} = {=sqrt(j)} ⇒ x<sub>2</sub> = {d} · {=sqrt(j)} / {=1+sqrt(j)} = {x2:2} au. The point has moved {=x1-x2:2} au closer to A.",
                "Neues Verhältnis √(M<sub>A</sub>'/M<sub>B</sub>') = √{j} = {=sqrt(j)} ⇒ x<sub>2</sub> = {d} · {=sqrt(j)} / {=1+sqrt(j)} = {x2:2} au. Der Punkt ist um {=x1-x2:2} au näher an A gerückt."]),
          ],
        },
        { // k3: laboratuvar — iki kurşun küre: sıfır noktası (cm) ve ortadaki test kütlesine net kuvvet (nN)
          vars: { m1: { values: [80, 100, 160] }, m2: { values: [10, 20, 25, 40] }, d: { values: [40, 50, 60] }, m0: { values: [0.5, 1] },
            x: "d * sqrt(m1) / (sqrt(m1) + sqrt(m2))", F: "6.67e-11 * m0 * (m1 - m2) / ((d / 200) * (d / 200)) * 1e9" },
          figure: figs[3],
          text: X((w) => w("Bir laboratuvarda kütleleri m<sub>1</sub> = {m1} kg ve m<sub>2</sub> = {m2} kg olan iki kurşun küre, merkezleri arasındaki uzaklık d = {d} cm olacak biçimde yerleştirilmiştir. Kürelerin merkezlerini birleştiren doğru üzerinde, ince bir iple asılı m<sub>0</sub> = {m0} kg kütleli küçük bir test küresi hareket ettirilebiliyor. (G = 6,67·10⁻¹¹ N·m²/kg²; Dünya'nın çekimi ve ipin kuvveti düşey doğrultudadır, yatay kuvvetleri etkilemez.) Aşağıdaki soruları cevaplayınız.",
            "In a laboratory two lead spheres of masses m<sub>1</sub> = {m1} kg and m<sub>2</sub> = {m2} kg are set up with their centres d = {d} cm apart. A small test sphere of mass m<sub>0</sub> = {m0} kg hanging from a thin thread can be moved along the line joining the centres. (G = 6.67·10⁻¹¹ N·m²/kg²; Earth's gravity and the thread act only vertically and do not affect the horizontal forces.) Answer the questions below.",
            "In einem Labor sind zwei Bleikugeln der Massen m<sub>1</sub> = {m1} kg und m<sub>2</sub> = {m2} kg so aufgestellt, dass ihre Mittelpunkte d = {d} cm voneinander entfernt sind. Eine kleine Testkugel der Masse m<sub>0</sub> = {m0} kg hängt an einem dünnen Faden und kann längs der Verbindungslinie der Mittelpunkte verschoben werden. (G = 6,67·10⁻¹¹ N·m²/kg²; Erdanziehung und Faden wirken nur senkrecht und beeinflussen die waagerechten Kräfte nicht.) Beantworte die folgenden Fragen.")),
          parts: [
            P("cm", "x", 1, ["Test küresine etki eden yatay çekim kuvvetlerinin bileşkesinin sıfır olduğu nokta m<sub>1</sub>'in merkezinden kaç cm uzaktadır?", "How far from the centre of m<sub>1</sub> is the point where the resultant horizontal gravitational force on the test sphere is zero, in cm?", "Wie weit vom Mittelpunkt von m<sub>1</sub> entfernt ist der Punkt, an dem die resultierende waagerechte Gravitationskraft auf die Testkugel null ist, in cm?"],
              ["G·m<sub>1</sub>·m<sub>0</sub>/x² = G·m<sub>2</sub>·m<sub>0</sub>/(d − x)² ⇒ x/(d − x) = √(m<sub>1</sub>/m<sub>2</sub>) = √({m1}/{m2}) = {=sqrt(m1/m2):3} ⇒ x = d · √m<sub>1</sub> / (√m<sub>1</sub> + √m<sub>2</sub>) = {d} · {=sqrt(m1):3} / ({=sqrt(m1):3} + {=sqrt(m2):3}) = {x:1} cm.",
                "G·m<sub>1</sub>·m<sub>0</sub>/x² = G·m<sub>2</sub>·m<sub>0</sub>/(d − x)² ⇒ x/(d − x) = √(m<sub>1</sub>/m<sub>2</sub>) = √({m1}/{m2}) = {=sqrt(m1/m2):3} ⇒ x = d · √m<sub>1</sub> / (√m<sub>1</sub> + √m<sub>2</sub>) = {d} · {=sqrt(m1):3} / ({=sqrt(m1):3} + {=sqrt(m2):3}) = {x:1} cm.",
                "G·m<sub>1</sub>·m<sub>0</sub>/x² = G·m<sub>2</sub>·m<sub>0</sub>/(d − x)² ⇒ x/(d − x) = √(m<sub>1</sub>/m<sub>2</sub>) = √({m1}/{m2}) = {=sqrt(m1/m2):3} ⇒ x = d · √m<sub>1</sub> / (√m<sub>1</sub> + √m<sub>2</sub>) = {d} · {=sqrt(m1):3} / ({=sqrt(m1):3} + {=sqrt(m2):3}) = {x:1} cm."]),
            P("nN", "F", 1, ["Test küresi iki kürenin tam ortasına getirilirse ona etki eden net yatay çekim kuvveti kaç nN olur? (1 nN = 10⁻⁹ N)", "If the test sphere is placed exactly midway between the two spheres, what is the net horizontal gravitational force on it, in nN? (1 nN = 10⁻⁹ N)", "Wie groß ist die resultierende waagerechte Gravitationskraft auf die Testkugel, wenn sie genau in die Mitte zwischen die beiden Kugeln gebracht wird, in nN? (1 nN = 10⁻⁹ N)"],
              ["Ortada iki küreye uzaklık r = d/2 = {=d/200} m. Kuvvetler zıt yönlü: F<sub>net</sub> = G·m<sub>0</sub>·(m<sub>1</sub> − m<sub>2</sub>)/r² = 6,67·10⁻¹¹ · {m0} · ({m1} − {m2}) / {=d/200}² = {=F/1e9:4} N ≈ {F:1} nN (m<sub>1</sub>'e doğru).",
                "At the midpoint the distance to each sphere is r = d/2 = {=d/200} m. The forces are opposite: F<sub>net</sub> = G·m<sub>0</sub>·(m<sub>1</sub> − m<sub>2</sub>)/r² = 6.67·10⁻¹¹ · {m0} · ({m1} − {m2}) / {=d/200}² = {=F/1e9:4} N ≈ {F:1} nN (toward m<sub>1</sub>).",
                "In der Mitte ist der Abstand zu jeder Kugel r = d/2 = {=d/200} m. Die Kräfte sind entgegengesetzt: F<sub>net</sub> = G·m<sub>0</sub>·(m<sub>1</sub> − m<sub>2</sub>)/r² = 6,67·10⁻¹¹ · {m0} · ({m1} − {m2}) / {=d/200}² = {=F/1e9:4} N ≈ {F:1} nN (in Richtung m<sub>1</sub>)."]),
          ],
        },
        { // k4: ters — sondanın durduğu sıfır noktasından kütle oranı, sonra yüzey çekim ivmeleri oranı
          vars: { q: { values: [3, 4, 5, 6, 8] }, d2: { values: [20000, 25000, 40000] }, n: { values: [2, 3, 4] }, d1: "q * d2", Mr: "q * q", gr: "q * q / (n * n)" },
          figure: figs[4],
          text: X((w) => w("Uzak bir X gezegeni ile onun Y uydusunun merkezlerini birleştiren doğru üzerinde duran bir sondaya etki eden çekim kuvvetlerinin bileşkesi sıfırdır. Sonda X'in merkezinden d<sub>1</sub> = {d1} km, Y'nin merkezinden d<sub>2</sub> = {d2} km uzaktadır. X gezegeninin yarıçapı, Y uydusunun yarıçapının {n} katıdır. (Başka cisimlerin etkisini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "A probe on the line joining the centres of a distant planet X and its moon Y feels zero resultant gravitational force. The probe is d<sub>1</sub> = {d1} km from the centre of X and d<sub>2</sub> = {d2} km from the centre of Y. The radius of planet X is {n} times the radius of moon Y. (Neglect all other bodies.) Answer the questions below.",
            "Auf eine Sonde auf der Verbindungslinie der Mittelpunkte eines fernen Planeten X und seines Mondes Y wirkt die resultierende Gravitationskraft null. Die Sonde ist d<sub>1</sub> = {d1} km vom Mittelpunkt von X und d<sub>2</sub> = {d2} km vom Mittelpunkt von Y entfernt. Der Radius des Planeten X ist das {n}-Fache des Radius des Mondes Y. (Andere Körper vernachlässigen.) Beantworte die folgenden Fragen.")),
          parts: [
            P("", "Mr", 0, ["X'in kütlesi Y'nin kütlesinin kaç katıdır?", "How many times the mass of Y is the mass of X?", "Das Wievielfache der Masse von Y beträgt die Masse von X?"],
              ["G·M<sub>X</sub>·m/d<sub>1</sub>² = G·M<sub>Y</sub>·m/d<sub>2</sub>² ⇒ M<sub>X</sub>/M<sub>Y</sub> = (d<sub>1</sub>/d<sub>2</sub>)² = ({d1} / {d2})² = {q}² = {Mr}.",
                "G·M<sub>X</sub>·m/d<sub>1</sub>² = G·M<sub>Y</sub>·m/d<sub>2</sub>² ⇒ M<sub>X</sub>/M<sub>Y</sub> = (d<sub>1</sub>/d<sub>2</sub>)² = ({d1} / {d2})² = {q}² = {Mr}.",
                "G·M<sub>X</sub>·m/d<sub>1</sub>² = G·M<sub>Y</sub>·m/d<sub>2</sub>² ⇒ M<sub>X</sub>/M<sub>Y</sub> = (d<sub>1</sub>/d<sub>2</sub>)² = ({d1} / {d2})² = {q}² = {Mr}."]),
            P("", "gr", 2, ["X'in yüzeyindeki çekim ivmesi, Y'nin yüzeyindekinin kaç katıdır?", "How many times the gravitational acceleration at the surface of Y is that at the surface of X?", "Das Wievielfache der Fallbeschleunigung an der Oberfläche von Y beträgt die an der Oberfläche von X?"],
              ["g = G·M/R² ⇒ g<sub>X</sub>/g<sub>Y</sub> = (M<sub>X</sub>/M<sub>Y</sub>) · (R<sub>Y</sub>/R<sub>X</sub>)² = {Mr} / {n}² = {gr:2}.",
                "g = G·M/R² ⇒ g<sub>X</sub>/g<sub>Y</sub> = (M<sub>X</sub>/M<sub>Y</sub>) · (R<sub>Y</sub>/R<sub>X</sub>)² = {Mr} / {n}² = {gr:2}.",
                "g = G·M/R² ⇒ g<sub>X</sub>/g<sub>Y</sub> = (M<sub>X</sub>/M<sub>Y</sub>) · (R<sub>Y</sub>/R<sub>X</sub>)² = {Mr} / {n}² = {gr:2}."]),
          ],
        },
        { // k5: Güneş–Dünya hattı — nokta Dünya'ya çok yakın; oradaki çekim ivmesi (mm/s²)
          vars: { d: { values: [147, 150, 152] }, x: "d * 1e6 / (1 + sqrt(333000))", a: "10 * (6400 / x) * (6400 / x) * 1000" },
          figure: figs[5],
          text: X((w) => w("Güneş'in kütlesi Dünya'nın kütlesinin 333 000 katıdır. Güneş ile Dünya'nın merkezleri arasındaki uzaklık d = {d} milyon km iken, iki cismin merkezlerini birleştiren doğru üzerinde Güneş'in ve Dünya'nın çekim kuvvetlerinin bileşkesinin sıfır olduğu bir N noktası vardır. (Dünya'nın yarıçapı R = 6400 km, yüzeyindeki çekim ivmesi g = 10 m/s²; cisimlerin hareketini ve başka gök cisimlerini ihmal ediniz.) Aşağıdaki soruları cevaplayınız.",
            "The Sun's mass is 333 000 times the Earth's mass. When the distance between the centres of the Sun and the Earth is d = {d} million km, there is a point N on the line joining their centres where the resultant of the Sun's and the Earth's gravitational forces is zero. (Earth's radius is R = 6400 km and the gravitational acceleration at its surface is g = 10 m/s²; neglect the motion of the bodies and all other bodies.) Answer the questions below.",
            "Die Masse der Sonne ist das 333 000-Fache der Erdmasse. Wenn der Abstand der Mittelpunkte von Sonne und Erde d = {d} Mio. km beträgt, gibt es auf ihrer Verbindungslinie einen Punkt N, an dem die resultierende Gravitationskraft von Sonne und Erde null ist. (Der Erdradius ist R = 6400 km, die Fallbeschleunigung an der Erdoberfläche g = 10 m/s²; vernachlässige die Bewegung der Körper und alle anderen Himmelskörper.) Beantworte die folgenden Fragen.")),
          parts: [
            P("km", "x", 0, ["N noktası Dünya'nın merkezinden kaç km uzaktadır?", "How far from the centre of the Earth is point N, in km?", "Wie weit ist der Punkt N vom Erdmittelpunkt entfernt, in km?"],
              ["x Dünya'ya uzaklık olsun: G·M<sub>G</sub>·m/(d − x)² = G·M<sub>D</sub>·m/x² ⇒ (d − x)/x = √333 000 ≈ {=sqrt(333000):2} ⇒ x = d / (1 + √333 000) = {d}·10⁶ / {=1+sqrt(333000):2} ≈ {x:0} km.",
                "Let x be the distance from the Earth: G·M<sub>S</sub>·m/(d − x)² = G·M<sub>E</sub>·m/x² ⇒ (d − x)/x = √333 000 ≈ {=sqrt(333000):2} ⇒ x = d / (1 + √333 000) = {d}·10⁶ / {=1+sqrt(333000):2} ≈ {x:0} km.",
                "Sei x der Abstand von der Erde: G·M<sub>S</sub>·m/(d − x)² = G·M<sub>E</sub>·m/x² ⇒ (d − x)/x = √333 000 ≈ {=sqrt(333000):2} ⇒ x = d / (1 + √333 000) = {d}·10⁶ / {=1+sqrt(333000):2} ≈ {x:0} km."]),
            P("mm/s²", "a", 2, ["N noktasında Dünya'nın çekim alanının (çekim ivmesinin) büyüklüğü kaç mm/s²'dir?", "What is the magnitude of the Earth's gravitational field (gravitational acceleration) at point N, in mm/s²?", "Wie groß ist die Feldstärke der Erdanziehung (Gravitationsbeschleunigung) im Punkt N, in mm/s²?"],
              ["GM<sub>D</sub> = g·R² ⇒ g<sub>N</sub> = g·(R/x)² = 10 · (6400 / {x:0})² = {=a/1000:4} m/s² ≈ {a:2} mm/s². Güneş'in bu noktadaki çekim alanı da aynı büyüklükte, ters yöndedir.",
                "GM<sub>E</sub> = g·R² ⇒ g<sub>N</sub> = g·(R/x)² = 10 · (6400 / {x:0})² = {=a/1000:4} m/s² ≈ {a:2} mm/s². The Sun's field at this point has the same size and the opposite direction.",
                "GM<sub>E</sub> = g·R² ⇒ g<sub>N</sub> = g·(R/x)² = 10 · (6400 / {x:0})² = {=a/1000:4} m/s² ≈ {a:2} mm/s². Das Gravitationsfeld der Sonne hat hier denselben Betrag und die Gegenrichtung."]),
          ],
        },
      ],
    });
  }
})();
