// FİZİK · basinc (9. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz9-basinc-yaz-taban-kuvvet-masa: sıvının tabana basıncı ve kuvveti, kabın masaya basıncı ----------
  // Kurgular kap biçimini değiştirir: düz silindir (F = G), dar boyunlu şişe (F > G), genişleyen kova (F < G),
  // iki katmanlı sıvı ve ayaklı akvaryum (temas alanı taban alanından farklı).
  {
    const { X, L3, FC } = QB.ORTAK;
    const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
    const masa = (s, f, x1, x2, y) => s.add(f.rect(x1, y, x2 - x1, 8, "obj", 2), f.rect(x1 + 12, y + 8, 8, 200 - y - 8, "obj"), f.rect(x2 - 20, y + 8, 8, 200 - y - 8, "obj"));
    QB.add({
      id: "fiz9-basinc-yaz-taban-kuvvet-masa", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "basinc-taban-masa", outcome: "FİZ.9.3.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "kPa", answer: "P", decimals: 2,
          text: L3("Kaptaki sıvının kabın tabanına uyguladığı basınç kaç kPa'dır? (g = 10 N/kg; açık hava basıncını hesaba katmayın.)", "What pressure, in kPa, does the liquid in the container exert on the container's base? (g = 10 N/kg; ignore atmospheric pressure.)", "Welchen Druck in kPa übt die Flüssigkeit im Gefäß auf den Gefäßboden aus? (g = 10 N/kg; den Luftdruck nicht berücksichtigen.)") },
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 1,
          text: L3("Sıvının kabın tabanına uyguladığı kuvvet kaç N'dur?", "What force, in N, does the liquid exert on the container's base?", "Welche Kraft in N übt die Flüssigkeit auf den Gefäßboden aus?") },
        { kind: "number", points: 2, unit: "kPa", answer: "Pm", decimals: 2,
          text: L3("Sıvıyla birlikte kabın masaya uyguladığı basınç kaç kPa'dır?", "What pressure, in kPa, does the container with its liquid exert on the table?", "Welchen Druck in kPa übt das Gefäß samt Flüssigkeit auf den Tisch aus?") },
      ],
      scenarios: [
        { // k1 düz silindir sürahi, su: tabandaki kuvvet suyun ağırlığına eşit
          vars: { A: { values: [80, 100, 120, 150] }, h: { values: [15, 20, 24, 25] }, mk: { values: [300, 400, 500] },
            P: "0.1 * h", F: "P * A / 10", m: "A * h", Pm: "(m + mk) / (10 * A)" },
          where: [isI("F", 1), isI("Pm", 2)],
          figure: (v, f) => {
            const s = f.svg(320, 200), x = 115, y = 30, w = 90, hh = 130, lh = hh * v.h / 30;
            s.add(f.kapSivi(x, y, w, hh, lh, { kind: "beher", cls: "liq" }), f.path(`M${x + w} ${y + 22} C${x + w + 30} ${y + 22} ${x + w + 30} ${y + 80} ${x + w} ${y + 80}`, "ln thick"));
            masa(s, f, 50, 270, y + hh);
            s.add(f.dimV(x - 14, y + hh - lh, y + hh, "h = " + f.n(v.h) + " cm", true, true), f.text(160, 18, FC(f, "su", "water", "Wasser") + " (d = 1 g/cm³)", { cls: "mut" }),
              f.text(x + w / 2, y + hh - 12, "A = " + f.n(v.A) + " cm²", { halo: true }));
            return s;
          },
          text: X((w) => w("Masanın üzerinde duran, taban alanı A = {A} cm² olan düz silindir biçimli bir cam sürahiye h = {h} cm yüksekliğinde su konuyor (şekil). Boş sürahinin kütlesi {mk} g'dır; sürahi masaya tüm tabanıyla değiyor.",
            "A straight cylindrical glass jug with base area A = {A} cm² stands on a table and is filled with water to a height h = {h} cm (figure). The empty jug has a mass of {mk} g and touches the table with its whole base.",
            "Ein gerader zylindrischer Glaskrug mit der Grundfläche A = {A} cm² steht auf einem Tisch und ist bis zur Höhe h = {h} cm mit Wasser gefüllt (Abbildung). Der leere Krug hat die Masse {mk} g und berührt den Tisch mit seiner ganzen Grundfläche.")),
          parts: [
            { solution: L3("P = d · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.", "P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.", "p = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.") },
            { solution: L3("F = P · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. (Düz kapta bu, suyun ağırlığına eşittir.)", "F = P · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. (In a straight container this equals the weight of the water.)", "F = p · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. (In einem geraden Gefäß ist das gleich der Gewichtskraft des Wassers.)") },
            { solution: L3("Su: {A} · {h} = {m} g. Toplam ağırlık G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>masa</sub> = G / A = {=(m+mk)/100:2} / {=A/10000:4} = {Pm:2} kPa.", "Water: {A} · {h} = {m} g. Total weight G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>table</sub> = G / A = {=(m+mk)/100:2} / {=A/10000:4} = {Pm:2} kPa.", "Wasser: {A} · {h} = {m} g. Gesamtgewicht G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. p<sub>Tisch</sub> = G / A = {=(m+mk)/100:2} / {=A/10000:4} = {Pm:2} kPa.") },
          ],
        },
        { // k2 dar boyunlu zeytinyağı şişesi: tabandaki kuvvet yağın ağırlığından büyük
          vars: { A1: { values: [50, 60, 80] }, h1: { values: [20, 25] }, A2: { values: [5, 6] }, h2: { values: [5, 8, 10] }, mk: { values: [300, 350, 400] },
            h: "h1 + h2", P: "0.09 * h", F: "P * A1 / 10", m: "0.9 * (A1 * h1 + A2 * h2)", Pm: "(m + mk) / (10 * A1)" },
          where: [isI("F", 1), isI("Pm", 2), isI("m", 0)],
          figure: (v, f) => {
            const s = f.svg(320, 200), cx = 160, yb = 170, k = 4, bw = 84, nw = 22, b1 = v.h1 * k, b2 = v.h2 * k, yt = yb - b1 - b2;
            s.add(f.poly([[cx - bw / 2, yb], [cx + bw / 2, yb], [cx + bw / 2, yb - b1], [cx + nw / 2, yb - b1 - 8], [cx + nw / 2, yt], [cx - nw / 2, yt], [cx - nw / 2, yb - b1 - 8], [cx - bw / 2, yb - b1]], "liq2"),
              f.polyline([[cx - nw / 2, yt - 14], [cx - nw / 2, yb - b1 - 8], [cx - bw / 2, yb - b1], [cx - bw / 2, yb], [cx + bw / 2, yb], [cx + bw / 2, yb - b1], [cx + nw / 2, yb - b1 - 8], [cx + nw / 2, yt - 14]], "ln thick"),
              f.line(cx - nw / 2, yt, cx + nw / 2, yt, "liq-edge"));
            masa(s, f, 50, 270, yb);
            s.add(f.dimV(cx - bw / 2 - 14, yt, yb, "h = " + f.n(v.h) + " cm", true, true), f.text(cx, yb - 14, "A = " + f.n(v.A1) + " cm²", { halo: true }),
              f.text(cx + nw / 2 + 10, yt + 10, FC(f, "yağ", "oil", "Öl") + " (d = 0,9 g/cm³)", { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Masadaki bir cam şişe, taban alanı A = {A1} cm² ve yüksekliği {h1} cm olan silindir biçimli bir gövde ile kesit alanı {A2} cm² olan dar bir boyundan oluşuyor (gövdeyle boyun arasındaki kısa geçiş ihmal ediliyor). Şişeye, özkütlesi 0,9 g/cm³ olan zeytinyağı boyunda {h2} cm yükselecek kadar konuyor; yağın tabandan yüksekliği h = {h} cm'dir (şekil). Boş şişenin kütlesi {mk} g'dır.",
            "A glass bottle on a table consists of a cylindrical body with base area A = {A1} cm² and height {h1} cm and a narrow neck of cross-section {A2} cm² (ignore the short transition between them). Olive oil of density 0.9 g/cm³ is poured in until it rises {h2} cm into the neck; the oil stands h = {h} cm above the base (figure). The empty bottle has a mass of {mk} g.",
            "Eine Glasflasche auf dem Tisch besteht aus einem zylindrischen Körper mit der Grundfläche A = {A1} cm² und der Höhe {h1} cm sowie einem engen Hals mit {A2} cm² Querschnitt (den kurzen Übergang vernachlässigen). Olivenöl der Dichte 0,9 g/cm³ wird eingefüllt, bis es {h2} cm im Hals steht; das Öl steht h = {h} cm über dem Boden (Abbildung). Die leere Flasche hat die Masse {mk} g.")),
          parts: [
            { solution: L3("Basınç yalnız derinliğe bağlıdır: P = d · g · h = 900 · 10 · {=h/100:2} = {=90*h:0} Pa = {P:2} kPa.", "Pressure depends only on depth: P = ρ · g · h = 900 · 10 · {=h/100:2} = {=90*h:0} Pa = {P:2} kPa.", "Der Druck hängt nur von der Tiefe ab: p = ρ · g · h = 900 · 10 · {=h/100:2} = {=90*h:0} Pa = {P:2} kPa.") },
            { solution: L3("F = P · A = {=90*h:0} Pa · {=A1/10000:4} m² = {F:1} N. Bu, yağın ağırlığından ({=m/100:2} N) büyüktür; çünkü kap yukarıda daralıyor.", "F = P · A = {=90*h:0} Pa · {=A1/10000:4} m² = {F:1} N. This is larger than the weight of the oil ({=m/100:2} N) because the container narrows upwards.", "F = p · A = {=90*h:0} Pa · {=A1/10000:4} m² = {F:1} N. Das ist mehr als die Gewichtskraft des Öls ({=m/100:2} N), weil sich das Gefäß nach oben verengt.") },
            { solution: L3("Yağ: 0,9 · ({A1} · {h1} + {A2} · {h2}) = {m} g. Masaya etki eden kuvvet toplam ağırlıktır: G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>masa</sub> = G / A = {=(m+mk)/100:2} / {=A1/10000:4} = {Pm:2} kPa.", "Oil: 0.9 · ({A1} · {h1} + {A2} · {h2}) = {m} g. The table carries the total weight: G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>table</sub> = G / A = {=(m+mk)/100:2} / {=A1/10000:4} = {Pm:2} kPa.", "Öl: 0,9 · ({A1} · {h1} + {A2} · {h2}) = {m} g. Der Tisch trägt die Gesamtgewichtskraft: G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. p<sub>Tisch</sub> = G / A = {=(m+mk)/100:2} / {=A1/10000:4} = {Pm:2} kPa.") },
          ],
        },
        { // k3 yukarı doğru genişleyen kova: tabandaki kuvvet suyun ağırlığından küçük
          vars: { A: { values: [300, 400, 500] }, h: { values: [20, 25, 30] }, ms: { values: [10, 12, 15, 18] }, mk: { values: [0.5, 1] },
            P: "0.1 * h", F: "P * A / 10", Pm: "(ms + mk) * 100 / A" },
          where: ["ms * 1000 > 1.25 * A * h", "ms * 1000 < 1.9 * A * h", isI("F", 1), isI("Pm", 2)],
          figure: (v, f) => {
            const s = f.svg(320, 200), x = 90, y = 40, w = 140, hh = 120, lh = hh * 0.8;
            s.add(f.kapSivi(x, y, w, hh, lh, { kind: "kova", cls: "liq" }), f.path(`M${x + 2} ${y} Q${x + w / 2} ${y - 34} ${x + w - 2} ${y}`, "ln"));
            masa(s, f, 50, 270, y + hh);
            s.add(f.dimV(x - 6, y + hh - lh, y + hh, "h = " + f.n(v.h) + " cm", true, true), f.text(x + w / 2, y + hh - 14, "A = " + f.n(v.A) + " cm²", { halo: true }),
              f.text(x + w / 2, y + hh - lh + 18, FC(f, "su", "water", "Wasser") + ": " + f.n(v.ms) + " kg", { halo: true }));
            return s;
          },
          text: X((w) => w("Yukarıya doğru genişleyen bir plastik kovanın taban alanı A = {A} cm²'dir. Kovada {ms} kg su vardır ve suyun yüksekliği h = {h} cm'dir (şekil). Boş kovanın kütlesi {mk} kg'dır; kova masaya tabanıyla değiyor.",
            "A plastic bucket that widens upwards has a base area A = {A} cm². It holds {ms} kg of water, standing h = {h} cm high (figure). The empty bucket has a mass of {mk} kg and touches the table with its base.",
            "Ein nach oben weiter werdender Kunststoffeimer hat die Grundfläche A = {A} cm². Er enthält {ms} kg Wasser, das h = {h} cm hoch steht (Abbildung). Der leere Eimer hat die Masse {mk} kg und berührt den Tisch mit seinem Boden.")),
          parts: [
            { solution: L3("P = d · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa (kabın biçimi önemli değildir).", "P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa (the shape of the container does not matter).", "p = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa (die Gefäßform spielt keine Rolle).") },
            { solution: L3("F = P · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. Bu, suyun ağırlığından ({=ms*10:0} N) küçüktür; suyun bir kısmını kovanın eğik yan duvarları taşır.", "F = P · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. This is less than the weight of the water ({=ms*10:0} N); the sloping side walls carry part of the water.", "F = p · A = {=100*h:0} Pa · {=A/10000:4} m² = {F:1} N. Das ist weniger als die Gewichtskraft des Wassers ({=ms*10:0} N); die schrägen Seitenwände tragen einen Teil des Wassers.") },
            { solution: L3("G = ({ms} + {mk}) kg · 10 N/kg = {=(ms+mk)*10:0} N. P<sub>masa</sub> = G / A = {=(ms+mk)*10:0} / {=A/10000:4} = {Pm:2} kPa.", "G = ({ms} + {mk}) kg · 10 N/kg = {=(ms+mk)*10:0} N. P<sub>table</sub> = G / A = {=(ms+mk)*10:0} / {=A/10000:4} = {Pm:2} kPa.", "G = ({ms} + {mk}) kg · 10 N/kg = {=(ms+mk)*10:0} N. p<sub>Tisch</sub> = G / A = {=(ms+mk)*10:0} / {=A/10000:4} = {Pm:2} kPa.") },
          ],
        },
        { // k4 silindirde su üstünde yağ katmanı: basınçlar toplanır
          vars: { A: { values: [50, 80, 100] }, hs: { values: [10, 12, 15] }, hy: { values: [5, 8, 10] }, mk: { values: [200, 250, 400] },
            P: "0.1 * hs + 0.08 * hy", F: "P * A / 10", m: "A * (hs + 0.8 * hy)", Pm: "(m + mk) / (10 * A)" },
          where: [isI("F", 1), isI("Pm", 2)],
          figure: (v, f) => {
            const s = f.svg(320, 200), x = 100, y = 30, w = 100, hh = 140, k = 5, ls = v.hs * k, ly = v.hy * k, yb = y + hh;
            s.add(f.kapSivi(x, y, w, hh, ls, { kind: "tup0", cls: "liq", lh2: ly, cls2: "liq2" }));
            masa(s, f, 50, 270, yb);
            s.add(f.dimV(x - 14, yb - ls, yb, f.n(v.hs) + " cm", true, true), f.dimV(x - 14, yb - ls - ly, yb - ls, f.n(v.hy) + " cm", true, true),
              f.text(x + w + 10, yb - ls / 2, FC(f, "su", "water", "Wasser") + " (1 g/cm³)", { a: "start", cls: "mut" }),
              f.text(x + w + 10, yb - ls - ly / 2, FC(f, "yağ", "oil", "Öl") + " (0,8 g/cm³)", { a: "start", cls: "mut" }),
              f.text(x + w / 2, yb - 12, "A = " + f.n(v.A) + " cm²", { halo: true }));
            return s;
          },
          text: X((w) => w("Taban alanı A = {A} cm² olan silindir biçimli bir ölçü kabına önce {hs} cm yüksekliğinde su, sonra suyun üstüne {hy} cm kalınlığında yağ (d = 0,8 g/cm³) konuyor; sıvılar karışmıyor (şekil). Boş kabın kütlesi {mk} g'dır; kap masaya tüm tabanıyla değiyor.",
            "A cylindrical measuring vessel with base area A = {A} cm² is filled first with {hs} cm of water and then with a {hy} cm layer of oil (ρ = 0.8 g/cm³) on top; the liquids do not mix (figure). The empty vessel has a mass of {mk} g and touches the table with its whole base.",
            "Ein zylindrisches Messgefäß mit der Grundfläche A = {A} cm² wird zuerst {hs} cm hoch mit Wasser und dann mit einer {hy} cm dicken Ölschicht (ρ = 0,8 g/cm³) gefüllt; die Flüssigkeiten mischen sich nicht (Abbildung). Das leere Gefäß hat die Masse {mk} g und berührt den Tisch mit seiner ganzen Grundfläche.")),
          parts: [
            { solution: L3("Katmanların basınçları toplanır: P = 800 · 10 · {=hy/100:2} + 1000 · 10 · {=hs/100:2} = {=80*hy:0} + {=100*hs:0} = {=1000*P:0} Pa = {P:2} kPa.", "The layer pressures add: P = 800 · 10 · {=hy/100:2} + 1000 · 10 · {=hs/100:2} = {=80*hy:0} + {=100*hs:0} = {=1000*P:0} Pa = {P:2} kPa.", "Die Drücke der Schichten addieren sich: p = 800 · 10 · {=hy/100:2} + 1000 · 10 · {=hs/100:2} = {=80*hy:0} + {=100*hs:0} = {=1000*P:0} Pa = {P:2} kPa.") },
            { solution: L3("F = P · A = {=1000*P:0} Pa · {=A/10000:4} m² = {F:1} N.", "F = P · A = {=1000*P:0} Pa · {=A/10000:4} m² = {F:1} N.", "F = p · A = {=1000*P:0} Pa · {=A/10000:4} m² = {F:1} N.") },
            { solution: L3("Su {=A*hs:0} g, yağ 0,8 · {A} · {hy} = {=0.8*A*hy:0} g; sıvılar {m} g. G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>masa</sub> = G / A = {Pm:2} kPa.", "Water {=A*hs:0} g, oil 0.8 · {A} · {hy} = {=0.8*A*hy:0} g; liquids {m} g. G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. P<sub>table</sub> = G / A = {Pm:2} kPa.", "Wasser {=A*hs:0} g, Öl 0,8 · {A} · {hy} = {=0.8*A*hy:0} g; Flüssigkeiten {m} g. G = ({m} + {mk}) g · 10 N/kg = {=(m+mk)/100:2} N. p<sub>Tisch</sub> = G / A = {Pm:2} kPa.") },
          ],
        },
        { // k5 dört ayaklı sehpa-akvaryum: zemine basınç ayakların temas alanıyla
          vars: { L: { values: [60, 80, 100] }, W: { values: [30, 40] }, h: { values: [30, 40, 50] }, ma: { values: [20, 25, 30] }, a: { values: [20, 25, 40] },
            A: "L * W", P: "0.1 * h", F: "P * A / 10", m: "L * W * h / 1000", Pm: "(m + ma) * 25 / a" },
          where: [isI("m", 0), isI("Pm", 2)],
          figure: (v, f) => {
            const s = f.svg(320, 200), x = 100, y = 30, w = 170, hh = 100, lh = hh * v.h / 60, yb = y + hh;
            s.add(f.kapSivi(x, y, w, hh, lh, { kind: "akvaryum", cls: "liq" }), f.rect(x, yb + 1, 8, 50, "obj"), f.rect(x + w - 8, yb + 1, 8, 50, "obj"), f.ground(20, 300, yb + 51));
            s.add(f.dimV(x - 14, yb - lh, yb, "h = " + f.n(v.h) + " cm", true, true),
              f.text(x + w / 2, yb - lh / 2, f.n(v.L) + " cm × " + f.n(v.W) + " cm", { halo: true }),
              f.text(x + w / 2, yb + 28, FC(f, "her ayak: ", "each leg: ", "je Fuß: ") + f.n(v.a) + " cm²", { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Taban boyutları {L} cm × {W} cm olan dikdörtgen bir akvaryumda h = {h} cm yüksekliğinde su vardır. Akvaryum, kendi gövdesine bağlı dört ayak üzerinde yerde duruyor; her ayağın yere değen alanı {a} cm²'dir (şekilde iki ayak görünüyor). Boş akvaryumun (ayaklarıyla) kütlesi {ma} kg'dır.",
            "A rectangular aquarium with a base of {L} cm × {W} cm holds water to a height h = {h} cm. It stands on the floor on four legs attached to its body; each leg touches the floor over {a} cm² (two legs are visible in the figure). The empty aquarium, legs included, has a mass of {ma} kg.",
            "Ein rechteckiges Aquarium mit der Grundfläche {L} cm × {W} cm enthält Wasser bis zur Höhe h = {h} cm. Es steht auf vier am Körper befestigten Füßen auf dem Boden; jeder Fuß berührt den Boden mit {a} cm² (in der Abbildung sind zwei Füße zu sehen). Das leere Aquarium hat samt Füßen die Masse {ma} kg.")),
          parts: [
            { solution: L3("P = d · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.", "P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.", "p = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa = {P:2} kPa.") },
            { solution: L3("Taban alanı {L} · {W} = {A} cm² = {=A/10000:2} m². F = P · A = {=100*h:0} · {=A/10000:2} = {F:1} N.", "Base area {L} · {W} = {A} cm² = {=A/10000:2} m². F = P · A = {=100*h:0} · {=A/10000:2} = {F:1} N.", "Grundfläche {L} · {W} = {A} cm² = {=A/10000:2} m². F = p · A = {=100*h:0} · {=A/10000:2} = {F:1} N.") },
            { text: L3("Akvaryumun ayaklarıyla yere uyguladığı basınç kaç kPa'dır?", "What pressure, in kPa, does the aquarium exert on the floor through its legs?", "Welchen Druck in kPa übt das Aquarium über seine Füße auf den Boden aus?"),
              solution: L3("Su: {L} · {W} · {h} cm³ = {m} kg. G = ({m} + {ma}) · 10 = {=(m+ma)*10:0} N. Temas alanı 4 · {a} = {=4*a:0} cm² = {=4*a/10000:4} m². P<sub>yer</sub> = G / A<sub>temas</sub> = {Pm:2} kPa.", "Water: {L} · {W} · {h} cm³ = {m} kg. G = ({m} + {ma}) · 10 = {=(m+ma)*10:0} N. Contact area 4 · {a} = {=4*a:0} cm² = {=4*a/10000:4} m². P<sub>floor</sub> = G / A<sub>contact</sub> = {Pm:2} kPa.", "Wasser: {L} · {W} · {h} cm³ = {m} kg. G = ({m} + {ma}) · 10 = {=(m+ma)*10:0} N. Kontaktfläche 4 · {a} = {=4*a:0} cm² = {=4*a/10000:4} m². p<sub>Boden</sub> = G / A<sub>Kontakt</sub> = {Pm:2} kPa.") },
          ],
        },
      ],
    });
  }
})();
