// FİZİK · bhh (12. sınıf) — çoktan seçmeli zor kalıplar (#79, aile40-12).
//   Yay–kütle sisteminde enerjiden hız ve ikinci adım (T/4, konum–hız, kinetik enerji), yüzen cismin salınımı (k = ρ·g·S),
//   titreşen yüzeyde temas kaybı (a_max = ω²A ≤ g).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const et = (f, x, y, s, a = "start", size = 12) => f.text(x, y, s, { a, halo: true, size });
  // çift yönlü düşey ok (titreşim)
  const titresim = (f, x, y1, y2) => f.arrow(x, (y1 + y2) / 2, x, y1, "acc", 7) + f.arrow(x, (y1 + y2) / 2, x, y2, "acc", 7);

  // ---------- fiz12-bhh-yay-enerji-hiz-zor: (1) enerjiden/dengeden genlik ya da en büyük hız, (2) T/4, konum–hız ya da kinetik enerji ----------
  { // aile bhh-yay-enerji-hiz
    const figs = {
      1: (v, f) => { // hava rayı arabası, A kadar çekilmiş
        const s = f.svg(340, 132), Ap = v.A * 6;
        s.add(f.yatayYay({ xW: 24, yZ: 96, xc: 150 + Ap, bw: 46, bh: 26, tur: "cart", ad: "m", zemin: "ray", xEnd: 330, xO: 150, adO: "x = 0", A: Ap, adA: f.$("A") + " cm" }));
        s.add(et(f, 30, 16, "m = " + f.$("m") + " kg"), et(f, 30, 34, "E = " + f.$("E") + " J"), et(f, 236, 16, FC(f, "hava rayı", "air track", "Luftkissenbahn"), "start", 11));
        return s;
      },
      2: (v, f) => { // düşey yay: cisim doğal boyda tutuluyor, denge aşağıda
        const s = f.svg(330, 196), cx = 120, yN = 70, Ap = 24 + v.A * 150;
        s.add(f.duseyYay({ cx, yT: 14, yc: yN, bw: 34, bh: 28, tur: "weight", ad: "m", yO: yN + Ap, adO: FC(f, "denge", "equilibrium", "Gleichgewicht") }));
        s.add(f.line(cx - 43, yN, cx + 43, yN, "dash"), et(f, cx + 50, yN, FC(f, "doğal boy (v = 0)", "natural length (v = 0)", "entspannt (v = 0)")));
        s.add(et(f, 196, 24, "k = " + f.$("k") + " N/m"), et(f, 196, 172, "m = " + f.$("m") + " kg"));
        return s;
      },
      3: (v, f) => { // otomobil gövdesi yaylar üzerinde; boş hâli hayalet, yüklü hâli çökmüş
        const s = f.svg(370, 176), yb = 104, dp = v.d * 4, xs = [96, 236];
        s.add(f.ground(40, 300, 160));
        xs.forEach((x) => s.add(f.circle(x, 144, 15, "obj"), f.dot(x, 144, 2.5), f.yayCiz(x, 144, x, yb, 6, 6)));
        s.add(f.rect(60, yb - dp - 30, 210, 30, "ghost", 6));
        s.add(f.rect(60, yb - 30, 210, 30, "obj", 6), f.poly([[110, yb - 30], [130, yb - 58], [214, yb - 58], [236, yb - 30]], "obj"));
        for (let i = 0; i < 3; i++) s.add(f.circle(146 + i * 26, yb - 46, 5, "obj"));
        s.add(f.dimV(286, yb - dp - 30, yb - 30, "d = " + f.$("d") + " cm", false));
        s.add(et(f, 165, yb - 15, "M = " + f.$("M") + " kg", "middle"), et(f, 8, 20, FC(f, "yolcular: ", "passengers: ", "Insassen: ") + f.$("mp") + " kg"));
        return s;
      },
      4: (v, f) => { // sismometre: çerçeve, yay, kütle, kalem ve kayıt şeridi
        const s = f.svg(340, 176), cx = 80;
        s.add(f.rect(30, 20, 100, 130, "ghost", 4), f.line(30, 20, 130, 20), f.yayCiz(cx, 20, cx, 72, 8, 7), f.rect(cx - 20, 72, 40, 30, "obj", 3), f.text(cx, 87, "m", { cls: "b" }));
        s.add(f.line(cx + 20, 87, 196, 87), f.circle(196, 87, 3, "dot"));
        s.add(f.rect(196, 46, 130, 82, "ghost", 2), f.wave(200, 87, 30, 16, 120));
        s.add(f.ground(20, 140, 150), titresim(f, 160, 62, 112));
        s.add(et(f, 196, 146, "f = " + f.$("f") + " Hz, A = " + f.$("A") + " mm"), et(f, 196, 22, "m = " + f.$("m") + " kg"));
        return s;
      },
      5: (v, f) => { // bungee: köprü, ip, doğal boy / denge / en alt nokta
        const s = f.svg(340, 220), cx = 130, yT = 20, sc = Math.min(9, 140 / (v.d + v.A)), yNat = 52, yEq = yNat + v.d * sc, yLow = yEq + v.A * sc;
        s.add(f.rect(40, yT - 8, 150, 8, "obj"), f.ground(40, 190, yT));
        s.add(f.line(cx, yT, cx, yNat - 18), f.yayCiz(cx, yNat - 18, cx, yLow - 40, 9, 5), f.kisi(cx, yLow, 40));
        s.add(f.line(cx - 40, yNat, cx + 40, yNat, "dash"), et(f, cx + 46, yNat, FC(f, "ip doğal boyda", "cord at natural length", "Seil entspannt"), "start", 11));
        s.add(f.line(cx - 40, yEq, cx + 40, yEq, "dash"), et(f, cx + 46, yEq, FC(f, "denge", "equilibrium", "Gleichgewicht"), "start", 11));
        s.add(f.line(cx - 40, yLow, cx + 40, yLow, "dash"), et(f, cx + 46, yLow, FC(f, "en alt nokta", "lowest point", "tiefster Punkt"), "start", 11));
        s.add(f.dimV(cx - 52, yEq, yLow, "A = " + f.$("A") + " m", true));
        s.add(et(f, 214, 14, "m = " + f.$("m") + " kg"), et(f, 214, 32, "k = " + f.$("k") + " N/m"));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-yay-enerji-hiz-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-yay-enerji-hiz",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: hava rayı arabası — yay enerjisinden v_max, ω = v/A ile dengeye varış süresi (T/4)
          vars: { p: { values: [1, 2, 3, 4] }, m: "pick(p, 0.5, 0.5, 0.25, 0.4)", E: "pick(p, 0.04, 0.09, 0.08, 0.2)", A: { values: [4, 6, 8] },
            v: "sqrt(2 * E / m)", ans: "pi * A / 100 / (2 * v)",
            d1: "2 * pi * A / 100 / v", d2: "pi * A / 100 / v", d3: "A / 100 / v", d4: "pi * A / 100 / (4 * v)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 3), yd("ans", 3)],
          answer: "ans", unit: "s", decimals: 3,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz bir hava rayında {m} kg kütleli araba yatay bir yaya bağlıdır. Araba denge konumundan {A} cm çekilip ilk hızsız bırakılıyor; bırakıldığı anda yayda depolanan enerji {E} J'dür. Araba basit harmonik hareket yaptığına göre, bırakıldıktan sonra denge konumundan ilk kez geçmesi kaç s sürer?",
            "On a frictionless air track a cart of mass {m} kg is attached to a horizontal spring. The cart is pulled {A} cm from equilibrium and released from rest; at that moment the energy stored in the spring is {E} J. The cart performs simple harmonic motion. How long, in s, after release does it pass the equilibrium position for the first time?",
            "Auf einer reibungsfreien Luftkissenbahn ist ein Wagen der Masse {m} kg an einer waagerechten Feder befestigt. Der Wagen wird {A} cm aus der Gleichgewichtslage gezogen und ohne Anfangsgeschwindigkeit losgelassen; in diesem Moment sind in der Feder {E} J gespeichert. Der Wagen schwingt harmonisch. Nach wie vielen Sekunden durchläuft er zum ersten Mal die Gleichgewichtslage?")),
          steps: X((w) => [
            w("1. adım — enerji: denge konumunda yay enerjisinin tamamı kinetik enerjiye dönüşür: ½·{m}·v² = {E} → v<sub>max</sub> = √(2·{E}/{m}) = {v:2} m/s.",
              "Step 1 — energy: at equilibrium all the spring energy has become kinetic energy: ½·{m}·v² = {E} → v<sub>max</sub> = √(2·{E}/{m}) = {v:2} m/s.",
              "Schritt 1 — Energie: in der Gleichgewichtslage ist die ganze Federenergie kinetische Energie: ½·{m}·v² = {E} → v<sub>max</sub> = √(2·{E}/{m}) = {v:2} m/s."),
            w("2. adım — süre: v<sub>max</sub> = ω·A → ω = {v:2} / {=A/100:2} = {=v*100/A:2} rad/s. Uç noktadan dengeye varış çeyrek periyottur: t = T/4 = π/(2ω) ≈ {ans:3} s.",
              "Step 2 — time: v<sub>max</sub> = ω·A → ω = {v:2} / {=A/100:2} = {=v*100/A:2} rad/s. Going from the end point to equilibrium takes a quarter period: t = T/4 = π/(2ω) ≈ {ans:3} s.",
              "Schritt 2 — Zeit: v<sub>max</sub> = ω·A → ω = {v:2} / {=A/100:2} = {=v*100/A:2} rad/s. Vom Umkehrpunkt bis zur Gleichgewichtslage vergeht eine Viertelperiode: t = T/4 = π/(2ω) ≈ {ans:3} s."),
          ]),
        },
        { // k2: düşey yay, cisim doğal boydan bırakılıyor — denge uzaması = genlik, sonra v_max
          vars: { m: { values: [0.2, 0.4, 0.5] }, k: { values: [20, 40, 50, 80] }, A: "m * 10 / k", ans: "sqrt(k / m) * A",
            d1: "sqrt(2 * 10 * A)", d2: "sqrt(k / m) * 2 * A", d3: "k * A / m", d4: "sqrt(k / m) * A / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Tavana asılı, yay sabiti {k} N/m olan düşey bir yayın alt ucuna {m} kg kütleli bir cisim bağlanıyor. Yay doğal boyundayken elle tutulan cisim ilk hızsız bırakılıyor ve düşey doğrultuda basit harmonik hareket yapıyor. Cismin en büyük hızı kaç m/s'dir? (g = 10 m/s²)",
            "A body of mass {m} kg is attached to the lower end of a vertical spring (spring constant {k} N/m) hanging from the ceiling. The body is held with the spring at its natural length and then released from rest; it performs vertical simple harmonic motion. What is the maximum speed of the body, in m/s? (g = 10 m/s²)",
            "An das untere Ende einer an der Decke hängenden senkrechten Feder (Federkonstante {k} N/m) wird ein Körper der Masse {m} kg gehängt. Der Körper wird bei entspannter Feder festgehalten und dann ohne Anfangsgeschwindigkeit losgelassen; er schwingt senkrecht harmonisch. Wie groß ist seine Höchstgeschwindigkeit in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — genlik: denge konumunda k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {A:3} m. Cisim dengenin x<sub>0</sub> üstünden (doğal boydan) ilk hızsız bırakıldığı için genlik A = x<sub>0</sub> = {A:3} m.",
              "Step 1 — amplitude: at equilibrium k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {A:3} m. The body starts from rest x<sub>0</sub> above equilibrium (natural length), so the amplitude is A = x<sub>0</sub> = {A:3} m.",
              "Schritt 1 — Amplitude: in der Gleichgewichtslage gilt k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {A:3} m. Der Körper startet in Ruhe x<sub>0</sub> oberhalb der Gleichgewichtslage (entspannte Feder), also ist A = x<sub>0</sub> = {A:3} m."),
            w("2. adım — en büyük hız (denge konumunda): ω = √(k/m) = √({k}/{m}) ≈ {=sqrt(k/m):2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:2} m/s.",
              "Step 2 — maximum speed (at equilibrium): ω = √(k/m) = √({k}/{m}) ≈ {=sqrt(k/m):2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:2} m/s.",
              "Schritt 2 — Höchstgeschwindigkeit (in der Gleichgewichtslage): ω = √(k/m) = √({k}/{m}) ≈ {=sqrt(k/m):2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:2} m/s."),
          ]),
        },
        { // k3: otomobil süspansiyonu — yolcuların çöktürmesinden k, dolu otomobilin v_max'ı
          vars: { M: { values: [1000, 1200, 1400] }, mp: { values: [150, 240, 300] }, d: { values: [2, 3, 4] }, A: { values: [3, 4, 5] },
            k: "mp * 10 / (d / 100)", w: "sqrt(k / (M + mp))", ans: "A / 100 * w",
            d1: "A / 100 * sqrt(k / M)", d2: "A / 100 * sqrt(k / mp)", d3: "A / 100 * k / (M + mp)", d4: "2 * A / 100 * sqrt(k / (M + mp))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Kütlesi {M} kg olan bir otomobile toplam kütlesi {mp} kg olan yolcular bindiğinde gövde yayların üzerinde {d} cm aşağı çöküyor. Dolu otomobil bir tümsekten geçtikten sonra gövde {A} cm genlikle düşey basit harmonik hareket yapıyor (sönüm önemsiz, gövdenin tamamı yaylar üzerinde kabul ediliyor). Gövdenin en büyük düşey hızı kaç m/s'dir? (g = 10 m/s²)",
            "When passengers with a total mass of {mp} kg get into a car of mass {M} kg, the body sinks {d} cm on its springs. After the loaded car goes over a bump, the body performs vertical simple harmonic motion with an amplitude of {A} cm (damping is neglected and the whole body is taken to rest on the springs). What is the maximum vertical speed of the body, in m/s? (g = 10 m/s²)",
            "Steigen in ein Auto der Masse {M} kg Insassen mit zusammen {mp} kg ein, senkt sich die Karosserie auf den Federn um {d} cm. Nach einer Bodenwelle schwingt die Karosserie des beladenen Autos senkrecht harmonisch mit {A} cm Amplitude (Dämpfung vernachlässigt, die ganze Karosserie ruht auf den Federn). Wie groß ist die größte senkrechte Geschwindigkeit der Karosserie in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — yay sabiti: yolcuların ağırlığı yayları d kadar sıkıştırır: k = m<sub>y</sub>·g / d = {mp}·10 / {=d/100:2} = {k:0} N/m.",
              "Step 1 — spring constant: the passengers' weight compresses the springs by d: k = m<sub>p</sub>·g / d = {mp}·10 / {=d/100:2} = {k:0} N/m.",
              "Schritt 1 — Federkonstante: das Gewicht der Insassen drückt die Federn um d zusammen: k = m<sub>I</sub>·g / d = {mp}·10 / {=d/100:2} = {k:0} N/m."),
            w("2. adım — dolu otomobil salınır: ω = √(k/(M + m)) = √({k:0}/{=M+mp}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s.",
              "Step 2 — the loaded car oscillates: ω = √(k/(M + m)) = √({k:0}/{=M+mp}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s.",
              "Schritt 2 — das beladene Auto schwingt: ω = √(k/(M + m)) = √({k:0}/{=M+mp}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s."),
          ]),
        },
        { // k4: sismometre kütlesi — f ve A'dan v_max, oradan en büyük kinetik enerji
          vars: { m: { values: [0.05, 0.1, 0.2] }, f: { values: [2, 5, 10] }, A: { values: [0.5, 1, 2] }, v: "2 * pi * f * A / 1000", ans: "0.5 * m * v * v * 1e6",
            d1: "m * v * v * 1e6", d2: "0.5 * m * (f * A / 1000) ^ 2 * 1e6", d3: "0.5 * m * v * 1e6", d4: "0.5 * m * (pi * f * A / 1000) ^ 2 * 1e6" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1), "ans >= 1"],
          answer: "ans", unit: "µJ", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir sismometrenin içindeki {m} kg kütleli algılayıcı kütle, bir deprem sırasında {f} Hz frekans ve {A} mm genlikle düşey basit harmonik hareket yapıyor. Kütlenin en büyük kinetik enerjisi kaç µJ'dür?",
            "During an earthquake, the {m} kg sensing mass inside a seismometer performs vertical simple harmonic motion with frequency {f} Hz and amplitude {A} mm. What is the maximum kinetic energy of the mass, in µJ?",
            "Während eines Erdbebens schwingt die Messmasse ({m} kg) in einem Seismometer senkrecht harmonisch mit der Frequenz {f} Hz und der Amplitude {A} mm. Wie groß ist die größte kinetische Energie der Masse in µJ?")),
          steps: X((w) => [
            w("1. adım — en büyük hız: ω = 2πf = 2π·{f} ≈ {=2*pi*f:1} rad/s; v<sub>max</sub> = ω·A = {=2*pi*f:1}·{=A/1000:4} ≈ {v:4} m/s.",
              "Step 1 — maximum speed: ω = 2πf = 2π·{f} ≈ {=2*pi*f:1} rad/s; v<sub>max</sub> = ω·A = {=2*pi*f:1}·{=A/1000:4} ≈ {v:4} m/s.",
              "Schritt 1 — Höchstgeschwindigkeit: ω = 2πf = 2π·{f} ≈ {=2*pi*f:1} rad/s; v<sub>max</sub> = ω·A = {=2*pi*f:1}·{=A/1000:4} ≈ {v:4} m/s."),
            w("2. adım — kinetik enerji (denge konumunda en büyük): K<sub>max</sub> = ½·m·v<sub>max</sub>² = ½·{m}·{v:4}² ≈ {ans:1} µJ.",
              "Step 2 — kinetic energy (largest at equilibrium): K<sub>max</sub> = ½·m·v<sub>max</sub>² = ½·{m}·{v:4}² ≈ {ans:1} µJ.",
              "Schritt 2 — kinetische Energie (am größten in der Gleichgewichtslage): K<sub>max</sub> = ½·m·v<sub>max</sub>² = ½·{m}·{v:4}² ≈ {ans:1} µJ."),
          ]),
        },
        { // k5: bungee — denge uzaması ve ω, ipin doğal boyda olduğu noktada hız (konum–hız)
          vars: { q: { values: [1, 2, 3] }, w2: "pick(q, 2.5, 2, 1.6)", m: { values: [60, 75, 80] }, k: "m * w2", d: "10 / w2", A: { values: [7, 8, 10] },
            ans: "sqrt(w2) * sqrt(A * A - d * d)",
            d1: "sqrt(w2) * A", d2: "sqrt(w2) * sqrt(A * A + d * d)", d3: "sqrt(w2) * (A - d)", d4: "sqrt(2 * 10 * (A - d))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir köprüden atlayan {m} kg kütleli sporcu, esnek ip gerildikten sonra düşey doğrultuda salınıyor. Gergin ip yay sabiti {k} N/m olan bir yay gibi davranıyor ve ip gergin kaldığı sürece hareket basit harmonik oluyor. Sporcunun en alt noktası denge konumunun {A} m altındadır. Sporcu en alt noktadan yukarı çıkarken ipin doğal boyuna geldiği (gevşemeye başladığı) noktadan kaç m/s hızla geçer? (g = 10 m/s²)",
            "A bungee jumper of mass {m} kg oscillates vertically once the elastic cord is stretched. The stretched cord acts like a spring with spring constant {k} N/m, and as long as it stays taut the motion is simple harmonic. The jumper's lowest point is {A} m below the equilibrium position. Moving up from the lowest point, with what speed, in m/s, does the jumper pass the point where the cord reaches its natural length (and starts to go slack)? (g = 10 m/s²)",
            "Ein Bungeespringer der Masse {m} kg schwingt senkrecht, sobald das elastische Seil gespannt ist. Das gespannte Seil wirkt wie eine Feder mit der Federkonstante {k} N/m; solange es gespannt bleibt, ist die Bewegung harmonisch. Der tiefste Punkt liegt {A} m unter der Gleichgewichtslage. Mit welcher Geschwindigkeit in m/s durchläuft der Springer auf dem Weg nach oben den Punkt, an dem das Seil seine entspannte Länge erreicht (und schlaff zu werden beginnt)? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — denge: k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {d:2} m; ipin doğal boyda olduğu nokta dengenin {d:2} m üstündedir. ω = √(k/m) = √{w2} ≈ {=sqrt(w2):3} rad/s.",
              "Step 1 — equilibrium: k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {d:2} m; the cord is at its natural length {d:2} m above equilibrium. ω = √(k/m) = √{w2} ≈ {=sqrt(w2):3} rad/s.",
              "Schritt 1 — Gleichgewicht: k·x<sub>0</sub> = m·g → x<sub>0</sub> = {m}·10/{k} = {d:2} m; das Seil ist {d:2} m oberhalb der Gleichgewichtslage entspannt. ω = √(k/m) = √{w2} ≈ {=sqrt(w2):3} rad/s."),
            w("2. adım — konum–hız bağıntısı (x = {d:2} m): v = ω·√(A² − x²) = {=sqrt(w2):3}·√({A}² − {d:2}²) ≈ {ans:2} m/s.",
              "Step 2 — position–speed relation (x = {d:2} m): v = ω·√(A² − x²) = {=sqrt(w2):3}·√({A}² − {d:2}²) ≈ {ans:2} m/s.",
              "Schritt 2 — Ort-Geschwindigkeits-Beziehung (x = {d:2} m): v = ω·√(A² − x²) = {=sqrt(w2):3}·√({A}² − {d:2}²) ≈ {ans:2} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-yuzen-blok-zor: (1) etkin yay sabiti k = ρ·g·S (ya da yüzme dengesi), (2) periyot, en büyük hız ya da sıvı özkütlesi ----------
  { // aile bhh-yuzen-blok
    const figs = {
      1: (v, f) => { // akvaryumda yüzen tahta küp, aşağı bastırılıyor
        const s = f.svg(320, 186), yw = 76, ap = v.a * 3, sub = (ap * v.rw) / 1000, cx = 120, top = yw - (ap - sub);
        s.add(f.kapSivi(30, 30, 260, 140, 170 - yw, { kind: "akvaryum" }));
        s.add(f.cisimSekli(cx, top + ap / 2, ap, ap, "tahta"));
        s.add(f.arrow(cx, top - 30, cx, top - 3, "acc", 8), f.dimV(cx + ap / 2 + 10, top, top + ap, "a = " + f.$("a") + " cm", false));
        s.add(et(f, 170, 18, FC(f, "tahta: ", "wood: ", "Holz: ") + "ρ = " + f.$("rw") + " kg/m³", "start", 11), et(f, 50, 160, FC(f, "su", "water", "Wasser"), "start", 11));
        return s;
      },
      2: (v, f) => { // denizde silindir şamandıra, ±A
        const s = f.svg(320, 196), yw = 96, cx = 150, bw = 24 + v.S * 24, bh = 90, top = yw - 34, Ap = v.A * 1.2;
        s.add(f.rect(10, yw, 300, 90, "liq"), f.line(10, yw, 310, yw, "liq-edge"));
        s.add(f.rect(cx - bw / 2, top - Ap, bw, bh, "ghost", 3), f.rect(cx - bw / 2, top + Ap, bw, bh, "ghost", 3));
        s.add(f.rect(cx - bw / 2, top, bw, bh, "obj", 3), f.line(cx, top, cx, top - 22), f.circle(cx, top - 26, 5, "lamp"));
        s.add(f.dimV(cx + bw / 2 + 12, top, top + Ap, "A = " + f.$("A") + " cm", false));
        s.add(et(f, 16, 20, "M = " + f.$("M") + " kg"), et(f, 16, 38, "S = " + f.$("S") + " m²"), et(f, 230, 176, FC(f, "deniz", "sea", "Meer"), "start", 11));
        return s;
      },
      3: (v, f) => { // bardakta yüzen buz küpü
        const s = f.svg(280, 190), yw = 74, ap = v.a * 12, cx = 140, top = yw - ap * 0.1;
        s.add(f.kapSivi(80, 24, 120, 150, 174 - yw, { kind: "beher" }));
        s.add(f.cisimSekli(cx, top + ap / 2, ap, ap, "buz"));
        s.add(f.dimH(cx - ap / 2, cx + ap / 2, top - 10, "a = " + f.$("a") + " cm"));
        s.add(et(f, 206, 110, FC(f, "su", "water", "Wasser"), "start", 11), et(f, 206, 92, FC(f, "buz", "ice", "Eis"), "start", 11));
        return s;
      },
      4: (v, f) => { // bilyeli cam tüp (areometre) bilinmeyen sıvıda
        const s = f.svg(300, 200), yw = 70, cx = 120, tw = 18, th = 120, top = yw - 40;
        s.add(f.kapSivi(70, 20, 100, 168, 188 - yw, { kind: "beher", cls: "liq2" }));
        s.add(f.kapSivi(cx - tw / 2, top, tw, th, 0, { kind: "tup" }));
        for (let i = 0; i < 4; i++) s.add(f.circle(cx - 4 + (i % 2) * 8, top + th - 6 - Math.floor(i / 2) * 7, 3, "dot"));
        s.add(titresim(f, cx + 30, top - 6, top + 36));
        s.add(et(f, 182, 40, "m = " + f.$("m") + " g"), et(f, 182, 60, "S = " + f.$("S") + " cm²"), et(f, 182, 80, "T = " + f.$("c") + "π s"), et(f, 182, 150, "ρ = ?"));
        return s;
      },
      5: (v, f) => { // gölde iskele dubası, üstünde kişi; kıyıya atlıyor
        const s = f.svg(340, 170), yw = 112, x1 = 30, x2 = 210;
        s.add(f.rect(10, yw, 250, 50, "liq"), f.line(10, yw, 260, yw, "liq-edge"));
        s.add(f.poly([[260, 160], [260, 96], [330, 96], [330, 160]], "obj"), f.ground(260, 330, 96));
        s.add(f.rect(x1, yw - 14, x2 - x1, 26, "obj", 2), f.kisi(150, yw - 14, 44, 1), f.arrow(168, yw - 50, 244, yw - 60, "acc", 7));
        s.add(et(f, 16, 18, "M = " + f.$("M") + " kg, S = " + f.$("S") + " m²"), et(f, 16, 38, "m = " + f.$("mp") + " kg"), et(f, 20, 152, FC(f, "göl", "lake", "See"), "start", 11));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-yuzen-blok-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-yuzen-blok",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: akvaryumda tahta küp — k = ρ_su·g·a², m = ρ·a³, periyot
          vars: { a: { values: [10, 15, 20] }, rw: { values: [500, 600, 800] }, k: "1000 * 10 * (a / 100) ^ 2", m: "rw * (a / 100) ^ 3", ans: "2 * pi * sqrt(m / k)",
            d1: "2 * pi * sqrt(k / m)", d2: "sqrt(m / k)", d3: "2 * pi * sqrt(m / (rw * 10 * (a / 100) ^ 2))", d4: "2 * pi * sqrt(m / (1000 * 10 * a / 100))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir akvaryumdaki suda kenar uzunluğu {a} cm, özkütlesi {rw} kg/m³ olan küp biçimli tahta blok yüzüyor. Blok, üst yüzü yatay kalacak biçimde biraz aşağı bastırılıp bırakılınca düşey doğrultuda basit harmonik hareket yapıyor. Salınımın periyodu kaç s'dir? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; suyun direnci ve su düzeyindeki değişme önemsiz)",
            "A cubic wooden block with edge length {a} cm and density {rw} kg/m³ floats in the water of an aquarium. It is pushed down a little, keeping its top face horizontal, and released; it then performs vertical simple harmonic motion. What is the period of the oscillation, in s? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; water resistance and the change of the water level are negligible)",
            "Im Wasser eines Aquariums schwimmt ein würfelförmiger Holzklotz mit der Kantenlänge {a} cm und der Dichte {rw} kg/m³. Er wird mit waagerechter Oberseite etwas hinuntergedrückt und losgelassen und schwingt dann senkrecht harmonisch. Wie groß ist die Periode in s? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Wasserwiderstand und Änderung des Wasserspiegels vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — geri çağırıcı kuvvet: blok x kadar daha batınca kaldırma kuvveti ρ<sub>su</sub>·g·a²·x kadar artar, yani k = ρ<sub>su</sub>·g·a² = 1000·10·{=a/100:2}² = {k:0} N/m.",
              "Step 1 — restoring force: when the block sinks a further x, the buoyant force grows by ρ<sub>water</sub>·g·a²·x, so k = ρ<sub>water</sub>·g·a² = 1000·10·{=a/100:2}² = {k:0} N/m.",
              "Schritt 1 — Rückstellkraft: taucht der Klotz um x tiefer ein, wächst die Auftriebskraft um ρ<sub>Wasser</sub>·g·a²·x, also k = ρ<sub>Wasser</sub>·g·a² = 1000·10·{=a/100:2}² = {k:0} N/m."),
            w("2. adım — periyot: m = ρ·a³ = {rw}·{=a/100:2}³ = {m:3} kg; T = 2π·√(m/k) = 2π·√({m:3}/{k:0}) ≈ {ans:2} s.",
              "Step 2 — period: m = ρ·a³ = {rw}·{=a/100:2}³ = {m:3} kg; T = 2π·√(m/k) = 2π·√({m:3}/{k:0}) ≈ {ans:2} s.",
              "Schritt 2 — Periode: m = ρ·a³ = {rw}·{=a/100:2}³ = {m:3} kg; T = 2π·√(m/k) = 2π·√({m:3}/{k:0}) ≈ {ans:2} s."),
          ]),
        },
        { // k2: denizde şamandıra — k = ρ_deniz·g·S, dalgadan sonraki salınımda en büyük hız
          vars: { M: { values: [200, 300, 500] }, S: { values: [0.5, 0.8, 1.2] }, A: { values: [10, 15, 20] }, k: "1025 * 10 * S", w: "sqrt(k / M)", ans: "A / 100 * w",
            d1: "A / 100 * sqrt(1025 * S / M)", d2: "A / 100 * k / M", d3: "sqrt(2 * 10 * A / 100)", d4: "A / 100 * sqrt(M / k)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Denizde dik duran, kütlesi {M} kg ve yatay kesit alanı {S} m² olan silindir biçimli bir şamandıra, bir dalga geçtikten sonra denge konumu çevresinde {A} cm genlikle düşey basit harmonik hareket yapıyor. Deniz suyunun özkütlesi 1025 kg/m³ olduğuna göre, şamandıranın en büyük hızı kaç m/s'dir? (g = 10 m/s²; suyun direnci önemsiz)",
            "An upright cylindrical buoy of mass {M} kg and horizontal cross-sectional area {S} m² floats in the sea. After a wave has passed it performs vertical simple harmonic motion about its equilibrium position with an amplitude of {A} cm. The density of sea water is 1025 kg/m³. What is the maximum speed of the buoy, in m/s? (g = 10 m/s²; water resistance is negligible)",
            "Eine aufrecht schwimmende zylindrische Boje mit der Masse {M} kg und der waagerechten Querschnittsfläche {S} m² schwingt nach einer Welle senkrecht harmonisch mit {A} cm Amplitude um ihre Gleichgewichtslage. Meerwasser hat die Dichte 1025 kg/m³. Wie groß ist die Höchstgeschwindigkeit der Boje in m/s? (g = 10 m/s²; Wasserwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — etkin yay sabiti: şamandıra dengeden x kadar batınca ek kaldırma kuvveti ρ·g·S·x olur: k = 1025·10·{S} = {k:0} N/m.",
              "Step 1 — effective spring constant: when the buoy is x below equilibrium the extra buoyant force is ρ·g·S·x: k = 1025·10·{S} = {k:0} N/m.",
              "Schritt 1 — wirksame Federkonstante: liegt die Boje x unter der Gleichgewichtslage, beträgt der zusätzliche Auftrieb ρ·g·S·x: k = 1025·10·{S} = {k:0} N/m."),
            w("2. adım — en büyük hız: ω = √(k/M) = √({k:0}/{M}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s.",
              "Step 2 — maximum speed: ω = √(k/M) = √({k:0}/{M}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s.",
              "Schritt 2 — Höchstgeschwindigkeit: ω = √(k/M) = √({k:0}/{M}) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω = {=A/100:2}·{w:2} ≈ {ans:2} m/s."),
          ]),
        },
        { // k3: bardakta buz küpü — yüzme dengesinden batma derinliği, T = 2π√(h/g)
          vars: { a: { values: [2, 3, 4, 5] }, h: "0.9 * a", ans: "2 * pi * sqrt(h / 100 / 10)",
            d1: "2 * pi * sqrt(a / 100 / 10)", d2: "2 * pi * sqrt(0.1 * a / 100 / 10)", d3: "sqrt(h / 100 / 10)", d4: "2 * pi * sqrt(10 / (h / 100)) / 100" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir bardak suda kenar uzunluğu {a} cm olan küp biçimli bir buz parçası yüzüyor. Buz, parmakla hafifçe aşağı bastırılıp bırakılınca düşey doğrultuda basit harmonik hareket yapıyor. Salınımın periyodu kaç s'dir? (ρ<sub>buz</sub> = 900 kg/m³, ρ<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; suyun direnci ve su düzeyindeki değişme önemsiz)",
            "A cubic piece of ice with edge length {a} cm floats in a glass of water. It is pushed down slightly with a finger and released, and then performs vertical simple harmonic motion. What is the period of the oscillation, in s? (ρ<sub>ice</sub> = 900 kg/m³, ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; water resistance and the change of the water level are negligible)",
            "In einem Glas Wasser schwimmt ein würfelförmiges Eisstück mit der Kantenlänge {a} cm. Es wird mit dem Finger leicht hinuntergedrückt und losgelassen und schwingt dann senkrecht harmonisch. Wie groß ist die Periode in s? (ρ<sub>Eis</sub> = 900 kg/m³, ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Wasserwiderstand und Änderung des Wasserspiegels vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — yüzme dengesi: ρ<sub>buz</sub>·a³·g = ρ<sub>su</sub>·a²·h·g → batan derinlik h = 0,9·a = {h:2} cm.",
              "Step 1 — floating equilibrium: ρ<sub>ice</sub>·a³·g = ρ<sub>water</sub>·a²·h·g → submerged depth h = 0.9·a = {h:2} cm.",
              "Schritt 1 — Schwimmgleichgewicht: ρ<sub>Eis</sub>·a³·g = ρ<sub>Wasser</sub>·a²·h·g → Eintauchtiefe h = 0,9·a = {h:2} cm."),
            w("2. adım — k = ρ<sub>su</sub>·g·a² ve m = ρ<sub>su</sub>·a²·h olduğundan m/k = h/g: T = 2π·√(h/g) = 2π·√({=h/100:3}/10) ≈ {ans:2} s.",
              "Step 2 — since k = ρ<sub>water</sub>·g·a² and m = ρ<sub>water</sub>·a²·h, m/k = h/g: T = 2π·√(h/g) = 2π·√({=h/100:3}/10) ≈ {ans:2} s.",
              "Schritt 2 — wegen k = ρ<sub>Wasser</sub>·g·a² und m = ρ<sub>Wasser</sub>·a²·h ist m/k = h/g: T = 2π·√(h/g) = 2π·√({=h/100:3}/10) ≈ {ans:2} s."),
          ]),
        },
        { // k4: bilyeli cam tüp (areometre) — ölçülen periyottan k, k'den sıvının özkütlesi (ters)
          vars: { p: { values: [1, 2, 3, 4, 5] }, m: "pick(p, 16, 20, 30, 22, 25)", S: "pick(p, 2, 2, 2.5, 2.5, 2)", c: "pick(p, 0.2, 0.2, 0.2, 0.2, 0.25)",
            T: "c * pi", kk: "4 * pi * pi * (m / 1000) / (T * T)", ans: "kk / (10 * S / 10000)",
            d1: "ans / 4", d2: "ans * 10", d3: "ans * T", d4: "ans / (2 * pi)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          answer: "ans", unit: "kg/m³", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Alt ucuna kurşun bilyeler konmuş, kütlesi {m} g ve kesit alanı {S} cm² olan ince bir cam tüp, özkütlesi bilinmeyen bir sıvıda dik olarak yüzüyor. Tüp biraz bastırılıp bırakılınca düşey doğrultuda basit harmonik hareket yapıyor ve periyodu {c}π s ölçülüyor. Sıvının özkütlesi kaç kg/m³'tür? (g = 10 m/s²; sıvının direnci önemsiz)",
            "A thin glass tube with lead shot at its bottom, mass {m} g and cross-sectional area {S} cm², floats upright in a liquid of unknown density. When it is pushed down a little and released, it performs vertical simple harmonic motion, and its period is measured as {c}π s. What is the density of the liquid, in kg/m³? (g = 10 m/s²; the liquid's resistance is negligible)",
            "Ein dünnes Glasröhrchen mit Bleischrot am unteren Ende (Masse {m} g, Querschnittsfläche {S} cm²) schwimmt aufrecht in einer Flüssigkeit unbekannter Dichte. Etwas hinuntergedrückt und losgelassen, schwingt es senkrecht harmonisch; seine Periode wird zu {c}π s gemessen. Welche Dichte in kg/m³ hat die Flüssigkeit? (g = 10 m/s²; Flüssigkeitswiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — periyottan etkin yay sabiti: T = 2π√(m/k) → k = 4π²·m / T² = 4π²·{=m/1000:3} / ({c}π)² = {kk:2} N/m.",
              "Step 1 — effective spring constant from the period: T = 2π√(m/k) → k = 4π²·m / T² = 4π²·{=m/1000:3} / ({c}π)² = {kk:2} N/m.",
              "Schritt 1 — wirksame Federkonstante aus der Periode: T = 2π√(m/k) → k = 4π²·m / T² = 4π²·{=m/1000:3} / ({c}π)² = {kk:2} N/m."),
            w("2. adım — yüzen cisimde k = ρ<sub>sıvı</sub>·g·S → ρ<sub>sıvı</sub> = k / (g·S) = {kk:2} / (10·{S}·10⁻⁴) = {ans:0} kg/m³.",
              "Step 2 — for a floating body k = ρ<sub>liquid</sub>·g·S → ρ<sub>liquid</sub> = k / (g·S) = {kk:2} / (10·{S}·10⁻⁴) = {ans:0} kg/m³.",
              "Schritt 2 — für einen schwimmenden Körper gilt k = ρ<sub>Fl</sub>·g·S → ρ<sub>Fl</sub> = k / (g·S) = {kk:2} / (10·{S}·10⁻⁴) = {ans:0} kg/m³."),
          ]),
        },
        { // k5: iskele dubası — üstündeki kişi ayrılınca genlik = kişinin yarattığı ek batma, sonra v_max
          vars: { S: { values: [4, 6, 8] }, M: { values: [800, 1200, 1500] }, mp: { values: [60, 75, 90] }, A: "mp / (1000 * S)", w: "sqrt(1000 * 10 * S / M)", ans: "A * w * 100",
            d1: "A * 100 * sqrt(1000 * 10 * S / (M + mp))", d2: "A * 100 * 1000 * 10 * S / M", d3: "100 * sqrt(2 * 10 * A)", d4: "A * 100 * sqrt(1000 * S / M)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "cm/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir gölde yüzen, kütlesi {M} kg ve su hizasındaki yatay kesit alanı {S} m² olan dikdörtgen biçimli iskele dubasının üzerinde {mp} kg kütleli bir kişi hareketsiz duruyor. Kişi dubadan kıyıya yatay atlayarak ayrılınca (dubaya düşey bir itme uygulamadan) duba düşey doğrultuda basit harmonik hareket yapmaya başlıyor. Dubanın en büyük hızı kaç cm/s'dir? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; suyun direnci önemsiz)",
            "A person of mass {mp} kg stands still on a rectangular floating dock section on a lake; the dock has mass {M} kg and a horizontal cross-sectional area of {S} m² at the waterline. When the person leaves by jumping horizontally to the shore (without giving the dock a vertical push), the dock starts vertical simple harmonic motion. What is the maximum speed of the dock, in cm/s? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; water resistance is negligible)",
            "Auf einem schwimmenden rechteckigen Steg-Ponton in einem See (Masse {M} kg, waagerechte Querschnittsfläche an der Wasserlinie {S} m²) steht eine Person der Masse {mp} kg still. Springt die Person waagerecht ans Ufer (ohne dem Ponton einen senkrechten Stoß zu geben), beginnt der Ponton senkrecht harmonisch zu schwingen. Wie groß ist seine Höchstgeschwindigkeit in cm/s? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Wasserwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — genlik: kişi dubadayken duba fazladan x<sub>0</sub> kadar batmıştır: ρ·g·S·x<sub>0</sub> = m·g → x<sub>0</sub> = {mp}/(1000·{S}) = {=A*100:2} cm. Kişi ayrılınca yeni denge x<sub>0</sub> yukarıdadır ve duba ilk hızsız salınır: A = {=A*100:2} cm.",
              "Step 1 — amplitude: with the person on board the dock sinks an extra x<sub>0</sub>: ρ·g·S·x<sub>0</sub> = m·g → x<sub>0</sub> = {mp}/(1000·{S}) = {=A*100:2} cm. When the person leaves, the new equilibrium is x<sub>0</sub> higher and the dock starts from rest: A = {=A*100:2} cm.",
              "Schritt 1 — Amplitude: mit der Person taucht der Ponton zusätzlich um x<sub>0</sub> ein: ρ·g·S·x<sub>0</sub> = m·g → x<sub>0</sub> = {mp}/(1000·{S}) = {=A*100:2} cm. Verlässt die Person ihn, liegt das neue Gleichgewicht x<sub>0</sub> höher, und der Ponton startet aus der Ruhe: A = {=A*100:2} cm."),
            w("2. adım — en büyük hız: k = ρ·g·S = {=10000*S} N/m, ω = √(k/M) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:1} cm/s.",
              "Step 2 — maximum speed: k = ρ·g·S = {=10000*S} N/m, ω = √(k/M) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:1} cm/s.",
              "Schritt 2 — Höchstgeschwindigkeit: k = ρ·g·S = {=10000*S} N/m, ω = √(k/M) ≈ {w:2} rad/s; v<sub>max</sub> = A·ω ≈ {ans:1} cm/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-temas-kaybi-zor: (1) ω, (2) temas sınırı ω²A = g → en büyük genlik / frekans, tepki kuvveti ya da g ----------
  { // aile bhh-temas-kaybi
    const figs = {
      1: (v, f) => { // laboratuvar titreşim masası, üstünde kutu
        const s = f.svg(300, 176);
        s.add(f.ground(50, 250, 160), f.rect(100, 122, 100, 38, "obj", 4), f.text(150, 141, FC(f, "titreştirici", "shaker", "Erreger"), { size: 11 }));
        s.add(f.line(150, 108, 150, 122, "ln thick"), f.rect(60, 100, 180, 8, "obj", 2), f.nesne("crate", 128, 68, 44, 32, ""));
        s.add(titresim(f, 262, 82, 126), et(f, 20, 20, "f = " + f.$("f") + " Hz"));
        return s;
      },
      2: (v, f) => { // yukarı bakan hoparlör, zar üstünde kum
        const s = f.svg(330, 176);
        s.add(f.ground(60, 240, 160), f.rect(128, 128, 44, 32, "obj", 3), f.poly([[90, 92], [210, 92], [166, 128], [134, 128]], "obj"), f.line(86, 92, 214, 92, "ln thick"));
        for (let i = 0; i < 14; i++) s.add(f.circle(100 + i * 7.5, 88 - (i % 3), 1.6, "dot"));
        s.add(titresim(f, 226, 74, 110), et(f, 240, 92, "A = " + f.$("A") + " mm"), et(f, 150, 72, FC(f, "kum", "sand", "Sand"), "middle", 11));
        return s;
      },
      3: (v, f) => { // yerdeki düşey yay üstünde tabla ve kutu
        const s = f.svg(300, 186), cx = 120;
        s.add(f.ground(60, 180, 170), f.yayCiz(cx, 170, cx, 104, 9, 9), f.rect(cx - 50, 96, 100, 8, "obj", 2), f.nesne("crate", cx - 18, 66, 36, 30, ""));
        s.add(et(f, cx + 56, 100, "M", "start"), et(f, cx + 24, 78, "m", "start"), et(f, cx + 16, 140, "k", "start"));
        s.add(et(f, 196, 24, "k = " + f.$("k") + " N/m"), et(f, 196, 44, "M = " + f.$("M") + " kg"), et(f, 196, 64, "m = " + f.$("m") + " kg"));
        return s;
      },
      4: (v, f) => { // çamaşır makinesi, üstünde telefon
        const s = f.svg(340, 196), x = 90, w = 120, cy = 116;
        s.add(f.ground(70, 230, 186), f.rect(x, 50, w, 136, "obj", 6), f.line(x, 72, x + w, 72, "thin"), f.circle(x + w / 2, cy, 40, "obj"), f.circle(x + w / 2, cy, 30, "ghost"));
        s.add(f.path(`M ${x + w / 2 + 20} ${cy - 22} A 30 30 0 0 1 ${x + w / 2 + 28} ${cy + 10}`, "acc"), f.arrow(x + w / 2 + 29, cy + 4, x + w / 2 + 27, cy + 12, "acc", 6));
        s.add(f.rect(x + 40, 42, 40, 8, "obj", 2), titresim(f, x + w + 22, 30, 76));
        s.add(et(f, 16, 20, "m = " + f.$("m") + " kg"), et(f, x + w + 34, 52, "A = " + f.$("A") + " mm"), et(f, x + w + 22, 120, f.$("rpm") + " " + FC(f, "dev/dk", "rpm", "U/min")));
        return s;
      },
      5: (v, f) => { // başka bir gök cisminde keşif aracının sarsma masası, toz taneleri
        const s = f.svg(320, 180), yg = 150;
        s.add(f.line(10, yg, 310, yg), f.path(`M 30 ${yg} Q 50 ${yg + 12} 70 ${yg}`, "thin"), f.path(`M 230 ${yg} Q 255 ${yg + 14} 280 ${yg}`, "thin"));
        s.add(f.rect(90, 100, 120, 34, "obj", 4), f.circle(110, 142, 8, "obj"), f.circle(190, 142, 8, "obj"), f.line(150, 100, 150, 86, "ln thick"), f.rect(108, 80, 84, 6, "obj", 2));
        for (let i = 0; i < 10; i++) s.add(f.circle(116 + i * 7.5, 77, 1.8, "dot"));
        s.add(titresim(f, 222, 58, 98), et(f, 232, 66, "f = " + f.$("f") + " Hz"), et(f, 232, 88, "A = " + f.$("A") + " mm"), et(f, 16, 22, "g = ?"));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-temas-kaybi-zor", subject: "fizik", topic: "bhh", grade: 12, level: 3,
      aile: "bhh-temas-kaybi",
      celdiriciIsaret: true,
      unit: "mm", decimals: 2,
      scenarios: [
        { // k1: titreşim masası — ω = 2πf, A_max = g/ω²
          vars: { f: { values: [5, 8, 10, 12, 15] }, w: "2 * pi * f", ans: "10 / (w * w) * 1000",
            d1: "10 / w * 1000", d2: "10 / (f * f) * 1000", d3: "10 / ((pi * f) ^ 2) * 1000", d4: "ans / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "mm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir laboratuvardaki titreşim masası düşey doğrultuda {f} Hz frekansla basit harmonik hareket yapıyor. Masanın üzerine konan bir kutunun masadan hiç ayrılmaması için masanın genliği en fazla kaç mm olabilir? (g = 10 m/s²)",
            "A vibration table in a laboratory performs vertical simple harmonic motion with frequency {f} Hz. What is the largest amplitude of the table, in mm, for which a box placed on it never leaves the table? (g = 10 m/s²)",
            "Ein Schwingtisch im Labor schwingt senkrecht harmonisch mit der Frequenz {f} Hz. Wie groß darf die Amplitude des Tisches in mm höchstens sein, damit eine daraufgestellte Kiste nie vom Tisch abhebt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — açısal frekans: ω = 2πf = 2π·{f} ≈ {w:1} rad/s.",
              "Step 1 — angular frequency: ω = 2πf = 2π·{f} ≈ {w:1} rad/s.",
              "Schritt 1 — Kreisfrequenz: ω = 2πf = 2π·{f} ≈ {w:1} rad/s."),
            w("2. adım — temas koşulu: en üst noktada masanın aşağı ivmesi ω²·A'dır; kutu ancak g ivmesiyle aşağı inebileceğinden ω²·A ≤ g olmalı: A<sub>max</sub> = g/ω² = 10/{w:1}² ≈ {ans:2} mm.",
              "Step 2 — contact condition: at the top the table accelerates downward at ω²·A; the box can only fall with g, so ω²·A ≤ g: A<sub>max</sub> = g/ω² = 10/{w:1}² ≈ {ans:2} mm.",
              "Schritt 2 — Kontaktbedingung: oben beschleunigt der Tisch mit ω²·A nach unten; die Kiste kann nur mit g fallen, also ω²·A ≤ g: A<sub>max</sub> = g/ω² = 10/{w:1}² ≈ {ans:2} mm."),
          ]),
        },
        { // k2: hoparlör zarı ve kum — A verilmiş, en büyük frekans (ters)
          vars: { A: { values: [0.1, 0.2, 0.4, 0.5] }, w: "sqrt(10 / (A / 1000))", ans: "w / (2 * pi)",
            d1: "w", d2: "10 / (A / 1000) / (2 * pi)", d3: "w / pi", d4: "sqrt(10 / (2 * A / 1000)) / (2 * pi)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "Hz", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Yukarı bakan bir hoparlörün zarı üzerine ince kum serpiliyor. Zar, çalınan tek frekanslı sesle {A} mm genlikli düşey basit harmonik titreşim yapıyor. Kum tanelerinin zardan sıçramaması için sesin frekansı en fazla kaç Hz olabilir? (g = 10 m/s²)",
            "Fine sand is sprinkled on the membrane of a loudspeaker facing upward. Driven by a single-frequency tone, the membrane performs vertical simple harmonic vibration with an amplitude of {A} mm. What is the highest frequency of the tone, in Hz, for which the sand grains do not jump off the membrane? (g = 10 m/s²)",
            "Auf die Membran eines nach oben gerichteten Lautsprechers wird feiner Sand gestreut. Bei einem Ton mit einer einzigen Frequenz schwingt die Membran senkrecht harmonisch mit {A} mm Amplitude. Wie groß darf die Frequenz des Tons in Hz höchstens sein, damit die Sandkörner nicht von der Membran springen? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — temas sınırı: kum zarda kalırsa en büyük ivme g'yi aşmamalı: ω²·A ≤ g → ω<sub>max</sub> = √(g/A) = √(10/{=A/1000:4}) ≈ {w:1} rad/s.",
              "Step 1 — contact limit: the sand stays on if the maximum acceleration does not exceed g: ω²·A ≤ g → ω<sub>max</sub> = √(g/A) = √(10/{=A/1000:4}) ≈ {w:1} rad/s.",
              "Schritt 1 — Kontaktgrenze: der Sand bleibt liegen, wenn die größte Beschleunigung g nicht übersteigt: ω²·A ≤ g → ω<sub>max</sub> = √(g/A) = √(10/{=A/1000:4}) ≈ {w:1} rad/s."),
            w("2. adım — frekans: f<sub>max</sub> = ω<sub>max</sub> / (2π) ≈ {ans:1} Hz.",
              "Step 2 — frequency: f<sub>max</sub> = ω<sub>max</sub> / (2π) ≈ {ans:1} Hz.",
              "Schritt 2 — Frequenz: f<sub>max</sub> = ω<sub>max</sub> / (2π) ≈ {ans:1} Hz."),
          ]),
        },
        { // k3: yay üstünde tabla + kutu — ω² = k/(M+m), A_max = g/ω²
          vars: { k: { values: [200, 400, 500] }, M: { values: [1, 1.5, 2] }, m: { values: [0.5, 1] }, w2: "k / (M + m)", ans: "10 / w2 * 100",
            d1: "M * 10 / k * 100", d2: "m * 10 / k * 100", d3: "2 * ans", d4: "(M + m) / k * 100" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "cm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Yere sabitlenmiş, yay sabiti {k} N/m olan düşey bir yayın üst ucuna {M} kg kütleli bir tabla bağlanmış; tablanın üzerine {m} kg kütleli bir kutu konmuştur. Tabla denge konumundan aşağı bastırılıp bırakılınca sistem düşey basit harmonik hareket yapıyor. Kutunun tabladan ayrılmaması için genlik en fazla kaç cm olabilir? (g = 10 m/s²)",
            "A tray of mass {M} kg is fixed to the top of a vertical spring (spring constant {k} N/m) that stands on the floor, and a box of mass {m} kg is placed on the tray. The tray is pushed down from equilibrium and released, and the system performs vertical simple harmonic motion. What is the largest amplitude, in cm, for which the box does not leave the tray? (g = 10 m/s²)",
            "Auf eine am Boden befestigte senkrechte Feder (Federkonstante {k} N/m) ist oben ein Teller der Masse {M} kg montiert; darauf liegt eine Kiste der Masse {m} kg. Der Teller wird aus der Gleichgewichtslage hinuntergedrückt und losgelassen; das System schwingt senkrecht harmonisch. Wie groß darf die Amplitude in cm höchstens sein, damit die Kiste nicht vom Teller abhebt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — birlikte salınan kütle M + m: ω² = k/(M + m) = {k}/{=M+m} = {w2:1} s⁻².",
              "Step 1 — the mass oscillating together is M + m: ω² = k/(M + m) = {k}/{=M+m} = {w2:1} s⁻².",
              "Schritt 1 — gemeinsam schwingende Masse M + m: ω² = k/(M + m) = {k}/{=M+m} = {w2:1} s⁻²."),
            w("2. adım — en üst noktada tablanın ivmesi ω²·A (aşağı); kutu ayrılmasın diye ω²·A ≤ g: A<sub>max</sub> = g/ω² = 10/{w2:1} = {=10/w2:3} m ≈ {ans:1} cm.",
              "Step 2 — at the top the tray accelerates downward at ω²·A; for the box to stay, ω²·A ≤ g: A<sub>max</sub> = g/ω² = 10/{w2:1} = {=10/w2:3} m ≈ {ans:1} cm.",
              "Schritt 2 — oben beschleunigt der Teller mit ω²·A nach unten; damit die Kiste bleibt, muss ω²·A ≤ g gelten: A<sub>max</sub> = g/ω² = 10/{w2:1} = {=10/w2:3} m ≈ {ans:1} cm."),
          ]),
        },
        { // k4: çamaşır makinesi — devir sayısından ω ve a_max, en üst noktada en küçük tepki kuvveti
          vars: { p: { values: [1, 2, 3, 4] }, rpm: "pick(p, 300, 400, 600, 480)", A: "pick(p, 4, 2, 1.5, 3)", m: { values: [0.15, 0.2, 0.25] },
            w: "2 * pi * rpm / 60", a: "w * w * A / 1000", ans: "m * (10 - a)",
            d1: "m * 10", d2: "m * (10 + a)", d3: "m * a", d4: "m * (10 - (rpm / 60) ^ 2 * A / 1000)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "N", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Sıkma programındaki bir çamaşır makinesinin tamburu dakikada {rpm} devir yapıyor; dengesiz yük yüzünden makinenin üst yüzeyi aynı frekansla {A} mm genlikli düşey basit harmonik titreşim yapıyor. Üst yüzeyde duran {m} kg kütleli telefon yüzeyden ayrılmıyor. Yüzeyin telefona uyguladığı tepki kuvveti en az kaç N olur? (g = 10 m/s²)",
            "During the spin cycle the drum of a washing machine turns at {rpm} revolutions per minute; because of an unbalanced load, the top of the machine vibrates vertically in simple harmonic motion with the same frequency and an amplitude of {A} mm. A phone of mass {m} kg lying on top does not leave the surface. What is the smallest normal force, in N, that the surface exerts on the phone? (g = 10 m/s²)",
            "Im Schleudergang dreht sich die Trommel einer Waschmaschine mit {rpm} Umdrehungen pro Minute; wegen einer Unwucht schwingt die Oberseite der Maschine mit derselben Frequenz senkrecht harmonisch mit {A} mm Amplitude. Ein Handy der Masse {m} kg liegt darauf und hebt nicht ab. Wie groß ist die kleinste Normalkraft in N, die die Oberfläche auf das Handy ausübt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım — en büyük ivme: f = {rpm}/60 = {=rpm/60:2} Hz, ω = 2πf ≈ {w:1} rad/s; a<sub>max</sub> = ω²·A = {w:1}²·{=A/1000:4} ≈ {a:2} m/s² (g'den küçük, telefon ayrılmaz).",
              "Step 1 — maximum acceleration: f = {rpm}/60 = {=rpm/60:2} Hz, ω = 2πf ≈ {w:1} rad/s; a<sub>max</sub> = ω²·A = {w:1}²·{=A/1000:4} ≈ {a:2} m/s² (less than g, the phone stays).",
              "Schritt 1 — größte Beschleunigung: f = {rpm}/60 = {=rpm/60:2} Hz, ω = 2πf ≈ {w:1} rad/s; a<sub>max</sub> = ω²·A = {w:1}²·{=A/1000:4} ≈ {a:2} m/s² (kleiner als g, das Handy bleibt liegen)."),
            w("2. adım — en üst noktada ivme aşağı a<sub>max</sub>: m·g − N = m·a<sub>max</sub> → N<sub>min</sub> = m·(g − a<sub>max</sub>) = {m}·(10 − {a:2}) ≈ {ans:2} N.",
              "Step 2 — at the top the acceleration a<sub>max</sub> points down: m·g − N = m·a<sub>max</sub> → N<sub>min</sub> = m·(g − a<sub>max</sub>) = {m}·(10 − {a:2}) ≈ {ans:2} N.",
              "Schritt 2 — oben zeigt die Beschleunigung a<sub>max</sub> nach unten: m·g − N = m·a<sub>max</sub> → N<sub>min</sub> = m·(g − a<sub>max</sub>) = {m}·(10 − {a:2}) ≈ {ans:2} N."),
          ]),
        },
        { // k5: başka gök cisminde sarsma masası — tozun sıçramaya başladığı genlikten g (ters)
          vars: { p: { values: [1, 2, 3, 4, 5] }, f: "pick(p, 3, 5, 4, 6, 2)", A: "pick(p, 4.5, 3.75, 2.2, 6.2, 10)", w: "2 * pi * f", ans: "w * w * A / 1000",
            d1: "w * A / 1000", d2: "f * f * A / 1000", d3: "ans / 4", d4: "2 * ans" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir gök cisminin yüzeyine inen keşif aracındaki sarsma masası, düşey doğrultuda {f} Hz frekansla basit harmonik titreşim yapıyor. Genlik yavaşça artırılırken masadaki toz taneleri genlik {A} mm olduğunda masadan sıçramaya başlıyor. Bu gök cisminin yüzeyinde yer çekimi ivmesi kaç m/s²'dir?",
            "On a lander that has touched down on the surface of a celestial body, a shaker table vibrates vertically in simple harmonic motion with frequency {f} Hz. As the amplitude is slowly increased, the dust grains on the table start to jump when the amplitude reaches {A} mm. What is the gravitational acceleration at the surface of this body, in m/s²?",
            "Auf einer Landesonde, die auf der Oberfläche eines Himmelskörpers steht, schwingt ein Rütteltisch senkrecht harmonisch mit der Frequenz {f} Hz. Wird die Amplitude langsam erhöht, beginnen die Staubkörner auf dem Tisch bei {A} mm Amplitude zu springen. Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Himmelskörpers in m/s²?")),
          steps: X((w) => [
            w("1. adım — açısal frekans: ω = 2πf = 2π·{f} ≈ {w:2} rad/s.",
              "Step 1 — angular frequency: ω = 2πf = 2π·{f} ≈ {w:2} rad/s.",
              "Schritt 1 — Kreisfrequenz: ω = 2πf = 2π·{f} ≈ {w:2} rad/s."),
            w("2. adım — sıçrama sınırında en üst noktadaki ivme g'ye eşittir: g = ω²·A = {w:2}²·{=A/1000:5} ≈ {ans:2} m/s².",
              "Step 2 — at the jumping threshold the acceleration at the top equals g: g = ω²·A = {w:2}²·{=A/1000:5} ≈ {ans:2} m/s².",
              "Schritt 2 — an der Sprunggrenze ist die Beschleunigung im oberen Umkehrpunkt gleich g: g = ω²·A = {w:2}²·{=A/1000:5} ≈ {ans:2} m/s²."),
          ]),
        },
      ],
    });
  }
})();
