// FİZİK · dalga (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-dalga-young-sivi-icinde-acik: Young düzeneği sıvı içinde — λ' = λ / n, saçak aralığı küçülür ----------
  { // aile dalga-young-sivi-icinde (Δx = λ·L / d; λ nm, L m, d ve Δx mm)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // D46_yandan: yandan görünüş — lazer (x 14–50), çift yarık levhası xs, perde xe; perdede aydınlık saçak noktaları (aralık px)
    const D46_yandan = (f, o) => {
      const y = o.y || 100, g = 6;
      let s = f.rect(14, y - 10, 36, 20, "obj", 3) + f.line(50, y, o.xs, y, "acc") + f.line(o.xs, y - 56, o.xs, y - g - 3, "ln thick") + f.line(o.xs, y - g + 3, o.xs, y + g - 3, "ln thick") +
        f.line(o.xs, y + g + 3, o.xs, y + 56, "ln thick") + f.line(o.xe, y - 62, o.xe, y + 62, "ln thick") + f.dashed(o.xs, y, o.xe, y);
      for (let k = -Math.floor(56 / o.px); k * o.px <= 56; k++) s += f.circle(o.xe - 5, y + k * o.px, 2, "dot");
      return s;
    };
    // D46_seritt: perdenin önden görünüşü — yatay şerit, aydınlık saçaklar dikey çubuk (merkez x0, aralık px)
    const D46_serit = (f, x1, x2, y, x0, px) => {
      let s = f.rect(x1, y - 12, x2 - x1, 24, "ln", 2);
      for (let x = x0 - Math.floor((x0 - x1) / px) * px; x <= x2 - 1; x += px) s += f.line(x, y - 9, x, y + 9, "ln thick");
      return s;
    };
    const D46_su = ["su (n = 4/3)", "water (n = 4/3)", "Wasser (n = 4/3)"], D46_yag = ["yağ (n = 1,5)", "oil (n = 1.5)", "Öl (n = 1,5)"];
    const figs = {
      1: (v, f) => { // akvaryum: yarık levhası ve perde suyun içinde, lazer dışarıda
        const s = f.svg(340, 220), xs = 100, xe = 100 + 300 * v.L;
        s.add(f.rect(70, 30, xe - 50, 150, "liq"), f.rect(70, 30, xe - 50, 150, "ln", 2), D46_yandan(f, { xs, xe, px: 16 * v.dxw }),
          f.text(12, 76, "λ = " + f.n(v.lam) + " nm", { a: "start", size: 12, halo: true }), f.text(xs + 8, 40, "d = " + f.n(v.d) + " mm", { a: "start", size: 12, halo: true }),
          f.dimH(xs, xe, 196, "L = " + f.n(v.L) + " m", true), f.text(xs + (xe - xs) / 2, 150, FC(f, ...D46_su), { size: 12, halo: true }));
        return s;
      },
      2: (v, f) => { // önce havada, sonra sıvıda ölçülen saçak şeritleri (önden)
        const s = f.svg(340, 220), k = 18;
        s.add(f.text(14, 30, FC(f, "havada", "in air", "in Luft"), { a: "start", size: 12, cls: "b" }), D46_serit(f, 14, 326, 60, 170, k * v.dxa),
          f.dimH(170, 170 + k * v.dxa, 88, "Δx = " + f.n(v.dxa) + " mm", true, true),
          f.text(14, 126, FC(f, "sıvıda", "in liquid", "in Flüssigkeit"), { a: "start", size: 12, cls: "b" }), D46_serit(f, 14, 326, 156, 170, k * v.dxl),
          f.dimH(170, 170 + k * v.dxl, 184, "Δx' = " + f.n(v.dxl) + " mm", true, true),
          f.text(326, 30, "λ = " + f.n(v.lam) + " nm", { a: "end", size: 12, halo: true }), f.text(326, 126, "n = ?", { a: "end", cls: "b", halo: true }));
        return s;
      },
      3: (v, f) => { // perdede O'dan başlayan w uzunluklu cetvel: havada N aralık, sıvıda ? aralık
        const s = f.svg(340, 220), x0 = 40, W = 260, px = W / v.N;
        s.add(f.text(14, 24, FC(f, "havada", "in air", "in Luft"), { a: "start", size: 12, cls: "b" }), D46_serit(f, 14, 326, 54, x0, px),
          f.text(x0, 80, "O", { size: 11, cls: "mut" }), f.dimH(x0, x0 + W, 98, "w = " + f.n(v.w) + " mm", true, true),
          f.text(14, 134, v.q === 1 ? FC(f, ...D46_su) : FC(f, ...D46_yag), { a: "start", size: 12, cls: "b" }), f.rect(14, 152, 312, 24, "ln", 2),
          f.text(170, 164, "?", { cls: "b", size: 14 }), f.text(x0, 186, "O", { size: 11, cls: "mut" }), f.dimH(x0, x0 + W, 200, "w = " + f.n(v.w) + " mm", true, true));
        return s;
      },
      4: (v, f) => { // tank: yarık aralığı d' olan yeni levhayla Δx eski değerine getirilecek
        const s = f.svg(340, 220), xs = 110, xe = 110 + 300 * v.L;
        s.add(f.rect(80, 30, xe - 56, 150, v.q === 1 ? "liq" : "liq2"), f.rect(80, 30, xe - 56, 150, "ln", 2), D46_yandan(f, { xs, xe, px: 16 * v.dxl }),
          f.text(12, 76, "λ = " + f.n(v.lam) + " nm", { a: "start", size: 12, halo: true }), f.text(xs + 8, 40, "d = " + f.n(v.d) + " mm", { a: "start", size: 12, halo: true }),
          f.text(xs + 8, 168, "d' = ?", { a: "start", cls: "b", halo: true }), f.text(xe + 34, 108, "Δx' = ?", { a: "start", cls: "b", halo: true }),
          f.dimH(xs, xe, 196, "L = " + f.n(v.L) + " m", true), f.text(xs + (xe - xs) / 2 + 20, 140, v.q === 1 ? FC(f, ...D46_su) : FC(f, ...D46_yag), { size: 12, halo: true }));
        return s;
      },
      5: (v, f) => { // sıvı dolu küvet; yarık aralığı bilinmiyor, perdede Δx' ölçülüyor
        const s = f.svg(340, 220), xs = 96, xe = 96 + 180 * v.L;
        s.add(f.rect(76, 34, xe - 62, 142, v.q === 1 ? "liq" : "liq2"), f.rect(76, 34, xe - 62, 142, "ln", 4), D46_yandan(f, { xs, xe, px: 14 * v.dxl }),
          f.text(12, 76, "λ = " + f.n(v.lam) + " nm", { a: "start", size: 12, halo: true }), f.text(xs + 8, 44, "d = ?", { a: "start", cls: "b", halo: true }),
          f.dimV(xe - 16, 100, 100 + 14 * v.dxl, "Δx' = " + f.n(v.dxl) + " mm", true, true),
          f.dimH(xs, xe, 196, "L = " + f.n(v.L) + " m", true), f.text(xs + (xe - xs) / 2, 150, v.q === 1 ? FC(f, ...D46_su) : FC(f, ...D46_yag), { size: 12, halo: true }));
        return s;
      },
    };
    const D46_bag = ["Işık bir ortamdan diğerine geçerken frekansı değişmez; kırılma indisi n olan ortamda dalga boyu λ' = λ / n olur.",
      "When light passes from one medium into another its frequency does not change; in a medium of refractive index n its wavelength is λ' = λ / n.",
      "Beim Übergang in ein anderes Medium ändert sich die Frequenz des Lichts nicht; in einem Medium mit der Brechzahl n ist die Wellenlänge λ' = λ / n."];
    QB.add({
      id: "fiz12-dalga-young-sivi-icinde-acik", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-young-sivi-icinde", outcome: "FİZ.12.3.3",
      type: "yazili",
      parts: [
        P("mm", "dxa", 2, ["Akvaryum boşken (düzenek havadayken) perdedeki saçak aralığı kaç mm'dir?", "What is the fringe spacing on the screen when the aquarium is empty (set-up in air), in mm?", "Wie groß ist der Streifenabstand auf dem Schirm bei leerem Aquarium (Aufbau in Luft), in mm?"],
          ["Δx = λ·L / d = {lam}·10⁻⁹ · {L} / ({d}·10⁻³) = {=dxa/1000:6} m = {dxa:2} mm.", "Δx = λ·L / d = {lam}·10⁻⁹ · {L} / ({d}·10⁻³) = {=dxa/1000:6} m = {dxa:2} mm.", "Δx = λ·L / d = {lam}·10⁻⁹ · {L} / ({d}·10⁻³) = {=dxa/1000:6} m = {dxa:2} mm."]),
        P("mm", "dxw", 2, ["Akvaryum suyla doldurulduğunda saçak aralığı kaç mm olur?", "What is the fringe spacing when the aquarium is filled with water, in mm?", "Wie groß ist der Streifenabstand, wenn das Aquarium mit Wasser gefüllt ist, in mm?"],
          ["Sudaki dalga boyu: λ' = λ / n = {lam} / (4/3) = {=lam*0.75:1} nm. Δx' = λ'·L / d = Δx / n = {dxa:2} · 3/4 = {dxw:2} mm. Saçaklar sıklaşır.",
            "Wavelength in water: λ' = λ / n = {lam} / (4/3) = {=lam*0.75:1} nm. Δx' = λ'·L / d = Δx / n = {dxa:2} · 3/4 = {dxw:2} mm. The fringes move closer together.",
            "Wellenlänge im Wasser: λ' = λ / n = {lam} / (4/3) = {=lam*0.75:1} nm. Δx' = λ'·L / d = Δx / n = {dxa:2} · 3/4 = {dxw:2} mm. Die Streifen rücken zusammen."]),
      ],
      scenarios: [
        { // k1: akvaryumda kurulmuş düzenek; boşken ve suyla doluyken saçak aralığı
          vars: { lam: { values: [540, 600, 630, 660] }, L: { values: [0.5, 0.6, 0.8] }, d: { values: [0.1, 0.15, 0.2] }, dxa: "lam * L / (d * 1000)", dxw: "dxa * 3 / 4" },
          figure: figs[1],
          text: X((w) => w("Bir Young çift yarık düzeneğinin yarık levhası ve perdesi boş bir akvaryumun içine yerleştiriliyor; lazer ışığı akvaryumun ince cam duvarından dik olarak giriyor. Lazerin havadaki dalga boyu λ = {lam} nm, yarıklar arası uzaklık d = {d} mm, levha ile perde arası uzaklık L = {L} m'dir. Daha sonra akvaryum, levha ve perde yerinden oynamadan kırılma indisi n = 4/3 olan suyla dolduruluyor. " + D46_bag[0] + " Aşağıdaki soruları cevaplayınız.",
            "The slit plate and the screen of a Young double-slit set-up are placed inside an empty aquarium; the laser light enters perpendicularly through the thin glass wall. The laser's wavelength in air is λ = {lam} nm, the slit separation is d = {d} mm and the plate-to-screen distance is L = {L} m. The aquarium is then filled, without moving the plate or the screen, with water of refractive index n = 4/3. " + D46_bag[1] + " Answer the questions below.",
            "Die Spaltplatte und der Schirm eines Young-Doppelspaltaufbaus stehen in einem leeren Aquarium; das Laserlicht tritt senkrecht durch die dünne Glaswand ein. Die Wellenlänge des Lasers in Luft ist λ = {lam} nm, der Spaltabstand d = {d} mm und der Abstand Platte–Schirm L = {L} m. Danach wird das Aquarium, ohne Platte und Schirm zu verschieben, mit Wasser der Brechzahl n = 4/3 gefüllt. " + D46_bag[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: ters — havada ve bilinmeyen sıvıda ölçülen saçak aralıklarından n, sonra sıvıdaki dalga boyu
          vars: { lam: { values: [532, 633] }, dxa: { values: [2.4, 3, 3.6] }, q: { values: [1, 2, 3] }, nt: "pick(q, 1.36, 1.47, 1.4)", dxl: "round(dxa / nt, 2)", n: "dxa / dxl", lw: "lam * dxl / dxa" },
          figure: figs[2],
          text: X((w) => w("Havadaki dalga boyu λ = {lam} nm olan bir lazerle kurulan Young düzeneğinde perdedeki saçak aralığı Δx = {dxa} mm ölçülüyor. Düzenek hiç değiştirilmeden saydam bir kaba konuluyor ve kap, kırılma indisi bilinmeyen bir sıvıyla dolduruluyor; şimdi saçak aralığı Δx' = {dxl} mm ölçülüyor. " + D46_bag[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a Young set-up using a laser of wavelength λ = {lam} nm in air, the fringe spacing on the screen is measured as Δx = {dxa} mm. Without any other change, the set-up is placed in a transparent container that is filled with a liquid of unknown refractive index; now the fringe spacing is Δx' = {dxl} mm. " + D46_bag[1] + " Answer the questions below.",
            "In einem Young-Aufbau mit einem Laser der Wellenlänge λ = {lam} nm in Luft wird der Streifenabstand Δx = {dxa} mm gemessen. Ohne sonstige Änderung wird der Aufbau in einen durchsichtigen Behälter gestellt, der mit einer Flüssigkeit unbekannter Brechzahl gefüllt wird; nun beträgt der Streifenabstand Δx' = {dxl} mm. " + D46_bag[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("", "n", 2, ["Sıvının kırılma indisi kaçtır?", "What is the refractive index of the liquid?", "Welche Brechzahl hat die Flüssigkeit?"],
              ["L ve d değişmediği için Δx dalga boyuyla orantılıdır: Δx' / Δx = λ' / λ = 1 / n. n = Δx / Δx' = {dxa} / {dxl} = {n:2}.",
                "Since L and d are unchanged, Δx is proportional to the wavelength: Δx' / Δx = λ' / λ = 1 / n. n = Δx / Δx' = {dxa} / {dxl} = {n:2}.",
                "Da L und d unverändert sind, ist Δx proportional zur Wellenlänge: Δx' / Δx = λ' / λ = 1 / n. n = Δx / Δx' = {dxa} / {dxl} = {n:2}."]),
            P("nm", "lw", 0, ["Lazer ışığının sıvıdaki dalga boyu kaç nm'dir?", "What is the wavelength of the laser light in the liquid, in nm?", "Wie groß ist die Wellenlänge des Laserlichts in der Flüssigkeit in nm?"],
              ["λ' = λ·Δx' / Δx = {lam} · {dxl} / {dxa} ≈ {lw:0} nm.", "λ' = λ·Δx' / Δx = {lam} · {dxl} / {dxa} ≈ {lw:0} nm.", "λ' = λ·Δx' / Δx = {lam} · {dxl} / {dxa} ≈ {lw:0} nm."]),
          ],
        },
        { // k3: perdedeki cetvel — havada w uzunluğa N saçak aralığı sığıyor; sıvıda kaç aralık sığar
          vars: { q: { values: [1, 2] }, j: { values: [1, 2, 3] }, w: { values: [12, 18, 24] }, N: "if(q == 1, pick(j, 6, 9, 12), pick(j, 4, 6, 8))", n: "if(q == 1, 4 / 3, 1.5)", dxa: "w / N", N2: "N * n" },
          figure: figs[3],
          text: X((w) => w("Bir Young düzeneğinde perdeye, merkezdeki aydınlık saçaktan (O) başlayan bir cetvel yapıştırılmıştır. Düzenek havadayken cetvelin w = {w} mm'lik bölümüne tam {N} saçak aralığı sığıyor; bölümün iki ucu da aydınlık saçağa denk geliyor. Daha sonra düzenek, yerinden oynatılmadan {if:q == 1|kırılma indisi 4/3 olan suyla|kırılma indisi 1,5 olan yağla} dolu bir tanka daldırılıyor. " + D46_bag[0] + " Aşağıdaki soruları cevaplayınız.",
            "In a Young set-up a ruler is stuck to the screen, starting at the central bright fringe (O). In air, exactly {N} fringe spacings fit into a w = {w} mm section of the ruler; both ends of the section coincide with bright fringes. The set-up is then immersed, without being moved, in a tank filled with {if:q == 1|water of refractive index 4/3|oil of refractive index 1.5}. " + D46_bag[1] + " Answer the questions below.",
            "Bei einem Young-Aufbau ist auf dem Schirm ein Lineal befestigt, das am mittleren hellen Streifen (O) beginnt. In Luft passen genau {N} Streifenabstände in einen w = {w} mm langen Abschnitt; beide Enden des Abschnitts fallen auf helle Streifen. Danach wird der Aufbau, ohne ihn zu verschieben, in einen Tank mit {if:q == 1|Wasser der Brechzahl 4/3|Öl der Brechzahl 1,5} getaucht. " + D46_bag[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("mm", "dxa", 2, ["Havadaki saçak aralığı kaç mm'dir?", "What is the fringe spacing in air, in mm?", "Wie groß ist der Streifenabstand in Luft, in mm?"],
              ["Δx = w / N = {w} / {N} = {dxa:2} mm.", "Δx = w / N = {w} / {N} = {dxa:2} mm.", "Δx = w / N = {w} / {N} = {dxa:2} mm."]),
            P("", "N2", 0, ["Sıvının içinde cetvelin aynı w = {w} mm'lik bölümüne kaç saçak aralığı sığar?", "Inside the liquid, how many fringe spacings fit into the same w = {w} mm section of the ruler?", "Wie viele Streifenabstände passen in der Flüssigkeit in denselben w = {w} mm langen Abschnitt?"],
              ["Sıvıda λ' = λ / n olduğundan Δx' = Δx / n = {dxa:2} / {if:q == 1|(4/3)|1,5} = {=dxa/n:2} mm. Aralık sayısı: w / Δx' = N·n = {N} · {if:q == 1|4/3|1,5} = {N2}.",
                "In the liquid λ' = λ / n, so Δx' = Δx / n = {dxa:2} / {if:q == 1|(4/3)|1.5} = {=dxa/n:2} mm. Number of spacings: w / Δx' = N·n = {N} · {if:q == 1|4/3|1.5} = {N2}.",
                "In der Flüssigkeit gilt λ' = λ / n, also Δx' = Δx / n = {dxa:2} / {if:q == 1|(4/3)|1,5} = {=dxa/n:2} mm. Anzahl der Abstände: w / Δx' = N·n = {N} · {if:q == 1|4/3|1,5} = {N2}."]),
          ],
        },
        { // k4: tankta saçaklar sıklaşır; eski Δx'i geri getirmek için yarık aralığı ne olmalı (ters)
          vars: { q: { values: [1, 2] }, lam: { values: [450, 540, 600] }, L: { values: [0.4, 0.5, 0.6] }, d: { values: [0.12, 0.2, 0.24, 0.3] },
            n: "if(q == 1, 4 / 3, 1.5)", dxa: "lam * L / (d * 1000)", dxl: "dxa / n", d2: "d / n" },
          figure: figs[4],
          text: X((w) => w("Havadaki dalga boyu λ = {lam} nm olan lazer, yarıklar arası uzaklığı d = {d} mm olan çift yarık levhası ve levhadan L = {L} m uzaktaki perde, {if:q == 1|kırılma indisi 4/3 olan suyla|kırılma indisi 1,5 olan yağla} dolu bir tankın içinde kuruluyor. Saçakların sıklaştığı görülünce, perdenin yeri değiştirilmeden saçak aralığını havadaki değerine getirmek için levha, yarık aralığı farklı (d') başka bir levhayla değiştirilecek. " + D46_bag[0] + " Aşağıdaki soruları cevaplayınız.",
            "A laser of wavelength λ = {lam} nm in air, a double-slit plate with slit separation d = {d} mm and a screen L = {L} m from the plate are set up inside a tank filled with {if:q == 1|water of refractive index 4/3|oil of refractive index 1.5}. As the fringes are seen to crowd together, the plate is to be replaced by another plate with a different slit separation (d') so that, without moving the screen, the fringe spacing returns to its value in air. " + D46_bag[1] + " Answer the questions below.",
            "Ein Laser der Wellenlänge λ = {lam} nm (in Luft), eine Doppelspaltplatte mit dem Spaltabstand d = {d} mm und ein Schirm im Abstand L = {L} m von der Platte werden in einem Tank mit {if:q == 1|Wasser der Brechzahl 4/3|Öl der Brechzahl 1,5} aufgebaut. Da die Streifen zusammenrücken, soll die Platte durch eine andere mit anderem Spaltabstand (d') ersetzt werden, sodass der Streifenabstand ohne Verschieben des Schirms wieder seinen Wert in Luft annimmt. " + D46_bag[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("mm", "dxl", 2, ["İlk levhayla sıvının içindeki saçak aralığı kaç mm'dir?", "With the first plate, what is the fringe spacing inside the liquid, in mm?", "Wie groß ist mit der ersten Platte der Streifenabstand in der Flüssigkeit, in mm?"],
              ["λ' = λ / n = {lam} / {if:q == 1|(4/3)|1,5} = {=lam/n:1} nm. Δx' = λ'·L / d = {=lam/n:1}·10⁻⁹ · {L} / ({d}·10⁻³) = {dxl:2} mm.",
                "λ' = λ / n = {lam} / {if:q == 1|(4/3)|1.5} = {=lam/n:1} nm. Δx' = λ'·L / d = {=lam/n:1}·10⁻⁹ · {L} / ({d}·10⁻³) = {dxl:2} mm.",
                "λ' = λ / n = {lam} / {if:q == 1|(4/3)|1,5} = {=lam/n:1} nm. Δx' = λ'·L / d = {=lam/n:1}·10⁻⁹ · {L} / ({d}·10⁻³) = {dxl:2} mm."]),
            P("mm", "d2", 3, ["Yeni levhanın yarık aralığı d' kaç mm olmalıdır?", "What must the slit separation d' of the new plate be, in mm?", "Welchen Spaltabstand d' in mm muss die neue Platte haben?"],
              ["Havadaki saçak aralığı Δx = λ·L / d = {dxa:2} mm. Sıvıda aynı aralık için λ'·L / d' = λ·L / d ⇒ d' = d·λ' / λ = d / n = {d} / {if:q == 1|(4/3)|1,5} = {d2:3} mm (yarıklar birbirine yaklaştırılmalı).",
                "Fringe spacing in air Δx = λ·L / d = {dxa:2} mm. For the same spacing in the liquid λ'·L / d' = λ·L / d ⇒ d' = d·λ' / λ = d / n = {d} / {if:q == 1|(4/3)|1.5} = {d2:3} mm (the slits must be closer together).",
                "Streifenabstand in Luft Δx = λ·L / d = {dxa:2} mm. Für denselben Abstand in der Flüssigkeit gilt λ'·L / d' = λ·L / d ⇒ d' = d·λ' / λ = d / n = {d} / {if:q == 1|(4/3)|1,5} = {d2:3} mm (die Spalte müssen näher zusammen)."]),
          ],
        },
        { // k5: ters — sıvı dolu küvette ölçülen Δx'ten önce sıvıdaki dalga boyu, sonra bilinmeyen yarık aralığı
          vars: { q: { values: [1, 2] }, lam: { values: [480, 600, 660] }, L: { values: [0.8, 1] }, dxl: { values: [1.6, 2, 2.4] },
            n: "if(q == 1, 4 / 3, 1.5)", lw: "lam / n", d: "lw * L / (dxl * 1000)" },
          figure: figs[5],
          text: X((w) => w("Yarık aralığı bilinmeyen bir çift yarık levhası ile perde, {if:q == 1|kırılma indisi 4/3 olan suyla|kırılma indisi 1,5 olan yağla} dolu uzun bir küvetin içinde, aralarında L = {L} m olacak biçimde duruyor. Havadaki dalga boyu λ = {lam} nm olan lazer ışığı küvetin ince cam duvarından dik olarak giriyor; perdede ardışık iki aydınlık saçak arası Δx' = {dxl} mm ölçülüyor. " + D46_bag[0] + " Aşağıdaki soruları cevaplayınız.",
            "A double-slit plate of unknown slit separation and a screen stand inside a long cell filled with {if:q == 1|water of refractive index 4/3|oil of refractive index 1.5}, L = {L} m apart. Laser light of wavelength λ = {lam} nm in air enters perpendicularly through the thin glass wall of the cell; on the screen the distance between two adjacent bright fringes is measured as Δx' = {dxl} mm. " + D46_bag[1] + " Answer the questions below.",
            "Eine Doppelspaltplatte mit unbekanntem Spaltabstand und ein Schirm stehen im Abstand L = {L} m in einer langen Küvette mit {if:q == 1|Wasser der Brechzahl 4/3|Öl der Brechzahl 1,5}. Laserlicht der Wellenlänge λ = {lam} nm (in Luft) tritt senkrecht durch die dünne Glaswand ein; auf dem Schirm beträgt der Abstand zweier benachbarter heller Streifen Δx' = {dxl} mm. " + D46_bag[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("nm", "lw", 0, ["Lazer ışığının sıvıdaki dalga boyu kaç nm'dir?", "What is the wavelength of the laser light in the liquid, in nm?", "Wie groß ist die Wellenlänge des Laserlichts in der Flüssigkeit in nm?"],
              ["λ' = λ / n = {lam} / {if:q == 1|(4/3)|1,5} = {lw:0} nm.", "λ' = λ / n = {lam} / {if:q == 1|(4/3)|1.5} = {lw:0} nm.", "λ' = λ / n = {lam} / {if:q == 1|(4/3)|1,5} = {lw:0} nm."]),
            P("mm", "d", 3, ["Yarıklar arası uzaklık d kaç mm'dir?", "What is the slit separation d, in mm?", "Wie groß ist der Spaltabstand d in mm?"],
              ["Sıvıda Δx' = λ'·L / d ⇒ d = λ'·L / Δx' = {lw:0}·10⁻⁹ · {L} / ({dxl}·10⁻³) = {=d/1000:7} m = {d:3} mm.",
                "In the liquid Δx' = λ'·L / d ⇒ d = λ'·L / Δx' = {lw:0}·10⁻⁹ · {L} / ({dxl}·10⁻³) = {=d/1000:7} m = {d:3} mm.",
                "In der Flüssigkeit gilt Δx' = λ'·L / d ⇒ d = λ'·L / Δx' = {lw:0}·10⁻⁹ · {L} / ({dxl}·10⁻³) = {=d/1000:7} m = {d:3} mm."]),
          ],
        },
      ],
    });
  }
})();
