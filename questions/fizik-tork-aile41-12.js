// FİZİK · tork (12. sınıf) — #83, aile41-12. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle
// (tools/solvers-aile41-12.js) yeniden hesaplar.
//   Çubuk–iki destek (mc, ters soru): köprü tahtası, iskele, duvar rafı, sedye, dalış tahtası.
//   Anahtar–uzatma (mc): bijon anahtarı (kol boyu), boru uzatma, açılı kuvvet, tork anahtarı adaptörü, vana çarkı.
//   Merdiven–duvar (yazılı): boyacı merdiveni, raf tahtası, kütüphane merdiveni, kalas, türdeş olmayan itfaiye merdiveni.
//   Vinç–kol (yazılı): kule vinci, çengelli kantar, şaduf, otopark bariyeri, omuz sırığı.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const tam = (x) => `abs(${x} - round(${x})) < 0.000001`;
  const et = (f, x, y, s, a = "start", size = 12) => f.text(x, y, s, { a, halo: true, size });
  const veri = (f, x, y, satirlar, a = "start") => satirlar.map((t, i) => et(f, x, y + i * 17, t, a)).join("");
  const OLC = (f) => f.t({ tr: "(ölçeksiz)", en: "(not to scale)", de: "(nicht maßstäblich)" });
  const G10 = ["(g = 10 m/s²)", "(g = 10 m/s²)", "(g = 10 m/s²)"];

  // ---------- fiz12-tork-cubuk-destek-orta: iki destekli kiriş; ters soru (destek kuvvetinden yükün konumu/kütlesi ya da desteğin yeri) ----------
  { // aile tork-cubuk-destek
    const destek = (f, x, y) => f.poly([[x, y], [x - 10, y + 16], [x + 10, y + 16]], "obj");
    const kiris = (f, x1, x2, y, th = 8, cls = "obj") => f.rect(x1, y - th, x2 - x1, th, cls, 1);
    // saksı (çiçekli): alt kenar ortası (x, yb)
    const saksi = (f, x, yb) => f.poly([[x - 11, yb - 20], [x + 11, yb - 20], [x + 8, yb], [x - 8, yb]], "obj") + f.line(x, yb - 20, x - 6, yb - 34, "thin") + f.line(x, yb - 20, x + 5, yb - 36, "thin") + f.line(x, yb - 20, x, yb - 38, "thin");
    const figs = {
      1: (v, f) => { // dere üstünde iki kıyıya oturan tahta; kişi x uzaklıkta (konum sorulduğu için ölçeksiz)
        const s = f.svg(340, 190), y = 120, xA = 40, xB = 300, xk = 142;
        s.add(f.rect(xA - 30, y, 46, 50, "liq2"), f.rect(xB - 16, y, 46, 50, "liq2"), f.line(xA - 30, y, xA + 16, y), f.line(xB - 16, y, xB + 30, y));
        s.add(f.rect(xA + 16, y + 22, xB - xA - 32, 28, "liq"), kiris(f, xA - 6, xB + 6, y), f.dot(xA, y, 3), f.dot(xB, y, 3));
        s.add(f.text(xA, y + 14, "A", { cls: "b", halo: true }), f.text(xB, y + 14, "B", { cls: "b", halo: true }));
        s.add(f.kisi(xk, y - 8, 52, 1), f.dashed(xk, y, xk, y + 42), f.dimH(xA, xk, y + 42, "x = ?", false, true), f.dimH(xA, xB, 22, "L = " + f.$("L") + " m", false, true));
        s.add(veri(f, 186, 46, ["m = " + f.$("m") + " kg", "M = " + f.$("M") + " kg"]), et(f, 186, 80, OLC(f), "start", 11));
        return s;
      },
      2: (v, f) => { // iskele tahtası: A uçta, B içeride; işçi p'de, çimento torbası sağ uçta (ölçekli)
        const s = f.svg(340, 190), y = 118, x0 = 30, sc = 280 / v.L, xB = x0 + (v.L - 1) * sc, xp = x0 + v.p * sc, xe = x0 + v.L * sc;
        s.add(kiris(f, x0, xe, y), destek(f, x0 + 4, y), destek(f, xB, y), f.ground(x0 - 16, xB + 22, y + 16));
        s.add(f.text(x0 + 4, y + 28, "A", { cls: "b", halo: true }), f.text(xB, y + 28, "B", { cls: "b", halo: true }));
        s.add(f.kisi(xp, y - 8, 54, 1), f.nesne("bag", xe - 26, y - 34, 24, 26, ""), et(f, xe - 14, y - 46, "n = ?", "middle"));
        s.add(f.dimH(x0 + 4, xp, y + 44, "p = " + f.$("p") + " m", true, true), f.dimH(xB, xe, y + 44, "1 m", true, true), f.dimH(x0 + 4, xe, 18, "L = " + f.$("L") + " m", false, true));
        s.add(veri(f, 120, 40, ["m = " + f.$("m") + " kg", "M = " + f.$("M") + " kg"]));
        return s;
      },
      3: (v, f) => { // duvar rafı: sol konsol uçta, sağ konsol b uzakta (ölçeksiz); saksı p'de
        const s = f.svg(340, 190), y = 108, x0 = 30, sc = 280 / v.L, xe = x0 + v.L * sc, xb = x0 + 0.62 * (xe - x0), xp = x0 + (v.p / v.L) * (xe - x0);
        s.add(f.rect(10, 20, 320, 140, "ghost", 2), kiris(f, x0, xe, y, 7));
        for (const xx of [x0 + 2, xb]) s.add(f.poly([[xx - 2, y], [xx + 2, y], [xx + 2, y + 30], [xx - 2, y + 30]], "obj"), f.line(xx, y + 30, xx + 16, y, "ln"));
        s.add(f.text(x0 + 2, y + 42, "A", { cls: "b", halo: true }), f.text(xb, y + 42, "B", { cls: "b", halo: true }), saksi(f, xp, y - 7));
        s.add(f.dimH(x0 + 2, xp, 36, "p = " + f.$("p") + " m", false, true), f.dimH(x0 + 2, xb, y + 62, "b = ?", true, true));
        s.add(veri(f, 214, 40, ["m = " + f.$("m") + " kg", "M = " + f.$("M") + " kg"]), et(f, 214, 76, OLC(f), "start", 11));
        return s;
      },
      4: (v, f) => { // sedye: önde (sağda) ve arkada taşıyan kişi; hastanın ağırlık merkezi G (ölçeksiz)
        const s = f.svg(340, 196), yb = 176, h = 78, yS = yb - h * 0.68, xR = 64, xF = 276, xG = 196;
        s.add(f.ground(20, 320, yb), f.kisi(xR - 27, yb, h, 1), f.kisi(xF + 27, yb, h, -1), f.line(xR, yS, xF, yS, "ln thick"));
        s.add(f.rect(xR + 26, yS - 14, 150, 12, "obj", 6), f.circle(xR + 180, yS - 12, 8));
        s.add(f.dot(xG, yS - 8, 3), f.text(xG, yS - 24, "G", { cls: "b", halo: true }), f.dashed(xG, yS, xG, yS + 34));
        s.add(f.dimH(xG, xF, yS + 34, "x = ?", true, true), f.dimH(xR, xF, 20, "L = " + f.$("L") + " m", false, true));
        s.add(et(f, xF, yS + 16, FC(f, "ön", "front", "vorne"), "middle", 11), et(f, xR, yS + 16, FC(f, "arka", "rear", "hinten"), "middle", 11), et(f, 120, 44, OLC(f), "start", 11));
        return s;
      },
      5: (v, f) => { // dalış tahtası: A ucu cıvatalı, B'de destek, dalgıç uçta (ölçekli)
        const s = f.svg(340, 200), y = 96, x0 = 30, sc = 270 / v.L, xB = x0 + v.b * sc, xe = x0 + v.L * sc;
        s.add(f.rect(x0 - 16, y + 16, xB - x0 + 36, 70, "liq3"), f.line(x0 - 16, y + 16, xB + 20, y + 16));
        s.add(f.rect(xB + 22, y + 50, 308 - xB, 40, "liq"), f.line(xB + 22, y + 50, 330, y + 50, "liq-edge"));
        s.add(kiris(f, x0, xe, y, 7), f.rect(x0 - 4, y - 16, 14, 9, "obj", 1), f.line(x0 + 3, y - 7, x0 + 3, y + 12), destek(f, xB, y));
        s.add(f.kisi(xe - 6, y - 7, 50, -1), f.text(x0 + 3, y - 26, "A", { cls: "b", halo: true }), f.text(xB + 14, y + 22, "B", { cls: "b", halo: true }));
        s.add(f.dimH(x0 + 3, xB, y + 38, "b = " + f.$("b") + " m", true, true), f.dimH(x0 + 3, xe, 28, "L = " + f.$("L") + " m", false, true));
        s.add(veri(f, 120, 46, ["m = " + f.$("m") + " kg", "F_B = " + f.$("FB") + " N"]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-cubuk-destek-orta", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-cubuk-destek",
      celdiriciIsaret: true,
      unit: "m", decimals: 2, answer: "ans",
      scenarios: [
        { // k1: dere üstündeki köprü tahtası; uç desteklerin kuvvet oranından kişinin konumu
          vars: { L: { values: [3, 4, 5, 6] }, m: { values: [20, 30, 40] }, M: { values: [50, 60, 70, 80] }, r: { values: [1.5, 2, 3] },
            FB: "(m + M) * 10 / (r + 1)", ans: "(FB * L / 10 - m * L / 2) / M",
            d1: "L - ans", d2: "L / (r + 1)", d3: "L * r / (r + 1)", d4: "(FB * L / 10 + m * L / 2) / M" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2), "ans >= 0.3", "ans <= L - 0.3"],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir derenin iki kıyısı arasına {L} m uzunluğunda, {m} kg kütleli türdeş bir tahta konmuştur; tahtanın uçları kıyılardaki A ve B noktalarına oturmaktadır. {M} kg kütleli bir yürüyüşçü tahta üzerinde durduğunda A kıyısının tahtaya uyguladığı kuvvet, B kıyısınınkinin {r} katı oluyor. Yürüyüşçü A ucundan kaç m uzaktadır? " + G10[0],
            "A uniform plank of length {L} m and mass {m} kg is laid across a stream; its ends rest on the banks at points A and B. When a hiker of mass {M} kg stands on the plank, the force exerted by bank A on the plank is {r} times the force exerted by bank B. How far, in m, is the hiker from end A? " + G10[1],
            "Über einen Bach ist ein homogenes Brett der Länge {L} m und der Masse {m} kg gelegt; seine Enden liegen an den Ufern in den Punkten A und B auf. Steht eine Wanderin der Masse {M} kg auf dem Brett, so ist die Kraft des Ufers A auf das Brett {r}-mal so groß wie die des Ufers B. Wie viele Meter ist die Wanderin vom Ende A entfernt? " + G10[2])),
          steps: X((w) => [
            w("Kuvvet dengesi: F<sub>A</sub> + F<sub>B</sub> = (m + M)·g ve F<sub>A</sub> = {r}·F<sub>B</sub> → F<sub>B</sub> = {=(m+M)*10} / {=r+1} ≈ {FB:1} N.",
              "Force balance: F<sub>A</sub> + F<sub>B</sub> = (m + M)·g and F<sub>A</sub> = {r}·F<sub>B</sub> → F<sub>B</sub> = {=(m+M)*10} / {=r+1} ≈ {FB:1} N.",
              "Kräftegleichgewicht: F<sub>A</sub> + F<sub>B</sub> = (m + M)·g und F<sub>A</sub> = {r}·F<sub>B</sub> → F<sub>B</sub> = {=(m+M)*10} / {=r+1} ≈ {FB:1} N."),
            w("A'ya göre tork dengesi: F<sub>B</sub>·L = m·g·(L/2) + M·g·x → x = ({FB:1}·{L} − {=m*10}·{=L/2}) / {=M*10} ≈ {ans:2} m.",
              "Torque balance about A: F<sub>B</sub>·L = m·g·(L/2) + M·g·x → x = ({FB:1}·{L} − {=m*10}·{=L/2}) / {=M*10} ≈ {ans:2} m.",
              "Drehmomentgleichgewicht um A: F<sub>B</sub>·L = m·g·(L/2) + M·g·x → x = ({FB:1}·{L} − {=m*10}·{=L/2}) / {=M*10} ≈ {ans:2} m."),
          ]),
        },
        { // k2: iskele tahtası (B içeride, 1 m taşıyor); A desteğinin kuvvetinden uçtaki torbanın kütlesi
          vars: { L: { values: [4, 5] }, m: { values: [20, 25, 30] }, M: { values: [60, 70, 80] }, p: { values: [0.5, 1, 1.5, 2] }, n: { values: [20, 25, 30, 40, 50] },
            b: "L - 1", FA: "(m * 10 * (b - L / 2) + M * 10 * (b - p) - n * 10) / b", Q: "m * 10 * (b - L / 2) + M * 10 * (b - p) - FA * b",
            ans: "Q / 10", d1: "Q / (10 * L)", d2: "Q / (10 * b)", d3: "(M * 10 * (b - p) - FA * b) / 10", d4: "(m * 10 * (b - L / 2) + M * 10 * (b - p) + FA * b) / 10" },
          where: [tam("FA"), "FA >= 50", "d3 > 0", ...ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          unit: "kg", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir inşaat iskelesinde {L} m uzunluğunda, {m} kg kütleli türdeş bir tahta, sol ucundaki A desteği ile sağ ucundan 1 m içerideki B desteği üzerinde yatay durmaktadır. {M} kg kütleli bir işçi A'dan {p} m uzakta duruyor; tahtanın sağ ucuna da bir çimento torbası konmuştur. A desteğinin tahtaya uyguladığı kuvvet {FA} N olduğuna göre, torbanın kütlesi kaç kg'dır? " + G10[0],
            "On a building scaffold, a uniform plank of length {L} m and mass {m} kg lies horizontally on support A at its left end and support B 1 m in from its right end. A worker of mass {M} kg stands {p} m from A, and a sack of cement is placed at the right end of the plank. If support A exerts a force of {FA} N on the plank, what is the mass of the sack in kg? " + G10[1],
            "Auf einem Baugerüst liegt ein homogenes Brett der Länge {L} m und der Masse {m} kg waagerecht auf der Stütze A an seinem linken Ende und der Stütze B, die 1 m vom rechten Ende entfernt ist. Ein Arbeiter der Masse {M} kg steht {p} m von A entfernt, und am rechten Ende des Bretts liegt ein Zementsack. Die Stütze A übt eine Kraft von {FA} N auf das Brett aus. Wie viele Kilogramm hat der Sack? " + G10[2])),
          steps: X((w) => [
            w("Bilinmeyen F<sub>B</sub>'yi yok etmek için torkları B'ye göre alalım (B, A'dan {b} m uzakta). B'nin solundaki kuvvetler: F<sub>A</sub> (yukarı, kol {b} m), tahtanın ağırlığı (aşağı, kol {=b-L/2} m), işçi (aşağı, kol {=b-p} m); sağında torba (aşağı, kol 1 m).",
              "To eliminate the unknown F<sub>B</sub>, take torques about B (B is {b} m from A). Left of B: F<sub>A</sub> (up, lever arm {b} m), the plank's weight (down, arm {=b-L/2} m), the worker (down, arm {=b-p} m); right of B: the sack (down, arm 1 m).",
              "Um die unbekannte Kraft F<sub>B</sub> zu eliminieren, bilden wir die Drehmomente um B (B ist {b} m von A entfernt). Links von B: F<sub>A</sub> (nach oben, Hebelarm {b} m), Gewicht des Bretts (nach unten, Arm {=b-L/2} m), Arbeiter (nach unten, Arm {=b-p} m); rechts von B: Sack (nach unten, Arm 1 m)."),
            w("m·g·{=b-L/2} + M·g·{=b-p} = F<sub>A</sub>·{b} + n·g·1 → n = ({=m*10*(b-L/2)} + {=M*10*(b-p)} − {=FA*b}) / 10 = {ans:0} kg.",
              "m·g·{=b-L/2} + M·g·{=b-p} = F<sub>A</sub>·{b} + n·g·1 → n = ({=m*10*(b-L/2)} + {=M*10*(b-p)} − {=FA*b}) / 10 = {ans:0} kg.",
              "m·g·{=b-L/2} + M·g·{=b-p} = F<sub>A</sub>·{b} + n·g·1 → n = ({=m*10*(b-L/2)} + {=M*10*(b-p)} − {=FA*b}) / 10 = {ans:0} kg."),
          ]),
        },
        { // k3: duvar rafı; sağ konsolun yeri değiştiriliyor — sol konsolun kuvvetinden sağ konsolun uzaklığı
          vars: { L: { values: [1.2, 1.5, 1.8] }, m: { values: [3, 4, 5] }, M: { values: [4, 5, 6, 8] }, p: { values: [0.2, 0.3, 0.4, 0.5] }, bb: { values: [80, 90, 100, 110, 120] },
            FA: "round(10 * (m * 10 * (bb / 100 - L / 2) + M * 10 * (bb / 100 - p)) / (bb / 100)) / 10",
            ans: "100 * (m * 10 * L / 2 + M * 10 * p) / ((m + M) * 10 - FA)",
            d1: "100 * L - ans", d2: "100 * (m * L / 2 + M * p) / (m + M)", d3: "100 * M * 10 * p / ((m + M) * 10 - FA)", d4: "100 * (m * 10 * L / 2 + M * 10 * p) / FA" },
          where: ["bb <= 100 * L - 10", "FA >= 5", ...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0), "ans <= 100 * L - 5"],
          unit: "cm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Duvara iki konsolla tutturulmuş {L} m uzunluğundaki türdeş rafın kütlesi {m} kg'dır. A konsolu rafın sol ucunda; B konsolunun yeri ise değiştirilebiliyor. Raf üzerinde, sol uçtan {p} m uzakta {M} kg kütleli bir saksı vardır. Raf yatay dururken A konsolunun rafa uyguladığı düşey kuvvet {FA} N ölçülüyor. B konsolu rafın sol ucundan kaç cm uzaktadır? " + G10[0],
            "A uniform shelf {L} m long with a mass of {m} kg is fixed to a wall on two brackets. Bracket A is at the left end of the shelf; the position of bracket B can be changed. A flower pot of mass {M} kg stands on the shelf {p} m from the left end. With the shelf horizontal, the vertical force exerted by bracket A on the shelf is measured as {FA} N. How far, in cm, is bracket B from the left end of the shelf? " + G10[1],
            "Ein homogenes Regalbrett der Länge {L} m und der Masse {m} kg ist mit zwei Konsolen an einer Wand befestigt. Konsole A sitzt am linken Ende; die Lage von Konsole B lässt sich verändern. Auf dem Brett steht {p} m vom linken Ende ein Blumentopf der Masse {M} kg. Bei waagerechtem Brett misst man für die senkrechte Kraft der Konsole A auf das Brett {FA} N. Wie viele Zentimeter ist Konsole B vom linken Ende entfernt? " + G10[2])),
          steps: X((w) => [
            w("Kuvvet dengesi: F<sub>B</sub> = (m + M)·g − F<sub>A</sub> = {=(m+M)*10} − {FA} = {=(m+M)*10-FA:1} N.",
              "Force balance: F<sub>B</sub> = (m + M)·g − F<sub>A</sub> = {=(m+M)*10} − {FA} = {=(m+M)*10-FA:1} N.",
              "Kräftegleichgewicht: F<sub>B</sub> = (m + M)·g − F<sub>A</sub> = {=(m+M)*10} − {FA} = {=(m+M)*10-FA:1} N."),
            w("A'ya göre tork dengesi (F<sub>A</sub>'nın torku sıfır): F<sub>B</sub>·b = m·g·(L/2) + M·g·p → b = ({=m*10*L/2:1} + {=M*10*p:1}) / {=(m+M)*10-FA:1} ≈ {=ans/100:3} m ≈ {ans:0} cm.",
              "Torque balance about A (F<sub>A</sub> has no torque): F<sub>B</sub>·b = m·g·(L/2) + M·g·p → b = ({=m*10*L/2:1} + {=M*10*p:1}) / {=(m+M)*10-FA:1} ≈ {=ans/100:3} m ≈ {ans:0} cm.",
              "Drehmomentgleichgewicht um A (F<sub>A</sub> hat kein Drehmoment): F<sub>B</sub>·b = m·g·(L/2) + M·g·p → b = ({=m*10*L/2:1} + {=M*10*p:1}) / {=(m+M)*10-FA:1} ≈ {=ans/100:3} m ≈ {ans:0} cm."),
          ]),
        },
        { // k4: sedye taşıyan iki kişi; öndeki kişinin kuvvetinden hastanın ağırlık merkezinin yeri
          vars: { L: { values: [2, 2.2, 2.4] }, m: { values: [8, 10, 12] }, M: { values: [50, 55, 60, 65, 70, 75, 80, 90] }, xx: { values: [0.8, 0.9, 1, 1.1, 1.2] },
            F1: "m * 10 / 2 + M * 10 * (L - xx) / L", ans: "L - (F1 * L - m * 10 * L / 2) / (M * 10)",
            d1: "L - ans", d2: "L - F1 * L / (M * 10)", d3: "ans + m * L / (2 * M)", d4: "F1 * L / ((m + M) * 10)" },
          where: [tam("F1"), ...ayri(["ans", "d1", "d2", "d3", "d4"], 2), "d2 > 0.1"],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("İki sağlık görevlisi, tutma yerleri arası {L} m olan {m} kg kütleli türdeş bir sedyeyi yatay olarak taşıyor; her biri sedyeyi kendi tarafındaki tutma yerlerinden düşey olarak kaldırıyor. Sedyede {M} kg kütleli bir hasta yatıyor. Öndeki görevli sedyeye {F1} N kuvvet uyguladığına göre, hastanın ağırlık merkezi ön tutma yerinden kaç m uzaktadır? " + G10[0],
            "Two paramedics carry a uniform stretcher of mass {m} kg horizontally; the distance between the front and rear handles is {L} m, and each lifts the stretcher vertically at the handles on their side. A patient of mass {M} kg lies on the stretcher. If the paramedic at the front exerts a force of {F1} N on the stretcher, how far, in m, is the patient's centre of mass from the front handles? " + G10[1],
            "Zwei Sanitäter tragen eine homogene Trage der Masse {m} kg waagerecht; der Abstand zwischen vorderen und hinteren Griffen beträgt {L} m, und jeder hebt die Trage an den Griffen auf seiner Seite senkrecht an. Auf der Trage liegt ein Patient der Masse {M} kg. Der vordere Sanitäter übt eine Kraft von {F1} N auf die Trage aus. Wie viele Meter ist der Schwerpunkt des Patienten von den vorderen Griffen entfernt? " + G10[2])),
          steps: X((w) => [
            w("Arka tutma yerine göre tork alınırsa arkadaki kişinin kuvveti denklemden düşer: F<sub>ön</sub>·L = m·g·(L/2) + M·g·(L − x).",
              "Taking torques about the rear handles removes the rear paramedic's force: F<sub>front</sub>·L = m·g·(L/2) + M·g·(L − x).",
              "Mit den Drehmomenten um die hinteren Griffe fällt die Kraft des hinteren Sanitäters heraus: F<sub>vorn</sub>·L = m·g·(L/2) + M·g·(L − x)."),
            w("{F1}·{L} = {=m*10*L/2} + {=M*10}·(L − x) → L − x = {=(F1*L-m*10*L/2)/(M*10):3} m → x ≈ {ans:2} m.",
              "{F1}·{L} = {=m*10*L/2} + {=M*10}·(L − x) → L − x = {=(F1*L-m*10*L/2)/(M*10):3} m → x ≈ {ans:2} m.",
              "{F1}·{L} = {=m*10*L/2} + {=M*10}·(L − x) → L − x = {=(F1*L-m*10*L/2)/(M*10):3} m → x ≈ {ans:2} m."),
          ]),
        },
        { // k5: dalış tahtası — arka ucu cıvatalı (aşağı çeker), B desteğinin kuvvetinden uçtaki dalgıcın kütlesi
          vars: { L: { values: [3, 3.5, 4] }, m: { values: [20, 25, 30] }, b: { values: [1, 1.2, 1.5] }, M: { values: [45, 50, 55, 60, 65, 70, 75, 80, 85] },
            FB: "(M * 10 * L + m * 10 * L / 2) / b", ans: "(FB * b - m * 10 * L / 2) / (10 * L)",
            d1: "FB / 10 - m", d2: "FB * b / (10 * L)", d3: "(FB * b - m * 10 * L / 2) / (10 * (L - b))", d4: "(FB * b + m * 10 * L / 2) / (10 * L)" },
          where: [tam("FB"), ...ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          unit: "kg", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("{L} m uzunluğundaki, {m} kg kütleli türdeş bir dalış tahtasının A ucu zemine cıvatayla tutturulmuştur; tahta, A'dan {b} m uzaktaki B desteğine de oturmaktadır. Bir dalgıç tahtanın serbest ucunda hareketsiz dururken B desteğinin tahtaya uyguladığı kuvvet {FB} N oluyor. Dalgıcın kütlesi kaç kg'dır? " + G10[0],
            "End A of a uniform diving board {L} m long and of mass {m} kg is bolted to the floor; the board also rests on support B, {b} m from A. While a diver stands still at the free end of the board, support B exerts a force of {FB} N on the board. What is the mass of the diver in kg? " + G10[1],
            "Das Ende A eines homogenen Sprungbretts der Länge {L} m und der Masse {m} kg ist am Boden festgeschraubt; das Brett liegt außerdem auf der Stütze B, {b} m von A entfernt. Steht eine Springerin ruhig am freien Ende des Bretts, übt die Stütze B eine Kraft von {FB} N auf das Brett aus. Wie viele Kilogramm hat die Springerin? " + G10[2])),
          steps: X((w) => [
            w("Cıvatanın (A'nın) kuvveti bilinmiyor; torkları A'ya göre alalım. B desteği yukarı iter (kol {b} m), tahtanın ağırlığı ortasında (kol {=L/2} m), dalgıcın ağırlığı uçta (kol {L} m) aşağı çeker.",
              "The force of the bolt (at A) is unknown, so take torques about A. Support B pushes up (lever arm {b} m); the board's weight acts at its middle (arm {=L/2} m) and the diver's weight at the end (arm {L} m), both downwards.",
              "Die Kraft der Schraube (in A) ist unbekannt, daher bilden wir die Drehmomente um A. Die Stütze B drückt nach oben (Hebelarm {b} m); das Gewicht des Bretts greift in der Mitte an (Arm {=L/2} m), das der Springerin am Ende (Arm {L} m), beide nach unten."),
            w("F<sub>B</sub>·{b} = m·g·{=L/2} + M·g·{L} → M = ({=FB*b} − {=m*10*L/2}) / {=10*L} = {ans:0} kg. (A'daki cıvata tahtayı {=FB-(m+ans)*10} N ile aşağı çeker.)",
              "F<sub>B</sub>·{b} = m·g·{=L/2} + M·g·{L} → M = ({=FB*b} − {=m*10*L/2}) / {=10*L} = {ans:0} kg. (The bolt at A pulls the board down with {=FB-(m+ans)*10} N.)",
              "F<sub>B</sub>·{b} = m·g·{=L/2} + M·g·{L} → M = ({=FB*b} − {=m*10*L/2}) / {=10*L} = {ans:0} kg. (Die Schraube in A zieht das Brett mit {=FB-(m+ans)*10} N nach unten.)"),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-anahtar-uzatma-orta: anahtarla somun/cıvata; uzatma borusu, açılı kuvvet, tork anahtarı ayarı, vana çarkı ----------
  { // aile tork-anahtar-uzatma
    // somun (altıgen, üstten) merkez (x, y), yarıçap r
    const somun = (f, x, y, r = 13) => { const p = []; for (let i = 0; i < 6; i++) p.push([x + r * Math.cos((i * Math.PI) / 3), y + r * Math.sin((i * Math.PI) / 3)]); return f.poly(p, "obj") + f.circle(x, y, r * 0.45, "obj"); };
    // anahtar: somundan sağa sap (x0 → x1), y ekseni; ağız halkası somunu sarar
    const anahtar = (f, x0, x1, y) => f.circle(x0, y, 18, "obj") + f.rect(x0 + 14, y - 5, x1 - x0 - 14, 10, "obj", 4) + somun(f, x0, y);
    const figs = {
      1: (v, f) => { // bijon anahtarı + eklenecek boru (Δ = ?)
        const s = f.svg(340, 170), y = 84, x0 = 40, sc = 320 / 1.2, x1 = x0 + v.d0 * sc, x2 = x1 + 62;
        s.add(anahtar(f, x0, x1, y), f.rect(x1 - 30, y - 8, 30 + 62, 16, "ghost", 3), f.arrow(x2 - 4, y - 46, x2 - 4, y - 10, "acc", 8), et(f, x2 + 2, y - 40, "F = " + f.$("F") + " N"));
        s.add(f.dimH(x0, x1, y + 30, "d = " + f.$("d0") + " m", true, true), f.dimH(x1, x2 - 4, y + 54, "Δ = ?", true, true));
        s.add(et(f, 20, 20, "τ = " + f.$("tau") + " N·m"), et(f, x1 + 20, y - 18, FC(f, "boru", "pipe", "Rohr"), "middle", 11));
        return s;
      },
      2: (v, f) => { // anahtar + boru uzatma (ölçekli)
        const s = f.svg(340, 170), y = 84, x0 = 36, sc = 270 / (v.d0 + v.p), x1 = x0 + v.d0 * sc, x2 = x0 + (v.d0 + v.p) * sc;
        s.add(anahtar(f, x0, x1, y), f.rect(x1 - 26, y - 8, x2 - x1 + 26, 16, "obj", 3), f.arrow(x2 - 4, y - 46, x2 - 4, y - 10, "acc", 8), et(f, x2 - 10, y - 54, "F = ?", "middle"));
        s.add(f.dimH(x0, x1, y + 30, "d = " + f.$("d0") + " m", true, true), f.dimH(x1, x2 - 4, y + 30, "p = " + f.$("p") + " m", true, true));
        s.add(et(f, 20, 20, FC(f, "borusuz: ", "without pipe: ", "ohne Rohr: ") + "F₀ = " + f.$("F0") + " N"));
        return s;
      },
      3: (v, f) => { // L biçimli bijon anahtarı, uçta sapla θ açılı kuvvet
        const s = f.svg(340, 190), y = 130, x0 = 44, sc = 240 / 0.5, x1 = x0 + v.d * sc, t = (v.th * Math.PI) / 180;
        s.add(f.circle(x0, y, 16, "obj"), f.rect(x0 + 12, y - 5, x1 - x0 - 12, 10, "obj", 4), somun(f, x0, y, 11));
        const L = 62, xa = x1 - L * Math.cos(t), ya = y - L * Math.sin(t);
        s.add(f.dashed(x1, y, x1 + 46, y), f.arrow(xa, ya, x1 - 2, y - 3, "acc", 8), et(f, xa - 6, ya - 8, "F = ?", "end"));
        s.add(f.path(`M ${x1 - 30} ${y} A 30 30 0 0 1 ${x1 - 30 * Math.cos(t)} ${y - 30 * Math.sin(t)}`, "thin"), et(f, x1 - 40 * Math.cos(t / 2) - 4, y - 40 * Math.sin(t / 2) - 2, f.$("th") + "°", "end", 11));
        s.add(f.dimH(x0, x1, y + 30, "d = " + f.$("d") + " m", true, true), et(f, 20, 22, "τ = " + f.$("tau") + " N·m"));
        return s;
      },
      4: (v, f) => { // tork anahtarı + uzatma adaptörü (e) — anahtar kafasından tutma çizgisine d
        const s = f.svg(340, 170), y = 84, xn = 30, sc = 250 / 0.62, xh = xn + v.e * sc, x1 = xh + v.d * sc;
        s.add(somun(f, xn, y, 11), f.rect(xn + 6, y - 6, xh - xn - 6, 12, "obj", 2), f.circle(xh, y, 12, "obj"), f.dot(xh, y, 2.5));
        s.add(f.rect(xh + 10, y - 6, x1 - xh - 10 + 14, 12, "obj", 5), f.line(x1, y - 10, x1, y + 10, "ln thick"));
        for (let i = 0; i < 6; i++) s.add(f.line(xh + 60 + i * 8, y - 6, xh + 60 + i * 8, y - 1, "thin"));
        s.add(f.arrow(x1, y - 48, x1, y - 10, "acc", 8), et(f, x1 + 6, y - 42, "F"));
        s.add(f.dimH(xn, xh, y + 30, "e = " + f.$("e") + " m", true, true), f.dimH(xh, x1, y + 54, "d = " + f.$("d") + " m", true, true));
        s.add(et(f, xn, y - 30, FC(f, "adaptör", "adapter", "Adapter"), "start", 11), et(f, 200, 20, "τ = " + f.$("tau") + " N·m"));
        return s;
      },
      5: (v, f) => { // vana çarkı (önden): iki elle zıt teğet kuvvetler
        const s = f.svg(330, 200), cx = 130, cy = 100, R = 72;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, R - 7, "obj"), f.circle(cx, cy, 12, "obj"), f.dot(cx, cy, 3));
        for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 - Math.PI / 2; s.add(f.line(cx + 12 * Math.cos(a), cy + 12 * Math.sin(a), cx + (R - 7) * Math.cos(a), cy + (R - 7) * Math.sin(a))); }
        s.add(f.arrow(cx - 4, cy - R, cx + 44, cy - R, "acc", 8), f.arrow(cx + 4, cy + R, cx - 44, cy + R, "acc", 8), et(f, cx + 50, cy - R, "F"), et(f, cx - 50, cy + R, "F", "end"));
        s.add(f.dimV(cx + R + 26, cy - R, cy + R, "D = " + f.$("D") + " m", false, true), f.dashed(cx + 62, cy - R, cx + R + 32, cy - R), f.dashed(cx + 8, cy + R, cx + R + 32, cy + R));
        s.add(et(f, 16, 16, "τ = " + f.$("tau") + " N·m"));
        return s;
      },
    };
    const SN = (x) => `if(th == 37, ${x === "s" ? 0.6 : 0.8}, ${x === "s" ? 0.8 : 0.6})`;
    QB.add({
      id: "fiz12-tork-anahtar-uzatma-orta", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-anahtar-uzatma",
      celdiriciIsaret: true,
      unit: "N", decimals: 0, answer: "ans",
      scenarios: [
        { // k1: bijon anahtarı — verilen en büyük kuvvetle gereken uzatma boyu (ters soru)
          vars: { tau: { values: [100, 110, 120, 130, 140, 150] }, F: { values: [150, 160, 180, 200] }, d0: { values: [0.35, 0.4, 0.45] },
            ans: "100 * (tau / F - d0)", d1: "100 * tau / F", d2: "100 * (tau / F + d0)", d3: "100 * F * d0 * d0 / tau", d4: "100 * tau / (2 * F)" },
          where: ["ans >= 8", ...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          unit: "cm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir otomobilin bijon somununu gevşetmek için somuna {tau} N·m tork uygulamak gerekiyor. Sürücünün elindeki bijon anahtarının sapı, somun ekseninden {d0} m uzunluğundadır ve sürücü sapa dik olarak en çok {F} N kuvvet uygulayabiliyor. Sapın ucuna geçirilen bir boru, kuvvetin uygulandığı noktayı sap doğrultusunda Δ kadar uzaklaştırıyor. Somunu gevşetebilmek için Δ en az kaç cm olmalıdır?",
            "To loosen a wheel nut of a car, a torque of {tau} N·m must be applied to the nut. The handle of the driver's wheel wrench extends {d0} m from the axis of the nut, and the driver can apply at most {F} N perpendicular to the handle. A pipe slipped over the end of the handle moves the point where the force is applied a further distance Δ along the handle. What is the smallest Δ, in cm, that lets the driver loosen the nut?",
            "Um eine Radmutter eines Autos zu lösen, muss ein Drehmoment von {tau} N·m auf die Mutter wirken. Der Griff des Radmutternschlüssels reicht {d0} m weit von der Mutterachse, und die Fahrerin kann senkrecht zum Griff höchstens {F} N aufbringen. Ein über das Griffende geschobenes Rohr verlegt den Angriffspunkt der Kraft um Δ weiter entlang des Griffs. Wie viele Zentimeter muss Δ mindestens betragen, damit sich die Mutter lösen lässt?")),
          steps: X((w) => [
            w("Gerekli kol: τ = F·d<sub>toplam</sub> → d<sub>toplam</sub> = {tau} / {F} ≈ {=tau/F:3} m.",
              "Required lever arm: τ = F·d<sub>total</sub> → d<sub>total</sub> = {tau} / {F} ≈ {=tau/F:3} m.",
              "Nötiger Hebelarm: τ = F·d<sub>gesamt</sub> → d<sub>gesamt</sub> = {tau} / {F} ≈ {=tau/F:3} m."),
            w("Uzatma: Δ = d<sub>toplam</sub> − d = {=tau/F:3} − {d0} ≈ {=ans/100:3} m ≈ {ans:0} cm.",
              "Extension: Δ = d<sub>total</sub> − d = {=tau/F:3} − {d0} ≈ {=ans/100:3} m ≈ {ans:0} cm.",
              "Verlängerung: Δ = d<sub>gesamt</sub> − d = {=tau/F:3} − {d0} ≈ {=ans/100:3} m ≈ {ans:0} cm."),
          ]),
        },
        { // k2: boru uzatmalı anahtar — borusuz gereken kuvvetten borulu gereken kuvvet
          vars: { F0: { values: [250, 300, 350, 400, 450] }, d0: { values: [0.25, 0.3, 0.35, 0.4] }, p: { values: [0.3, 0.4, 0.5, 0.6] },
            ans: "F0 * d0 / (d0 + p)", d1: "F0 * (d0 + p) / d0", d2: "F0 * d0 / p", d3: "F0 / 2", d4: "F0 * p / (d0 + p)" },
          where: ["F0 * d0 >= 80", "F0 * d0 <= 150", ...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir tamirci, paslı bir cıvatayı {d0} m uzunluğundaki anahtarla ancak sapın ucuna dik {F0} N kuvvet uygulayarak döndürebiliyor. Sonra sapın üzerine bir boru geçiriyor; kuvvetin uygulandığı boru ucu, anahtar sapının ucundan sap doğrultusunda {p} m daha uzakta. Aynı cıvatayı döndürmek için boru ucuna dik olarak en az kaç N kuvvet uygulaması gerekir?",
            "With a spanner {d0} m long, a mechanic can just turn a rusty bolt by applying {F0} N perpendicular to the end of the handle. Then he slips a pipe over the handle; the end of the pipe, where the force is now applied, is {p} m further out along the handle than the end of the spanner. What is the smallest force, in N, applied perpendicular to the end of the pipe that turns the same bolt?",
            "Mit einem {d0} m langen Schraubenschlüssel kann ein Mechaniker eine rostige Schraube gerade noch drehen, wenn er am Griffende senkrecht {F0} N aufbringt. Dann schiebt er ein Rohr über den Griff; das Rohrende, an dem er nun zieht, liegt {p} m weiter außen als das Ende des Schlüssels. Wie viele Newton muss er mindestens senkrecht am Rohrende aufbringen, um dieselbe Schraube zu drehen?")),
          steps: X((w) => [
            w("Cıvatayı döndüren tork: τ = F<sub>0</sub>·d = {F0}·{d0} = {=F0*d0} N·m (cıvata aynı, gereken tork değişmez).",
              "Torque needed to turn the bolt: τ = F<sub>0</sub>·d = {F0}·{d0} = {=F0*d0} N·m (same bolt, same torque).",
              "Nötiges Drehmoment: τ = F<sub>0</sub>·d = {F0}·{d0} = {=F0*d0} N·m (gleiche Schraube, gleiches Drehmoment)."),
            w("Yeni kol d + p = {=d0+p} m → F = τ / (d + p) = {=F0*d0} / {=d0+p} ≈ {ans:0} N.",
              "New lever arm d + p = {=d0+p} m → F = τ / (d + p) = {=F0*d0} / {=d0+p} ≈ {ans:0} N.",
              "Neuer Hebelarm d + p = {=d0+p} m → F = τ / (d + p) = {=F0*d0} / {=d0+p} ≈ {ans:0} N."),
          ]),
        },
        { // k3: L biçimli bijon anahtarı — kuvvet sapla θ açı yapıyor
          vars: { tau: { values: [90, 100, 110, 120, 130, 140, 150] }, d: { values: [0.3, 0.35, 0.4, 0.45] }, th: { values: [37, 53] }, sn: SN("s"), cs: SN("c"),
            ans: "tau / (d * sn)", d1: "tau / d", d2: "tau / (d * cs)", d3: "tau * sn / d", d4: "tau * cs / d" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Lastik değiştiren bir kişi, sapı somun ekseninden {d} m uzunluğunda olan L biçimli bir bijon anahtarı kullanıyor. Elini sapın ucuna koyuyor ama kuvveti sapa dik değil, sapla {th}° açı yapacak biçimde (şekildeki düzlemde) uygulayabiliyor. Somunu sıkmak için {tau} N·m tork gerektiğine göre, uygulaması gereken kuvvet en az kaç N'dur? (sin 37° = 0,6; sin 53° = 0,8)",
            "A person changing a tyre uses an L-shaped wheel wrench whose handle extends {d} m from the axis of the nut. They put their hand at the end of the handle, but can only apply the force at {th}° to the handle (in the plane of the figure), not perpendicular to it. If a torque of {tau} N·m is needed to tighten the nut, what is the smallest force, in N, they must apply? (sin 37° = 0.6; sin 53° = 0.8)",
            "Beim Reifenwechsel benutzt jemand einen L-förmigen Radmutternschlüssel, dessen Griff {d} m von der Mutterachse wegreicht. Die Hand liegt am Griffende, die Kraft kann aber nur unter {th}° zum Griff (in der Zeichenebene) und nicht senkrecht wirken. Zum Anziehen der Mutter ist ein Drehmoment von {tau} N·m nötig. Wie viele Newton muss die Person mindestens aufbringen? (sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("Tork yalnızca kuvvetin sapa dik bileşeninden gelir: F<sub>dik</sub> = F·sin {th}° = {sn}·F (sap doğrultusundaki bileşenin torku sıfırdır).",
              "Only the component of the force perpendicular to the handle produces torque: F<sub>perp</sub> = F·sin {th}° = {sn}·F (the component along the handle has zero torque).",
              "Nur die zum Griff senkrechte Kraftkomponente erzeugt ein Drehmoment: F<sub>senkrecht</sub> = F·sin {th}° = {sn}·F (die Komponente längs des Griffs hat kein Drehmoment)."),
            w("τ = F·d·sin θ → F = {tau} / ({d}·{sn}) ≈ {ans:0} N.",
              "τ = F·d·sin θ → F = {tau} / ({d}·{sn}) ≈ {ans:0} N.",
              "τ = F·d·sin θ → F = {tau} / ({d}·{sn}) ≈ {ans:0} N."),
          ]),
        },
        { // k4: tork anahtarı + doğrusal uzatma adaptörü — anahtar hangi değere ayarlanmalı?
          vars: { tau: { values: [80, 90, 100, 110, 120, 130, 140, 150] }, d: { values: [0.4, 0.45, 0.5] }, e: { values: [0.05, 0.08, 0.1, 0.12] },
            ans: "tau * d / (d + e)", d1: "tau * (d + e) / d", d2: "tau * (1 - e / d)", d3: "tau * e / d", d4: "tau * d / e" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          unit: "N·m", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir motor cıvatası {tau} N·m torkla sıkılmalıdır. Teknisyenin tork anahtarı, kendi kafasındaki dönme eksenine göre torku ölçüyor ve ayarlanan değere ulaşınca \"tık\" ediyor; tutma çizgisi bu eksenden {d} m uzaktadır. Cıvataya ulaşmak için anahtarın kafasına, sapla aynı doğrultuda {e} m uzunluğunda bir uzatma adaptörü takılıyor; kuvvet tutma çizgisinden sapa dik uygulanıyor. Cıvatanın tam {tau} N·m ile sıkılması için tork anahtarı kaç N·m'ye ayarlanmalıdır?",
            "An engine bolt must be tightened to {tau} N·m. The technician's torque wrench measures torque about the axis of its own head and clicks when the set value is reached; the grip mark is {d} m from this axis. To reach the bolt, an extension adapter {e} m long is fitted to the head in line with the handle; the force is applied at the grip mark perpendicular to the handle. To what value, in N·m, must the torque wrench be set so that the bolt is tightened to exactly {tau} N·m?",
            "Eine Motorschraube muss mit {tau} N·m angezogen werden. Der Drehmomentschlüssel des Technikers misst das Drehmoment um die Achse seines eigenen Kopfes und klickt, wenn der eingestellte Wert erreicht ist; die Griffmarke ist {d} m von dieser Achse entfernt. Um an die Schraube zu kommen, wird am Kopf in Verlängerung des Griffs ein {e} m langer Adapter angesetzt; die Kraft wirkt an der Griffmarke senkrecht zum Griff. Auf wie viele N·m muss der Drehmomentschlüssel eingestellt werden, damit die Schraube genau mit {tau} N·m angezogen wird?")),
          steps: X((w) => [
            w("Cıvataya göre kuvvetin kolu d + e = {=d+e} m'dir: τ<sub>cıvata</sub> = F·(d + e) → F = {tau} / {=d+e} ≈ {=tau/(d+e):1} N.",
              "About the bolt the lever arm of the force is d + e = {=d+e} m: τ<sub>bolt</sub> = F·(d + e) → F = {tau} / {=d+e} ≈ {=tau/(d+e):1} N.",
              "Bezogen auf die Schraube ist der Hebelarm d + e = {=d+e} m: τ<sub>Schraube</sub> = F·(d + e) → F = {tau} / {=d+e} ≈ {=tau/(d+e):1} N."),
            w("Anahtar kendi kafasına göre ölçer (kol d): τ<sub>ayar</sub> = F·d = {=tau/(d+e):1}·{d} ≈ {ans:1} N·m (anahtar, cıvataya gelen torktan daha küçük bir değer gösterir).",
              "The wrench measures about its own head (arm d): τ<sub>set</sub> = F·d = {=tau/(d+e):1}·{d} ≈ {ans:1} N·m (the wrench reads less than the torque on the bolt).",
              "Der Schlüssel misst um seinen eigenen Kopf (Arm d): τ<sub>Einstellung</sub> = F·d = {=tau/(d+e):1}·{d} ≈ {ans:1} N·m (der Schlüssel zeigt weniger an, als auf die Schraube wirkt)."),
          ]),
        },
        { // k5: vana çarkı — iki elle kuvvet çifti
          vars: { tau: { values: [40, 60, 80, 100, 120] }, D: { values: [0.3, 0.4, 0.5, 0.6] },
            ans: "tau / D", d1: "2 * tau / D", d2: "tau / (2 * D)", d3: "tau / (3.14 * D)", d4: "tau * D" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir su hattındaki sıkışmış vananın açılması için çarkına {tau} N·m tork gerekiyor. Çarkın çapı {D} m'dir. Bir görevli iki elini çarkın birbirine karşıt iki noktasına koyup çembere teğet, eşit büyüklükte ve zıt yönlü iki kuvvet (kuvvet çifti) uyguluyor. Her bir elin uygulaması gereken kuvvet en az kaç N'dur?",
            "A torque of {tau} N·m on its handwheel is needed to open a stuck valve on a water main. The handwheel has a diameter of {D} m. A worker puts both hands on diametrically opposite points of the wheel and applies two forces of equal magnitude in opposite directions, tangent to the rim (a couple). What is the smallest force, in N, each hand must apply?",
            "Um ein festsitzendes Ventil einer Wasserleitung zu öffnen, ist am Handrad ein Drehmoment von {tau} N·m nötig. Das Handrad hat einen Durchmesser von {D} m. Ein Arbeiter legt beide Hände an zwei gegenüberliegende Punkte des Rades und übt zwei gleich große, entgegengesetzte Kräfte tangential zum Rand aus (ein Kräftepaar). Wie viele Newton muss jede Hand mindestens aufbringen?")),
          steps: X((w) => [
            w("Her kuvvetin eksene göre kolu yarıçaptır: r = D/2 = {=D/2} m; iki kuvvetin torkları aynı yönde döndürür ve toplanır.",
              "The lever arm of each force about the axis is the radius: r = D/2 = {=D/2} m; the two torques turn the wheel the same way and add up.",
              "Der Hebelarm jeder Kraft um die Achse ist der Radius: r = D/2 = {=D/2} m; beide Drehmomente drehen in dieselbe Richtung und addieren sich."),
            w("τ = 2·F·(D/2) = F·D → F = {tau} / {D} ≈ {ans:0} N.",
              "τ = 2·F·(D/2) = F·D → F = {tau} / {D} ≈ {ans:0} N.",
              "τ = 2·F·(D/2) = F·D → F = {tau} / {D} ≈ {ans:0} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-merdiven-duvar-acik: sürtünmesiz duvara, sürtünmeli zemine dayalı merdiven/tahta (yazılı) ----------
  //   madde 1 duvarın tepki kuvveti; madde 2 zeminin sürtünme kuvveti, en küçük sürtünme katsayısı ya da kaymadan çıkılabilecek en uzak nokta.
  { // aile tork-merdiven-duvar
    const { L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const SON = ["Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)", "Answer the questions below. (g = 10 m/s²)", "Beantworte die folgenden Fragen. (g = 10 m/s²)"];
    const NW = ["Duvarın merdivene uyguladığı tepki kuvveti kaç N'dur?", "What is the reaction force exerted by the wall on the ladder, in N?", "Wie groß ist die Kraft der Wand auf die Leiter in N?"];
    // merdiven (iki korkuluk + basamak) ya da tahta: ayak (x1, y1) → tepe (x2, y2)
    const cizim = (f, x1, y1, x2, y2, tur) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      if (tur === "tahta") { const w = 4; return f.poly([[x1 + nx * w, y1 + ny * w], [x2 + nx * w, y2 + ny * w], [x2 - nx * w, y2 - ny * w], [x1 - nx * w, y1 - ny * w]], "obj"); }
      let g = f.line(x1 + nx * 5, y1 + ny * 5, x2 + nx * 5, y2 + ny * 5) + f.line(x1 - nx * 5, y1 - ny * 5, x2 - nx * 5, y2 - ny * 5);
      for (let t = 14; t < L - 6; t += 16) g += f.line(x1 + ux * t + nx * 5, y1 + uy * t + ny * 5, x1 + ux * t - nx * 5, y1 + uy * t - ny * 5, "thin");
      return g;
    };
    // merdivene paralel ölçü (alt-sağ yanda off px): ayaktan q1 → q2 oranına
    const boyOlcu = (f, x1, y1, x2, y2, q1, q2, off, et) => {
      const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
      const a = [x1 + ux * L * q1 + nx * off, y1 + uy * L * q1 + ny * off], b = [x1 + ux * L * q2 + nx * off, y1 + uy * L * q2 + ny * off];
      return f.line(a[0], a[1], b[0], b[1], "thin") + f.line(a[0] - nx * 4, a[1] - ny * 4, a[0] + nx * 4, a[1] + ny * 4, "thin") + f.line(b[0] - nx * 4, b[1] - ny * 4, b[0] + nx * 4, b[1] + ny * 4, "thin") +
        f.text((a[0] + b[0]) / 2 + nx * (off + Math.sign(off) * 12), (a[1] + b[1]) / 2 + ny * (off + Math.sign(off) * 12) + 4, et, { cls: "mut", halo: true, a: nx * off > 0 ? "start" : "end" });
    };
    // ortak sahne: duvar sağda (xw), zemin yz; a, h metre; ölçek sc; döndürür {s, x1, y1, x2, y2}
    const sahne = (f, v, o) => {
      const H = o.H || 240, s = f.svg(350, H), yz = H - 36, xw = 290, sc = Math.min(240 / v.a, (o.maxH || 160) / v.h, 60), x1 = xw - v.a * sc, y1 = yz, x2 = xw, y2 = yz - v.h * sc;
      s.add(f.zemin(o.zemin || "plain", 16, xw + 24, yz), f.duvar(xw, y2 - 22, yz, 1), f.rect(xw, y2 - 22, 0.1, 0.1, "ghost"));
      s.add(cizim(f, x1, y1, x2, y2, o.tur), f.dimH(x1, xw, yz + 14, "a = " + f.$("a") + " m", true, true));
      if (o.hEt) s.add(f.dimV(x1 - 22, y2, yz, "h = " + f.$("h") + " m", true, true));
      return { s, x1, y1, x2, y2, sc, yz, xw };
    };
    const kisiUstte = (f, S, q, h = 44) => { const x = S.x1 + (S.x2 - S.x1) * q, y = S.y1 + (S.y2 - S.y1) * q; return f.kisi(x, y - 4, h, 1); };
    const figs = {
      1: (v, f) => { // boyacı merdiveni; boyacı d'de
        const S = sahne(f, v, { tur: "merdiven" });
        S.s.add(kisiUstte(f, S, v.d / v.L), boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, v.d / v.L, -16, "d = " + f.$("d") + " m"), boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, 1, -40, "L = " + f.$("L") + " m"));
        S.s.add(et(f, 20, 18, "m = " + f.$("m") + " kg"), et(f, 20, 36, "M = " + f.$("M") + " kg"));
        return S.s;
      },
      2: (v, f) => { // raf tahtası; üst ucuna torba asılı (madde 2)
        const S = sahne(f, v, { tur: "tahta", hEt: true, zemin: "parke" });
        S.s.add(f.line(S.x2 - 5, S.y2 + 4, S.x2 - 5, S.y2 + 34), f.nesne("bag", S.x2 - 11, S.y2 + 34, 12, 16, ""), f.text(S.x2 - 5, S.y2 + 59, "M", { cls: "b", size: 10, halo: true }));
        S.s.add(et(f, 20, 18, "m = " + f.$("m") + " kg"), et(f, 20, 36, "M = " + f.$("M") + " kg"));
        return S.s;
      },
      3: (v, f) => { // kütüphane merdiveni; görevli d0'da, μ verilmiş
        const S = sahne(f, v, { tur: "merdiven", zemin: "parke" });
        S.s.add(kisiUstte(f, S, v.d0 / v.L), boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, v.d0 / v.L, -16, "d₀ = " + f.$("d0") + " m"), boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, 1, -40, "L = " + f.$("L") + " m"));
        S.s.add(f.rect(S.xw - 4, S.y2 - 4, 4, 0.1, "ghost"));
        S.s.add(veri(f, 20, 18, ["m = " + f.$("m") + " kg", "M = " + f.$("M") + " kg", "μ = " + f.$("mu")]));
        return S.s;
      },
      4: (v, f) => { // kalas: önce a1'de (düz), sonra ayağı a2'ye çekilmiş (hayalet)
        const s = f.svg(350, 262), yz = 200, xw = 290, sc = Math.min(170 / v.L, 60), y2a = yz - v.h1 * sc, x1a = xw - v.a1 * sc, y2b = yz - v.h2 * sc, x1b = xw - v.a2 * sc;
        s.add(f.zemin("beton", 16, xw + 24, yz), f.duvar(xw, y2a - 18, yz, 1));
        s.add(cizim(f, x1a, yz, xw, y2a, "tahta"), f.line(x1b, yz, xw, y2b, "dash"), f.dot(x1b, yz, 3));
        s.add(f.dimH(x1a, xw, yz + 14, "a₁ = " + f.$("a1") + " m", true, true), f.dimH(x1b, xw, yz + 34, "a₂ = " + f.$("a2") + " m", true, true), f.dashed(x1b, yz + 4, x1b, yz + 34));
        s.add(boyOlcu(f, x1a, yz, xw, y2a, 0, 1, -18, "L = " + f.$("L") + " m"), et(f, 20, 24, "m = " + f.$("m") + " kg"));
        return s;
      },
      5: (v, f) => { // itfaiye merdiveni (ağırlık merkezi alt uçtan c'de); itfaiyeci tepede
        const S = sahne(f, v, { tur: "merdiven", maxH: 140 });
        const gx = S.x1 + (S.x2 - S.x1) * (v.c / v.L), gy = S.y1 + (S.y2 - S.y1) * (v.c / v.L);
        S.s.add(f.dot(gx, gy, 3.5), et(f, gx + 10, gy + 4, "G"), kisiUstte(f, S, 0.97, 40));
        S.s.add(boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, v.c / v.L, -16, "c = " + f.$("c") + " m"), boyOlcu(f, S.x1, S.y1, S.x2, S.y2, 0, 1, -40, "L = " + f.$("L") + " m"));
        S.s.add(et(f, 20, 18, "m = " + f.$("m") + " kg"), et(f, 20, 36, "M = " + f.$("M") + " kg"));
        return S.s;
      },
    };
    const MU = ["Merdivenin kaymaması için zeminle merdiven arasındaki statik sürtünme katsayısı en az ne olmalıdır?", "What is the smallest coefficient of static friction between the floor and the ladder that keeps the ladder from slipping?", "Wie groß muss die Haftreibungszahl zwischen Boden und Leiter mindestens sein, damit die Leiter nicht rutscht?"];
    QB.add({
      id: "fiz12-tork-merdiven-duvar-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-merdiven-duvar", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [P("N", "Nw", 0, NW, ["N<sub>duvar</sub>·h = Σ (ağırlık · yatay kol)", "N<sub>wall</sub>·h = Σ (weight · horizontal arm)", "N<sub>Wand</sub>·h = Σ (Gewicht · waagerechter Arm)"]),
        P("", "mu", 2, MU, ["μ = N<sub>duvar</sub> / N<sub>zemin</sub>", "μ = N<sub>wall</sub> / N<sub>floor</sub>", "μ = N<sub>Wand</sub> / N<sub>Boden</sub>"])],
      scenarios: [
        { // k1: boyacı merdiveni — boyacı d'de: duvar kuvveti ve en küçük μ
          vars: { p: { values: [1, 2, 3, 4] }, L: "pick(p, 5, 4, 6, 3)", a: "pick(p, 3, 2.4, 3.6, 1.8)", h: "pick(p, 4, 3.2, 4.8, 2.4)",
            m: { values: [10, 12, 15, 18] }, M: { values: [60, 65, 70, 75, 80] }, q: { values: [0.5, 0.6, 0.7, 0.75, 0.8] }, d: "L * q",
            Nw: "10 * (m * a / 2 + M * d * a / L) / h", mu: "Nw / ((m + M) * 10)" },
          figure: figs[1],
          text: X((w) => w("{L} m uzunluğunda, {m} kg kütleli türdeş bir alüminyum merdiven sürtünmesiz bir duvara yaslanmıştır. Merdivenin ayağı duvardan a = {a} m uzakta, duvara dayanan üst ucu ise yerden h = {h} m yüksektedir. {M} kg kütleli bir boyacı, merdiven boyunca ayaktan d = {d} m tırmanıp duruyor ve merdiven dengede kalıyor. " + SON[0],
            "A uniform aluminium ladder {L} m long with a mass of {m} kg leans against a frictionless wall. The foot of the ladder is a = {a} m from the wall, and its upper end, which rests against the wall, is h = {h} m above the floor. A painter of mass {M} kg climbs d = {d} m up the ladder from its foot and stops; the ladder stays in equilibrium. " + SON[1],
            "Eine homogene Aluminiumleiter der Länge {L} m und der Masse {m} kg lehnt an einer reibungsfreien Wand. Der Fuß der Leiter ist a = {a} m von der Wand entfernt, ihr oberes Ende liegt h = {h} m über dem Boden an der Wand an. Ein Maler der Masse {M} kg steigt vom Fuß aus d = {d} m an der Leiter hinauf und bleibt stehen; die Leiter bleibt im Gleichgewicht. " + SON[2])),
          parts: [
            P("N", "Nw", 0, NW, [
              "Ayağa göre tork alınır (zeminin iki kuvveti düşer). Duvarın kuvveti yataydır, kolu h = {h} m. Merdivenin ağırlığının yatay kolu a/2 = {=a/2} m, boyacınınki d·a/L = {=d*a/L:2} m. N<sub>duvar</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{=d*a/L:2} → N<sub>duvar</sub> ≈ {Nw:0} N.",
              "Take torques about the foot (both floor forces drop out). The wall force is horizontal with lever arm h = {h} m. The horizontal arm of the ladder's weight is a/2 = {=a/2} m, the painter's d·a/L = {=d*a/L:2} m. N<sub>wall</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{=d*a/L:2} → N<sub>wall</sub> ≈ {Nw:0} N.",
              "Drehmomente um den Fuß (beide Bodenkräfte fallen heraus). Die Wandkraft ist waagerecht mit dem Hebelarm h = {h} m. Der waagerechte Arm des Leitergewichts ist a/2 = {=a/2} m, der des Malers d·a/L = {=d*a/L:2} m. N<sub>Wand</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{=d*a/L:2} → N<sub>Wand</sub> ≈ {Nw:0} N."]),
            P("", "mu", 2, MU, [
              "Yatay denge: zeminin sürtünme kuvveti f = N<sub>duvar</sub> ≈ {Nw:0} N. Düşey denge: N<sub>zemin</sub> = (m + M)·g = {=(m+M)*10} N. Kaymama koşulu f ≤ μ·N<sub>zemin</sub> → μ ≥ {Nw:0} / {=(m+M)*10} ≈ {mu:2}.",
              "Horizontal balance: the friction force of the floor is f = N<sub>wall</sub> ≈ {Nw:0} N. Vertical balance: N<sub>floor</sub> = (m + M)·g = {=(m+M)*10} N. No slipping requires f ≤ μ·N<sub>floor</sub> → μ ≥ {Nw:0} / {=(m+M)*10} ≈ {mu:2}.",
              "Waagerechtes Gleichgewicht: die Reibungskraft des Bodens ist f = N<sub>Wand</sub> ≈ {Nw:0} N. Senkrechtes Gleichgewicht: N<sub>Boden</sub> = (m + M)·g = {=(m+M)*10} N. Kein Rutschen: f ≤ μ·N<sub>Boden</sub> → μ ≥ {Nw:0} / {=(m+M)*10} ≈ {mu:2}."]),
          ],
        },
        { // k2: duvara yaslanmış raf tahtası; sonra üst ucuna torba asılıyor — sürtünme kuvveti
          vars: { p: { values: [1, 2, 3, 4] }, a: "pick(p, 0.7, 1.2, 0.5, 0.8)", h: "pick(p, 2.4, 1.6, 1.2, 1.5)", L: "pick(p, 2.5, 2, 1.3, 1.7)",
            m: { values: [4, 5, 6, 8] }, M: { values: [2, 3, 4, 5] }, Nw: "10 * m * a / (2 * h)", f2: "10 * (m / 2 + M) * a / h" },
          figure: figs[2],
          text: X((w) => w("Taşınma sırasında {m} kg kütleli türdeş, uzun bir raf tahtası parke zemine dik olmayan biçimde, sürtünmesiz bir duvara yaslanmıştır. Tahtanın alt ucu duvardan a = {a} m uzakta, duvara dayanan üst ucu yerden h = {h} m yüksektedir; zemin tahtanın kaymasını önleyecek kadar pürüzlüdür. Sonra tahtanın üst ucundaki çiviye {M} kg kütleli bir torba asılıyor; tahta yine kaymıyor. " + SON[0],
            "During a move, a long uniform shelf board of mass {m} kg is leaned at a slant against a frictionless wall, standing on a parquet floor. The lower end of the board is a = {a} m from the wall and its upper end, which rests against the wall, is h = {h} m above the floor; the floor is rough enough to keep the board from slipping. Then a bag of mass {M} kg is hung on a nail at the upper end of the board; the board still does not slip. " + SON[1],
            "Bei einem Umzug lehnt ein langes homogenes Regalbrett der Masse {m} kg schräg an einer reibungsfreien Wand und steht auf Parkett. Das untere Ende ist a = {a} m von der Wand entfernt, das obere Ende liegt h = {h} m über dem Boden an der Wand an; der Boden ist rau genug, damit das Brett nicht rutscht. Dann wird an einen Nagel am oberen Ende eine Tasche der Masse {M} kg gehängt; das Brett rutscht weiterhin nicht. " + SON[2])),
          parts: [
            P("N", "Nw", 1, ["Torba asılmadan önce duvarın tahtaya uyguladığı tepki kuvveti kaç N'dur?", "Before the bag is hung, what is the reaction force exerted by the wall on the board, in N?", "Wie groß ist die Kraft der Wand auf das Brett in N, bevor die Tasche aufgehängt wird?"], [
              "Alt uca göre tork: N<sub>duvar</sub>·h = m·g·(a/2) → N<sub>duvar</sub> = {=m*10}·{=a/2} / {h} ≈ {Nw:1} N.",
              "Torques about the lower end: N<sub>wall</sub>·h = m·g·(a/2) → N<sub>wall</sub> = {=m*10}·{=a/2} / {h} ≈ {Nw:1} N.",
              "Drehmomente um das untere Ende: N<sub>Wand</sub>·h = m·g·(a/2) → N<sub>Wand</sub> = {=m*10}·{=a/2} / {h} ≈ {Nw:1} N."]),
            P("N", "f2", 1, ["Torba asıldıktan sonra zeminin tahtaya uyguladığı sürtünme kuvveti kaç N'dur?", "After the bag is hung, what is the friction force exerted by the floor on the board, in N?", "Wie groß ist die Reibungskraft des Bodens auf das Brett in N, nachdem die Tasche aufgehängt ist?"], [
              "Torbanın ağırlığı üst uçtan etki eder, yatay kolu a = {a} m. N'<sub>duvar</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{a} → N'<sub>duvar</sub> ≈ {f2:1} N. Yatay dengede sürtünme duvarın kuvvetini dengeler: f = N'<sub>duvar</sub> ≈ {f2:1} N.",
              "The bag's weight acts at the upper end with horizontal arm a = {a} m. N'<sub>wall</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{a} → N'<sub>wall</sub> ≈ {f2:1} N. In horizontal balance friction cancels the wall force: f = N'<sub>wall</sub> ≈ {f2:1} N.",
              "Das Gewicht der Tasche greift am oberen Ende an, waagerechter Arm a = {a} m. N'<sub>Wand</sub>·{h} = {=m*10}·{=a/2} + {=M*10}·{a} → N'<sub>Wand</sub> ≈ {f2:1} N. Im waagerechten Gleichgewicht hebt die Reibung die Wandkraft auf: f = N'<sub>Wand</sub> ≈ {f2:1} N."]),
          ],
        },
        { // k3: kütüphane merdiveni — μ verilmiş; görevli d0'dayken duvar kuvveti, kaymadan çıkabileceği en uzak nokta
          vars: { p: { values: [1, 2, 3, 4] }, L: "pick(p, 3, 2.5, 3.4, 2.6)", a: "pick(p, 1.8, 0.7, 1.6, 1)", h: "pick(p, 2.4, 2.4, 3, 2.4)",
            m: { values: [8, 10, 12] }, mu: { values: [0.25, 0.3, 0.35, 0.4] }, M: { values: [50, 55, 60, 65, 70] }, d0: { values: [0.6, 0.8, 1] },
            Nw: "10 * (m * a / 2 + M * d0 * a / L) / h", dm: "L * (mu * (m + M) * h - m * a / 2) / (M * a)" },
          where: ["dm < L - 0.1", "dm > d0 + 0.3"],
          figure: figs[3],
          text: X((w) => w("Bir kütüphanede {L} m uzunluğunda, {m} kg kütleli türdeş bir merdiven, raflar önündeki sürtünmesiz bir duvar panosuna yaslanmıştır. Merdivenin ayağı duvardan a = {a} m uzakta, üst ucu yerden h = {h} m yüksektedir. Merdivenle zemin arasındaki statik sürtünme katsayısı μ = {mu} olarak verilmiştir. {M} kg kütleli bir kütüphane görevlisi merdivene çıkmaya başlıyor. " + SON[0],
            "In a library, a uniform ladder {L} m long with a mass of {m} kg leans against a frictionless wall panel in front of the shelves. The foot of the ladder is a = {a} m from the wall and its upper end is h = {h} m above the floor. The coefficient of static friction between the ladder and the floor is {mu}. A librarian of mass {M} kg starts to climb the ladder. " + SON[1],
            "In einer Bibliothek lehnt eine homogene Leiter der Länge {L} m und der Masse {m} kg an einer reibungsfreien Wandverkleidung vor den Regalen. Der Fuß der Leiter ist a = {a} m von der Wand entfernt, ihr oberes Ende h = {h} m über dem Boden. Die Haftreibungszahl zwischen Leiter und Boden ist {mu}. Eine Bibliothekarin der Masse {M} kg beginnt, die Leiter hinaufzusteigen. " + SON[2])),
          parts: [
            P("N", "Nw", 0, ["Görevli, merdiven boyunca ayaktan d₀ = {d0} m uzaktaki basamakta dururken duvarın merdivene uyguladığı tepki kuvveti kaç N'dur?", "While the librarian stands on the rung d₀ = {d0} m from the foot (measured along the ladder), what is the reaction force exerted by the wall on the ladder, in N?", "Wie groß ist die Kraft der Wand auf die Leiter in N, während die Bibliothekarin auf der Sprosse d₀ = {d0} m vom Fuß (längs der Leiter gemessen) steht?"], [
              "Ayağa göre tork: N<sub>duvar</sub>·h = m·g·(a/2) + M·g·(d₀·a/L) = {=m*10}·{=a/2} + {=M*10}·{=d0*a/L:3} → N<sub>duvar</sub> ≈ {Nw:0} N.",
              "Torques about the foot: N<sub>wall</sub>·h = m·g·(a/2) + M·g·(d₀·a/L) = {=m*10}·{=a/2} + {=M*10}·{=d0*a/L:3} → N<sub>wall</sub> ≈ {Nw:0} N.",
              "Drehmomente um den Fuß: N<sub>Wand</sub>·h = m·g·(a/2) + M·g·(d₀·a/L) = {=m*10}·{=a/2} + {=M*10}·{=d0*a/L:3} → N<sub>Wand</sub> ≈ {Nw:0} N."]),
            P("m", "dm", 2, ["Görevli merdiven boyunca ayaktan en çok kaç m uzağa çıkabilir (merdiven kaymaya başlamadan)?", "How far along the ladder from the foot, in m, can the librarian climb at most before the ladder starts to slip?", "Wie viele Meter längs der Leiter vom Fuß kann die Bibliothekarin höchstens steigen, bevor die Leiter zu rutschen beginnt?"], [
              "Kaymanın sınırında f = μ·N<sub>zemin</sub> = {mu}·{=(m+M)*10} = {=mu*(m+M)*10:1} N ve yatay dengeden N<sub>duvar</sub> = f. Ayağa göre tork: {=mu*(m+M)*10:1}·{h} = {=m*10}·{=a/2} + {=M*10}·(d·{a}/{L}) → d ≈ {dm:2} m.",
              "At the limit of slipping f = μ·N<sub>floor</sub> = {mu}·{=(m+M)*10} = {=mu*(m+M)*10:1} N, and horizontal balance gives N<sub>wall</sub> = f. Torques about the foot: {=mu*(m+M)*10:1}·{h} = {=m*10}·{=a/2} + {=M*10}·(d·{a}/{L}) → d ≈ {dm:2} m.",
              "An der Rutschgrenze ist f = μ·N<sub>Boden</sub> = {mu}·{=(m+M)*10} = {=mu*(m+M)*10:1} N, und aus dem waagerechten Gleichgewicht folgt N<sub>Wand</sub> = f. Drehmomente um den Fuß: {=mu*(m+M)*10:1}·{h} = {=m*10}·{=a/2} + {=M*10}·(d·{a}/{L}) → d ≈ {dm:2} m."]),
          ],
        },
        { // k4: duvara dayalı kalas — önce a1'de duvar kuvveti; ayağı a2'ye çekilince kaymaması için en küçük μ
          vars: { L: { values: [3, 4, 5] }, m: { values: [15, 20, 25, 30] }, a1: { values: [0.8, 1, 1.2] }, s2: { values: [0.6, 0.8, 1] }, a2: "a1 + s2",
            h1: "sqrt(L * L - a1 * a1)", h2: "sqrt(L * L - a2 * a2)", Nw: "10 * m * a1 / (2 * h1)", mu: "a2 / (2 * h2)" },
          where: ["mu <= 0.6"],
          figure: figs[4],
          text: X((w) => w("Bir şantiyede {L} m uzunluğunda, {m} kg kütleli türdeş bir kalas sürtünmesiz bir duvara yaslanmıştır; kalasın alt ucu beton zeminde, duvardan a₁ = {a1} m uzaktadır. Bir işçi daha sonra kalasın alt ucunu duvardan uzaklaştırıp a₂ = {a2} m uzağa koyuyor; kalasın üst ucu yine duvara dayanıyor. " + SON[0],
            "On a building site, a uniform plank {L} m long with a mass of {m} kg leans against a frictionless wall; its lower end stands on the concrete floor a₁ = {a1} m from the wall. A worker later pulls the lower end away from the wall and puts it down a₂ = {a2} m from the wall; the upper end still rests against the wall. " + SON[1],
            "Auf einer Baustelle lehnt eine homogene Bohle der Länge {L} m und der Masse {m} kg an einer reibungsfreien Wand; ihr unteres Ende steht auf dem Betonboden a₁ = {a1} m von der Wand entfernt. Später zieht ein Arbeiter das untere Ende von der Wand weg und stellt es a₂ = {a2} m von der Wand entfernt ab; das obere Ende liegt weiter an der Wand an. " + SON[2])),
          parts: [
            P("N", "Nw", 1, ["İlk durumda (a₁) duvarın kalasa uyguladığı tepki kuvveti kaç N'dur?", "In the first position (a₁), what is the reaction force exerted by the wall on the plank, in N?", "Wie groß ist in der ersten Lage (a₁) die Kraft der Wand auf die Bohle in N?"], [
              "Üst ucun yüksekliği h₁ = √(L² − a₁²) = √({L}² − {a1}²) ≈ {h1:3} m. Alt uca göre tork: N<sub>duvar</sub>·h₁ = m·g·(a₁/2) → N<sub>duvar</sub> = {=m*10}·{=a1/2} / {h1:3} ≈ {Nw:1} N.",
              "Height of the upper end h₁ = √(L² − a₁²) = √({L}² − {a1}²) ≈ {h1:3} m. Torques about the lower end: N<sub>wall</sub>·h₁ = m·g·(a₁/2) → N<sub>wall</sub> = {=m*10}·{=a1/2} / {h1:3} ≈ {Nw:1} N.",
              "Höhe des oberen Endes h₁ = √(L² − a₁²) = √({L}² − {a1}²) ≈ {h1:3} m. Drehmomente um das untere Ende: N<sub>Wand</sub>·h₁ = m·g·(a₁/2) → N<sub>Wand</sub> = {=m*10}·{=a1/2} / {h1:3} ≈ {Nw:1} N."]),
            P("", "mu", 2, ["İkinci durumda (a₂) kalasın kaymaması için zeminle kalas arasındaki statik sürtünme katsayısı en az ne olmalıdır?", "In the second position (a₂), what is the smallest coefficient of static friction between the floor and the plank that keeps the plank from slipping?", "Wie groß muss in der zweiten Lage (a₂) die Haftreibungszahl zwischen Boden und Bohle mindestens sein, damit die Bohle nicht rutscht?"], [
              "h₂ = √({L}² − {a2}²) ≈ {h2:3} m. Tork: N<sub>duvar</sub> = m·g·a₂/(2h₂) ≈ {=10*m*a2/(2*h2):1} N; f = N<sub>duvar</sub>, N<sub>zemin</sub> = m·g = {=m*10} N → μ ≥ f/N<sub>zemin</sub> = a₂/(2h₂) ≈ {mu:2} (kütleden bağımsız).",
              "h₂ = √({L}² − {a2}²) ≈ {h2:3} m. Torques: N<sub>wall</sub> = m·g·a₂/(2h₂) ≈ {=10*m*a2/(2*h2):1} N; f = N<sub>wall</sub>, N<sub>floor</sub> = m·g = {=m*10} N → μ ≥ f/N<sub>floor</sub> = a₂/(2h₂) ≈ {mu:2} (independent of the mass).",
              "h₂ = √({L}² − {a2}²) ≈ {h2:3} m. Drehmomente: N<sub>Wand</sub> = m·g·a₂/(2h₂) ≈ {=10*m*a2/(2*h2):1} N; f = N<sub>Wand</sub>, N<sub>Boden</sub> = m·g = {=m*10} N → μ ≥ f/N<sub>Boden</sub> = a₂/(2h₂) ≈ {mu:2} (unabhängig von der Masse)."]),
          ],
        },
        { // k5: itfaiye merdiveni — türdeş değil (G alt uca yakın); itfaiyeci tepede, sonra iniyor
          vars: { p: { values: [1, 2, 3, 4] }, L: "pick(p, 10, 12.5, 7.5, 6.5)", a: "pick(p, 2.8, 3.5, 2.1, 2.5)", h: "pick(p, 9.6, 12, 7.2, 6)", c: "0.4 * L",
            m: { values: [40, 50, 60] }, M: { values: [80, 85, 90, 95] }, q2: { values: [0.4, 0.5, 0.6] }, d2: "q2 * L",
            Nw: "10 * (m * c * a / L + M * a) / h", f2: "10 * (m * c * a / L + M * d2 * a / L) / h" },
          figure: figs[5],
          text: X((w) => w("{L} m uzunluğundaki, {m} kg kütleli bir itfaiye merdiveni sürtünmesiz bir bina duvarına yaslanmıştır. Merdiven türdeş değildir; ağırlık merkezi G, merdiven boyunca alt uçtan c = {c} m uzaktadır. Merdivenin ayağı duvardan a = {a} m uzakta, üst ucu yerden h = {h} m yüksektedir. Donanımıyla birlikte {M} kg kütleli bir itfaiyeci merdivenin en üst ucuna çıkıyor; zemin merdivenin kaymasını önleyecek kadar pürüzlüdür. " + SON[0],
            "A fire ladder {L} m long with a mass of {m} kg leans against the frictionless wall of a building. The ladder is not uniform: its centre of mass G is c = {c} m from the lower end, measured along the ladder. The foot is a = {a} m from the wall and the upper end is h = {h} m above the ground. A firefighter whose mass with equipment is {M} kg climbs to the very top of the ladder; the ground is rough enough to keep the ladder from slipping. " + SON[1],
            "Eine Feuerwehrleiter der Länge {L} m und der Masse {m} kg lehnt an der reibungsfreien Wand eines Gebäudes. Die Leiter ist nicht homogen: ihr Schwerpunkt G liegt längs der Leiter c = {c} m vom unteren Ende entfernt. Der Fuß ist a = {a} m von der Wand entfernt, das obere Ende h = {h} m über dem Boden. Ein Feuerwehrmann, mit Ausrüstung {M} kg schwer, steigt bis ganz nach oben; der Boden ist rau genug, damit die Leiter nicht rutscht. " + SON[2])),
          parts: [
            P("N", "Nw", 0, ["İtfaiyeci en üst uçtayken duvarın merdivene uyguladığı tepki kuvveti kaç N'dur?", "While the firefighter is at the top end, what is the reaction force exerted by the wall on the ladder, in N?", "Wie groß ist die Kraft der Wand auf die Leiter in N, während der Feuerwehrmann am oberen Ende ist?"], [
              "Ayağa göre tork. G'nin yatay kolu c·a/L = {=c*a/L:3} m, itfaiyecinin (üst uçta) kolu a = {a} m: N<sub>duvar</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{a} → N<sub>duvar</sub> ≈ {Nw:0} N.",
              "Torques about the foot. The horizontal arm of G is c·a/L = {=c*a/L:3} m, that of the firefighter (at the top) is a = {a} m: N<sub>wall</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{a} → N<sub>wall</sub> ≈ {Nw:0} N.",
              "Drehmomente um den Fuß. Der waagerechte Arm von G ist c·a/L = {=c*a/L:3} m, der des Feuerwehrmanns (oben) a = {a} m: N<sub>Wand</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{a} → N<sub>Wand</sub> ≈ {Nw:0} N."]),
            P("N", "f2", 0, ["İtfaiyeci merdiven boyunca alt uçtan {d2} m uzaktaki basamağa indiğinde zeminin merdivene uyguladığı sürtünme kuvveti kaç N olur?", "When the firefighter climbs down to the rung {d2} m from the lower end (along the ladder), what is the friction force exerted by the ground on the ladder, in N?", "Wie groß ist die Reibungskraft des Bodens auf die Leiter in N, wenn der Feuerwehrmann bis zur Sprosse {d2} m vom unteren Ende (längs der Leiter) hinabgestiegen ist?"], [
              "İtfaiyecinin yeni yatay kolu {d2}·{a}/{L} = {=d2*a/L:3} m. N'<sub>duvar</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{=d2*a/L:3} → N'<sub>duvar</sub> ≈ {f2:0} N. Yatay denge: f = N'<sub>duvar</sub> ≈ {f2:0} N (itfaiyeci indikçe gereken sürtünme azalır).",
              "The firefighter's new horizontal arm is {d2}·{a}/{L} = {=d2*a/L:3} m. N'<sub>wall</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{=d2*a/L:3} → N'<sub>wall</sub> ≈ {f2:0} N. Horizontal balance: f = N'<sub>wall</sub> ≈ {f2:0} N (as the firefighter climbs down, less friction is needed).",
              "Der neue waagerechte Arm des Feuerwehrmanns ist {d2}·{a}/{L} = {=d2*a/L:3} m. N'<sub>Wand</sub>·{h} = {=m*10}·{=c*a/L:3} + {=M*10}·{=d2*a/L:3} → N'<sub>Wand</sub> ≈ {f2:0} N. Waagerechtes Gleichgewicht: f = N'<sub>Wand</sub> ≈ {f2:0} N (je tiefer er steigt, desto weniger Reibung ist nötig)."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-tork-vinc-kol-acik: karşı ağırlıklı kollar (yazılı) — madde 1 karşı ağırlığın konumu/kütlesi, madde 2 yeni konum ya da destek kuvveti ----------
  { // aile tork-vinc-kol
    const { L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const SON = ["Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)", "Answer the questions below. (g = 10 m/s²)", "Beantworte die folgenden Fragen. (g = 10 m/s²)"];
    const figs = {
      1: (v, f) => { // kule vinci: ön kol 40 m, arka kol 15 m; karşı ağırlık x'te (ölçeksiz konum)
        const s = f.svg(340, 250), yj = 70, yg = 236, sc = 5.4, xt = 20 + 15 * sc, xY = xt + v.d1 * sc, xG = xt + v.rk * sc, xC = xt - 0.55 * 15 * sc;
        s.add(f.ground(xt - 40, xt + 40, yg), f.rect(xt - 6, yj, 12, yg - yj, "obj"));
        for (let y = yj + 10; y < yg - 16; y += 16) s.add(f.line(xt - 6, y, xt + 6, y + 16, "thin"));
        s.add(f.rect(20, yj - 6, 55 * sc, 6, "obj"), f.line(xt, yj - 6, xt, yj - 30), f.line(xt, yj - 30, 20 + 2, yj - 6, "thin"), f.line(xt, yj - 30, xt + 40 * sc - 2, yj - 6, "thin"));
        s.add(f.rect(xC - 13, yj, 26, 20, "obj"), et(f, xC, yj + 14, "C", "middle"), f.rect(xY - 7, yj, 14, 6, "obj"), f.line(xY, yj + 6, xY, yj + 70), f.rect(xY - 15, yj + 70, 30, 22, "obj"), et(f, xY, yj + 85, "M", "middle"));
        s.add(f.dot(xG, yj - 3, 3), f.text(xG, yj + 14, "G", { cls: "b", halo: true }));
        s.add(f.dimH(xt, xG, 22, "r = " + f.$("rk") + " m", false, true), f.dashed(xG, 24, xG, yj - 7));
        s.add(f.dimH(xC, xt, yj + 34, "", true, true), f.text(xt - 10, yj + 48, "x = ?", { cls: "mut", halo: true, a: "end" }), f.dimH(xt, xY, yj + 44, "d₁ = " + f.$("d1") + " m", true, true));
        s.add(veri(f, 200, 186, ["M = " + f.$("M") + " t", FC(f, "kol: ", "jib: ", "Ausleger: ") + f.$("mk") + " t", "C = " + f.$("C") + " t"]));
        return s;
      },
      2: (v, f) => { // kantar: askı O, yük kancası b solda, topuz x sağda (ölçeksiz)
        const s = f.svg(340, 200), y = 80, xO = 96, xb = xO - 40, xp = xO + 160;
        s.add(f.line(xO, 12, xO, y - 8), f.circle(xO, y - 8, 5, "obj"), f.rect(xO - 30, y - 3, 250, 6, "obj", 2), f.dot(xO, y, 2.5));
        for (let i = 1; i < 14; i++) s.add(f.line(xO + i * 15, y - 3, xO + i * 15, y - 7, "thin"));
        s.add(f.line(xb, y + 3, xb, y + 40), f.nesne("basket", xb - 20, y + 40, 40, 30, ""), et(f, xb - 26, y + 60, "M", "end"));
        s.add(f.line(xp, y + 3, xp, y + 16), f.nesne("weight", xp - 11, y + 16, 22, 24, ""), et(f, xp + 16, y + 30, "m_t"));
        s.add(f.text(xO + 10, y + 14, "O", { cls: "b", halo: true, a: "start" }), f.dimH(xb, xO, y - 22, "b", false, true), f.dimH(xO, xp, y + 60, "x = ?", true, true));
        s.add(veri(f, 150, 22, ["b = " + f.$("b") + " cm", "m_t = " + f.$("mp") + " kg"]), et(f, 150, 186, OLC(f), "start", 11));
        return s;
      },
      3: (v, f) => { // şaduf: direk, uzun kolda kova, kısa kolda taş (ölçekli)
        const s = f.svg(340, 220), y = 60, sc = 52, xO = 30 + v.lt * sc + 10, xk = xO + v.lk * sc, xt = xO - v.lt * sc;
        s.add(f.ground(10, 330, 200), f.rect(xO - 5, y + 4, 10, 196 - y, "obj"), f.poly([[xO, y + 4], [xO - 8, y + 14], [xO + 8, y + 14]], "obj"));
        s.add(f.rect(xt, y - 4, xk - xt, 8, "obj", 2), f.dot(xO, y, 2.5), f.text(xO, y - 14, "O", { cls: "b", halo: true }));
        s.add(f.nesne("stone", xt - 2, y + 4, 30, 24, ""), et(f, xt + 13, y + 40, "C = ?", "middle"));
        s.add(f.line(xk - 3, y + 4, xk - 3, y + 92), f.nesne("bucket", xk - 17, y + 92, 28, 28, ""), f.rect(xk - 40, y + 124, 64, 16, "ghost", 1));
        s.add(f.dimH(xt, xO, y - 26, "ℓ₁ = " + f.$("lt") + " m", false, true), f.dimH(xO, xk, y - 26, "ℓ₂ = " + f.$("lk") + " m", false, true));
        s.add(veri(f, xO + 18, y + 30, [FC(f, "direk: ", "pole: ", "Stange: ") + f.$("ms") + " kg", FC(f, "dolu kova: ", "full bucket: ", "voller Eimer: ") + f.$("Md") + " kg"]));
        return s;
      },
      4: (v, f) => { // otopark bariyeri: mil O, sağda kol, solda karşı ağırlık; levha (sonra) hayalet
        const s = f.svg(340, 190), y = 80, sc = 270 / 5.2, xO = 54, xe = xO + v.l * sc, xc = xO - v.b * sc, xs = xO + v.ps * sc;
        s.add(f.ground(10, 330, 176), f.rect(xO - 16, y, 32, 96, "obj", 2), f.rect(xc - 12, y - 10, 24, 20, "obj"), f.line(xc, y, xO, y, "ln thick"));
        s.add(f.rect(xO, y - 4, xe - xO, 8, "obj", 3), f.dot(xO, y, 3), f.text(xO, y + 20, "O", { cls: "b", halo: true }));
        for (let x = xO + 18; x < xe - 10; x += 30) s.add(f.rect(x, y - 4, 12, 8, "liq3"));
        s.add(f.rect(xs - 16, y + 6, 32, 22, "ghost", 2), et(f, xs, y + 40, FC(f, "levha (sonra)", "sign (later)", "Schild (später)"), "middle", 11));
        s.add(f.dimH(xc, xO, y - 24, "b", false, true), f.dimH(xO, xe, y - 46, "ℓ = " + f.$("l") + " m", false, true), f.dimH(xO, xs, y + 60, "s = " + f.$("ps") + " m", true, true));
        s.add(et(f, xc - 16, y + 2, "C", "end"), veri(f, 200, 132, ["m = " + f.$("ma") + " kg", "b = " + f.$("b") + " m"]));
        return s;
      },
      5: (v, f) => { // omuzda sırık: önde (sağda) ve arkada kova (ölçeksiz)
        const s = f.svg(340, 210), yb = 196, hk = 116, cx = 150, ys = yb - hk * 0.75, xF = 300, xR = 30;
        s.add(f.ground(10, 330, yb), f.kisi(cx, yb, hk, 1), f.line(xR, ys, xF, ys, "ln thick"));
        s.add(f.line(xF - 4, ys, xF - 4, ys + 40), f.nesne("bucket", xF - 22, ys + 40, 34, 32, ""), f.line(xR + 4, ys, xR + 4, ys + 40), f.nesne("bucket", xR - 12, ys + 40, 32, 30, ""));
        s.add(et(f, xF - 30, ys + 58, "M₁", "end"), et(f, xR + 26, ys + 56, "M₂"), f.dimH(cx, xF - 4, ys - 44, "x = ?", false, true), f.dimH(xR + 4, xF - 4, 32, "ℓ = " + f.$("l") + " m", false, true));
        s.add(f.text(xF - 2, ys - 8, FC(f, "ön", "front", "vorn"), { cls: "mut", size: 11, halo: true }), et(f, 14, 56, OLC(f), "start", 11));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-vinc-kol-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-vinc-kol", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [P("m", "x1", 1, ["Karşı ağırlık dayanak noktasından kaç m uzakta olmalıdır?", "How far from the pivot, in m, must the counterweight be?", "Wie viele Meter vom Drehpunkt muss das Gegengewicht sein?"], ["Σ τ = 0", "Σ τ = 0", "Σ τ = 0"]),
        P("m", "x2", 1, ["Yeni durumda karşı ağırlık kaç m uzakta olmalıdır?", "In the new situation, how far away must the counterweight be, in m?", "Wie viele Meter entfernt muss das Gegengewicht in der neuen Lage sein?"], ["Σ τ = 0", "Σ τ = 0", "Σ τ = 0"])],
      scenarios: [
        { // k1: kule vinci — yük d1'de: karşı ağırlığın konumu; araba d2'ye kayınca yeni konum
          vars: { M: { values: [2, 3, 4, 5] }, d1: { values: [20, 25, 30] }, s2: { values: [5, 10] }, d2: "d1 + s2", mk: { values: [5, 6, 8] }, rk: { values: [8, 10, 12] }, C: { values: [15, 20, 25] },
            x1: "(M * d1 + mk * rk) / C", x2: "(M * d2 + mk * rk) / C" },
          where: ["x2 <= 14", "x1 >= 3"],
          figure: figs[1],
          text: X((w) => w("Bir kule vincinin yatay kolu kule eksenine göre öne 40 m, arkaya 15 m uzanıyor. Kolun (karşı ağırlık hariç) kütlesi {mk} t'dur ve ağırlık merkezi G, kule ekseninin {rk} m önündedir. Arka kol üzerinde kaydırılabilen karşı ağırlığın kütlesi C = {C} t'dur. Vinç, ön koldaki arabaya asılı {M} t'luk bir yükü kule ekseninden d₁ = {d1} m uzakta tutuyor. Kuleye kol nedeniyle tork binmemesi (kolun dengede kalması) isteniyor; halat ve arabanın kütleleri önemsizdir. " + SON[0],
            "The horizontal jib of a tower crane extends 40 m in front of the tower axis and 15 m behind it. The mass of the jib (without the counterweight) is {mk} t, and its centre of mass G is {rk} m in front of the tower axis. The counterweight, which can slide along the rear arm, has a mass of C = {C} t. The crane holds a load of {M} t hanging from the trolley on the front arm at d₁ = {d1} m from the tower axis. The jib is to stay balanced so that it exerts no torque on the tower; the masses of the cable and trolley are negligible. " + SON[1],
            "Der waagerechte Ausleger eines Turmdrehkrans reicht 40 m vor und 15 m hinter die Turmachse. Die Masse des Auslegers (ohne Gegengewicht) beträgt {mk} t, sein Schwerpunkt G liegt {rk} m vor der Turmachse. Das auf dem hinteren Arm verschiebbare Gegengewicht hat die Masse C = {C} t. Der Kran hält eine Last von {M} t an der Laufkatze auf dem vorderen Arm im Abstand d₁ = {d1} m von der Turmachse. Der Ausleger soll im Gleichgewicht bleiben, damit er kein Drehmoment auf den Turm ausübt; Seil und Laufkatze haben vernachlässigbare Masse. " + SON[2])),
          parts: [
            P("m", "x1", 1, ["Karşı ağırlık kule ekseninin kaç m arkasında olmalıdır?", "How many metres behind the tower axis must the counterweight be?", "Wie viele Meter hinter der Turmachse muss das Gegengewicht sein?"], [
              "Kule eksenine göre tork dengesi (g her terimde sadeleşir): C·x = M·d₁ + m<sub>kol</sub>·r → {C}·x = {M}·{d1} + {mk}·{rk} = {=M*d1+mk*rk} → x ≈ {x1:1} m.",
              "Torque balance about the tower axis (g cancels in every term): C·x = M·d₁ + m<sub>jib</sub>·r → {C}·x = {M}·{d1} + {mk}·{rk} = {=M*d1+mk*rk} → x ≈ {x1:1} m.",
              "Drehmomentgleichgewicht um die Turmachse (g kürzt sich überall): C·x = M·d₁ + m<sub>Ausleger</sub>·r → {C}·x = {M}·{d1} + {mk}·{rk} = {=M*d1+mk*rk} → x ≈ {x1:1} m."]),
            P("m", "x2", 1, ["Araba aynı yükle kule ekseninden d₂ = {d2} m uzağa kayarsa, karşı ağırlık kule ekseninin kaç m arkasına kaydırılmalıdır?", "If the trolley moves out with the same load to d₂ = {d2} m from the tower axis, how many metres behind the tower axis must the counterweight be moved to?", "Fährt die Laufkatze mit derselben Last auf d₂ = {d2} m von der Turmachse hinaus, wie viele Meter hinter die Turmachse muss das Gegengewicht verschoben werden?"], [
              "{C}·x' = {M}·{d2} + {mk}·{rk} = {=M*d2+mk*rk} → x' ≈ {x2:1} m (karşı ağırlık {=x2-x1:1} m geriye kayar; arka kol 15 m olduğundan bu mümkündür).",
              "{C}·x' = {M}·{d2} + {mk}·{rk} = {=M*d2+mk*rk} → x' ≈ {x2:1} m (the counterweight moves {=x2-x1:1} m further back; possible, since the rear arm is 15 m long).",
              "{C}·x' = {M}·{d2} + {mk}·{rk} = {=M*d2+mk*rk} → x' ≈ {x2:1} m (das Gegengewicht wandert {=x2-x1:1} m nach hinten; möglich, da der hintere Arm 15 m lang ist)."]),
          ],
        },
        { // k2: çengelli kantar — topuzun konumu; askının (destek) kuvveti
          vars: { b: { values: [4, 5, 6] }, mp: { values: [0.5, 1, 1.5] }, r0: { values: [2, 3] }, M: { values: [3, 4, 5, 6, 8, 10] }, mb: { values: [0.6, 0.8, 1] },
            x1: "r0 + M * b / mp", x2: "(M + mp + mb) * 10" },
          where: ["x1 <= 72"],
          figure: figs[2],
          text: X((w) => w("Bir pazar kantarında (Roma terazisi) çubuk, O noktasından bir askıyla asılıdır. Yük kancası O'nun b = {b} cm solundadır; çubuğun sağ kolunda kütlesi m<sub>t</sub> = {mp} kg olan bir topuz kaydırılabilir. Çubuğun (kanca ve sepet dahil) kütlesi {mb} kg'dır. Sepet boşken çubuk, topuz O'nun {r0} cm sağındayken yatay dengede kalıyor (sıfır çizgisi). Sepete {M} kg'lık patates konuyor ve topuz kaydırılarak çubuk yeniden yatay dengeye getiriliyor. " + SON[0],
            "In a market steelyard, the beam hangs from a hook at point O. The load hook is b = {b} cm to the left of O; a sliding weight (poise) of mass m<sub>t</sub> = {mp} kg can be moved along the right arm. The mass of the beam (including the hook and basket) is {mb} kg. With the basket empty, the beam balances horizontally when the poise is {r0} cm to the right of O (the zero mark). {M} kg of potatoes are put into the basket and the poise is slid until the beam is horizontal again. " + SON[1],
            "Bei einer Marktschnellwaage hängt der Balken im Punkt O an einem Haken. Der Lasthaken ist b = {b} cm links von O; auf dem rechten Arm lässt sich ein Laufgewicht der Masse m<sub>t</sub> = {mp} kg verschieben. Der Balken hat (mit Haken und Korb) die Masse {mb} kg. Bei leerem Korb ist der Balken waagerecht im Gleichgewicht, wenn das Laufgewicht {r0} cm rechts von O sitzt (Nullmarke). In den Korb kommen {M} kg Kartoffeln, und das Laufgewicht wird verschoben, bis der Balken wieder waagerecht ist. " + SON[2])),
          parts: [
            P("cm", "x1", 1, ["Topuz O'dan kaç cm uzakta olmalıdır?", "How far from O, in cm, must the poise be?", "Wie viele Zentimeter von O muss das Laufgewicht sein?"], [
              "Boş kantarda çubuğun kendi torku, topuzun {r0} cm'deki torkuyla dengelenir. Yük eklenince bu iki tork yine birbirini götürür; yükün torkunu topuzun ek kayması dengeler: M·b = m<sub>t</sub>·(x − {r0}) → x = {r0} + {M}·{b}/{mp} = {x1:1} cm.",
              "In the empty steelyard the beam's own torque is balanced by the poise at {r0} cm. With the load these two torques still cancel; the load's torque is balanced by the extra shift of the poise: M·b = m<sub>t</sub>·(x − {r0}) → x = {r0} + {M}·{b}/{mp} = {x1:1} cm.",
              "Bei leerer Waage gleicht das Laufgewicht bei {r0} cm das Eigendrehmoment des Balkens aus. Mit Last heben sich diese beiden weiter auf; das Drehmoment der Last gleicht die zusätzliche Verschiebung aus: M·b = m<sub>t</sub>·(x − {r0}) → x = {r0} + {M}·{b}/{mp} = {x1:1} cm."]),
            P("N", "x2", 0, ["Askının kantara uyguladığı kuvvet kaç N'dur?", "What force, in N, does the hook at O exert on the steelyard?", "Welche Kraft in N übt der Haken in O auf die Waage aus?"], [
              "Kantar dengede ve askı tek düşey destektir: F = (M + m<sub>t</sub> + m<sub>çubuk</sub>)·g = ({M} + {mp} + {mb})·10 = {x2:0} N.",
              "The steelyard is in equilibrium and the hook is the only vertical support: F = (M + m<sub>t</sub> + m<sub>beam</sub>)·g = ({M} + {mp} + {mb})·10 = {x2:0} N.",
              "Die Waage ist im Gleichgewicht und der Haken die einzige senkrechte Stütze: F = (M + m<sub>t</sub> + m<sub>Balken</sub>)·g = ({M} + {mp} + {mb})·10 = {x2:0} N."]),
          ],
        },
        { // k3: kuyu terazisi (şaduf) — dolu kovayı dengeleyen taşın kütlesi; yarım kovada taşın yeni yeri
          vars: { lk: { values: [3, 3.5, 4] }, lt: { values: [1.2, 1.5] }, ms: { values: [10, 12, 15] }, Md: { values: [12, 15, 18, 20] },
            x1: "(Md * lk + ms * (lk - lt) / 2) / lt", Mh: "2 + (Md - 2) / 2", x2: "(Mh * lk + ms * (lk - lt) / 2) / x1" },
          figure: figs[3],
          text: X((w) => w("Bir kuyudan su çekmek için kullanılan kuyu terazisinde (şaduf), türdeş bir direk O noktasında bir sütunun tepesine mafsallıdır. Direğin bir ucu O'dan ℓ₂ = {lk} m uzakta olup ucuna kova asılır; öbür ucu O'dan ℓ₁ = {lt} m uzaktadır ve oraya bir taş bağlanır. Direğin kütlesi {ms} kg, su dolu kovanın kütlesi {Md} kg, boş kovanınki 2 kg'dır. Direğin yatay dengede kalması isteniyor. " + SON[0],
            "In a well sweep (shadoof) used to draw water from a well, a uniform pole is pivoted at point O on top of a post. One end of the pole is ℓ₂ = {lk} m from O and the bucket hangs from it; the other end is ℓ₁ = {lt} m from O and a stone is tied there. The pole has a mass of {ms} kg, the bucket full of water {Md} kg and the empty bucket 2 kg. The pole is to stay horizontal in equilibrium. " + SON[1],
            "Bei einem Ziehbrunnen (Schaduf) ist eine homogene Stange im Punkt O drehbar auf einem Pfosten gelagert. Ein Ende der Stange ist ℓ₂ = {lk} m von O entfernt, dort hängt der Eimer; das andere Ende ist ℓ₁ = {lt} m von O entfernt, dort ist ein Stein festgebunden. Die Stange hat die Masse {ms} kg, der volle Eimer {Md} kg und der leere 2 kg. Die Stange soll waagerecht im Gleichgewicht bleiben. " + SON[2])),
          parts: [
            P("kg", "x1", 1, ["Dolu kovayı dengeleyen taşın kütlesi kaç kg'dır?", "What is the mass, in kg, of the stone that balances the full bucket?", "Welche Masse in kg hat der Stein, der den vollen Eimer im Gleichgewicht hält?"], [
              "Direğin ağırlık merkezi ortasındadır: O'dan (ℓ₂ − ℓ₁)/2 = {=(lk-lt)/2} m kova tarafında. O'ya göre tork: C·ℓ₁ = M<sub>kova</sub>·ℓ₂ + m<sub>direk</sub>·{=(lk-lt)/2} → C·{lt} = {Md}·{lk} + {ms}·{=(lk-lt)/2} → C ≈ {x1:1} kg.",
              "The pole's centre of mass is at its middle, (ℓ₂ − ℓ₁)/2 = {=(lk-lt)/2} m from O on the bucket side. Torques about O: C·ℓ₁ = M<sub>bucket</sub>·ℓ₂ + m<sub>pole</sub>·{=(lk-lt)/2} → C·{lt} = {Md}·{lk} + {ms}·{=(lk-lt)/2} → C ≈ {x1:1} kg.",
              "Der Schwerpunkt der Stange liegt in ihrer Mitte, (ℓ₂ − ℓ₁)/2 = {=(lk-lt)/2} m von O auf der Eimerseite. Drehmomente um O: C·ℓ₁ = M<sub>Eimer</sub>·ℓ₂ + m<sub>Stange</sub>·{=(lk-lt)/2} → C·{lt} = {Md}·{lk} + {ms}·{=(lk-lt)/2} → C ≈ {x1:1} kg."]),
            P("m", "x2", 2, ["Kova yalnız yarıya kadar doluysa (kova + su = {Mh} kg), taş direk üzerinde O'dan kaç m uzağa kaydırılmalıdır?", "If the bucket is only half full (bucket + water = {Mh} kg), how far from O, in m, must the stone be moved along the pole?", "Ist der Eimer nur halb voll (Eimer + Wasser = {Mh} kg), wie viele Meter von O muss der Stein auf der Stange verschoben werden?"], [
              "Taşın kütlesi aynı ({x1:1} kg), yalnız kolu değişir: C·x' = {Mh}·{lk} + {ms}·{=(lk-lt)/2} = {=Mh*lk+ms*(lk-lt)/2:1} → x' ≈ {x2:2} m (taş O'ya yaklaşır).",
              "The stone's mass is the same ({x1:1} kg); only its lever arm changes: C·x' = {Mh}·{lk} + {ms}·{=(lk-lt)/2} = {=Mh*lk+ms*(lk-lt)/2:1} → x' ≈ {x2:2} m (the stone moves towards O).",
              "Die Masse des Steins bleibt ({x1:1} kg), nur der Hebelarm ändert sich: C·x' = {Mh}·{lk} + {ms}·{=(lk-lt)/2} = {=Mh*lk+ms*(lk-lt)/2:1} → x' ≈ {x2:2} m (der Stein rückt näher an O)."]),
          ],
        },
        { // k4: otopark bariyeri — karşı ağırlığın kütlesi; levha eklenip yeniden dengelenince mil kuvveti
          vars: { l: { values: [3, 3.5, 4, 5] }, ma: { values: [4, 5, 6, 8] }, b: { values: [0.3, 0.4, 0.5] }, sm: { values: [1, 1.5, 2] }, ps: { values: [1.5, 2, 2.5] },
            x1: "ma * l / 2 / b", x2: "(ma + x1 + sm) * 10" },
          where: ["ps <= l - 0.5", "x1 <= 40"],
          figure: figs[4],
          text: X((w) => w("Bir otopark bariyerinin türdeş alüminyum kolu ℓ = {l} m uzunluğunda ve {ma} kg kütlelidir; kol, bir ucundan O milinin üzerine takılıdır. Motorun kolu kaldırırken zorlanmaması için milin öbür yanında, O'dan b = {b} m uzakta bir karşı ağırlık bulunur ve kol yatay konumda kendiliğinden dengede kalır. Karşı ağırlığı mile bağlayan parçanın kütlesi önemsizdir. " + SON[0],
            "The uniform aluminium arm of a car park barrier is ℓ = {l} m long and has a mass of {ma} kg; it is mounted on shaft O at one end. So that the motor does not strain when lifting the arm, a counterweight sits on the other side of the shaft, b = {b} m from O, and the arm balances by itself in the horizontal position. The mass of the part connecting the counterweight to the shaft is negligible. " + SON[1],
            "Der homogene Aluminiumbaum einer Parkplatzschranke ist ℓ = {l} m lang und hat die Masse {ma} kg; er sitzt mit einem Ende auf der Welle O. Damit sich der Motor beim Anheben nicht anstrengen muss, sitzt auf der anderen Seite der Welle im Abstand b = {b} m von O ein Gegengewicht, und der Baum ist waagerecht von selbst im Gleichgewicht. Die Masse des Verbindungsstücks zum Gegengewicht ist vernachlässigbar. " + SON[2])),
          parts: [
            P("kg", "x1", 1, ["Karşı ağırlığın kütlesi kaç kg'dır?", "What is the mass of the counterweight, in kg?", "Welche Masse in kg hat das Gegengewicht?"], [
              "Kolun ağırlık merkezi O'dan ℓ/2 = {=l/2} m uzakta. O'ya göre tork: C·b = m·(ℓ/2) → C = {ma}·{=l/2} / {b} ≈ {x1:1} kg.",
              "The arm's centre of mass is ℓ/2 = {=l/2} m from O. Torques about O: C·b = m·(ℓ/2) → C = {ma}·{=l/2} / {b} ≈ {x1:1} kg.",
              "Der Schwerpunkt des Baums ist ℓ/2 = {=l/2} m von O entfernt. Drehmomente um O: C·b = m·(ℓ/2) → C = {ma}·{=l/2} / {b} ≈ {x1:1} kg."]),
            P("N", "x2", 0, ["Kola O'dan s = {ps} m uzakta {sm} kg kütleli bir uyarı levhası takılıyor ve karşı ağırlık kaydırılarak kol yeniden yatay dengeye getiriliyor. Dengede mil, kol–karşı ağırlık–levha sistemine kaç N kuvvet uygular?", "A warning sign of mass {sm} kg is fixed to the arm s = {ps} m from O, and the counterweight is slid until the arm balances horizontally again. In equilibrium, what force, in N, does the shaft exert on the arm–counterweight–sign system?", "Am Baum wird s = {ps} m von O ein Warnschild der Masse {sm} kg befestigt, und das Gegengewicht wird verschoben, bis der Baum wieder waagerecht im Gleichgewicht ist. Welche Kraft in N übt die Welle dann auf das System aus Baum, Gegengewicht und Schild aus?"], [
              "Karşı ağırlığın yeri değişse de kütlesi aynıdır ({x1:1} kg). Sistemde mil tek desteğidir; düşey denge: F = (m + C + m<sub>levha</sub>)·g = ({ma} + {x1:1} + {sm})·10 ≈ {x2:0} N. (Karşı ağırlığın yeni yeri: x = ({ma}·{=l/2} + {sm}·{ps}) / {x1:1} ≈ {=(ma*l/2+sm*ps)/x1:2} m.)",
              "The counterweight moves but its mass stays the same ({x1:1} kg). The shaft is the system's only support; vertical balance: F = (m + C + m<sub>sign</sub>)·g = ({ma} + {x1:1} + {sm})·10 ≈ {x2:0} N. (New position of the counterweight: x = ({ma}·{=l/2} + {sm}·{ps}) / {x1:1} ≈ {=(ma*l/2+sm*ps)/x1:2} m.)",
              "Das Gegengewicht wird verschoben, seine Masse bleibt ({x1:1} kg). Die Welle ist die einzige Stütze; senkrechtes Gleichgewicht: F = (m + C + m<sub>Schild</sub>)·g = ({ma} + {x1:1} + {sm})·10 ≈ {x2:0} N. (Neue Lage des Gegengewichts: x = ({ma}·{=l/2} + {sm}·{ps}) / {x1:1} ≈ {=(ma*l/2+sm*ps)/x1:2} m.)"]),
          ],
        },
        { // k5: omuz sırığı iki kova — omzun yeri; öndeki kovadan su dökülünce omuz sabitken elin kuvveti
          vars: { l: { values: [1.5, 1.6, 1.8] }, ms: { values: [1, 1.5, 2] }, M1: { values: [10, 12, 14, 16] }, M2: { values: [6, 8, 10] }, dm: { values: [2, 3, 4] }, ee: { values: [0.25, 0.3] },
            x1: "(ms * l / 2 + M2 * l) / (M1 + M2 + ms)", x2: "dm * 10 * x1 / ee" },
          where: ["x1 > ee + 0.1"],
          figure: figs[5],
          text: X((w) => w("Bir köylü, omzuna koyduğu ℓ = {l} m uzunluğunda, {ms} kg kütleli türdeş bir sırığın iki ucuna asılı kovalarla su taşıyor. Öndeki kovanın kütlesi M₁ = {M1} kg, arkadakininki M₂ = {M2} kg'dır. Köylü sırığı, omzu üzerinde yatay dengede kalacak bir noktadan taşıyor (elleri sırığa kuvvet uygulamıyor). " + SON[0],
            "A villager carries water in two buckets hanging from the ends of a uniform pole ℓ = {l} m long with a mass of {ms} kg, resting on the shoulder. The front bucket has a mass of M₁ = {M1} kg and the rear one M₂ = {M2} kg. The villager supports the pole on the shoulder at the point where it balances horizontally (the hands exert no force on the pole). " + SON[1],
            "Ein Dorfbewohner trägt Wasser in zwei Eimern, die an den Enden einer homogenen Stange der Länge ℓ = {l} m und der Masse {ms} kg auf seiner Schulter hängen. Der vordere Eimer hat die Masse M₁ = {M1} kg, der hintere M₂ = {M2} kg. Er stützt die Stange an der Stelle auf die Schulter, an der sie waagerecht im Gleichgewicht ist (die Hände üben keine Kraft auf die Stange aus). " + SON[2])),
          parts: [
            P("m", "x1", 2, ["Omuz, sırığın ön ucundan kaç m uzaktadır?", "How far from the front end of the pole, in m, is the shoulder?", "Wie viele Meter vom vorderen Ende der Stange ist die Schulter entfernt?"], [
              "Ön uca göre tork alınırsa omzun kuvveti (F = toplam ağırlık) x kolundadır: F·x = m<sub>sırık</sub>·g·(ℓ/2) + M₂·g·ℓ, F = ({M1} + {M2} + {ms})·10 = {=(M1+M2+ms)*10} N → x = ({ms}·{=l/2} + {M2}·{l}) / {=M1+M2+ms} ≈ {x1:2} m.",
              "Taking torques about the front end, the shoulder force (F = total weight) acts at arm x: F·x = m<sub>pole</sub>·g·(ℓ/2) + M₂·g·ℓ, F = ({M1} + {M2} + {ms})·10 = {=(M1+M2+ms)*10} N → x = ({ms}·{=l/2} + {M2}·{l}) / {=M1+M2+ms} ≈ {x1:2} m.",
              "Drehmomente um das vordere Ende: die Schulterkraft (F = Gesamtgewicht) wirkt mit dem Arm x: F·x = m<sub>Stange</sub>·g·(ℓ/2) + M₂·g·ℓ, F = ({M1} + {M2} + {ms})·10 = {=(M1+M2+ms)*10} N → x = ({ms}·{=l/2} + {M2}·{l}) / {=M1+M2+ms} ≈ {x1:2} m."]),
            P("N", "x2", 0, ["Öndeki kovadan {dm} kg su dökülüyor. Köylü omzunu kaydırmadan sırığı yatay tutmak için elini omzunun {ee} m önünde sırığa koyup düşey kuvvet uyguluyor. Elin kuvveti kaç N'dur?", "{dm} kg of water spills from the front bucket. Without moving the shoulder, the villager keeps the pole horizontal by putting a hand on the pole {ee} m in front of the shoulder and pushing vertically. What is the force of the hand, in N?", "Aus dem vorderen Eimer laufen {dm} kg Wasser aus. Ohne die Schulter zu verschieben, hält der Dorfbewohner die Stange waagerecht, indem er {ee} m vor der Schulter eine Hand auf die Stange legt und senkrecht drückt. Wie groß ist die Kraft der Hand in N?"], [
              "Omza göre: önceden torklar dengeliydi; öndeki kova {=dm*10} N hafifleyince arka taraf {=dm*10}·{x1:2} ≈ {=dm*10*x1:1} N·m'lik net torkla aşağı döner. Bunu öndeki elin aşağı yönlü kuvveti dengeler: F·{ee} = {=dm*10*x1:1} → F ≈ {x2:0} N (aşağı doğru).",
              "About the shoulder: the torques were balanced; with the front bucket {=dm*10} N lighter, the rear side turns down with a net torque of {=dm*10}·{x1:2} ≈ {=dm*10*x1:1} N·m. The hand in front balances it by pushing down: F·{ee} = {=dm*10*x1:1} → F ≈ {x2:0} N (downwards).",
              "Um die Schulter: vorher waren die Drehmomente im Gleichgewicht; ist der vordere Eimer {=dm*10} N leichter, dreht die Rückseite mit dem Drehmoment {=dm*10}·{x1:2} ≈ {=dm*10*x1:1} N·m nach unten. Die vordere Hand gleicht das durch Drücken nach unten aus: F·{ee} = {=dm*10*x1:1} → F ≈ {x2:0} N (nach unten)."]),
          ],
        },
      ],
    });
  }
})();
