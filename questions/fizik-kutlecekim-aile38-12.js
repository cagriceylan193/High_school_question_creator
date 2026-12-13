// FİZİK · kutlecekim (12. sınıf) — çoktan seçmeli zor kalıplar (#66, aile38-12).
//   Uydunun yörünge değiştirmesi (yörünge hızı → enerji/periyot), yükseklikte çekim ivmesi → yörünge hızı/periyot,
//   başka gezegende g oranı → sarkaç, dinamometre, serbest düşme, düşey atış, sıvı basıncı. Kütle çekim Maarif programında yok (AYT).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  const tam = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  // yd: cevap yuvarlama sınırında (…5) olmasın; şık ile cevap ayrışmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const DAK = { tr: "dakika", en: "min", de: "min" };

  // ---- ortak yörünge sahnesi (ölçekli: piksel ∝ km) ----
  const CX = 112, CY = 114, RMAX = 92;
  const polar = (r, deg) => [CX + r * Math.cos((deg * Math.PI) / 180), CY - r * Math.sin((deg * Math.PI) / 180)];
  // gezegen + adı (büyükse içinde, küçükse altında)
  const merkez = (f, s, Rpx, ad) => {
    // ad en son eklenir (yarıçap çizgilerinin üstünde, halo ile)
    s.add(f.gezegen(CX, CY, Rpx, ""));
    if (Rpx >= 15) return f.text(CX, CY - 6, ad, { halo: true, cls: "b", size: Rpx >= 24 ? 13 : 10 });
    return f.text(CX, CY + Rpx + 10, ad, { halo: true, cls: "b", size: 12 });
  };
  // sağdaki değer listesi
  const lejant = (f, s, satir, y0 = 34) => satir.forEach((t, i) => s.add(f.text(218, y0 + i * 24, t, { a: "start", halo: true, size: 13 })));
  // merkezden yörüngeye yarıçap çizgisi + etiket
  const yaricap = (f, r, deg, ad) => { const [x, y] = polar(r, deg); return f.uzaklik(CX, CY, x, y, ad, 0); };

  // ---------- fiz12-kutlecekim-yorunge-degistirme-zor: v = √(GM/r) ile iki yörüngedeki hız, sonra enerji/periyot ----------
  { // aile kutlecekim-yorunge-degistirme
    const figs = {
      1: (v, f) => { // Dünya, haberleşme uydusu 2R'den bR'ye yükseltiliyor
        const s = f.svg(340, 228), k = RMAX / (v.b * 6400), Rp = 6400 * k, r1 = v.a * Rp, r2 = v.b * Rp;
        const etk = merkez(f, s, Rp, FC(f, "Dünya", "Earth", "Erde"));
        const [x1, y1] = polar(r1, 40), [x2, y2] = polar(r2 - 13, 40), [xs, ys] = polar(r2, 40);
        s.add(f.yorunge(CX, CY, r1), f.yorunge(CX, CY, r2), f.dot(x1, y1, 3), f.arrow(x1, y1, x2, y2, "acc", 7), f.uydu(xs, ys, ""),
          yaricap(f, r1, 15, "r_1"), yaricap(f, r2, 215, "r_2"));
        lejant(f, s, ["r_1 = " + f.n(v.a) + "R", "r_2 = " + f.n(v.b) + "R", "m = " + f.n(v.m) + " kg", "R = 6400 km", "g = 10 m/s²"]);
        s.add(etk);
        return s;
      },
      2: (v, f) => { // Mars sondası iç yörüngeye indiriliyor
        const s = f.svg(340, 228), k = RMAX / v.r1, Rp = 3400 * k, r1 = v.r1 * k, r2 = v.r2 * k;
        const etk = merkez(f, s, Rp, "Mars");
        const [x1, y1] = polar(r1, 50), [x2, y2] = polar(r2 + 13, 50), [xs, ys] = polar(r2, 50);
        s.add(f.yorunge(CX, CY, r1), f.yorunge(CX, CY, r2), f.uydu(x1, y1, ""), f.arrow(x1 - 6, y1 + 7, x2, y2, "acc", 7), f.dot(xs, ys, 3.5),
          yaricap(f, r1, 200, "r_1"), f.text(...polar(r2 + 13, 300), "r_2", { cls: "mut", halo: true }));
        lejant(f, s, ["r_1 = " + f.n(v.r1) + " km", "v_1 = " + f.n(v.v1) + " km/s", "r_2 = " + f.n(v.r2) + " km", "m = " + f.n(v.m) + " kg"]);
        s.add(etk);
        return s;
      },
      3: (v, f) => { // Ay modülü a·R'den b·R'ye
        const s = f.svg(340, 228), k = RMAX / (v.b * 1700), Rp = 1700 * k, r1 = v.a * Rp, r2 = v.b * Rp;
        const etk = merkez(f, s, Rp, FC(f, "Ay", "Moon", "Mond"));
        const [x1, y1] = polar(r1, 130), [x2, y2] = polar(r2 - 13, 130), [xs, ys] = polar(r2, 130);
        s.add(f.yorunge(CX, CY, r1), f.yorunge(CX, CY, r2), f.dot(x1, y1, 3), f.arrow(x1, y1, x2, y2, "acc", 7), f.uydu(xs, ys, "", { ac: 40 }),
          yaricap(f, r1, 0, "r_1"), yaricap(f, r2, 300, "r_2"));
        lejant(f, s, ["R = 1700 km", "g_{" + FC(f, "Ay", "Moon", "Mond") + "} = " + f.n(1.6) + " m/s²", "r_1 = " + f.n(v.a) + "R", "r_2 = " + f.n(v.b) + "R"]);
        s.add(etk);
        return s;
      },
      4: (v, f) => { // Dünya, kütlesi bilinmeyen uydu (ters soru)
        const s = f.svg(340, 228), k = RMAX / v.r2, Rp = 6400 * k, r1 = v.r1 * k, r2 = v.r2 * k;
        const etk = merkez(f, s, Rp, FC(f, "Dünya", "Earth", "Erde"));
        const [x1, y1] = polar(r1, 140), [x2, y2] = polar(r2 - 13, 140), [xs, ys] = polar(r2, 140);
        s.add(f.yorunge(CX, CY, r1), f.yorunge(CX, CY, r2), f.dot(x1, y1, 3), f.arrow(x1, y1, x2, y2, "acc", 7), f.uydu(xs, ys, "m = ?", { yon: -1 }),
          yaricap(f, r1, 20, "r_1"), yaricap(f, r2, 280, "r_2"));
        lejant(f, s, ["r_1 = " + f.n(v.r1) + " km", "r_2 = " + f.n(v.r2) + " km", "ΔE = " + f.n(v.E) + " GJ"]);
        s.add(etk);
        return s;
      },
      5: (v, f) => { // atmosfer sürtünmesiyle alçalma: yakın görünüm, yükseklikler ve yüzey eğriliği aynı ölçekte (0,15 px/km)
        const s = f.svg(340, 234), k = 0.15, Rp = 6400 * k, yT = 206, cx = 170, cy = yT + Rp;
        const yAt = (r, x) => cy - Math.sqrt(r * r - (x - cx) * (x - cx));
        const yay = (r, cls) => f.path(`M 20 ${yAt(r, 20).toFixed(1)} A ${r} ${r} 0 0 1 320 ${yAt(r, 320).toFixed(1)}`, cls);
        const r1 = Rp + v.h1 * k, r2 = Rp + v.h2 * k;
        s.add(yay(Rp, "ln thick"), yay(r1, "dash"), yay(r2, "dash"));
        const ys1 = yAt(r1, 96), ys2 = yAt(r2, 206);
        s.add(f.uydu(96, ys1, ""), f.arrow(110, ys1 + 3, 198, ys2 - 2, "acc", 7), f.dot(206, ys2, 3),
          f.dimV(44, yAt(r1, 44), yAt(Rp, 44), "h_1"), f.dimV(300, yAt(r2, 300), yAt(Rp, 300), "h_2", true),
          f.text(180, 222, FC(f, "Dünya yüzeyi", "Earth's surface", "Erdoberfläche"), { cls: "mut", size: 11 }));
        lejant(f, s, ["h_1 = " + f.n(v.h1) + " km", "h_2 = " + f.n(v.h2) + " km", "m = " + f.n(v.m) + " kg"], 18);
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-yorunge-degistirme-zor", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
      aile: "kutlecekim-yorunge-degistirme",
      celdiriciIsaret: true,
      unit: "GJ", decimals: 2,
      scenarios: [
        { // k1: Dünya — haberleşme uydusunu yükseltmek için verilmesi gereken enerji
          vars: { m: { values: [500, 800, 1000, 1200, 1500] }, a: { values: [2, 3] }, b: { values: [4, 5, 6, 8] },
            v1: "sqrt(64 / a)", v2: "sqrt(64 / b)", K1: "0.0005 * m * v1 * v1", K2: "0.0005 * m * v2 * v2", E: "K1 - K2",
            d1: "2 * E", d2: "0.0005 * m * (v1 - v2) ^ 2", d3: "0.032 * m * (1 / (a * a) - 1 / (b * b))" },
          where: ["b > a", ...ayri(["E", "d1", "d2", "d3", "K2"], 2), yd("E", 2)],
          answer: "E", unit: "GJ", decimals: 2,
          distractors: ["d1", "K2", "d2", "d3"],
          figure: figs[1],
          text: X((w) => w("Kütlesi {m} kg olan bir haberleşme uydusu, Dünya'nın merkezine uzaklığı {a}R olan dairesel yörüngeden {b}R olan dairesel yörüngeye taşınıyor. Bu iş için uydunun mekanik enerjisi (kinetik + çekim potansiyel enerjisi) kaç GJ artırılmalıdır? (R = 6400 km, yer yüzeyinde g = 10 m/s²)",
            "A communications satellite of mass {m} kg is moved from a circular orbit at a distance {a}R from the Earth's centre to a circular orbit at {b}R. By how many GJ must the satellite's mechanical energy (kinetic + gravitational potential energy) be increased? (R = 6400 km, g = 10 m/s² at the Earth's surface)",
            "Ein Kommunikationssatellit der Masse {m} kg wird von einer Kreisbahn im Abstand {a}R vom Erdmittelpunkt auf eine Kreisbahn im Abstand {b}R gebracht. Um wie viele GJ muss seine mechanische Energie (kinetische + Gravitationsenergie) erhöht werden? (R = 6400 km, g = 10 m/s² an der Erdoberfläche)")),
          steps: X((w) => [
            w("1. adım — yörünge hızları: G·M = g·R², v = √(g·R² / r). v<sub>1</sub> = √(10 · 6,4·10⁶ / {a}) = {v1:2} km/s, v<sub>2</sub> = √(10 · 6,4·10⁶ / {b}) = {v2:2} km/s.",
              "Step 1 — orbital speeds: G·M = g·R², v = √(g·R² / r). v<sub>1</sub> = √(10 · 6.4·10⁶ / {a}) = {v1:2} km/s, v<sub>2</sub> = √(10 · 6.4·10⁶ / {b}) = {v2:2} km/s.",
              "Schritt 1 — Bahngeschwindigkeiten: G·M = g·R², v = √(g·R² / r). v<sub>1</sub> = √(10 · 6,4·10⁶ / {a}) = {v1:2} km/s, v<sub>2</sub> = √(10 · 6,4·10⁶ / {b}) = {v2:2} km/s."),
            w("2. adım — enerji: dairesel yörüngede E = −½·m·v². ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) = {K1:2} − {K2:2} = {E:2} GJ.",
              "Step 2 — energy: on a circular orbit E = −½·m·v². ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) = {K1:2} − {K2:2} = {E:2} GJ.",
              "Schritt 2 — Energie: auf einer Kreisbahn E = −½·m·v². ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) = {K1:2} − {K2:2} = {E:2} GJ."),
          ]),
        },
        { // k2: Mars — sonda iç yörüngeye indirilince kinetik enerji artışı (v1 ölçülmüş)
          vars: { p: { min: 1, max: 4 }, r1: "pick(p, 9000, 16000, 14400, 8100)", r2: "pick(p, 4000, 4000, 3600, 3600)", v1: "pick(p, 2.2, 1.6, 1.7, 2.3)",
            m: { values: [800, 1000, 1500, 2000] }, v2: "v1 * sqrt(r1 / r2)", K: "0.0005 * m * (v2 * v2 - v1 * v1)",
            d1: "0.0005 * m * (v2 - v1) ^ 2", d2: "0.001 * m * (v2 * v2 - v1 * v1)", d3: "0.0005 * m * ((v1 * r1 / r2) ^ 2 - v1 * v1)", d4: "0.0005 * m * v2 * v2" },
          where: [...ayri(["K", "d1", "d2", "d3", "d4"], 2), yd("K", 2)],
          answer: "K", unit: "GJ", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Kütlesi {m} kg olan bir keşif sondası, Mars'ın merkezine uzaklığı {r1} km olan dairesel yörüngede {v1} km/s süratle dolanıyor. Motorları ateşlenen sonda, merkeze uzaklığı {r2} km olan dairesel bir yörüngeye indiriliyor. Yeni yörüngede sondanın kinetik enerjisi kaç GJ artmıştır? (Sondanın kütle kaybı önemsiz)",
            "An exploration probe of mass {m} kg orbits Mars on a circular orbit {r1} km from the planet's centre at a speed of {v1} km/s. After firing its engines, the probe is lowered to a circular orbit {r2} km from the centre. By how many GJ has the probe's kinetic energy increased on the new orbit? (Ignore the probe's loss of mass)",
            "Eine Raumsonde der Masse {m} kg umkreist den Mars auf einer Kreisbahn im Abstand {r1} km vom Planetenmittelpunkt mit {v1} km/s. Nach Zünden der Triebwerke wird sie auf eine Kreisbahn im Abstand {r2} km vom Mittelpunkt abgesenkt. Um wie viele GJ ist ihre kinetische Energie auf der neuen Bahn gestiegen? (Massenverlust der Sonde vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım — yeni yörünge hızı: v = √(G·M / r) olduğundan v<sub>2</sub> = v<sub>1</sub>·√(r<sub>1</sub> / r<sub>2</sub>) = {v1} · √({r1} / {r2}) = {v2:2} km/s (iç yörüngede sonda daha hızlıdır).",
              "Step 1 — new orbital speed: since v = √(G·M / r), v<sub>2</sub> = v<sub>1</sub>·√(r<sub>1</sub> / r<sub>2</sub>) = {v1} · √({r1} / {r2}) = {v2:2} km/s (the probe is faster on the inner orbit).",
              "Schritt 1 — neue Bahngeschwindigkeit: wegen v = √(G·M / r) gilt v<sub>2</sub> = v<sub>1</sub>·√(r<sub>1</sub> / r<sub>2</sub>) = {v1} · √({r1} / {r2}) = {v2:2} km/s (auf der inneren Bahn ist die Sonde schneller)."),
            w("2. adım — kinetik enerji farkı: ΔE<sub>k</sub> = ½·m·(v<sub>2</sub>² − v<sub>1</sub>²) = ½ · {m} · ({v2:2}² − {v1}²)·10⁶ J = {K:2} GJ.",
              "Step 2 — change in kinetic energy: ΔE<sub>k</sub> = ½·m·(v<sub>2</sub>² − v<sub>1</sub>²) = ½ · {m} · ({v2:2}² − {v1}²)·10⁶ J = {K:2} GJ.",
              "Schritt 2 — Änderung der kinetischen Energie: ΔE<sub>k</sub> = ½·m·(v<sub>2</sub>² − v<sub>1</sub>²) = ½ · {m} · ({v2:2}² − {v1}²)·10⁶ J = {K:2} GJ."),
          ]),
        },
        { // k3: Ay — modül yörüngesini genişletince periyot artışı
          vars: { p: { min: 1, max: 5 }, a: "pick(p, 2, 2, 1.5, 1.5, 3)", b: "pick(p, 3, 4, 3, 6, 4)",
            v1: "sqrt(2.72 / a)", v2: "sqrt(2.72 / b)", T1: "6 * a * 1700 / v1 / 60", T2: "6 * b * 1700 / v2 / 60", dT: "T2 - T1",
            d1: "T2", d2: "T1 * b / a - T1", d3: "T1 * (b / a) ^ 2 - T1", d4: "T2 + T1" },
          where: [...ayri(["dT", "d1", "d2", "d3", "d4"], 0), yd("dT", 0)],
          answer: "dT", unit: DAK, decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Ay'ın yarıçapı R = 1700 km, yüzeyindeki çekim ivmesi 1,6 m/s²'dir. Ay çevresinde, merkeze uzaklığı {a}R olan dairesel yörüngede dolanan bir komuta modülü, motorlarıyla merkeze uzaklığı {b}R olan dairesel yörüngeye geçiyor. Modülün bir tam dolanım süresi (periyodu) kaç dakika artar? (π = 3 alınız)",
            "The Moon has radius R = 1700 km and a surface gravitational acceleration of 1.6 m/s². A command module orbiting the Moon on a circular orbit at {a}R from its centre uses its engines to move to a circular orbit at {b}R. By how many minutes does the time for one complete orbit (the period) increase? (Take π = 3)",
            "Der Mond hat den Radius R = 1700 km und an der Oberfläche die Fallbeschleunigung 1,6 m/s². Ein Kommandomodul auf einer Kreisbahn im Abstand {a}R vom Mondmittelpunkt wechselt mit seinen Triebwerken auf eine Kreisbahn im Abstand {b}R. Um wie viele Minuten nimmt die Dauer eines vollen Umlaufs (Periode) zu? (π = 3)")),
          steps: X((w) => [
            w("1. adım — yörünge hızları: v = √(g·R² / r) = √(g·R / k) (r = k·R). v<sub>1</sub> = √(1,6 · 1,7·10⁶ / {a}) = {v1:3} km/s, v<sub>2</sub> = √(1,6 · 1,7·10⁶ / {b}) = {v2:3} km/s.",
              "Step 1 — orbital speeds: v = √(g·R² / r) = √(g·R / k) (r = k·R). v<sub>1</sub> = √(1.6 · 1.7·10⁶ / {a}) = {v1:3} km/s, v<sub>2</sub> = √(1.6 · 1.7·10⁶ / {b}) = {v2:3} km/s.",
              "Schritt 1 — Bahngeschwindigkeiten: v = √(g·R² / r) = √(g·R / k) (r = k·R). v<sub>1</sub> = √(1,6 · 1,7·10⁶ / {a}) = {v1:3} km/s, v<sub>2</sub> = √(1,6 · 1,7·10⁶ / {b}) = {v2:3} km/s."),
            w("2. adım — periyotlar: T = 2π·r / v. T<sub>1</sub> = 2·3·{=a*1700} km / {v1:3} km/s ≈ {T1:0} dakika, T<sub>2</sub> = 2·3·{=b*1700} km / {v2:3} km/s ≈ {T2:0} dakika; artış T<sub>2</sub> − T<sub>1</sub> ≈ {dT:0} dakika.",
              "Step 2 — periods: T = 2π·r / v. T<sub>1</sub> = 2·3·{=a*1700} km / {v1:3} km/s ≈ {T1:0} min, T<sub>2</sub> = 2·3·{=b*1700} km / {v2:3} km/s ≈ {T2:0} min; increase T<sub>2</sub> − T<sub>1</sub> ≈ {dT:0} min.",
              "Schritt 2 — Perioden: T = 2π·r / v. T<sub>1</sub> = 2·3·{=a*1700} km / {v1:3} km/s ≈ {T1:0} min, T<sub>2</sub> = 2·3·{=b*1700} km / {v2:3} km/s ≈ {T2:0} min; Zunahme T<sub>2</sub> − T<sub>1</sub> ≈ {dT:0} min."),
          ]),
        },
        { // k4: ters — verilen enerjiden uydunun kütlesi
          vars: { p: { min: 1, max: 6 }, r1: "pick(p, 8000, 8000, 10000, 10000, 16000, 8000)", r2: "pick(p, 20000, 10000, 16000, 40000, 40000, 16000)",
            m: { values: [200, 250, 400, 500, 800] }, E: "200 * m * (1 / r1 - 1 / r2)",
            u1: "400 / r1", u2: "400 / r2",
            d1: "2 * m", d2: "m / 2", d3: "E / (200 * (1 / (r1 - 6400) - 1 / (r2 - 6400)))", d4: "E / (200 * (1 / r1 + 1 / r2))" },
          where: [tam("E", 2), "E >= 0.5", ...ayri(["m", "d1", "d2", "d3", "d4"], 0), yd("m", 0)],
          answer: "m", unit: "kg", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Dünya'nın merkezine uzaklığı {r1} km olan dairesel yörüngedeki bir meteoroloji uydusu, merkeze uzaklığı {r2} km olan dairesel yörüngeye çıkarılıyor. Bu geçişte uydunun mekanik enerjisi {E} GJ artıyor. Uydunun kütlesi kaç kg'dır? (Dünya için G·M = 4·10¹⁴ m³/s²)",
            "A weather satellite on a circular orbit {r1} km from the Earth's centre is raised to a circular orbit {r2} km from the centre. During this transfer its mechanical energy increases by {E} GJ. What is the mass of the satellite, in kg? (For the Earth, G·M = 4·10¹⁴ m³/s²)",
            "Ein Wettersatellit auf einer Kreisbahn im Abstand {r1} km vom Erdmittelpunkt wird auf eine Kreisbahn im Abstand {r2} km angehoben. Dabei nimmt seine mechanische Energie um {E} GJ zu. Welche Masse hat der Satellit in kg? (Für die Erde gilt G·M = 4·10¹⁴ m³/s²)")),
          steps: X((w) => [
            w("1. adım — yörünge hızlarının kareleri: v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {u1:4}·10⁸ m²/s², v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {u2:4}·10⁸ m²/s².",
              "Step 1 — squares of the orbital speeds: v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {u1:4}·10⁸ m²/s², v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {u2:4}·10⁸ m²/s².",
              "Schritt 1 — Quadrate der Bahngeschwindigkeiten: v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {u1:4}·10⁸ m²/s², v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {u2:4}·10⁸ m²/s²."),
            w("2. adım — kütle: E = −½·m·v² olduğundan ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) → m = 2·ΔE / (v<sub>1</sub>² − v<sub>2</sub>²) = 2 · {E}·10⁹ / ({=u1-u2:4}·10⁸) = {m} kg.",
              "Step 2 — mass: since E = −½·m·v², ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) → m = 2·ΔE / (v<sub>1</sub>² − v<sub>2</sub>²) = 2 · {E}·10⁹ / ({=u1-u2:4}·10⁸) = {m} kg.",
              "Schritt 2 — Masse: wegen E = −½·m·v² ist ΔE = ½·m·(v<sub>1</sub>² − v<sub>2</sub>²) → m = 2·ΔE / (v<sub>1</sub>² − v<sub>2</sub>²) = 2 · {E}·10⁹ / ({=u1-u2:4}·10⁸) = {m} kg."),
          ]),
        },
        { // k5: atmosfer sürtünmesiyle alçalan gözlem uydusu — ısıya dönüşen enerji
          vars: { h1: { values: [400, 500, 600] }, dh: { values: [100, 150, 200] }, h2: "h1 - dh", m: { values: [500, 1000, 1500, 2000] },
            r1: "6400 + h1", r2: "6400 + h2", w1: "400000 / r1", w2: "400000 / r2", Q: "0.5 * m * (w2 - w1)",
            d1: "2 * Q", d2: "0.5 * m * (sqrt(w2) - sqrt(w1)) ^ 2", d3: "0.5 * m * 400000 * (1 / h2 - 1 / h1)", d4: "0.5 * m * w2" },
          where: ["h2 >= 250", ...ayri(["Q", "d1", "d2", "d3", "d4"], 0), yd("Q", 0)],
          answer: "Q", unit: "MJ", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kütlesi {m} kg olan bir gözlem uydusu, yer yüzeyinden {h1} km yükseklikteki dairesel yörüngede dolanıyor. İnce atmosferin sürtünmesi yüzünden uydu birkaç ay içinde yavaşça alçalıyor ve {h2} km yükseklikteki dairesel yörüngeye iniyor (her an yaklaşık dairesel yörüngede kalıyor). Bu sürede sürtünmeyle ısıya dönüşen enerji kaç MJ'dür? (R = 6400 km, Dünya için G·M = 4·10¹⁴ m³/s²)",
            "An observation satellite of mass {m} kg orbits on a circular orbit {h1} km above the Earth's surface. Because of friction with the thin atmosphere it slowly descends over a few months to a circular orbit {h2} km above the surface (staying on an almost circular orbit all the time). How many MJ of energy are converted into heat by friction during this time? (R = 6400 km, for the Earth G·M = 4·10¹⁴ m³/s²)",
            "Ein Beobachtungssatellit der Masse {m} kg umkreist die Erde auf einer Kreisbahn {h1} km über der Erdoberfläche. Durch Reibung in der dünnen Atmosphäre sinkt er in einigen Monaten langsam auf eine Kreisbahn {h2} km über der Oberfläche (die Bahn bleibt stets nahezu kreisförmig). Wie viele MJ Energie werden dabei durch Reibung in Wärme umgewandelt? (R = 6400 km, für die Erde G·M = 4·10¹⁴ m³/s²)")),
          steps: X((w) => [
            w("1. adım — yörünge hızları (r = R + h): v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {w1:2} km²/s² (v<sub>1</sub> = {=sqrt(w1):3} km/s), v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {w2:2} km²/s² (v<sub>2</sub> = {=sqrt(w2):3} km/s). Alçalınca uydu hızlanır.",
              "Step 1 — orbital speeds (r = R + h): v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {w1:2} km²/s² (v<sub>1</sub> = {=sqrt(w1):3} km/s), v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {w2:2} km²/s² (v<sub>2</sub> = {=sqrt(w2):3} km/s). The satellite speeds up as it descends.",
              "Schritt 1 — Bahngeschwindigkeiten (r = R + h): v² = G·M / r. v<sub>1</sub>² = 4·10¹⁴ / ({r1}·10³) = {w1:2} km²/s² (v<sub>1</sub> = {=sqrt(w1):3} km/s), v<sub>2</sub>² = 4·10¹⁴ / ({r2}·10³) = {w2:2} km²/s² (v<sub>2</sub> = {=sqrt(w2):3} km/s). Beim Absinken wird der Satellit schneller."),
            w("2. adım — enerji kaybı: E = −½·m·v², mekanik enerji ½·m·(v<sub>2</sub>² − v<sub>1</sub>²) kadar azalır; bu ısıya dönüşür: Q = ½ · {m} · ({w2:2} − {w1:2})·10⁶ J ≈ {Q:0} MJ.",
              "Step 2 — energy lost: E = −½·m·v², so the mechanical energy decreases by ½·m·(v<sub>2</sub>² − v<sub>1</sub>²), which becomes heat: Q = ½ · {m} · ({w2:2} − {w1:2})·10⁶ J ≈ {Q:0} MJ.",
              "Schritt 2 — Energieverlust: E = −½·m·v², die mechanische Energie sinkt um ½·m·(v<sub>2</sub>² − v<sub>1</sub>²), die in Wärme übergeht: Q = ½ · {m} · ({w2:2} − {w1:2})·10⁶ J ≈ {Q:0} MJ."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-yukseklik-periyot-zor: g' = g·R²/(R + h)², sonra yörünge hızı/periyodu ----------
  { // aile kutlecekim-yukseklik-periyot
    // tek yörünge sahnesi: gezegen (yarıçap Rk km) + yörünge (r km), ölçekli; yükseklik çizgisi ve uydu açısı
    // tek yörünge sahnesi: gezegen (yarıçap Rk km) + yörünge (r km), ölçekli; uydu açısı ang, yükseklik çizgisi hAng açısında.
    // ek(s, o): kurguya özel parçalar; o = {Rp, rp, xs, ys, tx, ty (birim teğet, saat yönünün tersi)}
    const tekYorunge = (f, Rk, rk, ad, ang, hAng, hEt, satir, ek) => {
      const s = f.svg(340, 228), k = RMAX / rk, Rp = Rk * k, rp = rk * k;
      const etk = merkez(f, s, Rp, ad);
      const [xs, ys] = polar(rp, ang), a = (ang * Math.PI) / 180, tx = -Math.sin(a), ty = -Math.cos(a);
      s.add(f.yorunge(CX, CY, rp));
      if (hEt !== null) s.add(f.yuzeyYukseklik(CX, CY, Rp, rp - Rp, hAng, hEt).svg);
      s.add(f.uydu(xs, ys, ""));
      if (ek) ek(s, { Rp, rp, xs, ys, tx, ty });
      lejant(f, s, satir);
      s.add(etk);
      return s;
    };
    // yörünge dışında açı a1'den a2'ye (derece, saat yönünün tersi) dönüş oku
    const donusOku = (f, r, a1, a2) => {
      const [x1, y1] = polar(r, a1), [x2, y2] = polar(r, a2), [x3, y3] = polar(r, a2 + 6);
      return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`, "ln") + f.arrow(x2, y2, x3, y3, "ln", 7);
    };
    const figs = {
      1: (v, f) => tekYorunge(f, 6400, v.r, FC(f, "Dünya", "Earth", "Erde"), 45, 15, "h", ["R = 6400 km", "g = 10 m/s²", "h = " + f.n(v.h) + " km"],
        (s, o) => { // gözlem uydusu: kamera görüş konisi + bir tam tur oku
          const [p1x, p1y] = polar(o.Rp, 41), [p2x, p2y] = polar(o.Rp, 49);
          s.add(f.line(o.xs, o.ys, p1x, p1y, "dash"), f.line(o.xs, o.ys, p2x, p2y, "dash"), donusOku(f, o.rp + 10, 70, 160),
            f.text(...polar(o.rp + 18, 120), "T = ?", { halo: true }));
        }),
      2: (v, f) => tekYorunge(f, 3400, v.r, "Mars", 60, 20, "h", ["R = 3400 km", "g = " + f.n(3.7) + " m/s²", "h = " + f.n(v.h) + " km"],
        (s, o) => { // haberleşme sondası: yüzeydeki araçla bağlantı + hız oku
          const [lx, ly] = polar(o.Rp, 82);
          s.add(f.rect(lx - 5, ly - 6, 10, 6, "obj", 1), f.line(o.xs, o.ys, lx, ly - 6, "dash"),
            f.arrow(o.xs + 8 * o.tx, o.ys + 8 * o.ty, o.xs + 34 * o.tx, o.ys + 34 * o.ty, "acc", 7),
            f.text(o.xs + 34 * o.tx - 6, Math.max(12, o.ys + 34 * o.ty), "v = ?", { a: "end", halo: true }));
        }),
      3: (v, f) => tekYorunge(f, 1700, v.r, FC(f, "Ay", "Moon", "Mond"), 35, 0, "h = ?", ["R = 1700 km", "g = " + f.n(1.6) + " m/s²"],
        (s, o) => { // iniş modülü: ölçülen hız oku (teğet)
          s.add(f.arrow(o.xs + 10 * o.tx, o.ys + 10 * o.ty, o.xs + 42 * o.tx, o.ys + 42 * o.ty, "acc", 7),
            f.text(o.xs + 46 * o.tx - 4, o.ys + 46 * o.ty, "v = " + f.n(v.v) + " km/s", { a: "end", halo: true }));
        }),
      4: (v, f) => tekYorunge(f, v.R, v.r, "X", 50, 160, "h", ["R = " + f.n(v.R) + " km", "h = " + f.n(v.h) + " km", "g = ?"],
        (s, o) => s.add(donusOku(f, o.rp + 10, 260, 350), f.text(...polar(o.rp + 22, 300), "T = " + f.n(v.T) + " " + FC(f, "dk", "min", "min"), { a: "start", halo: true }))),
      5: (v, f) => tekYorunge(f, 6050, v.r, FC(f, "Venüs", "Venus", "Venus"), 40, 0, null, ["R = 6050 km", "g = " + f.n(8.9) + " m/s²", "v = ?"],
        (s, o) => { // yüzeyde ve yörüngede çekim ivmesi okları (uzunluk ∝ ivme)
          const [sx, sy] = polar(o.Rp, 215), [ox, oy] = polar(o.rp, 215), L = 26, ux = Math.cos((215 * Math.PI) / 180), uy = -Math.sin((215 * Math.PI) / 180);
          s.add(f.dot(sx, sy, 2.5), f.arrow(sx, sy, sx - L * ux, sy - L * uy, "acc", 7), f.text(sx - L * ux + 10, sy - L * uy + 6, "g", { halo: true }),
            f.dot(ox, oy, 2.5), f.arrow(ox, oy, ox - L * v.q * ux, oy - L * v.q * uy, "acc", 6), f.text(ox - 4, oy + 12, "g' = " + f.n(v.q) + "·g", { a: "end", halo: true, size: 12 }));
        }),
    };
    QB.add({
      id: "fiz12-kutlecekim-yukseklik-periyot-zor", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
      aile: "kutlecekim-yukseklik-periyot",
      celdiriciIsaret: true,
      unit: "km/s", decimals: 2,
      scenarios: [
        { // k1: Dünya gözlem uydusu — yükseklikten periyot (dakika)
          vars: { h: { values: [800, 1600, 2400, 3200, 4800] }, r: "6400 + h", gp: "10 * (6400 / r) ^ 2", v: "sqrt(gp * r * 1000)", T: "6 * r * 1000 / v / 60",
            d1: "6 * r * 1000 / sqrt(10 * r * 1000) / 60", d2: "6 * r * 1000 / sqrt(10 * 6400 / r * r * 1000) / 60", d3: "6 * h * 1000 / sqrt(gp * h * 1000) / 60", d4: "T / 2" },
          where: [...ayri(["T", "d1", "d2", "d3", "d4"], 1), yd("T", 1)],
          answer: "T", unit: DAK, decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir gözlem uydusu, yer yüzeyinden {h} km yükseklikteki dairesel yörüngede dolanıyor. Dünya'nın yarıçapı 6400 km, yüzeydeki çekim ivmesi 10 m/s² olduğuna göre uydunun bir tam dolanımı kaç dakika sürer? (π = 3 alınız)",
            "An observation satellite moves on a circular orbit {h} km above the Earth's surface. The Earth's radius is 6400 km and the gravitational acceleration at its surface is 10 m/s². How many minutes does one complete orbit of the satellite take? (Take π = 3)",
            "Ein Beobachtungssatellit bewegt sich auf einer Kreisbahn {h} km über der Erdoberfläche. Der Erdradius beträgt 6400 km, die Fallbeschleunigung an der Oberfläche 10 m/s². Wie viele Minuten dauert ein voller Umlauf des Satelliten? (π = 3)")),
          steps: X((w) => [
            w("1. adım — yörüngedeki çekim ivmesi: g' = g·R² / (R + h)² = 10 · (6400 / {r})² = {gp:3} m/s².",
              "Step 1 — gravitational acceleration on the orbit: g' = g·R² / (R + h)² = 10 · (6400 / {r})² = {gp:3} m/s².",
              "Schritt 1 — Fallbeschleunigung auf der Bahn: g' = g·R² / (R + h)² = 10 · (6400 / {r})² = {gp:3} m/s²."),
            w("2. adım — hız ve periyot: merkezcil ivme g' = v² / r → v = √(g'·r) = √({gp:3} · {r}·10³) ≈ {v:0} m/s; T = 2π·r / v = 2·3·{r}·10³ / {v:0} s ≈ {T:1} dakika.",
              "Step 2 — speed and period: the centripetal acceleration is g' = v² / r → v = √(g'·r) = √({gp:3} · {r}·10³) ≈ {v:0} m/s; T = 2π·r / v = 2·3·{r}·10³ / {v:0} s ≈ {T:1} min.",
              "Schritt 2 — Geschwindigkeit und Periode: Zentripetalbeschleunigung g' = v² / r → v = √(g'·r) = √({gp:3} · {r}·10³) ≈ {v:0} m/s; T = 2π·r / v = 2·3·{r}·10³ / {v:0} s ≈ {T:1} min."),
          ]),
        },
        { // k2: Mars sondası — yükseklikten yörünge sürati (km/s)
          vars: { h: { values: [200, 300, 400, 600, 1000, 1700, 3400] }, r: "3400 + h", gp: "3.7 * (3400 / r) ^ 2", v: "sqrt(gp * r * 1000) / 1000",
            d1: "sqrt(3.7 * r * 1000) / 1000", d2: "sqrt(gp * h * 1000) / 1000", d3: "sqrt(2 * gp * r * 1000) / 1000", d4: "sqrt(3.7 * 3400 * 1000) / 1000" },
          where: [...ayri(["v", "d1", "d2", "d3", "d4"], 2), yd("v", 2)],
          answer: "v", unit: "km/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Mars'ın yarıçapı 3400 km, yüzeyindeki çekim ivmesi 3,7 m/s²'dir. Mars yüzeyinden {h} km yükseklikte dairesel yörüngeye yerleştirilecek bir haberleşme sondasının yörünge sürati kaç km/s olmalıdır?",
            "Mars has a radius of 3400 km and a surface gravitational acceleration of 3.7 m/s². What must the orbital speed, in km/s, of a relay probe be that is to be placed on a circular orbit {h} km above the Martian surface?",
            "Der Mars hat den Radius 3400 km und an der Oberfläche die Fallbeschleunigung 3,7 m/s². Welche Bahngeschwindigkeit in km/s muss eine Relaissonde haben, die auf eine Kreisbahn {h} km über der Marsoberfläche gebracht werden soll?")),
          steps: X((w) => [
            w("1. adım — o yükseklikte çekim ivmesi: g' = g·R² / (R + h)² = 3,7 · (3400 / {r})² = {gp:3} m/s².",
              "Step 1 — gravitational acceleration at that height: g' = g·R² / (R + h)² = 3.7 · (3400 / {r})² = {gp:3} m/s².",
              "Schritt 1 — Fallbeschleunigung in dieser Höhe: g' = g·R² / (R + h)² = 3,7 · (3400 / {r})² = {gp:3} m/s²."),
            w("2. adım — yörünge sürati: g' = v² / (R + h) → v = √(g'·(R + h)) = √({gp:3} · {r}·10³) m/s = {v:2} km/s.",
              "Step 2 — orbital speed: g' = v² / (R + h) → v = √(g'·(R + h)) = √({gp:3} · {r}·10³) m/s = {v:2} km/s.",
              "Schritt 2 — Bahngeschwindigkeit: g' = v² / (R + h) → v = √(g'·(R + h)) = √({gp:3} · {r}·10³) m/s = {v:2} km/s."),
          ]),
        },
        { // k3: ters — Ay modülünün ölçülen hızından yüksekliği
          vars: { v: { values: [1.2, 1.3, 1.4, 1.5, 1.6] }, r: "4624 / (v * v)", h: "r - 1700", gp: "1.6 * (1700 / r) ^ 2",
            d1: "r", d2: "4624 / v - 1700", d3: "2 * 4624 / (v * v) - 1700", d4: "4624 / (v * v) + 1700" },
          where: [...ayri(["h", "d1", "d2", "d3", "d4"], 0), yd("h", 0)],
          answer: "h", unit: "km", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Ay'ın yarıçapı 1700 km, yüzeyindeki çekim ivmesi 1,6 m/s²'dir. Ay çevresinde dairesel yörüngede dolanan bir iniş modülünün yörünge sürati {v} km/s ölçülüyor. Modül, Ay yüzeyinden yaklaşık kaç km yükseklikte dolanmaktadır?",
            "The Moon has a radius of 1700 km and a surface gravitational acceleration of 1.6 m/s². A lander moving on a circular orbit around the Moon has a measured orbital speed of {v} km/s. At about what height, in km, above the lunar surface is it orbiting?",
            "Der Mond hat den Radius 1700 km und an der Oberfläche die Fallbeschleunigung 1,6 m/s². Für eine Landefähre auf einer Kreisbahn um den Mond wird die Bahngeschwindigkeit {v} km/s gemessen. In etwa welcher Höhe in km über der Mondoberfläche kreist sie?")),
          steps: X((w) => [
            w("1. adım — yörünge yarıçapı: yörüngedeki çekim ivmesi g' = g·R² / r merkezcil ivme v² / r'ye eşittir: g·R² / r² = v² / r → r = g·R² / v² = 1,6 · (1,7·10⁶)² / ({v}·10³)² m ≈ {r:0} km.",
              "Step 1 — orbital radius: the gravitational acceleration on the orbit g' = g·R² / r² equals the centripetal acceleration v² / r: g·R² / r² = v² / r → r = g·R² / v² = 1.6 · (1.7·10⁶)² / ({v}·10³)² m ≈ {r:0} km.",
              "Schritt 1 — Bahnradius: die Fallbeschleunigung auf der Bahn g' = g·R² / r² ist gleich der Zentripetalbeschleunigung v² / r: g·R² / r² = v² / r → r = g·R² / v² = 1,6 · (1,7·10⁶)² / ({v}·10³)² m ≈ {r:0} km."),
            w("2. adım — yükseklik: h = r − R = {r:0} − 1700 ≈ {h:0} km (bu yükseklikte g' = {gp:2} m/s²).",
              "Step 2 — height: h = r − R = {r:0} − 1700 ≈ {h:0} km (at this height g' = {gp:2} m/s²).",
              "Schritt 2 — Höhe: h = r − R = {r:0} − 1700 ≈ {h:0} km (in dieser Höhe g' = {gp:2} m/s²)."),
          ]),
        },
        { // k4: ters — ötegezegen sondasının periyodundan yüzeydeki g
          vars: { R: { values: [3000, 4000, 5000, 6000] }, k: { values: [1.25, 1.5, 2] }, T: { values: [100, 120, 150, 180, 240] },
            r: "k * R", h: "r - R", gp: "36 * r * 1000 / (T * 60) ^ 2", g: "gp * k * k",
            d1: "gp", d2: "gp * k", d3: "36 * h * 1000 / (T * 60) ^ 2 * k * k", d4: "gp * k ^ 3" },
          where: ["g >= 2", "g <= 25", "g / R >= 0.00056", "g / R <= 0.0023", ...ayri(["g", "d1", "d2", "d3", "d4"], 2), yd("g", 2)],
          answer: "g", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Yarıçapı {R} km olan X ötegezegeninin çevresinde, yüzeyinden {h} km yükseklikte dairesel yörüngede dolanan bir sonda bir turunu {T} dakikada tamamlıyor. X gezegeninin yüzeyindeki çekim ivmesi kaç m/s²'dir? (π = 3 alınız)",
            "A probe moving on a circular orbit {h} km above the surface of exoplanet X, whose radius is {R} km, completes one orbit in {T} minutes. What is the gravitational acceleration at the surface of planet X, in m/s²? (Take π = 3)",
            "Eine Sonde auf einer Kreisbahn {h} km über der Oberfläche des Exoplaneten X mit dem Radius {R} km benötigt für einen Umlauf {T} Minuten. Wie groß ist die Fallbeschleunigung an der Oberfläche von X in m/s²? (π = 3)")),
          steps: X((w) => [
            w("1. adım — yörüngedeki çekim ivmesi = merkezcil ivme: r = R + h = {r} km; g' = 4π²·r / T² = 4·9 · {r}·10³ / ({T}·60)² = {gp:3} m/s².",
              "Step 1 — gravitational acceleration on the orbit = centripetal acceleration: r = R + h = {r} km; g' = 4π²·r / T² = 4·9 · {r}·10³ / ({T}·60)² = {gp:3} m/s².",
              "Schritt 1 — Fallbeschleunigung auf der Bahn = Zentripetalbeschleunigung: r = R + h = {r} km; g' = 4π²·r / T² = 4·9 · {r}·10³ / ({T}·60)² = {gp:3} m/s²."),
            w("2. adım — yüzeye geçiş: g' = g·R² / r² → g = g'·(r / R)² = {gp:3} · ({k})² = {g:2} m/s².",
              "Step 2 — back to the surface: g' = g·R² / r² → g = g'·(r / R)² = {gp:3} · ({k})² = {g:2} m/s².",
              "Schritt 2 — zurück zur Oberfläche: g' = g·R² / r² → g = g'·(r / R)² = {gp:3} · ({k})² = {g:2} m/s²."),
          ]),
        },
        { // k5: Venüs — çekim ivmesinin oranından yörünge yarıçapı, sonra sürat
          vars: { q: { values: [0.16, 0.25, 0.36, 0.49, 0.64, 0.81] }, r: "6050 / sqrt(q)", gp: "8.9 * q", v: "sqrt(gp * r * 1000) / 1000",
            d1: "sqrt(8.9 * r * 1000) / 1000", d2: "sqrt(gp * 6050 * 1000) / 1000", d3: "sqrt(2 * gp * r * 1000) / 1000", d4: "sqrt(gp * (r - 6050) * 1000) / 1000" },
          where: [...ayri(["v", "d1", "d2", "d3", "d4"], 2), yd("v", 2)],
          answer: "v", unit: "km/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Venüs'ün yarıçapı 6050 km, yüzeyindeki çekim ivmesi 8,9 m/s²'dir. Bir sonda, Venüs'ün çekim ivmesinin yüzeydeki değerin {q} katı olduğu yükseklikte dairesel yörüngeye yerleştiriliyor. Sondanın yörünge sürati kaç km/s'dir?",
            "Venus has a radius of 6050 km and a surface gravitational acceleration of 8.9 m/s². A probe is placed on a circular orbit at the height where the gravitational acceleration of Venus is {q} times its surface value. What is the orbital speed of the probe, in km/s?",
            "Die Venus hat den Radius 6050 km und an der Oberfläche die Fallbeschleunigung 8,9 m/s². Eine Sonde wird in der Höhe auf eine Kreisbahn gebracht, in der die Fallbeschleunigung der Venus das {q}-Fache des Oberflächenwerts beträgt. Wie groß ist die Bahngeschwindigkeit der Sonde in km/s?")),
          steps: X((w) => [
            w("1. adım — yörünge yarıçapı: g' / g = R² / r² = {q} → r = R / √{q} = 6050 / {=sqrt(q)} = {r:0} km; g' = {gp:3} m/s².",
              "Step 1 — orbital radius: g' / g = R² / r² = {q} → r = R / √{q} = 6050 / {=sqrt(q)} = {r:0} km; g' = {gp:3} m/s².",
              "Schritt 1 — Bahnradius: g' / g = R² / r² = {q} → r = R / √{q} = 6050 / {=sqrt(q)} = {r:0} km; g' = {gp:3} m/s²."),
            w("2. adım — sürat: g' = v² / r → v = √(g'·r) = √({gp:3} · {r:0}·10³) m/s = {v:2} km/s.",
              "Step 2 — speed: g' = v² / r → v = √(g'·r) = √({gp:3} · {r:0}·10³) m/s = {v:2} km/s.",
              "Schritt 2 — Geschwindigkeit: g' = v² / r → v = √(g'·r) = √({gp:3} · {r:0}·10³) m/s = {v:2} km/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-gezegen-sarkac-zor: g_X = g·M-oranı / R-oranı², sonra ikinci düzenek ----------
  { // aile kutlecekim-gezegen-sarkac
    // gezegen çiftleri (kütle oranı a, yarıçap oranı b), g_X = 10·a / b²
    const AB = { p: { min: 1, max: 10 }, a: "pick(p, 0.1, 0.4, 2, 4.5, 0.9, 6.4, 0.2, 1.8, 8, 2.5)", b: "pick(p, 0.5, 0.8, 1.25, 1.5, 1.5, 2, 0.5, 1.5, 2, 1.25)",
      gX: "10 * a / (b * b)", g1: "10 * a / b", g2: "10 * a", g3: "10 * b * b / a" };
    // sol üstte küçük gezegen simgesi + kütle/yarıçap oranları (gezegen adı ad)
    // sol üstte Dünya (gri) ve gezegen, yarıçaplar ölçekli (Dünya 16 px) + kütle/yarıçap oranları
    const gezBilgi = (f, s, v, ad) => {
      const rD = 16, rX = 16 * v.b, xD = 24, xX = xD + rD + 10 + rX, y = 54, D = FC(f, "Dünya", "Earth", "Erde");
      s.add(f.circle(xD, y, rD, "ghost"), f.text(xD, y + rD + 11, D, { cls: "mut", size: 10, halo: true }), f.gezegen(xX, y, rX, ""), rX >= 12 ? f.text(xX, y, ad, { cls: "b", halo: true }) : f.text(xX, y + rX + 11, ad, { cls: "b", halo: true, size: 12 }),
        f.text(8, 110, "M_" + ad + " = " + f.n(v.a) + "·M_{" + D + "}", { a: "start", halo: true, size: 12 }),
        f.text(8, 130, "R_" + ad + " = " + f.n(v.b) + "·R_{" + D + "}", { a: "start", halo: true, size: 12 }));
    };
    const adimA = (ad) => [
      `1. adım — ${ad} gezegeninde çekim ivmesi: g = G·M / R² → g<sub>${ad}</sub> = g·(M oranı) / (R oranı)² = 10 · {a} / {b}² = {gX:2} m/s².`,
      `Step 1 — gravitational acceleration on planet ${ad}: g = G·M / R² → g<sub>${ad}</sub> = g·(mass ratio) / (radius ratio)² = 10 · {a} / {b}² = {gX:2} m/s².`,
      `Schritt 1 — Fallbeschleunigung auf dem Planeten ${ad}: g = G·M / R² → g<sub>${ad}</sub> = g·(Massenverhältnis) / (Radiusverhältnis)² = 10 · {a} / {b}² = {gX:2} m/s².`];
    const figs = {
      1: (v, f) => { // sarkaçlı saat
        const s = f.svg(340, 200), Lp = Math.min(130, 34 + 38 * v.L); // ölçeksiz: kısa ip de okunur kalsın
        gezBilgi(f, s, v, "X");
        s.add(f.sarkac({ px: 250, py: 24, L: Lp, aci: 14, r: 9, iki: true, tavanW: 44 }),
          f.text(214, 24 + Lp / 2, "L = " + f.n(v.L) + " m", { a: "end", halo: true }),
          f.text(250, 24 + Lp + 32 > 192 ? 192 : 24 + Lp + 32, "T = ?", { halo: true }));
        return s;
      },
      2: (v, f) => { // dinamometreye asılı kaya örneği
        const s = f.svg(340, 200);
        gezBilgi(f, s, v, "Y");
        s.add(f.tavan(210, 290, 22), f.dinamometre(250, 22, "?"), f.nesne("tas", 230, 100, 40, 30, ""), f.line(250, 96, 250, 102),
          f.text(250, 148, "m = " + f.n(v.m) + " kg", { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // uçurumdan bırakılan alet, düşme süresi (yükseklik ölçekli: 3,2 px/m)
        const s = f.svg(340, 212), yb = 196, Hp = 3.2 * v.h, xu = 230;
        gezBilgi(f, s, v, "Z");
        s.add(f.ground(150, 330, yb), f.rect(150, yb - Hp, 80, Hp, "obj"), f.kisi(190, yb - Hp, 34, 1), f.circle(xu + 10, yb - Hp - 12, 5, "obj"),
          f.dashed(xu + 10, yb - Hp - 6, xu + 10, yb - 2), f.dimV(322, yb - Hp - 12, yb, "h = " + f.n(v.h) + " m", true),
          f.text(xu + 18, yb - Hp - 14, "t = ?", { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // astronot topu düşey yukarı atıyor, çıkış yüksekliği (11 px/m)
        const s = f.svg(340, 212), yb = 196, yl = yb - 24, yt = yl - 11 * v.H;
        gezBilgi(f, s, v, "K");
        s.add(f.ground(170, 330, yb), f.insan(230, yb, ""), f.circle(239, yl, 5, "obj"), f.arrow(252, yl - 4, 252, yl - 36, "acc", 8),
          f.text(222, yl - 46, "v_0 = " + f.n(v.v0) + " m/s", { a: "end", halo: true, size: 12 }), f.circle(239, yt, 5, "ghost"), f.dashed(239, yt + 6, 239, yl - 6),
          f.dimV(290, yt, yl, "H = ?", false));
        return s;
      },
      5: (v, f) => { // üs içindeki su deposu, tabandaki su basıncı
        const s = f.svg(340, 212), yb = 186, Hp = 50 * v.hw, x0 = 196, w = 90;
        gezBilgi(f, s, v, "L");
        s.add(f.ground(170, 330, yb + 2), f.vessel(x0, yb - Hp - 20, w, Hp + 20, Hp), f.dimV(x0 + w + 16, yb - Hp, yb, "h = " + f.n(v.hw) + " m", true),
          f.dot(x0 + w / 2, yb - 4, 3), f.text(x0 + w / 2, yb + 14, "P = ?", { halo: true, size: 12 }),
          f.text(x0 + w / 2, yb - Hp - 30, FC(f, "su", "water", "Wasser"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-gezegen-sarkac-zor", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
      aile: "kutlecekim-gezegen-sarkac",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: sarkaçlı saat X gezegeninde — periyot
          vars: { ...AB, L: { values: [0.4, 0.9, 1.6, 2.5] }, T: "6 * sqrt(L / gX)",
            d0: "6 * sqrt(L / 10)", d1: "6 * sqrt(L / g1)", d2: "6 * sqrt(L / g3)", d3: "3 * sqrt(L / gX)" },
          where: [...ayri(["T", "d0", "d1", "d2", "d3"], 2), yd("T", 2)],
          answer: "T", unit: "s", decimals: 2,
          distractors: ["d0", "d1", "d2", "d3"],
          figure: figs[1],
          text: X((w) => w("X gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katıdır. Dünya'dan götürülen ve ipinin boyu {L} m olan bir sarkaçlı saat X gezegeninin yüzeyinde küçük açılarla salınıyor. Sarkacın X gezegenindeki periyodu kaç saniyedir? (Dünya yüzeyinde g = 10 m/s², π = 3)",
            "Planet X has {a} times the mass of the Earth and {b} times its radius. A pendulum clock with a {L} m long string, brought from the Earth, swings with small angles on the surface of planet X. What is the period of the pendulum on planet X, in seconds? (g = 10 m/s² at the Earth's surface, π = 3)",
            "Der Planet X hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. Eine von der Erde mitgebrachte Pendeluhr mit {L} m Fadenlänge schwingt mit kleinen Ausschlägen auf der Oberfläche von X. Wie groß ist die Periodendauer des Pendels auf X in Sekunden? (g = 10 m/s² an der Erdoberfläche, π = 3)")),
          steps: X((w) => [
            w(adimA("X")[0], adimA("X")[1], adimA("X")[2]),
            w("2. adım — sarkaç: T = 2π·√(L / g<sub>X</sub>) = 2·3·√({L} / {gX:2}) = {T:2} s.", "Step 2 — pendulum: T = 2π·√(L / g<sub>X</sub>) = 2·3·√({L} / {gX:2}) = {T:2} s.", "Schritt 2 — Pendel: T = 2π·√(L / g<sub>X</sub>) = 2·3·√({L} / {gX:2}) = {T:2} s."),
          ]),
        },
        { // k2: dinamometre okuması Y gezegeninde
          vars: { ...AB, m: { values: [2, 3, 5, 8] }, F: "m * gX", d0: "m * 10", d1: "m * g1", d2: "m * g2", d3: "m * g3" },
          where: [...ayri(["F", "d0", "d1", "d2", "d3"], 1), yd("F", 1)],
          answer: "F", unit: "N", decimals: 1,
          distractors: ["d0", "d1", "d2", "d3"],
          figure: figs[2],
          text: X((w) => w("Y gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katıdır. Y'nin yüzeyindeki bir astronot, kütlesi {m} kg olan bir kaya örneğini dinamometreye asıyor ve kaya dengede duruyor. Dinamometre kaç N gösterir? (Dünya yüzeyinde g = 10 m/s²)",
            "Planet Y has {a} times the mass of the Earth and {b} times its radius. An astronaut on the surface of Y hangs a rock sample of mass {m} kg on a spring balance, and the rock is at rest. What does the spring balance read, in N? (g = 10 m/s² at the Earth's surface)",
            "Der Planet Y hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. Ein Astronaut auf der Oberfläche von Y hängt eine Gesteinsprobe der Masse {m} kg an einen Kraftmesser; die Probe hängt in Ruhe. Was zeigt der Kraftmesser in N an? (g = 10 m/s² an der Erdoberfläche)")),
          steps: X((w) => [
            w(adimA("Y")[0], adimA("Y")[1], adimA("Y")[2]),
            w("2. adım — denge: yay kuvveti = ağırlık, F = m·g<sub>Y</sub> = {m} · {gX:2} = {F:1} N (kütle her yerde aynıdır).", "Step 2 — equilibrium: spring force = weight, F = m·g<sub>Y</sub> = {m} · {gX:2} = {F:1} N (the mass is the same everywhere).", "Schritt 2 — Gleichgewicht: Federkraft = Gewichtskraft, F = m·g<sub>Y</sub> = {m} · {gX:2} = {F:1} N (die Masse ist überall gleich)."),
          ]),
        },
        { // k3: Z gezegeninde uçurumdan bırakılan alet — düşme süresi
          vars: { ...AB, h: { values: [5, 10, 20, 45] }, t: "sqrt(2 * h / gX)", d0: "sqrt(2 * h / 10)", d1: "sqrt(2 * h / g1)", d2: "sqrt(2 * h / g3)", d3: "sqrt(h / gX)" },
          where: [...ayri(["t", "d0", "d1", "d2", "d3"], 2), yd("t", 2)],
          answer: "t", unit: "s", decimals: 2,
          distractors: ["d0", "d1", "d2", "d3"],
          figure: figs[3],
          text: X((w) => w("Z gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katıdır; Z'nin atmosferi yoktur. Bir astronot, {h} m yüksekliğindeki bir kayalığın tepesinden bir anahtarı serbest bırakıyor. Anahtar kaç saniyede zemine düşer? (Dünya yüzeyinde g = 10 m/s²)",
            "Planet Z has {a} times the mass of the Earth and {b} times its radius; Z has no atmosphere. An astronaut releases a wrench from the top of a {h} m high cliff. After how many seconds does the wrench hit the ground? (g = 10 m/s² at the Earth's surface)",
            "Der Planet Z hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius; Z hat keine Atmosphäre. Eine Astronautin lässt von einer {h} m hohen Felskante einen Schraubenschlüssel los. Nach wie vielen Sekunden trifft er auf den Boden? (g = 10 m/s² an der Erdoberfläche)")),
          steps: X((w) => [
            w(adimA("Z")[0], adimA("Z")[1], adimA("Z")[2]),
            w("2. adım — serbest düşme: h = ½·g<sub>Z</sub>·t² → t = √(2h / g<sub>Z</sub>) = √(2 · {h} / {gX:2}) = {t:2} s.", "Step 2 — free fall: h = ½·g<sub>Z</sub>·t² → t = √(2h / g<sub>Z</sub>) = √(2 · {h} / {gX:2}) = {t:2} s.", "Schritt 2 — freier Fall: h = ½·g<sub>Z</sub>·t² → t = √(2h / g<sub>Z</sub>) = √(2 · {h} / {gX:2}) = {t:2} s."),
          ]),
        },
        { // k4: K gezegeninde yukarı atılan top — çıkış yüksekliği
          vars: { ...AB, v0: { values: [4, 5, 6, 8, 10] }, H: "v0 * v0 / (2 * gX)", d0: "v0 * v0 / 20", d1: "v0 * v0 / (2 * g1)", d2: "v0 * v0 / (2 * g3)", d3: "v0 * v0 / gX" },
          where: [...ayri(["H", "d0", "d1", "d2", "d3"], 2), "H >= 1.5", "H <= 12", yd("H", 2)],
          answer: "H", unit: "m", decimals: 2,
          distractors: ["d0", "d1", "d2", "d3"],
          figure: figs[4],
          text: X((w) => w("K gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katıdır; K'nin atmosferi yoktur. K'nin yüzeyindeki bir astronot, küçük bir topu {v0} m/s süratle düşey yukarı fırlatıyor. Top, atıldığı noktadan en çok kaç m yükselir? (Dünya yüzeyinde g = 10 m/s²)",
            "Planet K has {a} times the mass of the Earth and {b} times its radius; K has no atmosphere. An astronaut on the surface of K throws a small ball vertically upwards at {v0} m/s. What is the greatest height, in m, that the ball rises above the launch point? (g = 10 m/s² at the Earth's surface)",
            "Der Planet K hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius; K hat keine Atmosphäre. Ein Astronaut auf K wirft einen kleinen Ball mit {v0} m/s senkrecht nach oben. Wie viele Meter steigt der Ball höchstens über den Abwurfpunkt? (g = 10 m/s² an der Erdoberfläche)")),
          steps: X((w) => [
            w(adimA("K")[0], adimA("K")[1], adimA("K")[2]),
            w("2. adım — çıkış: tepede v = 0, v<sub>0</sub>² = 2·g<sub>K</sub>·H → H = v<sub>0</sub>² / (2·g<sub>K</sub>) = {v0}² / (2 · {gX:2}) = {H:2} m.", "Step 2 — rise: at the top v = 0, v<sub>0</sub>² = 2·g<sub>K</sub>·H → H = v<sub>0</sub>² / (2·g<sub>K</sub>) = {v0}² / (2 · {gX:2}) = {H:2} m.", "Schritt 2 — Steighöhe: oben v = 0, v<sub>0</sub>² = 2·g<sub>K</sub>·H → H = v<sub>0</sub>² / (2·g<sub>K</sub>) = {v0}² / (2 · {gX:2}) = {H:2} m."),
          ]),
        },
        { // k5: L gezegenindeki üsteki su deposu — tabandaki su basıncı
          vars: { ...AB, hw: { values: [0.5, 1, 1.5, 2] }, P: "gX * hw", d0: "10 * hw", d1: "g1 * hw", d2: "g2 * hw", d3: "g3 * hw" },
          where: [...ayri(["P", "d0", "d1", "d2", "d3"], 2), yd("P", 2)],
          answer: "P", unit: "kPa", decimals: 2,
          distractors: ["d0", "d1", "d2", "d3"],
          figure: figs[5],
          text: X((w) => w("L gezegeninin kütlesi Dünya'nın kütlesinin {a} katı, yarıçapı Dünya'nın yarıçapının {b} katıdır. L üzerindeki bir araştırma üssünde, içinde {hw} m yüksekliğinde su bulunan açık bir depo vardır. Suyun deponun tabanına yaptığı basınç kaç kPa'dır? (Suyun özkütlesi 1000 kg/m³; Dünya yüzeyinde g = 10 m/s²; yalnız suyun basıncını hesaplayınız)",
            "Planet L has {a} times the mass of the Earth and {b} times its radius. At a research base on L there is an open tank containing water to a depth of {hw} m. What pressure, in kPa, does the water exert on the bottom of the tank? (Density of water 1000 kg/m³; g = 10 m/s² at the Earth's surface; calculate only the pressure due to the water)",
            "Der Planet L hat das {a}-Fache der Erdmasse und das {b}-Fache des Erdradius. In einer Forschungsstation auf L steht ein offener Tank, in dem das Wasser {hw} m hoch steht. Welchen Druck in kPa übt das Wasser auf den Tankboden aus? (Dichte von Wasser 1000 kg/m³; g = 10 m/s² an der Erdoberfläche; nur den Druck des Wassers berechnen)")),
          steps: X((w) => [
            w(adimA("L")[0], adimA("L")[1], adimA("L")[2]),
            w("2. adım — sıvı basıncı: P = d·g<sub>L</sub>·h = 1000 · {gX:2} · {hw} Pa = {P:2} kPa.", "Step 2 — liquid pressure: P = ρ·g<sub>L</sub>·h = 1000 · {gX:2} · {hw} Pa = {P:2} kPa.", "Schritt 2 — Schweredruck: p = ρ·g<sub>L</sub>·h = 1000 · {gX:2} · {hw} Pa = {P:2} kPa."),
          ]),
        },
      ],
    });
  }
})();
