// FİZİK · K14 parti 21 (issue #31, 12 Ara 2026): 12 yeni test kalıbı —
//   10 manyetizma (orta): duz-tel-ters, bobin-ters, tel-kuvvet-ters
//   10 elektrostatik (kolay): yuk-kuantumu, yuk-korunumu, ozdes-kure
//   9 ısı (kolay): öz ısı, hâl değişimi, sıcaklık ölçekleri
//   9 hareket (kolay): sabit sürat, konum–zaman grafiği, konum–zaman tablosu
// Tüm sorular, metinler ve şekiller bu proje için özgündür. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-p31.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const NE = (a, b) => `round(100 * (${a})) != round(100 * (${b}))`;
  // doğru cevap ve çeldiriciler birbirinden farklı olsun (ekranda aynı görünen şık çıkmasın)
  const DW = (ans, ds, extra) => { const w = []; for (let i = 0; i < ds.length; i++) w.push(NE(ans, ds[i])); for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) w.push(NE(ds[i], ds[j])); return w.concat(extra || []); };
  const ex = (n, d = 2) => `abs(${Math.pow(10, d)} * ${n} - round(${Math.pow(10, d)} * ${n})) < 0.000001`;

  // ---------- Aile "manyetizma-duz-tel" (orta): uzun düz telin alanı B = μ₀I/2πr — ters ve iki adımlı sorular ----------
  QB.add({
    id: "fiz10-manyetizma-duz-tel-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
    aile: "manyetizma-duz-tel",
    unit: "A", decimals: 1,
    steps: X((w) => [
      w("Uzun düz telin alanı B = μ₀·I / (2π·r) = 2·10⁻⁷ · I / r (SI). Bilinmeyeni yalnız bırakmak için denklemi düzenle; B μT ise 10⁻⁶ ile, uzaklık cm ya da mm ise metreye çevirerek yaz.",
        "For a long straight wire B = μ₀·I / (2π·r) = 2·10⁻⁷ · I / r (SI). Rearrange for the unknown; convert B from μT with 10⁻⁶ and the distance from cm or mm to metres.",
        "Für einen langen geraden Draht gilt B = μ₀·I / (2π·r) = 2·10⁻⁷ · I / r (SI). Nach der Unbekannten umstellen; B aus μT mit 10⁻⁶ und den Abstand von cm oder mm in Meter umrechnen."),
      w("{if:kurgu == 1|I = 2π·r·B / μ₀ = B·r / 20 (B μT, r cm) = {B} · {r} / 20 = {=B*r/20:1} A.|{if:kurgu == 2|r = 2·10⁻⁷ · I / B = 0,2 · {I} / {B} = {=0.2*I/B:1} m (B μT olarak).|{if:kurgu == 3|r = 20·I / B (B μT, r cm) = 20 · {I} / {B} = {=20*I/B:1} cm.|{if:kurgu == 4|I = B·r / 200 (B μT, r mm) = {B} · {r} / 200 = {=B*r/200:1} A.|Önce I = q / t = {q} / {t} = {I} A; sonra B = 20·I / r (r cm) = 20 · {I} / {r} = {=20*I/r:1} μT.}}}}",
        "{if:kurgu == 1|I = 2π·r·B / μ₀ = B·r / 20 (B in μT, r in cm) = {B} · {r} / 20 = {=B*r/20:1} A.|{if:kurgu == 2|r = 2·10⁻⁷ · I / B = 0.2 · {I} / {B} = {=0.2*I/B:1} m (B in μT).|{if:kurgu == 3|r = 20·I / B (B in μT, r in cm) = 20 · {I} / {B} = {=20*I/B:1} cm.|{if:kurgu == 4|I = B·r / 200 (B in μT, r in mm) = {B} · {r} / 200 = {=B*r/200:1} A.|First I = q / t = {q} / {t} = {I} A; then B = 20·I / r (r in cm) = 20 · {I} / {r} = {=20*I/r:1} μT.}}}}",
        "{if:kurgu == 1|I = 2π·r·B / μ₀ = B·r / 20 (B in μT, r in cm) = {B} · {r} / 20 = {=B*r/20:1} A.|{if:kurgu == 2|r = 2·10⁻⁷ · I / B = 0,2 · {I} / {B} = {=0.2*I/B:1} m (B in μT).|{if:kurgu == 3|r = 20·I / B (B in μT, r in cm) = 20 · {I} / {B} = {=20*I/B:1} cm.|{if:kurgu == 4|I = B·r / 200 (B in μT, r in mm) = {B} · {r} / 200 = {=B*r/200:1} A.|Zuerst I = q / t = {q} / {t} = {I} A; dann B = 20·I / r (r in cm) = 20 · {I} / {r} = {=20*I/r:1} μT.}}}}"),
      w("(Sık hatalar: 2π'yi katmak ya da unutmak; cm, mm ve μT'yi SI'ye çevirmemek.)", "(Common mistakes: including or forgetting 2π; not converting cm, mm and μT to SI.)", "(Häufige Fehler: 2π falsch berücksichtigen; cm, mm und μT nicht in SI umrechnen.)"),
    ]),
    scenarios: [
      { // k1 laboratuvar: sayfaya dik iletken, B ölçüldü → I
        vars: { I: { values: [2, 3, 4, 5, 6, 8, 10] }, r: { values: [2, 4, 5, 8, 10] }, B: "20 * I / r" },
        where: ex("B"), unit: "A", decimals: 0,
        answer: "I", distractors: ["2 * pi * I", "I / (2 * pi)", "100 * I", "I / 100"],
        figure: (v, f) => { const s = f.svg(300, 130); s.add(f.dikTel(90, 60, true), f.text(90, 36, "I = ?", { halo: true }), f.dashed(102, 60, 206, 60), f.dot(210, 60, 4), f.text(224, 52, "P", { halo: true }), f.dimH(90, 210, 100, "r = " + v.r + " cm", true), f.text(210, 36, "B = " + f.n(v.B) + " μT", { halo: true })); return s; },
        text: X((w) => w("Bir laboratuvarda kâğıt düzlemine dik duran uzun bir iletkenden sabit bir akım geçiyor. Eksenden r = {r} cm uzaktaki P noktasında manyetik alan algılayıcısı B = {B} μT okuyor. İletkenden geçen akım kaç A'dır? (μ₀ = 4π·10⁻⁷ T·m/A; yalnız bu iletken dikkate alınacak.)",
          "A long conductor perpendicular to the page carries a steady current in a lab. A magnetic-field sensor at the point P, r = {r} cm from the axis, reads B = {B} μT. What is the current in the conductor, in A? (μ₀ = 4π·10⁻⁷ T·m/A; only this conductor is considered.)",
          "In einem Labor führt ein langer Leiter senkrecht zur Blattebene einen konstanten Strom. Ein Magnetfeldsensor im Punkt P, r = {r} cm von der Achse entfernt, zeigt B = {B} μT an. Wie groß ist der Strom im Leiter in A? (μ₀ = 4π·10⁻⁷ T·m/A; nur dieser Leiter wird berücksichtigt.)")),
      },
      { // k2 yer altı kablosu: yüzeyde B ölçüldü → derinlik (m)
        vars: { I: { values: [100, 200, 300, 400, 500] }, r: { values: [0.5, 1, 2, 2.5, 4, 5] }, B: "0.2 * I / r" },
        where: ex("B"), unit: "m", decimals: 1,
        answer: "r", distractors: ["2 * pi * r", "r / (2 * pi)", "2 * r", "r / 2"],
        figure: (v, f) => { const s = f.svg(300, 160); const y0 = 50, yk = y0 + 16 + 16 * v.r; s.add(f.ground(30, 270, y0), f.dot(150, y0, 4), f.text(166, y0 - 12, "P", { halo: true }), f.dikTel(150, yk, true), f.text(176, yk, "I = " + v.I + " A", { a: "start", halo: true }), f.dashed(150, y0 + 4, 150, yk - 11), f.dimV(110, y0, yk, "r = ?", true), f.text(150, 24, "B = " + f.n(v.B) + " μT", { halo: true })); return s; },
        text: X((w) => w("Bir kentte yer altından geçen uzun ve düz bir elektrik kablosundan I = {I} A akım geçmektedir. Kablonun hemen üstündeki yer yüzeyi noktasında akımın manyetik alanı B = {B} μT ölçülüyor. Kablo yüzeyin kaç m altından geçmektedir? (μ₀ = 4π·10⁻⁷ T·m/A; yalnız bu kablo dikkate alınacak.)",
          "A long straight underground power cable carries I = {I} A. At the ground-surface point right above it, the magnetic field of the current is measured as B = {B} μT. How many metres below the surface does the cable run? (μ₀ = 4π·10⁻⁷ T·m/A; only this cable is considered.)",
          "Ein langes gerades Erdkabel führt I = {I} A. Am Punkt der Erdoberfläche direkt darüber wird das Magnetfeld des Stroms zu B = {B} μT gemessen. Wie viele Meter unter der Oberfläche verläuft das Kabel? (μ₀ = 4π·10⁻⁷ T·m/A; nur dieses Kabel wird berücksichtigt.)")),
      },
      { // k3 duvardaki kablo + pusula: B ölçüldü → uzaklık (cm)
        vars: { I: { values: [10, 16, 20, 25, 32] }, r: { values: [5, 10, 20, 25, 40, 50] }, B: "20 * I / r" },
        where: ex("B"), unit: "cm", decimals: 0,
        answer: "r", distractors: ["2 * pi * r", "r / (2 * pi)", "r / 100", "100 * r"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.duvar(70, 10, 120, -1), f.akimTeli(100, 15, 100, 120, { et: "", off: -14 }), f.text(110, 32, "I = " + v.I + " A", { a: "start", halo: true }), f.pusula(210, 68, 12), f.text(210, 46, "P", { halo: true }), f.dashed(100, 68, 198, 68), f.dimH(100, 210, 140, "r = ?", true), f.text(236, 92, "B = " + f.n(v.B) + " μT", { a: "start", halo: true })); return s; },
        text: X((w) => w("Bir duvarın içinden düşey olarak geçen uzun bir kablodan I = {I} A akım geçiyor. Kabloya yatayda bir uzaklıktaki P noktasına konan algılayıcı, yalnız kablonun alanı olarak B = {B} μT ölçüyor. P noktası kablodan kaç cm uzaktadır? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "A long cable runs vertically inside a wall and carries I = {I} A. A sensor placed at a point P, some horizontal distance from the cable, measures B = {B} μT due to the cable alone. How many cm from the cable is P? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "Ein langes Kabel verläuft senkrecht in einer Wand und führt I = {I} A. Ein Sensor in einem Punkt P, waagerecht in einigem Abstand vom Kabel, misst allein durch das Kabel B = {B} μT. Wie viele cm ist P vom Kabel entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
      },
      { // k4 akım sensörü, mm: B → I
        vars: { I: { values: [5, 10, 15, 20, 25, 30] }, r: { values: [2, 4, 5, 8, 10] }, B: "200 * I / r" },
        where: ex("B"), unit: "A", decimals: 0,
        answer: "I", distractors: ["2 * pi * I", "I / (2 * pi)", "10 * I", "I / 10"],
        figure: (v, f) => { const s = f.svg(300, 130); s.add(f.akimTeli(30, 30, 270, 30, { et: "I = ?", off: -14 }), f.box(132, 80, 36, 20, "S"), f.dimV(190, 30, 80, "r = " + v.r + " mm", false), f.dashed(150, 30, 150, 80), f.text(60, 90, "B = " + f.n(v.B) + " μT", { a: "start", halo: true })); return s; },
        text: X((w) => w("Bir akım ölçüm düzeneğinde, uzun ve düz bir iletkenden r = {r} mm uzakta duran S algılayıcısı yalnız bu iletkenin alanını B = {B} μT olarak ölçüyor. İletkenden geçen akım kaç A'dır? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "In a current-measuring set-up, the sensor S, r = {r} mm from a long straight conductor, measures the field of this conductor alone as B = {B} μT. What is the current in the conductor, in A? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "In einem Strommessaufbau misst der Sensor S, r = {r} mm von einem langen geraden Leiter entfernt, allein dessen Feld zu B = {B} μT. Wie groß ist der Strom im Leiter in A? (μ₀ = 4π·10⁻⁷ T·m/A)")),
      },
      { // k5 yük akışından akım, sonra alan
        vars: { I: { values: [20, 30, 40, 50, 60] }, t: { values: [2, 3, 4, 5, 6] }, r: { values: [4, 5, 8, 10, 20] }, q: "I * t", B: "20 * I / r" },
        where: ex("B"), unit: "μT", decimals: 1,
        answer: "B", distractors: ["t * B", "B / t", "2 * pi * B", "B / 100"],
        figure: (v, f) => { const s = f.svg(300, 140); s.add(f.akimTeli(30, 30, 270, 30, { et: "", off: -14 }), f.text(150, 12, "q = " + v.q + " C, t = " + v.t + " s", { halo: true }), f.dot(220, 100, 4), f.text(236, 100, "P", { a: "start", halo: true }), f.dashed(220, 34, 220, 96), f.dimV(190, 30, 100, "r = " + v.r + " cm", true)); return s; },
        text: X((w) => w("Uzun ve düz bir iletkenin kesitinden t = {t} s'de toplam q = {q} C yük geçiyor (akım sabittir). İletkenden r = {r} cm uzaktaki P noktasında akımın oluşturduğu manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "A total charge q = {q} C passes through the cross-section of a long straight conductor in t = {t} s (the current is constant). What is the magnitude, in μT, of the magnetic field of the current at the point P, r = {r} cm from the conductor? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "Durch den Querschnitt eines langen geraden Leiters fließt in t = {t} s die Gesamtladung q = {q} C (der Strom ist konstant). Wie groß ist in μT das Magnetfeld des Stroms im Punkt P, r = {r} cm vom Leiter entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
      },
    ],
  });

  // ---------- Aile "manyetizma-bobin" (orta): uzun bobinin içinde B = μ₀·n·I — ters sorular (B = k·π·10⁻⁴ T verilir) ----------
  { // blok kapsamı
    const bob = (f, o) => { const s = f.svg(300, 160); s.add(f.bobin(60, 36, 170, 46, 8, { akim: 1 }), f.dimH(60, 230, 106, o.alt, true), f.text(150, 14, o.ust, { halo: true }));
      if (o.sol) s.add(f.text(10, 148, o.sol, { a: "start", halo: true })); if (o.sag) s.add(f.text(290, 148, o.sag, { a: "end", halo: true })); return s; };
    const BT = (v) => "B = " + v.k + "π·10⁻⁴ T";
    QB.add({
      id: "fiz10-manyetizma-bobin-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-bobin",
      unit: "A", decimals: 2,
      steps: X((w) => [
        w("Bobinin içinde B = μ₀·n·I, n = N / L (sarım/m). B = {k}π·10⁻⁴ T olduğundan n·I = B / μ₀ = {k}π·10⁻⁴ / (4π·10⁻⁷) = {=250*k} sarım·A/m.",
          "Inside the coil B = μ₀·n·I with n = N / L (turns/m). Since B = {k}π·10⁻⁴ T, n·I = B / μ₀ = {k}π·10⁻⁴ / (4π·10⁻⁷) = {=250*k} turns·A/m.",
          "Im Inneren der Spule gilt B = μ₀·n·I mit n = N / L (Windungen/m). Mit B = {k}π·10⁻⁴ T ist n·I = B / μ₀ = {k}π·10⁻⁴ / (4π·10⁻⁷) = {=250*k} Windungen·A/m."),
        w("{if:kurgu == 1|N = n·L = ({=250*k} / {I}) · {=L/100} = {N} sarım.|{if:kurgu == 2|n = N / L = {=N*100/L} sarım/m → I = {=250*k} / {=N*100/L} = {I:2} A.|{if:kurgu == 3|n = {=250*k} / {I} = {=250*k/I} sarım/m → L = N / n = {N} / {=250*k/I} = {=N/(250*k/I)*100:1} cm.|{if:kurgu == 4|n = {=100*nc} sarım/m → I = {=250*k} / {=100*nc} = {I:2} A.|n = {=250*k} / {I} = {=250*k/I} sarım/m → N = n·L = {N} sarım; sarımlar bitişik olduğundan d = L / N = {=L*10/N:2} mm.}}}}",
          "{if:kurgu == 1|N = n·L = ({=250*k} / {I}) · {=L/100} = {N} turns.|{if:kurgu == 2|n = N / L = {=N*100/L} turns/m → I = {=250*k} / {=N*100/L} = {I:2} A.|{if:kurgu == 3|n = {=250*k} / {I} = {=250*k/I} turns/m → L = N / n = {N} / {=250*k/I} = {=N/(250*k/I)*100:1} cm.|{if:kurgu == 4|n = {=100*nc} turns/m → I = {=250*k} / {=100*nc} = {I:2} A.|n = {=250*k} / {I} = {=250*k/I} turns/m → N = n·L = {N} turns; the turns touch, so d = L / N = {=L*10/N:2} mm.}}}}",
          "{if:kurgu == 1|N = n·L = ({=250*k} / {I}) · {=L/100} = {N} Windungen.|{if:kurgu == 2|n = N / L = {=N*100/L} Windungen/m → I = {=250*k} / {=N*100/L} = {I:2} A.|{if:kurgu == 3|n = {=250*k} / {I} = {=250*k/I} Windungen/m → L = N / n = {N} / {=250*k/I} = {=N/(250*k/I)*100:1} cm.|{if:kurgu == 4|n = {=100*nc} Windungen/m → I = {=250*k} / {=100*nc} = {I:2} A.|n = {=250*k} / {I} = {=250*k/I} Windungen/m → N = n·L = {N} Windungen; die Windungen liegen dicht, also d = L / N = {=L*10/N:2} mm.}}}}"),
        w("(Sık hatalar: L'yi cm olarak bırakmak; n yerine N kullanmak; μ₀'ı 2π·10⁻⁷ almak.)", "(Common mistakes: leaving L in cm; using N instead of n; taking μ₀ as 2π·10⁻⁷.)", "(Häufige Fehler: L in cm lassen; N statt n verwenden; μ₀ als 2π·10⁻⁷ nehmen.)"),
      ]),
      scenarios: [
        { // k1 laboratuvar bobini: sarım sayısı bilinmiyor
          vars: { k: { values: [2, 4, 5, 8, 10] }, L: { values: [20, 25, 40, 50] }, I: { values: [1, 2, 4, 5] }, N: "2.5 * k * L / I" },
          where: ["abs(N - round(N)) < 0.000001", "N >= 100", "N <= 2000"],
          unit: "sarım", decimals: 0, answer: "N", distractors: ["100 * N", "N / 100", "2 * N", "N / 2"],
          figure: (v, f) => bob(f, { ust: BT(v), alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A", sag: "N = ?" }),
          text: X((w) => w("Laboratuvardaki L = {L} cm uzunluğunda uzun bir bobinden I = {I} A akım geçirildiğinde bobinin iç kısmındaki manyetik alan B = {k}π·10⁻⁴ T oluyor. Bobinin sarım sayısı kaçtır? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "When I = {I} A flows through a long laboratory coil of length L = {L} cm, the magnetic field inside it is B = {k}π·10⁻⁴ T. How many turns does the coil have? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Fließt durch eine lange Laborspule der Länge L = {L} cm ein Strom I = {I} A, beträgt das Magnetfeld in ihrem Inneren B = {k}π·10⁻⁴ T. Wie viele Windungen hat die Spule? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k2 elektromıknatıs: akım bilinmiyor
          vars: { k: { values: [2, 4, 5, 8, 10] }, N: { values: [250, 400, 500, 800, 1000] }, L: { values: [20, 25, 40, 50] }, I: "2.5 * k * L / N" },
          where: [ex("I"), "I >= 0.1", "I <= 10"],
          unit: "A", decimals: 2, answer: "I", distractors: ["100 * I", "I / 100", "2 * I", "I / 2"],
          figure: (v, f) => bob(f, { ust: "N = " + v.N + " " + FC(f, "sarım", "turns", "Windungen"), alt: "L = " + v.L + " cm", sol: "I = ?", sag: BT(v) }),
          text: X((w) => w("Demir çekirdeksiz kabul edilen, L = {L} cm uzunluğunda ve N = {N} sarımlı uzun bir elektromıknatıs bobininin içinde B = {k}π·10⁻⁴ T'lik alan elde edilmek isteniyor. Bobinden kaç A akım geçirilmelidir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long electromagnet coil of length L = {L} cm with N = {N} turns (treat it as having no iron core) must produce a field B = {k}π·10⁻⁴ T inside. How many A must flow through the coil? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine lange Elektromagnetspule der Länge L = {L} cm mit N = {N} Windungen (ohne Eisenkern gerechnet) soll im Inneren ein Feld B = {k}π·10⁻⁴ T erzeugen. Wie viele A müssen durch die Spule fließen? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k3 bobinin boyu bilinmiyor
          vars: { k: { values: [2, 4, 5, 8, 10] }, N: { values: [200, 400, 500, 800, 1000] }, I: { values: [1, 2, 4, 5] }, L: "0.4 * N * I / k" },
          where: [ex("L", 1), "L >= 10", "L <= 120"],
          unit: "cm", decimals: 1, answer: "L", distractors: ["100 * L", "L / 100", "2 * L", "L / 2"],
          figure: (v, f) => bob(f, { ust: BT(v), alt: "L = ?", sol: "N = " + v.N, sag: "I = " + v.I + " A" }),
          text: X((w) => w("N = {N} sarımlı uzun bir bobinden I = {I} A akım geçerken bobinin iç kısmındaki manyetik alan B = {k}π·10⁻⁴ T ölçülüyor. Bobinin boyu kaç cm'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "While I = {I} A flows through a long coil of N = {N} turns, the magnetic field inside it is measured as B = {k}π·10⁻⁴ T. What is the length of the coil, in cm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Während durch eine lange Spule mit N = {N} Windungen I = {I} A fließt, wird im Inneren B = {k}π·10⁻⁴ T gemessen. Wie lang ist die Spule in cm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k4 birim uzunluktaki sarım (sarım/cm) verilmiş
          vars: { k: { values: [2, 4, 5, 8, 10] }, nc: { values: [4, 5, 8, 10, 20] }, I: "2.5 * k / nc" },
          where: [ex("I"), "I >= 0.1", "I <= 10"],
          unit: "A", decimals: 2, answer: "I", distractors: ["100 * I", "I / 100", "I * nc", "I / 2"],
          figure: (v, f) => { const s = f.svg(300, 164); s.add(f.bobin(50, 36, 170, 46, 8, { akim: 1 }), f.dimH(50, 130, 110, "1 cm", true), f.text(135, 14, v.nc + " " + FC(f, "sarım / cm", "turns / cm", "Windungen / cm"), { halo: true }), f.text(150, 148, BT(v), { halo: true }), f.text(262, 58, "I = ?", { a: "end", halo: true })); return s; },
          text: X((w) => w("Çok uzun bir bobinin her 1 cm'lik kısmında {nc} sarım bulunuyor. Bobinin iç kısmında B = {k}π·10⁻⁴ T'lik manyetik alan oluşması için bobinden kaç A akım geçmelidir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A very long coil has {nc} turns in every 1 cm of its length. How many A must flow through it to produce a magnetic field B = {k}π·10⁻⁴ T inside? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine sehr lange Spule hat auf jedem 1 cm ihrer Länge {nc} Windungen. Wie viele A müssen fließen, damit im Inneren ein Magnetfeld B = {k}π·10⁻⁴ T entsteht? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k5 tek katman, bitişik sarım: tel çapı
          vars: { k: { values: [2, 4, 5, 8] }, L: { values: [20, 25, 40, 50] }, I: { values: [1, 2, 3, 4, 5] }, N: "2.5 * k * L / I", d: "4 * I / k" },
          where: ["abs(N - round(N)) < 0.000001", ex("d"), "d >= 0.3", "d <= 2.5"],
          unit: "mm", decimals: 2, answer: "d", distractors: ["10 * d", "d / 10", "2 * d", "d / 2"],
          figure: (v, f) => { const s = f.svg(300, 164); s.add(f.bobin(40, 34, 190, 46, 12, { akim: 1 }), f.dimH(40, 230, 110, "L = " + v.L + " cm", true), f.text(135, 14, BT(v), { halo: true }), f.text(266, 58, "I = " + v.I + " A", { a: "middle", halo: true }), f.text(150, 150, FC(f, "tek katman, bitişik sarım", "single layer, touching turns", "eine Lage, dicht gewickelt"), { cls: "mut", halo: true })); return s; },
          text: X((w) => w("Yalıtkan kaplı bir telden, sarımlar birbirine bitişecek biçimde tek katman hâlinde L = {L} cm uzunluğunda uzun bir bobin sarılıyor. Bobinden I = {I} A geçince iç kısmındaki alan B = {k}π·10⁻⁴ T oluyor. Telin çapı kaç mm'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long coil of length L = {L} cm is wound from insulated wire in a single layer with the turns touching. With I = {I} A the field inside is B = {k}π·10⁻⁴ T. What is the diameter of the wire, in mm? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Aus isoliertem Draht wird eine lange Spule der Länge L = {L} cm in einer Lage mit dicht aneinanderliegenden Windungen gewickelt. Bei I = {I} A beträgt das Feld im Inneren B = {k}π·10⁻⁴ T. Wie groß ist der Drahtdurchmesser in mm? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-tel-kuvvet" (orta): F = B·I·L·sinθ — ters ve iki adımlı sorular ----------
  { // blok kapsamı
    const IC = (f) => FC(f, "içeri", "into the page", "in die Ebene");
    QB.add({
      id: "fiz10-manyetizma-tel-kuvvet-ters-orta", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-tel-kuvvet",
      unit: "A", decimals: 2,
      steps: X((w) => [
        w("Alan içindeki düz tele F = B·I·L·sinθ kuvveti etki eder. Bilinmeyeni yalnız bırak ve her niceliği SI'ye çevir (mN → N, cm → m, mT → T, g → kg).",
          "A straight wire in a field feels F = B·I·L·sinθ. Solve for the unknown and convert every quantity to SI (mN → N, cm → m, mT → T, g → kg).",
          "Auf einen geraden Draht im Feld wirkt F = B·I·L·sinθ. Nach der Unbekannten umstellen und alles in SI umrechnen (mN → N, cm → m, mT → T, g → kg)."),
        w("{if:kurgu == 1|B = F / (I·L) = {=F/1000} / ({I} · {=d/100}) = {=F/1000/(I*d/100)} T = {=F/(I*d)*100:1} mT.|{if:kurgu == 2|I = F / (B·L) = {F} / ({B} · {=L/100}) = {=F/(B*L/100):2} A.|{if:kurgu == 3|L = F / (B·I) = {F} / ({B} · {I}) = {=F/(B*I):3} m = {=F/(B*I)*100:1} cm.|{if:kurgu == 4|Tel alana θ = {th}° açı yaptığından sinθ = {sn}: I = F / (B·L·sinθ) = {F} / ({B} · {=L/100} · {sn}) = {=F/(B*L/100*sn):2} A.|Tel havada dengede: F = m·g = {=m/1000} · 10 = {=m/100} N; I = F / (B·L) = {=m/100} / ({=B/1000} · {=L/100}) = {=m/100/(B/1000*L/100):2} A.}}}}",
          "{if:kurgu == 1|B = F / (I·L) = {=F/1000} / ({I} · {=d/100}) = {=F/1000/(I*d/100)} T = {=F/(I*d)*100:1} mT.|{if:kurgu == 2|I = F / (B·L) = {F} / ({B} · {=L/100}) = {=F/(B*L/100):2} A.|{if:kurgu == 3|L = F / (B·I) = {F} / ({B} · {I}) = {=F/(B*I):3} m = {=F/(B*I)*100:1} cm.|{if:kurgu == 4|The wire makes θ = {th}° with the field, so sinθ = {sn}: I = F / (B·L·sinθ) = {F} / ({B} · {=L/100} · {sn}) = {=F/(B*L/100*sn):2} A.|The wire hangs in equilibrium: F = m·g = {=m/1000} · 10 = {=m/100} N; I = F / (B·L) = {=m/100} / ({=B/1000} · {=L/100}) = {=m/100/(B/1000*L/100):2} A.}}}}",
          "{if:kurgu == 1|B = F / (I·L) = {=F/1000} / ({I} · {=d/100}) = {=F/1000/(I*d/100)} T = {=F/(I*d)*100:1} mT.|{if:kurgu == 2|I = F / (B·L) = {F} / ({B} · {=L/100}) = {=F/(B*L/100):2} A.|{if:kurgu == 3|L = F / (B·I) = {F} / ({B} · {I}) = {=F/(B*I):3} m = {=F/(B*I)*100:1} cm.|{if:kurgu == 4|Der Draht bildet mit dem Feld θ = {th}°, also sinθ = {sn}: I = F / (B·L·sinθ) = {F} / ({B} · {=L/100} · {sn}) = {=F/(B*L/100*sn):2} A.|Der Draht hängt im Gleichgewicht: F = m·g = {=m/1000} · 10 = {=m/100} N; I = F / (B·L) = {=m/100} / ({=B/1000} · {=L/100}) = {=m/100/(B/1000*L/100):2} A.}}}}"),
        w("(Sık hatalar: birim çevirmeyi unutmak; açıyı alana değil tele göre almak; sinθ'yı katmamak.)", "(Common mistakes: forgetting unit conversions; taking the angle with the wrong line; leaving out sinθ.)", "(Häufige Fehler: Einheiten nicht umrechnen; den Winkel zur falschen Linie nehmen; sinθ weglassen.)"),
      ]),
      scenarios: [
        { // k1 ray üzerindeki çubuk: kuvvet ölçüldü → B (mT)
          vars: { Bm: { values: [20, 40, 50, 80, 100, 200] }, I: { values: [5, 10, 20] }, d: { values: [10, 20, 25, 40] }, F: "Bm * I * d / 100", B: "Bm" },
          where: [ex("F", 2), "F >= 5", "F <= 400"],
          unit: "mT", decimals: 0, answer: "Bm", distractors: ["10 * Bm", "Bm / 10", "100 * Bm", "Bm / 100"],
          figure: (v, f) => { const s = f.svg(330, 160); s.add(f.rect(70, 24, 180, 100, "ghost"), f.alanDik(92, 250, 58, 100, 32), f.line(70, 40, 250, 40, "ln thick"), f.line(70, 108, 250, 108, "ln thick"), f.line(140, 40, 140, 108, "ln thick"), f.arrow(172, 98, 172, 50, "acc"), f.text(262, 74, "I = " + v.I + " A", { a: "start", halo: true }), f.dimV(52, 40, 108, "d = " + v.d + " cm", true), f.text(160, 140, "B = ? (" + IC(f) + ")", { halo: true }), f.text(160, 12, "F = " + v.F + " mN", { halo: true })); return s; },
          text: X((w) => w("Aralarındaki uzaklık d = {d} cm olan iki paralel yatay ray üzerine dik duran bir bakır çubuktan I = {I} A akım geçiyor. Raylar ve çubuk, düzleme dik düzgün bir manyetik alan içindedir ve çubuğa F = {F} mN'luk manyetik kuvvet etki ettiği ölçülüyor (şekil). Manyetik alanın büyüklüğü kaç mT'dir?",
            "A copper rod lying across two parallel horizontal rails, d = {d} cm apart, carries I = {I} A. The rails and rod are in a uniform magnetic field perpendicular to their plane, and the magnetic force on the rod is measured as F = {F} mN (figure). What is the magnitude of the magnetic field, in mT?",
            "Ein Kupferstab liegt quer über zwei parallelen waagerechten Schienen im Abstand d = {d} cm und führt I = {I} A. Schienen und Stab liegen in einem homogenen Magnetfeld senkrecht zu ihrer Ebene; die magnetische Kraft auf den Stab wird zu F = {F} mN gemessen (Abbildung). Wie groß ist das Magnetfeld in mT?")),
        },
        { // k2 mıknatıs kutupları arasında tel: akım bilinmiyor
          vars: { B: { values: [0.1, 0.2, 0.4, 0.5] }, I: { values: [1, 2, 4, 5, 8, 10] }, L: { values: [5, 8, 10, 20] }, F: "1000 * B * I * L / 100", Ia: "I" },
          where: [ex("F", 2)],
          unit: "A", decimals: 0, answer: "Ia", distractors: ["10 * Ia", "Ia / 10", "100 * Ia", "Ia / 100"],
          figure: (v, f) => { const s = f.svg(300, 170); s.add(f.rect(96, 34, 150, 100, "ghost"), f.alanDik(112, 246, 50, 128, 40), f.akimTeli(171, 34, 171, 134, { et: "", off: -14 }), f.text(183, 24, "I = ?", { a: "start", halo: true }), f.text(150, 10, "B = " + f.n(v.B) + " T (" + IC(f) + ")", { halo: true }), f.dimH(96, 246, 146, "L = " + v.L + " cm", true), f.text(6, 84, "F = " + f.n(v.F) + " mN", { a: "start", size: 11, halo: true })); return s; },
          text: X((w) => w("Bir mıknatısın kutupları arasındaki B = {B} T'lık düzgün manyetik alan, kâğıt düzlemine diktir ve yalnızca L = {L} cm genişliğindeki bölgededir. Alana dik duran düşey bir iletken telin bu bölgedeki parçasına F = {F} mN'luk manyetik kuvvet etki ediyor (şekil). Telden geçen akım kaç A'dır?",
            "The uniform magnetic field between the poles of a magnet, B = {B} T, is perpendicular to the page and exists only over a region L = {L} cm wide. A vertical conducting wire perpendicular to the field feels a magnetic force of F = {F} mN on its part inside this region (figure). What is the current in the wire, in A?",
            "Das homogene Magnetfeld zwischen den Polen eines Magneten, B = {B} T, steht senkrecht zur Blattebene und besteht nur über einen Bereich der Breite L = {L} cm. Ein senkrecht zum Feld stehender senkrechter Draht erfährt auf seinem Teil in diesem Bereich die magnetische Kraft F = {F} mN (Abbildung). Wie groß ist der Strom im Draht in A?")),
        },
        { // k3 ray çubuğu: ray aralığı bilinmiyor
          vars: { B: { values: [0.1, 0.2, 0.5] }, I: { values: [5, 10, 20] }, d: { values: [10, 20, 25, 30, 40, 50] }, F: "B * I * d / 100", La: "d" },
          where: [ex("F", 2)],
          unit: "cm", decimals: 0, answer: "La", distractors: ["100 * La", "La / 100", "10 * La", "La / 10"],
          figure: (v, f) => { const s = f.svg(300, 192); s.add(f.rect(50, 92, 200, 50, "ghost"), f.alanDik(66, 250, 102, 136, 34), f.polyline([[110, 120], [110, 28], [210, 28], [210, 120]]), f.line(110, 120, 210, 120, "ln thick"), f.arrow(130, 112, 170, 112, "acc"), f.text(226, 60, "I = " + v.I + " A", { a: "start", halo: true }), f.text(150, 12, "F = " + f.n(v.F) + " N", { halo: true }), f.dimH(110, 210, 150, "L = ?", true), f.text(150, 184, "B = " + f.n(v.B) + " T (" + IC(f) + ")", { halo: true })); return s; },
          text: X((w) => w("Dikdörtgen biçimli bir iletken çerçevenin yalnızca alt kenarı, kâğıt düzlemine dik B = {B} T'lık düzgün manyetik alanın içindedir; çerçeveden I = {I} A akım geçiyor ve alt kenara F = {F} N'luk manyetik kuvvet etki ediyor (şekil). Alan içindeki alt kenarın uzunluğu kaç cm'dir? (Alana dik olmayan kenarlardaki kuvvetler ihmal ediliyor.)",
            "Only the lower side of a rectangular conducting frame lies in a uniform magnetic field B = {B} T perpendicular to the page; the frame carries I = {I} A and the magnetic force on the lower side is F = {F} N (figure). What is the length of the lower side in the field, in cm? (Forces on the other sides are neglected.)",
            "Nur die untere Seite eines rechteckigen Leiterrahmens liegt in einem homogenen Magnetfeld B = {B} T senkrecht zur Blattebene; der Rahmen führt I = {I} A, und auf die untere Seite wirkt die magnetische Kraft F = {F} N (Abbildung). Wie lang ist die untere Seite im Feld in cm? (Kräfte auf die anderen Seiten werden vernachlässigt.)")),
        },
        { // k4 tel alanla θ açısı yapıyor: akım bilinmiyor
          vars: { t: { values: [1, 2, 3] }, th: "pick(t, 30, 37, 53)", sn: "pick(t, 0.5, 0.6, 0.8)", B: { values: [0.2, 0.4, 0.5] }, L: { values: [10, 20, 25, 40] }, I: { values: [1, 2, 4, 5, 8, 10] }, F: "B * I * L / 100 * sn" },
          where: [ex("F", 3)],
          unit: "A", decimals: 0, answer: "I", distractors: ["I * sn", "I * sn * sn", "I / (sn * sn)", "2 * I"],
          figure: (v, f) => { const s = f.svg(300, 160), a = v.th * Math.PI / 180, x0 = 80, y0 = 112, len = 120;
            for (const y of [34, 62, 90, 118, 146]) s.add(f.arrow(24, y, 276, y, "ln", 7));
            s.add(f.text(236, 132, "B = " + f.n(v.B) + " T", { halo: true }));
            s.add(f.akimTeli(x0, y0, x0 + len * Math.cos(a), y0 - len * Math.sin(a), { et: "", off: -14 }), f.dashed(x0, y0, x0 + 64, y0), f.path(`M${x0 + 34},${y0} A34 34 0 0 0 ${x0 + 34 * Math.cos(a)},${y0 - 34 * Math.sin(a)}`), f.text(x0 + 52, y0 - 12, v.th + "°", { halo: true, size: 12 }), f.text(x0 + len * Math.cos(a) + 12, y0 - len * Math.sin(a) - 4, "I = ?", { a: "start", halo: true }), f.text(236, 20, "L = " + v.L + " cm", { halo: true })); return s; },
          text: X((w) => w("B = {B} T'lık düzgün bir manyetik alanda, alan çizgileriyle {th}° açı yapan L = {L} cm uzunluğundaki düz bir telin tamamı alan içindedir (şekil). Tele etki eden manyetik kuvvet F = {F} N olduğuna göre telden geçen akım kaç A'dır? (sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)",
            "A straight wire of length L = {L} cm lies entirely in a uniform magnetic field B = {B} T and makes an angle of {th}° with the field lines (figure). The magnetic force on the wire is F = {F} N. What is the current in the wire, in A? (sin30° = 0.5; sin37° = 0.6; sin53° = 0.8)",
            "Ein gerader Draht der Länge L = {L} cm liegt vollständig in einem homogenen Magnetfeld B = {B} T und bildet mit den Feldlinien einen Winkel von {th}° (Abbildung). Die magnetische Kraft auf den Draht beträgt F = {F} N. Wie groß ist der Strom im Draht in A? (sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)")),
        },
        { // k5 havada asılı tel: denge
          vars: { m: { values: [2, 4, 5, 8, 10] }, B: { values: [50, 100, 200, 250] }, L: { values: [10, 20, 25, 40] }, I: "1000 * m / (B * L)" },
          where: [ex("I"), "I >= 0.5", "I <= 20"],
          unit: "A", decimals: 2, answer: "I", distractors: ["I / 10", "10 * I", "I / 100", "100 * I"],
          figure: (v, f) => { const s = f.svg(300, 160); s.add(f.rect(30, 60, 160, 70, "ghost"), f.alanDik(46, 190, 72, 126, 34), f.line(30, 96, 190, 96, "ln thick"), f.path("M30,96 C12,96 12,34 36,24", "ln"), f.path("M190,96 C208,96 208,34 184,24", "ln"), f.arrow(70, 112, 120, 112, "acc"), f.text(226, 60, "I = ?", { a: "start", halo: true }), f.text(226, 92, "m = " + v.m + " g", { a: "start", halo: true }), f.text(226, 124, "B = " + v.B + " mT", { a: "start", size: 11, halo: true }), f.dimH(30, 190, 142, "L = " + v.L + " cm", true)); return s; },
          text: X((w) => w("Kütlesi m = {m} g olan L = {L} cm uzunluğundaki yatay bir bakır tel, esnek uçlarla devreye bağlanmıştır. Tel, kâğıt düzlemine dik B = {B} mT'lık düzgün bir alan içindedir (alan yalnızca telin bulunduğu bölgededir) ve manyetik kuvvet telin ağırlığını dengeleyerek onu havada tutuyor (şekil). Telden geçen akım kaç A'dır? (g = 10 N/kg)",
            "A horizontal copper wire of mass m = {m} g and length L = {L} cm is connected to a circuit by flexible leads. It lies in a uniform field B = {B} mT perpendicular to the page (the field exists only where the wire is), and the magnetic force balances the weight of the wire so it hangs in mid-air (figure). What is the current in the wire, in A? (g = 10 N/kg)",
            "Ein waagerechter Kupferdraht der Masse m = {m} g und Länge L = {L} cm ist über flexible Zuleitungen an einen Stromkreis angeschlossen. Er liegt in einem homogenen Feld B = {B} mT senkrecht zur Blattebene (das Feld besteht nur dort, wo der Draht ist), und die magnetische Kraft hebt sein Gewicht auf, sodass er in der Luft schwebt (Abbildung). Wie groß ist der Strom im Draht in A? (g = 10 N/kg)")),
        },
      ],
    });
  }

  // ---------- Aile "elektrostatik-yuk-kuantumu" (kolay): q = n·e, e = 1,6·10⁻¹⁹ C ----------
  QB.add({
    id: "fiz10-elektrostatik-yuk-kuantumu-kolay", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
    aile: "elektrostatik-yuk-kuantumu",
    unit: "nC", decimals: 2,
    steps: X((w) => [
      w("Yük nicemlidir: q = n·e, e = 1,6·10⁻¹⁹ C. Elektron fazlası yükü negatif, eksiği pozitif yapar; sorulan nicelik büyüklüktür. 1 nC = 10⁻⁹ C, 1 μC = 10⁻⁶ C.",
        "Charge is quantised: q = n·e, e = 1.6·10⁻¹⁹ C. Excess electrons make the charge negative, a deficit makes it positive; the question asks for the magnitude. 1 nC = 10⁻⁹ C, 1 μC = 10⁻⁶ C.",
        "Die Ladung ist quantisiert: q = n·e, e = 1,6·10⁻¹⁹ C. Elektronenüberschuss macht die Ladung negativ, Mangel positiv; gefragt ist der Betrag. 1 nC = 10⁻⁹ C, 1 μC = 10⁻⁶ C."),
      w("{if:kurgu == 1|q = {a}·10¹⁰ · 1,6·10⁻¹⁹ = {=1.6*a:2}·10⁻⁹ C = {=1.6*a:2} nC.|{if:kurgu == 2|n = q / e = {q:1}·10⁻⁹ / (1,6·10⁻¹⁹) = {a}·10¹⁰ elektron.|{if:kurgu == 3|q = {b}·10¹² · 1,6·10⁻¹⁹ = {=1.6*b:2}·10⁻⁷ C = {=0.16*b:2} μC.|{if:kurgu == 4|Alınan yük {=1.6*a:1} nC; son yük = {q0:1} − {=1.6*a:1} = {=1.6*(m-a):1} nC (elektron eklemek pozitif yükü azaltır).|Her iki cisimdeki yük: q_A = {a}·10¹⁰·e = {=1.6*a:1} nC (−), q_B = {b}·10¹⁰·e = {=1.6*b:1} nC (+); fark = {=1.6*a:1} + {=1.6*b:1} = {=1.6*(a+b):1} nC.}}}}",
        "{if:kurgu == 1|q = {a}·10¹⁰ · 1.6·10⁻¹⁹ = {=1.6*a:2}·10⁻⁹ C = {=1.6*a:2} nC.|{if:kurgu == 2|n = q / e = {q:1}·10⁻⁹ / (1.6·10⁻¹⁹) = {a}·10¹⁰ electrons.|{if:kurgu == 3|q = {b}·10¹² · 1.6·10⁻¹⁹ = {=1.6*b:2}·10⁻⁷ C = {=0.16*b:2} μC.|{if:kurgu == 4|Charge added: {=1.6*a:1} nC; final charge = {q0:1} − {=1.6*a:1} = {=1.6*(m-a):1} nC (adding electrons reduces a positive charge).|Charge on each body: q_A = {a}·10¹⁰·e = {=1.6*a:1} nC (−), q_B = {b}·10¹⁰·e = {=1.6*b:1} nC (+); difference = {=1.6*a:1} + {=1.6*b:1} = {=1.6*(a+b):1} nC.}}}}",
        "{if:kurgu == 1|q = {a}·10¹⁰ · 1,6·10⁻¹⁹ = {=1.6*a:2}·10⁻⁹ C = {=1.6*a:2} nC.|{if:kurgu == 2|n = q / e = {q:1}·10⁻⁹ / (1,6·10⁻¹⁹) = {a}·10¹⁰ Elektronen.|{if:kurgu == 3|q = {b}·10¹² · 1,6·10⁻¹⁹ = {=1.6*b:2}·10⁻⁷ C = {=0.16*b:2} μC.|{if:kurgu == 4|Aufgenommene Ladung: {=1.6*a:1} nC; Endladung = {q0:1} − {=1.6*a:1} = {=1.6*(m-a):1} nC (Elektronen aufnehmen verringert eine positive Ladung).|Ladung der Körper: q_A = {a}·10¹⁰·e = {=1.6*a:1} nC (−), q_B = {b}·10¹⁰·e = {=1.6*b:1} nC (+); Differenz = {=1.6*a:1} + {=1.6*b:1} = {=1.6*(a+b):1} nC.}}}}"),
      w("(Sık hatalar: 10'un kuvvetini yanlış almak; nC ile μC'yi karıştırmak; elektron yükünü 1,6 yerine 16 almak.)", "(Common mistakes: mis-handling powers of ten; confusing nC and μC; taking the electron charge as 16 instead of 1.6.)", "(Häufige Fehler: Zehnerpotenzen falsch; nC und μC verwechseln; die Elektronenladung mit 16 statt 1,6 ansetzen.)"),
    ]),
    scenarios: [
      { // k1 ebonit çubuk: elektron fazlası → yük (nC)
        vars: { a: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q: "1.6 * a" },
        where: ex("q", 1), unit: "nC", decimals: 2,
        answer: "q", distractors: ["10 * q", "q / 10", "q / 1.6", "1.6 * q"],
        figure: (v, f) => { const s = f.svg(300, 120); s.add(f.yukluCubuk(40, 50, 190, "−", { sap: 40 }), f.text(150, 16, v.a + "·10¹⁰ " + FC(f, "fazla elektron", "excess electrons", "überschüssige Elektronen"), { halo: true }), f.text(135, 88, FC(f, "yünlü kumaşla ovulmuş ebonit çubuk", "ebonite rod rubbed with wool", "mit Wolle geriebener Ebonitstab"), { cls: "mut", halo: true }), f.text(150, 108, "q = ?", { halo: true })); return s; },
        text: X((w) => w("Yünlü kumaşla ovulan bir ebonit çubukta, ovmadan önceki duruma göre {a}·10¹⁰ elektron fazlalığı oluşuyor. Çubuğun yükünün büyüklüğü kaç nC'dir? (e = 1,6·10⁻¹⁹ C)",
          "After being rubbed with wool, an ebonite rod has an excess of {a}·10¹⁰ electrons compared with before. What is the magnitude of the rod's charge, in nC? (e = 1.6·10⁻¹⁹ C)",
          "Ein mit Wolle geriebener Ebonitstab hat gegenüber vorher einen Überschuss von {a}·10¹⁰ Elektronen. Wie groß ist der Betrag der Ladung des Stabes in nC? (e = 1,6·10⁻¹⁹ C)")),
      },
      { // k2 cam çubuk: yük verilmiş → kaç elektron kaybetti
        vars: { a: { values: [2, 3, 4, 5, 6, 8, 10, 12] }, q: "1.6 * a" },
        where: ex("q", 1), unit: "·10¹⁰ elektron", decimals: 0,
        answer: "a", distractors: ["10 * a", "a / 10", "1.6 * a", "a / 1.6"],
        figure: (v, f) => { const s = f.svg(300, 120); s.add(f.yukluCubuk(40, 46, 190, "+", { sap: 40 }), f.text(135, 78, FC(f, "ipekle ovulmuş cam çubuk", "glass rod rubbed with silk", "mit Seide geriebener Glasstab"), { cls: "mut", halo: true }), f.text(150, 16, "q = +" + f.n(v.q) + " nC", { halo: true }), f.text(150, 104, "n = ?", { halo: true })); return s; },
        text: X((w) => w("İpek kumaşla ovulan bir cam çubuk, başlangıçta nötr iken +{q} nC yüklü hâle geliyor. Çubuk ovma sırasında kaç ·10¹⁰ adet elektron kaybetmiştir? (e = 1,6·10⁻¹⁹ C)",
          "A glass rod that was neutral becomes charged to +{q} nC after being rubbed with silk. How many ·10¹⁰ electrons did the rod lose during rubbing? (e = 1.6·10⁻¹⁹ C)",
          "Ein zunächst neutraler Glasstab ist nach dem Reiben mit Seide auf +{q} nC aufgeladen. Wie viele ·10¹⁰ Elektronen hat der Stab beim Reiben verloren? (e = 1,6·10⁻¹⁹ C)")),
      },
      { // k3 yüklü küre, 10¹² elektron → μC
        vars: { b: { values: [1, 2, 3, 5, 6, 8, 10] }, q: "0.16 * b" },
        where: ex("q", 2), unit: "μC", decimals: 2,
        answer: "q", distractors: ["10 * q", "q / 10", "1.6 * q", "q / 1.6"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.yukluKure(150, 66, 34, "−", { ayak: 26, et: FC(f, "iletken küre", "conducting sphere", "Leiterkugel") }), f.text(150, 134, v.b + "·10¹² " + FC(f, "elektron eklendi", "electrons added", "Elektronen zugefügt"), { halo: true }), f.text(240, 66, "q = ?", { a: "start", halo: true })); return s; },
        text: X((w) => w("Yalıtkan ayaklı nötr bir iletken küreye {b}·10¹² elektron aktarılıyor. Kürenin son yükünün büyüklüğü kaç μC'dir? (e = 1,6·10⁻¹⁹ C)",
          "{b}·10¹² electrons are transferred to a neutral conducting sphere on an insulating stand. What is the magnitude of the sphere's final charge, in μC? (e = 1.6·10⁻¹⁹ C)",
          "Auf eine neutrale Leiterkugel auf einem Isolierfuß werden {b}·10¹² Elektronen übertragen. Wie groß ist der Betrag der Endladung der Kugel in μC? (e = 1,6·10⁻¹⁹ C)")),
      },
      { // k4 pozitif yüklü küreye elektron eklenir
        vars: { m: { values: [4, 5, 6, 8, 10] }, a: { values: [1, 2, 3, 4, 5, 6] }, q0: "1.6 * m", Sy: "1.6 * (m - a)" },
        where: ["m > a", "m != 2 * a", ex("q0", 1)], unit: "nC", decimals: 1,
        answer: "Sy", distractors: ["1.6 * (m + a)", "1.6 * a", "1.6 * m", "16 * (m - a)"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.yukluKure(110, 66, 34, "+", { ayak: 26, et: "+" + f.n(v.q0) + " nC" }), f.arrow(250, 66, 156, 66, "acc"), f.text(214, 50, "e⁻", { halo: true }), f.text(222, 84, v.a + "·10¹⁰", { halo: true }), f.text(110, 134, "q = ?", { halo: true })); return s; },
        text: X((w) => w("Yalıtkan ayaklı bir iletken küre +{q0} nC yüklüdür. Küreye dışarıdan {a}·10¹⁰ elektron veriliyor. Kürenin son yükü kaç nC'dir? (e = 1,6·10⁻¹⁹ C)",
          "A conducting sphere on an insulating stand carries +{q0} nC. {a}·10¹⁰ electrons are then given to it from outside. What is the sphere's final charge, in nC? (e = 1.6·10⁻¹⁹ C)",
          "Eine Leiterkugel auf einem Isolierfuß trägt +{q0} nC. Ihr werden von außen {a}·10¹⁰ Elektronen zugeführt. Wie groß ist die Endladung der Kugel in nC? (e = 1,6·10⁻¹⁹ C)")),
      },
      { // k5 iki küre: biri fazla, öbürü eksik elektron → yük farkı
        vars: { a: { values: [1, 2, 3, 4, 5, 6] }, b: { values: [1, 2, 3, 4, 5, 6] }, dq: "1.6 * (a + b)" },
        where: ["a != b", "b != 2 * a", "a != 2 * b", ex("dq", 1)], unit: "nC", decimals: 1,
        answer: "dq", distractors: ["1.6 * abs(a - b)", "1.6 * a", "1.6 * b", "16 * (a + b)"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.yukluKure(80, 62, 32, "−", { ayak: 24, et: "A" }), f.yukluKure(220, 62, 32, "+", { ayak: 24, et: "B" }), f.text(80, 132, v.a + "·10¹⁰ " + FC(f, "fazla", "excess", "zu viel"), { halo: true }), f.text(220, 132, v.b + "·10¹⁰ " + FC(f, "eksik", "missing", "zu wenig"), { halo: true })); return s; },
        text: X((w) => w("Başlangıçta nötr olan A küresinde {a}·10¹⁰ elektron fazlalığı, nötr olan B küresinde ise {b}·10¹⁰ elektron eksikliği oluşuyor (şekil). İki kürenin yükleri arasındaki farkın büyüklüğü, yani |q_A − q_B|, kaç nC'dir? (e = 1,6·10⁻¹⁹ C)",
          "Initially neutral sphere A ends up with an excess of {a}·10¹⁰ electrons and initially neutral sphere B with a deficit of {b}·10¹⁰ electrons (figure). What is the magnitude of the difference between the charges of the two spheres, |q_A − q_B|, in nC? (e = 1.6·10⁻¹⁹ C)",
          "Die zunächst neutrale Kugel A hat einen Überschuss von {a}·10¹⁰ Elektronen, die zunächst neutrale Kugel B einen Mangel von {b}·10¹⁰ Elektronen (Abbildung). Wie groß ist der Betrag des Ladungsunterschieds |q_A − q_B| der beiden Kugeln in nC? (e = 1,6·10⁻¹⁹ C)")),
      },
    ],
  });

  // ---------- Aile "elektrostatik-yuk-korunumu" (kolay): yalıtılmış sistemde toplam yük değişmez ----------
  QB.add({
    id: "fiz10-elektrostatik-yuk-korunumu-kolay", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
    aile: "elektrostatik-yuk-korunumu",
    unit: "nC", decimals: 1,
    steps: X((w) => [
      w("Dış dünyayla yük alışverişi olmayan yalıtılmış bir sistemde toplam yük korunur: ΔQ = 0, yani (ilk toplam yük) = (son toplam yük). Bir cismin kaybettiği yük diğerlerinin kazandığı yüke eşittir.",
        "In an isolated system that exchanges no charge with its surroundings the total charge is conserved: (initial total) = (final total). The charge one body loses equals the charge the others gain.",
        "In einem abgeschlossenen System ohne Ladungsaustausch mit der Umgebung bleibt die Gesamtladung erhalten: (Anfangssumme) = (Endsumme). Was ein Körper an Ladung verliert, gewinnen die anderen."),
      w("{if:kurgu == 1|Toplam: {a0} + {b0} = {=a0+b0} nC. B'nin son yükü = {=a0+b0} − {a1} = {=a0+b0-a1} nC.|{if:kurgu == 2|İlk toplam: {a0} + {b0} + {c0} = {=a0+b0+c0} nC. C'nin son yükü = {=a0+b0+c0} − {a1} − {b1} = {=a0+b0+c0-a1-b1} nC.|{if:kurgu == 3|{n}·10¹⁰ elektron B'den A'ya geçer: Δq = {n}·10¹⁰·1,6·10⁻¹⁹ = {=1.6*n:1} nC. Elektron veren B daha pozitif olur: q_B = {b0} + {=1.6*n:1} = {=b0+1.6*n:1} nC.|{if:kurgu == 4|Son toplam: {a1} + {b1} = {=a1+b1} nC. İlk toplam bu değere eşit: q_A + {b0} = {=a1+b1} → q_A = {=a1+b1} − {b0} = {=a1+b1-b0} nC.|A'nın yük azalması {=1.6*m:1} − {=1.6*(m-a):1} = {=1.6*a:1} nC = n·1,6·10⁻¹⁹ → n = {a}·10¹⁰ elektron (A elektron kazanmıştır).}}}}",
        "{if:kurgu == 1|Total: {a0} + {b0} = {=a0+b0} nC. Final charge of B = {=a0+b0} − {a1} = {=a0+b0-a1} nC.|{if:kurgu == 2|Initial total: {a0} + {b0} + {c0} = {=a0+b0+c0} nC. Final charge of C = {=a0+b0+c0} − {a1} − {b1} = {=a0+b0+c0-a1-b1} nC.|{if:kurgu == 3|{n}·10¹⁰ electrons move from B to A: Δq = {n}·10¹⁰·1.6·10⁻¹⁹ = {=1.6*n:1} nC. B, having given up electrons, becomes more positive: q_B = {b0} + {=1.6*n:1} = {=b0+1.6*n:1} nC.|{if:kurgu == 4|Final total: {a1} + {b1} = {=a1+b1} nC. The initial total equals this: q_A + {b0} = {=a1+b1} → q_A = {=a1+b1} − {b0} = {=a1+b1-b0} nC.|The charge of A decreased by {=1.6*m:1} − {=1.6*(m-a):1} = {=1.6*a:1} nC = n·1.6·10⁻¹⁹ → n = {a}·10¹⁰ electrons (A gained electrons).}}}}",
        "{if:kurgu == 1|Summe: {a0} + {b0} = {=a0+b0} nC. Endladung von B = {=a0+b0} − {a1} = {=a0+b0-a1} nC.|{if:kurgu == 2|Anfangssumme: {a0} + {b0} + {c0} = {=a0+b0+c0} nC. Endladung von C = {=a0+b0+c0} − {a1} − {b1} = {=a0+b0+c0-a1-b1} nC.|{if:kurgu == 3|{n}·10¹⁰ Elektronen wandern von B nach A: Δq = {n}·10¹⁰·1,6·10⁻¹⁹ = {=1.6*n:1} nC. B gibt Elektronen ab und wird positiver: q_B = {b0} + {=1.6*n:1} = {=b0+1.6*n:1} nC.|{if:kurgu == 4|Endsumme: {a1} + {b1} = {=a1+b1} nC. Die Anfangssumme ist gleich: q_A + {b0} = {=a1+b1} → q_A = {=a1+b1} − {b0} = {=a1+b1-b0} nC.|Die Ladung von A nahm um {=1.6*m:1} − {=1.6*(m-a):1} = {=1.6*a:1} nC ab = n·1,6·10⁻¹⁹ → n = {a}·10¹⁰ Elektronen (A hat Elektronen aufgenommen).}}}}"),
      w("(Sık hatalar: işaretleri hesaba katmamak; elektron geçişinin yönünü karıştırmak; toplam yerine farkı korumak.)", "(Common mistakes: ignoring signs; mixing up the direction of electron flow; conserving the difference instead of the sum.)", "(Häufige Fehler: Vorzeichen ignorieren; Richtung des Elektronenflusses verwechseln; die Differenz statt der Summe erhalten.)"),
    ]),
    scenarios: [
      { // k1 iki yalıtkan çubuk, birbirine sürtülüyor: B'nin son yükü
        vars: { a0: { values: [6, 8, 10, 12] }, b0: { values: [2, 4, 6] }, a1: { values: [2, 3, 4, 5] }, B1: "a0 + b0 - a1" },
        where: DW("B1", ["a0 + b0 + a1", "a0 - a1", "b0 + a1", "a0 + b0"]),
        unit: "nC", decimals: 0, answer: "B1", distractors: ["a0 + b0 + a1", "a0 - a1", "b0 + a1", "a0 + b0"],
        figure: (v, f) => { const s = f.svg(300, 140); s.add(f.yukluCubuk(30, 32, 120, "+", { sap: 26, et: "A" }), f.yukluCubuk(30, 92, 120, "+", { sap: 26, et: "B" }), f.text(166, 30, FC(f, "önce: +", "before: +", "vorher: +") + v.a0 + " nC", { a: "start", halo: true }), f.text(166, 50, FC(f, "sonra: +", "after: +", "nachher: +") + v.a1 + " nC", { a: "start", halo: true }), f.text(166, 90, FC(f, "önce: +", "before: +", "vorher: +") + v.b0 + " nC", { a: "start", halo: true }), f.text(166, 110, FC(f, "sonra: ?", "after: ?", "nachher: ?"), { a: "start", halo: true })); return s; },
        text: X((w) => w("Yalıtkan ipliklerle asılı, +{a0} nC ve +{b0} nC yüklü A ve B çubukları birbirine sürtülüp ayrılıyor. Dış dünyayla yük alışverişi olmadığına göre, ayrıldıktan sonra A'nın yükü +{a1} nC ise B'nin yükü kaç nC olur?",
          "Rods A and B, hung on insulating threads and carrying +{a0} nC and +{b0} nC, are rubbed against each other and separated. With no charge exchange with the surroundings, if A then has +{a1} nC, what is the charge of B, in nC?",
          "Die an Isolierfäden hängenden Stäbe A und B mit +{a0} nC und +{b0} nC werden aneinander gerieben und getrennt. Ohne Ladungsaustausch mit der Umgebung: Hat A danach +{a1} nC, wie groß ist die Ladung von B in nC?")),
      },
      { // k2 üç cisim: C'nin son yükü
        vars: { a0: { values: [4, 6, 8, 10] }, b0: { values: [2, 4, 6] }, c0: { values: [1, 2, 3] }, a1: { values: [2, 3, 4, 5] }, b1: { values: [1, 2, 3, 4] }, C1: "a0 + b0 + c0 - a1 - b1" },
        where: DW("C1", ["a0 + b0 + c0", "a1 + b1", "a0 + b0 - a1 - b1", "a0 + b0 + c0 + a1 + b1"], ["C1 >= 1"]),
        unit: "nC", decimals: 0, answer: "C1", distractors: ["a0 + b0 + c0", "a1 + b1", "a0 + b0 - a1 - b1", "a0 + b0 + c0 + a1 + b1"],
        figure: (v, f) => { const s = f.svg(300, 130); s.add(f.table(20, 14, [60, 90, 90], 26, [["", FC(f, "önce (nC)", "before (nC)", "vorher (nC)"), FC(f, "sonra (nC)", "after (nC)", "nachher (nC)")], ["A", "+" + v.a0, "+" + v.a1], ["B", "+" + v.b0, "+" + v.b1], ["C", "+" + v.c0, "?"]])); return s; },
        text: X((w) => w("Yalıtılmış bir düzenekte A, B ve C cisimleri birbirine sürtülüyor; başlangıçtaki yükleri sırasıyla +{a0} nC, +{b0} nC ve +{c0} nC'dir. İşlem sonunda A'nın yükü +{a1} nC, B'nin yükü +{b1} nC olduğuna göre C'nin son yükü kaç nC'dir?",
          "Bodies A, B and C in an isolated set-up are rubbed against one another; their initial charges are +{a0} nC, +{b0} nC and +{c0} nC. At the end A has +{a1} nC and B has +{b1} nC. What is the final charge of C, in nC?",
          "In einem abgeschlossenen Aufbau werden die Körper A, B und C aneinander gerieben; ihre Anfangsladungen sind +{a0} nC, +{b0} nC und +{c0} nC. Am Ende hat A +{a1} nC und B +{b1} nC. Wie groß ist die Endladung von C in nC?")),
      },
      { // k3 elektron geçişi: B'nin son yükü
        vars: { qa: { values: [4, 6, 8] }, b0: { values: [8, 10, 12] }, n: { values: [1, 2, 3, 4, 5] }, qb: "b0 + 1.6 * n" },
        where: DW("qb", ["b0 - 1.6 * n", "b0 + 16 * n", "1.6 * n", "qa + 1.6 * n"], ["b0 > 1.6 * n", "qa != b0"]),
        unit: "nC", decimals: 1, answer: "qb", distractors: ["b0 - 1.6 * n", "b0 + 16 * n", "1.6 * n", "qa + 1.6 * n"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.yukluKure(70, 60, 30, "+", { ayak: 24, et: "A  +" + v.qa + " nC" }), f.yukluKure(230, 60, 30, "+", { ayak: 24, et: "B  +" + v.b0 + " nC" }), f.arrow(190, 60, 112, 60, "acc"), f.text(150, 44, "e⁻", { halo: true }), f.text(150, 80, v.n + "·10¹⁰", { halo: true }), f.text(230, 128, "q_B = ?", { halo: true })); return s; },
        text: X((w) => w("Yalıtkan ayaklı iletken A ve B kürelerinin yükleri +{qa} nC ve +{b0} nC'dir. Küreler bir iletken telle kısa süre birleştirilince B'den A'ya {n}·10¹⁰ elektron geçiyor. Bu geçişten sonra B'nin yükü kaç nC olur? (e = 1,6·10⁻¹⁹ C)",
          "Conducting spheres A and B on insulating stands carry +{qa} nC and +{b0} nC. When they are briefly joined by a conducting wire, {n}·10¹⁰ electrons move from B to A. What is the charge of B after this transfer, in nC? (e = 1.6·10⁻¹⁹ C)",
          "Die Leiterkugeln A und B auf Isolierfüßen tragen +{qa} nC und +{b0} nC. Werden sie kurz durch einen Leiterdraht verbunden, wandern {n}·10¹⁰ Elektronen von B nach A. Wie groß ist die Ladung von B nach diesem Übergang in nC? (e = 1,6·10⁻¹⁹ C)")),
      },
      { // k4 ters: A'nın ilk yükü
        vars: { a1: { values: [2, 3, 4, 5, 6] }, b1: { values: [3, 4, 5, 6, 8] }, b0: { values: [1, 2, 3] }, A0: "a1 + b1 - b0" },
        where: DW("A0", ["a1 + b1 + b0", "a1 + b1", "b1 + b0", "a1 + b0"], ["a1 != b1"]),
        unit: "nC", decimals: 0, answer: "A0", distractors: ["a1 + b1 + b0", "a1 + b1", "b1 + b0", "a1 + b0"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.yukluKure(80, 62, 32, "+", { ayak: 24, et: "A" }), f.yukluKure(220, 62, 32, "+", { ayak: 24, et: "B" }), f.text(80, 128, FC(f, "önce: ?", "before: ?", "vorher: ?"), { halo: true }), f.text(80, 144, FC(f, "sonra: +", "after: +", "nachher: +") + v.a1 + " nC", { halo: true }), f.text(220, 128, FC(f, "önce: +", "before: +", "vorher: +") + v.b0 + " nC", { halo: true }), f.text(220, 144, FC(f, "sonra: +", "after: +", "nachher: +") + v.b1 + " nC", { halo: true })); return s; },
        text: X((w) => w("A ve B iletken kürelerinden oluşan yalıtılmış sistemde, kürelerin birbirine dokundurulup yük alışverişi yapmasından sonra A'nın yükü +{a1} nC, B'nin yükü +{b1} nC ölçülüyor. B'nin işlemden önceki yükü +{b0} nC olduğuna göre A'nın ilk yükü kaç nC'dir?",
          "In an isolated system of conducting spheres A and B, after the spheres touch and exchange charge, A is measured at +{a1} nC and B at +{b1} nC. If B had +{b0} nC before the process, what was the initial charge of A, in nC?",
          "In einem abgeschlossenen System aus den Leiterkugeln A und B misst man nach Berührung und Ladungsaustausch bei A +{a1} nC und bei B +{b1} nC. Hatte B vor dem Vorgang +{b0} nC, wie groß war die Anfangsladung von A in nC?")),
      },
      { // k5 çubuk + kumaş: kaç ·10¹⁰ elektron geçti
        vars: { m: { values: [4, 5, 6, 8, 10] }, a: { values: [1, 2, 3, 4, 5, 6] }, q0: "1.6 * m", q1: "1.6 * (m - a)" },
        where: ["m > a", ex("q0", 1)], unit: "·10¹⁰ elektron", decimals: 0,
        answer: "a", distractors: ["10 * a", "a / 10", "1.6 * a", "a / 1.6"],
        figure: (v, f) => { const s = f.svg(300, 140); s.add(f.yukluCubuk(30, 44, 150, "+", { sap: 30, et: FC(f, "çubuk", "rod", "Stab") }), f.box(200, 24, 70, 40, FC(f, "kumaş", "cloth", "Tuch")), f.text(105, 14, FC(f, "önce: +", "before: +", "vorher: +") + f.n(v.q0) + " nC", { halo: true }), f.text(105, 92, FC(f, "sonra: +", "after: +", "nachher: +") + f.n(v.q1) + " nC", { halo: true }), f.text(235, 100, "n = ?", { halo: true })); return s; },
        text: X((w) => w("+{q0} nC yüklü bir cam çubuk kuru bir kumaşla ovuluyor ve çubuğun yükü +{q1} nC'ye düşüyor. Çubuk ve kumaş arasında kaç ·10¹⁰ adet elektron geçmiştir? (e = 1,6·10⁻¹⁹ C)",
          "A glass rod charged to +{q0} nC is rubbed with a dry cloth and its charge falls to +{q1} nC. How many ·10¹⁰ electrons passed between the rod and the cloth? (e = 1.6·10⁻¹⁹ C)",
          "Ein auf +{q0} nC geladener Glasstab wird mit einem trockenen Tuch gerieben, seine Ladung sinkt auf +{q1} nC. Wie viele ·10¹⁰ Elektronen sind zwischen Stab und Tuch übergegangen? (e = 1,6·10⁻¹⁹ C)")),
      },
    ],
  });

  // ---------- Aile "elektrostatik-ozdes-kure" (kolay): özdeş iletken kürelerin aynı anda dokunup ayrılması — toplam yük eşit paylaşılır ----------
  { // blok kapsamı
    const { kureFig } = QB.ORTAK;
    const XS = { 3: [70, 170, 270], 4: [50, 130, 210, 290], 5: [36, 104, 172, 240, 308] };
    const sg = (q) => (q > 0 ? "+" : q < 0 ? "−" : "");
    const nc = (f, q) => (q > 0 ? "+" : q < 0 ? "−" : "") + f.n(Math.abs(q)) + " nC";
    const dizi = (f, qs, names, o) => kureFig(f, qs.map((q, i) => ({ x: XS[qs.length][i], q: q === "?" ? "?" : sg(q), et: names[i], lab: q === "?" ? "?" : nc(f, q) })), { birlikte: true, ...o });
    const AD = ["A", "B", "C", "D", "E"];
    QB.add({
      id: "fiz10-elektrostatik-ozdes-kure-ortak-kolay", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: "elektrostatik-ozdes-kure",
      unit: "nC", decimals: 0,
      steps: X((w) => [
        w("Özdeş iletken küreler birlikte dokundurulup ayrılınca toplam yük (işaretleriyle) korunur ve eşit paylaşılır: q_son = (toplam yük) / (küre sayısı).",
          "When identical conducting spheres touch together and are separated, the total charge (with signs) is conserved and shared equally: q_final = (total charge) / (number of spheres).",
          "Berühren sich identische Leiterkugeln gemeinsam und werden getrennt, bleibt die Gesamtladung (mit Vorzeichen) erhalten und wird gleichmäßig verteilt: q_end = (Gesamtladung) / (Anzahl der Kugeln)."),
        w("{if:kurgu == 1|Toplam = ({A}) + ({B}) + ({C}) = {=A+B+C} nC; q_son = {=A+B+C} / 3 = {=(A+B+C)/3} nC.|{if:kurgu == 2|Toplam = ({A}) + ({B}) + ({C}) + 0 = {=A+B+C} nC (nötr küre de paylaşıma katılır); q_son = {=A+B+C} / 4 = {=(A+B+C)/4} nC.|{if:kurgu == 3|Toplam = 3·q_son = 3 · {F} = {=3*F} nC; q_C = {=3*F} − ({A}) − ({B}) = {=3*F-A-B} nC.|{if:kurgu == 4|Toplam = ({A}) + ({B}) + ({C}) + ({D}) + ({E}) = {=A+B+C+D+E} nC; q_son = {=A+B+C+D+E} / 5 = {=(A+B+C+D+E)/5} nC.|Toplam = {Q} nC (nötr küreler sıfır katar); q_son = {Q} / {n} = {=Q/n} nC.}}}}",
          "{if:kurgu == 1|Total = ({A}) + ({B}) + ({C}) = {=A+B+C} nC; q_final = {=A+B+C} / 3 = {=(A+B+C)/3} nC.|{if:kurgu == 2|Total = ({A}) + ({B}) + ({C}) + 0 = {=A+B+C} nC (the neutral sphere shares too); q_final = {=A+B+C} / 4 = {=(A+B+C)/4} nC.|{if:kurgu == 3|Total = 3·q_final = 3 · {F} = {=3*F} nC; q_C = {=3*F} − ({A}) − ({B}) = {=3*F-A-B} nC.|{if:kurgu == 4|Total = ({A}) + ({B}) + ({C}) + ({D}) + ({E}) = {=A+B+C+D+E} nC; q_final = {=A+B+C+D+E} / 5 = {=(A+B+C+D+E)/5} nC.|Total = {Q} nC (neutral spheres add zero); q_final = {Q} / {n} = {=Q/n} nC.}}}}",
          "{if:kurgu == 1|Summe = ({A}) + ({B}) + ({C}) = {=A+B+C} nC; q_end = {=A+B+C} / 3 = {=(A+B+C)/3} nC.|{if:kurgu == 2|Summe = ({A}) + ({B}) + ({C}) + 0 = {=A+B+C} nC (auch die neutrale Kugel nimmt teil); q_end = {=A+B+C} / 4 = {=(A+B+C)/4} nC.|{if:kurgu == 3|Summe = 3·q_end = 3 · {F} = {=3*F} nC; q_C = {=3*F} − ({A}) − ({B}) = {=3*F-A-B} nC.|{if:kurgu == 4|Summe = ({A}) + ({B}) + ({C}) + ({D}) + ({E}) = {=A+B+C+D+E} nC; q_end = {=A+B+C+D+E} / 5 = {=(A+B+C+D+E)/5} nC.|Summe = {Q} nC (neutrale Kugeln tragen nichts bei); q_end = {Q} / {n} = {=Q/n} nC.}}}}"),
        w("(Sık hatalar: işaretleri yok saymak; nötr küreyi sayıya katmamak; toplamı küre sayısına bölmeyi unutmak.)", "(Common mistakes: ignoring signs; leaving the neutral sphere out of the count; forgetting to divide the total by the number of spheres.)", "(Häufige Fehler: Vorzeichen ignorieren; die neutrale Kugel nicht mitzählen; die Summe nicht durch die Kugelzahl teilen.)"),
      ]),
      scenarios: [
        { // k1 üç küre
          vars: { A: { values: [9, 12, 15, 18] }, B: { values: [-3, -6, 3, 6] }, C: { values: [-9, -3, 3, 6] }, F: "(A + B + C) / 3" },
          where: DW("F", ["(A + B + C) / 2", "(abs(A) + abs(B) + abs(C)) / 3", "A + B + C", "(A + B + C) / 4"], ["abs(F - round(F)) < 0.000001", "F >= 1"]),
          unit: "nC", decimals: 0, answer: "F", distractors: ["(A + B + C) / 2", "(abs(A) + abs(B) + abs(C)) / 3", "A + B + C", "(A + B + C) / 4"],
          figure: (v, f) => dizi(f, [v.A, v.B, v.C], AD),
          text: X((w) => w("Yalıtkan ayaklı üç özdeş iletken küre A, B ve C'nin yükleri sırasıyla {A} nC, {B} nC ve {C} nC'dir (şekil). Küreler aynı anda birbirine dokundurulup yeniden ayrılıyor. Her bir kürenin son yükü kaç nC olur?",
            "Three identical conducting spheres A, B and C on insulating stands carry {A} nC, {B} nC and {C} nC (figure). The spheres are touched together at the same time and separated again. What is the final charge of each sphere, in nC?",
            "Drei identische Leiterkugeln A, B und C auf Isolierfüßen tragen {A} nC, {B} nC und {C} nC (Abbildung). Die Kugeln werden gleichzeitig zusammengeführt und wieder getrennt. Wie groß ist die Endladung jeder Kugel in nC?")),
        },
        { // k2 dört küre, biri nötr
          vars: { A: { values: [12, 16, 20, 24] }, B: { values: [-8, -4, 4, 8] }, C: { values: [-4, 4, 8, 12] }, F: "(A + B + C) / 4" },
          where: DW("F", ["(A + B + C) / 3", "(A + B + C) / 2", "A + B + C", "(abs(A) + abs(B) + abs(C)) / 4"], ["abs(F - round(F)) < 0.000001", "F >= 1"]),
          unit: "nC", decimals: 0, answer: "F", distractors: ["(A + B + C) / 3", "(A + B + C) / 2", "A + B + C", "(abs(A) + abs(B) + abs(C)) / 4"],
          figure: (v, f) => dizi(f, [v.A, v.B, v.C, 0], AD),
          text: X((w) => w("Yalıtkan ayaklı dört özdeş iletken küreden A, B ve C sırasıyla {A} nC, {B} nC ve {C} nC yüklüdür; D küresi nötrdür (şekil). Dört küre aynı anda birbirine dokundurulup ayrılıyor. Her kürenin son yükü kaç nC'dir?",
            "Of four identical conducting spheres on insulating stands, A, B and C carry {A} nC, {B} nC and {C} nC while D is neutral (figure). All four are touched together at the same time and separated. What is the final charge of each sphere, in nC?",
            "Von vier identischen Leiterkugeln auf Isolierfüßen tragen A, B und C {A} nC, {B} nC und {C} nC, während D neutral ist (Abbildung). Alle vier werden gleichzeitig zusammengeführt und getrennt. Wie groß ist die Endladung jeder Kugel in nC?")),
        },
        { // k3 ters: C'nin ilk yükü
          vars: { A: { values: [6, 9, 12, 15] }, B: { values: [-6, -3, 3, 6] }, F: { values: [2, 3, 4, 5, 6, 8] }, C: "3 * F - A - B" },
          where: DW("C", ["3 * F + A + B", "3 * F", "A + B + F", "F"], ["C >= 1", "A + B >= 1"]),
          unit: "nC", decimals: 0, answer: "C", distractors: ["3 * F + A + B", "3 * F", "A + B + F", "F"],
          figure: (v, f) => { const s = dizi(f, [v.A, v.B, "?"], AD); return s; },
          text: X((w) => w("Yalıtkan ayaklı üç özdeş iletken küreden A'nın yükü {A} nC, B'nin yükü {B} nC'dir; C'nin yükü bilinmiyor (şekil). Üç küre aynı anda dokundurulup ayrıldıktan sonra her birinin yükü {F} nC ölçülüyor. C küresinin ilk yükü kaç nC'dir?",
            "Of three identical conducting spheres on insulating stands, A carries {A} nC and B carries {B} nC; the charge of C is unknown (figure). After the three are touched together and separated, each is measured at {F} nC. What was the initial charge of C, in nC?",
            "Von drei identischen Leiterkugeln auf Isolierfüßen trägt A {A} nC und B {B} nC; die Ladung von C ist unbekannt (Abbildung). Nachdem die drei gleichzeitig zusammengeführt und getrennt wurden, misst man bei jeder {F} nC. Wie groß war die Anfangsladung von C in nC?")),
        },
        { // k4 beş küre
          vars: { A: { values: [20, 25, 30] }, B: { values: [-10, -5, 5, 10] }, C: { values: [-5, 5, 10, 15] }, D: { values: [-10, -5, 0, 5] }, E: { values: [0, 5, 10] }, F: "(A + B + C + D + E) / 5" },
          where: DW("F", ["(A + B + C + D + E) / 4", "(A + B + C + D + E) / 2", "A + B + C + D + E", "(abs(A) + abs(B) + abs(C) + abs(D) + abs(E)) / 5"], ["abs(F - round(F)) < 0.000001", "F >= 1"]),
          unit: "nC", decimals: 0, answer: "F", distractors: ["(A + B + C + D + E) / 4", "(A + B + C + D + E) / 2", "A + B + C + D + E", "(abs(A) + abs(B) + abs(C) + abs(D) + abs(E)) / 5"],
          figure: (v, f) => dizi(f, [v.A, v.B, v.C, v.D, v.E], AD),
          text: X((w) => w("Yalıtkan ayaklı beş özdeş iletken küre A, B, C, D ve E'nin yükleri şekilde verilmiştir (0 nC nötr demektir). Küreler aynı anda birbirine dokundurulup ayrılırsa her birinin son yükü kaç nC olur?",
            "The charges of five identical conducting spheres A, B, C, D and E on insulating stands are given in the figure (0 nC means neutral). If the spheres are touched together at the same time and separated, what is the final charge of each, in nC?",
            "Die Ladungen von fünf identischen Leiterkugeln A, B, C, D und E auf Isolierfüßen sind in der Abbildung angegeben (0 nC bedeutet neutral). Werden die Kugeln gleichzeitig zusammengeführt und getrennt, wie groß ist dann die Endladung jeder Kugel in nC?")),
        },
        { // k5 biri yüklü, geri kalanlar nötr
          vars: { n: { values: [3, 4, 5] }, F: { values: [2, 3, 4, 5, 6, 8] }, Q: "n * F" },
          where: DW("F", ["Q", "Q / (n - 1)", "Q / (n + 1)", "2 * F"], ["n >= 3"]),
          unit: "nC", decimals: 1, answer: "F", distractors: ["Q", "Q / (n - 1)", "Q / (n + 1)", "2 * F"],
          figure: (v, f) => dizi(f, [v.Q].concat(Array(v.n - 1).fill(0)), AD),
          text: X((w) => w("Yalıtkan ayaklı {n} özdeş iletken kürenin yalnızca A küresi {Q} nC yüklüdür; diğerleri nötrdür (şekil). Tüm küreler aynı anda birbirine dokundurulup ayrılırsa her kürenin son yükü kaç nC olur?",
            "Of {n} identical conducting spheres on insulating stands, only sphere A carries {Q} nC; the others are neutral (figure). If all the spheres are touched together at the same time and separated, what is the final charge of each sphere, in nC?",
            "Von {n} identischen Leiterkugeln auf Isolierfüßen trägt nur Kugel A {Q} nC; die anderen sind neutral (Abbildung). Werden alle Kugeln gleichzeitig zusammengeführt und getrennt, wie groß ist dann die Endladung jeder Kugel in nC?")),
        },
      ],
    });
  }

  // ---------- Aile "isi-ozisi" (kolay): Q = m·c·ΔT ----------
  QB.add({
    id: "fiz9-isi-ozisi-q-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
    aile: "isi-ozisi",
    unit: "kJ", decimals: 1,
    steps: X((w) => [
      w("Sıcaklığı ΔT kadar değişen m kütleli cismin aldığı (ya da verdiği) ısı Q = m·c·ΔT'dir; ΔT = son sıcaklık − ilk sıcaklık (soğurken büyüklük alınır). m'yi g, c'yi J/g·°C alırsan Q J çıkar; 1 kJ = 1000 J.",
        "A body of mass m whose temperature changes by ΔT absorbs (or gives off) Q = m·c·ΔT; ΔT = final − initial temperature (take the magnitude when cooling). With m in g and c in J/g·°C, Q comes out in J; 1 kJ = 1000 J.",
        "Ein Körper der Masse m, dessen Temperatur sich um ΔT ändert, nimmt Q = m·c·ΔT auf (bzw. gibt sie ab); ΔT = Endtemperatur − Anfangstemperatur (beim Abkühlen den Betrag nehmen). Mit m in g und c in J/g·°C erhält man Q in J; 1 kJ = 1000 J."),
      w("{if:kurgu == 1|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 4,2 · {=T2-T1} = {=m*4.2*(T2-T1):0} J = {Q:1} kJ.|{if:kurgu == 2|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 0,9 · {=T2-T1} = {Q:0} J.|{if:kurgu == 3|ΔT = {T1} − {T2} = {=T1-T2} °C; Q = {m} · 0,45 · {=T1-T2} = {=m*0.45*(T1-T2):0} J = {Q:2} kJ.|{if:kurgu == 4|Q = {Qk:2} kJ = {=Qk*1000:0} J; ΔT = Q / (m·c) = {=Qk*1000:0} / ({m} · 4,2) = {dT} °C; T_son = {T0} + {dT} = {Tf} °C.|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = C·ΔT = {C} · {=T2-T1} = {=C*(T2-T1)} J = {Q:1} kJ.}}}}",
        "{if:kurgu == 1|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 4.2 · {=T2-T1} = {=m*4.2*(T2-T1):0} J = {Q:1} kJ.|{if:kurgu == 2|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 0.9 · {=T2-T1} = {Q:0} J.|{if:kurgu == 3|ΔT = {T1} − {T2} = {=T1-T2} °C; Q = {m} · 0.45 · {=T1-T2} = {=m*0.45*(T1-T2):0} J = {Q:2} kJ.|{if:kurgu == 4|Q = {Qk:2} kJ = {=Qk*1000:0} J; ΔT = Q / (m·c) = {=Qk*1000:0} / ({m} · 4.2) = {dT} °C; T_final = {T0} + {dT} = {Tf} °C.|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = C·ΔT = {C} · {=T2-T1} = {=C*(T2-T1)} J = {Q:1} kJ.}}}}",
        "{if:kurgu == 1|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 4,2 · {=T2-T1} = {=m*4.2*(T2-T1):0} J = {Q:1} kJ.|{if:kurgu == 2|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = {m} · 0,9 · {=T2-T1} = {Q:0} J.|{if:kurgu == 3|ΔT = {T1} − {T2} = {=T1-T2} °C; Q = {m} · 0,45 · {=T1-T2} = {=m*0.45*(T1-T2):0} J = {Q:2} kJ.|{if:kurgu == 4|Q = {Qk:2} kJ = {=Qk*1000:0} J; ΔT = Q / (m·c) = {=Qk*1000:0} / ({m} · 4,2) = {dT} °C; T_Ende = {T0} + {dT} = {Tf} °C.|ΔT = {T2} − {T1} = {=T2-T1} °C; Q = C·ΔT = {C} · {=T2-T1} = {=C*(T2-T1)} J = {Q:1} kJ.}}}}"),
      w("(Sık hatalar: ΔT yerine son sıcaklığı kullanmak; kütleyi c'siz çarpmak; J ile kJ'yi karıştırmak.)", "(Common mistakes: using the final temperature instead of ΔT; leaving out c; confusing J and kJ.)", "(Häufige Fehler: statt ΔT die Endtemperatur einsetzen; c weglassen; J und kJ verwechseln.)"),
    ]),
    scenarios: [
      { // k1 ocakta beherdeki su
        vars: { m: { values: [100, 200, 250, 300, 400, 500] }, T1: { values: [20, 25, 30] }, dT: { values: [10, 20, 30, 40, 50, 60] }, T2: "T1 + dT", Q: "m * 4.2 * dT / 1000" },
        where: DW("Q", ["m * 4.2 * T2 / 1000", "m * dT / 1000", "Q * 1000", "Q / 1000"], ["T2 <= 90"]),
        unit: "kJ", decimals: 1, answer: "Q", distractors: ["m * 4.2 * T2 / 1000", "m * dT / 1000", "Q * 1000", "Q / 1000"],
        figure: (v, f) => { const s = f.svg(300, 170); s.add(f.isiKap(60, 40, 84, 70, "beher", { sivi: 0.6, etiket: v.m + " g " + FC(f, "su", "water", "Wasser") }), f.isitici(62, 124, 80, "ocak"), f.text(222, 60, "T₁ = " + v.T1 + " °C", { halo: true }), f.arrow(222, 72, 222, 100, "acc", 8), f.text(222, 114, "T₂ = " + v.T2 + " °C", { halo: true })); return s; },
        text: X((w) => w("Bir ocak üzerindeki beherde bulunan {m} g suyun sıcaklığı {T1} °C'den {T2} °C'ye çıkarılıyor. Suyun öz ısısı 4,2 J/g·°C olduğuna göre suya verilen ısı kaç kJ'dir? (Beherin ve çevrenin ısı alışverişi ihmal edilecek.)",
          "The temperature of {m} g of water in a beaker on a stove is raised from {T1} °C to {T2} °C. If the specific heat of water is 4.2 J/g·°C, how much heat, in kJ, is given to the water? (Heat exchange with the beaker and surroundings is neglected.)",
          "Die Temperatur von {m} g Wasser in einem Becherglas auf einem Herd wird von {T1} °C auf {T2} °C erhöht. Die spezifische Wärmekapazität von Wasser beträgt 4,2 J/g·°C. Wie viel Wärme in kJ wird dem Wasser zugeführt? (Wärmeaustausch mit Becherglas und Umgebung wird vernachlässigt.)")),
      },
      { // k2 alüminyum tencere (J)
        vars: { m: { values: [200, 300, 400, 500, 600, 800] }, T1: { values: [20, 25] }, dT: { values: [20, 40, 60, 80] }, T2: "T1 + dT", Q: "0.9 * m * dT" },
        where: DW("Q", ["0.9 * m * T2", "m * dT", "Q / 1000", "2 * Q"], ["T2 <= 120"]),
        unit: "J", decimals: 0, answer: "Q", distractors: ["0.9 * m * T2", "m * dT", "Q / 1000", "2 * Q"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.isiKap(50, 38, 100, 60, "tencere", { sivi: 0, kapak: false }), f.isitici(54, 112, 92, "plaka"), f.text(100, 70, FC(f, "alüminyum", "aluminium", "Aluminium"), { cls: "mut", halo: true }), f.text(100, 22, v.m + " g", { halo: true }), f.text(222, 62, v.T1 + " °C", { halo: true }), f.arrow(222, 74, 222, 102, "acc", 8), f.text(222, 116, v.T2 + " °C", { halo: true })); return s; },
        text: X((w) => w("Kütlesi {m} g olan boş bir alüminyum tencere elektrikli plaka üzerinde {T1} °C'den {T2} °C'ye ısıtılıyor. Alüminyumun öz ısısı 0,9 J/g·°C olduğuna göre tencerenin aldığı ısı kaç J'dür?",
          "An empty aluminium pan of mass {m} g is heated on an electric hotplate from {T1} °C to {T2} °C. If the specific heat of aluminium is 0.9 J/g·°C, how much heat, in J, does the pan absorb?",
          "Ein leerer Aluminiumtopf der Masse {m} g wird auf einer Elektrokochplatte von {T1} °C auf {T2} °C erwärmt. Die spezifische Wärmekapazität von Aluminium beträgt 0,9 J/g·°C. Wie viel Wärme in J nimmt der Topf auf?")),
      },
      { // k3 demir blok soğuyor
        vars: { m: { values: [500, 1000, 2000, 3000] }, T1: { values: [200, 300, 400] }, T2: { values: [20, 30] }, Q: "0.45 * m * (T1 - T2) / 1000" },
        where: DW("Q", ["0.45 * m * T1 / 1000", "0.45 * m * (T1 + T2) / 1000", "m * (T1 - T2) / 1000", "Q * 1000"], [ex("Q", 2)]),
        unit: "kJ", decimals: 2, answer: "Q", distractors: ["0.45 * m * T1 / 1000", "0.45 * m * (T1 + T2) / 1000", "m * (T1 - T2) / 1000", "Q * 1000"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.isiKap(60, 40, 120, 60, "blok", { etiket: "" }), f.ground(40, 200, 100), f.text(120, 80, FC(f, "demir", "iron", "Eisen") + " " + f.n(v.m) + " g", { halo: true }), f.text(120, 24, v.T1 + " °C → " + v.T2 + " °C", { halo: true }), f.arrow(196, 78, 256, 78, "acc", 9), f.text(228, 64, "Q = ?", { halo: true })); return s; },
        text: X((w) => w("Kütlesi {m} g olan, {T1} °C'ye kadar ısıtılmış bir demir blok havada soğuyarak {T2} °C'ye düşüyor. Demirin öz ısısı 0,45 J/g·°C olduğuna göre blok çevreye kaç kJ ısı vermiştir?",
          "An iron block of mass {m} g, heated to {T1} °C, cools in air to {T2} °C. If the specific heat of iron is 0.45 J/g·°C, how much heat, in kJ, has the block given to its surroundings?",
          "Ein auf {T1} °C erhitzter Eisenblock der Masse {m} g kühlt an der Luft auf {T2} °C ab. Die spezifische Wärmekapazität von Eisen beträgt 0,45 J/g·°C. Wie viel Wärme in kJ hat der Block an die Umgebung abgegeben?")),
      },
      { // k4 daldırma ısıtıcı: son sıcaklık
        vars: { m: { values: [200, 250, 500, 1000] }, T0: { values: [15, 20, 25] }, dT: { values: [10, 20, 30, 40, 50] }, Qk: "4.2 * m * dT / 1000", Tf: "T0 + dT" },
        where: DW("Tf", ["dT", "T0 + 2 * dT", "T0 + Qk", "T0 + dT / 10"], [ex("Qk", 2), "Tf <= 90"]),
        unit: "°C", decimals: 0, answer: "Tf", distractors: ["dT", "T0 + 2 * dT", "T0 + Qk", "T0 + dT / 10"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.isiKap(70, 50, 90, 80, "beher", { sivi: 0.65 }), f.text(115, 148, v.m + " g " + FC(f, "su", "water", "Wasser"), { halo: true }), f.isitici(86, 60, 58, "daldirma"), f.text(224, 66, "T₀ = " + v.T0 + " °C", { halo: true }), f.text(224, 96, "Q = " + f.n(v.Qk) + " kJ", { halo: true }), f.text(224, 126, "T = ?", { halo: true })); return s; },
        text: X((w) => w("Başlangıç sıcaklığı {T0} °C olan {m} g suya daldırma ısıtıcıyla toplam {Qk} kJ ısı veriliyor. Isı kaybı olmadığını ve suyun öz ısısının 4,2 J/g·°C olduğunu varsayarak suyun son sıcaklığını bulunuz (°C).",
          "A total of {Qk} kJ of heat is given by an immersion heater to {m} g of water at an initial temperature of {T0} °C. Assuming no heat loss and a specific heat of water of 4.2 J/g·°C, find the final temperature of the water (°C).",
          "Mit einem Tauchsieder werden {m} g Wasser von {T0} °C insgesamt {Qk} kJ Wärme zugeführt. Unter der Annahme, dass keine Wärme verloren geht und die spezifische Wärmekapazität von Wasser 4,2 J/g·°C beträgt, bestimme die Endtemperatur des Wassers (°C).")),
      },
      { // k5 ısı sığası verilmiş kalorimetre
        vars: { C: { values: [200, 400, 500, 600, 800] }, T1: { values: [15, 20, 25] }, dT: { values: [10, 20, 30, 40, 50] }, T2: "T1 + dT", Q: "C * dT / 1000" },
        where: DW("Q", ["C * dT", "C * T2 / 1000", "C * (T1 + T2) / 1000", "C / dT"], ["T2 <= 80"]),
        unit: "kJ", decimals: 1, answer: "Q", distractors: ["C * dT", "C * T2 / 1000", "C * (T1 + T2) / 1000", "C / dT"],
        figure: (v, f) => { const s = f.svg(300, 170); s.add(f.isiKap(60, 56, 100, 80, "kalorimetre", { sivi: 0.5, kapak: true, termo: true }), f.text(110, 158, "C = " + v.C + " J/°C", { halo: true }), f.text(232, 66, v.T1 + " °C", { halo: true }), f.arrow(232, 78, 232, 106, "acc", 8), f.text(232, 120, v.T2 + " °C", { halo: true })); return s; },
        text: X((w) => w("Isı sığası C = {C} J/°C olan bir kalorimetre kabı, içindeki sıvıyla birlikte {T1} °C'den {T2} °C'ye ısıtılıyor (C, kap ve sıvının toplam ısı sığasıdır). Sisteme verilen ısı kaç kJ'dür?",
          "A calorimeter vessel with a heat capacity C = {C} J/°C (the total for vessel and liquid) is heated, together with its liquid, from {T1} °C to {T2} °C. How much heat, in kJ, is supplied to the system?",
          "Ein Kalorimetergefäß mit der Wärmekapazität C = {C} J/°C (Gesamtwert für Gefäß und Flüssigkeit) wird samt Flüssigkeit von {T1} °C auf {T2} °C erwärmt. Wie viel Wärme in kJ wird dem System zugeführt?")),
      },
    ],
  });

  // ---------- Aile "isi-hal-degisimi" (kolay): hâl değiştirme sıcaklığında Q = m·L (sıcaklık sabit kalır) ----------
  QB.add({
    id: "fiz9-isi-hal-degisimi-q-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
    aile: "isi-hal-degisimi",
    unit: "kJ", decimals: 1,
    steps: X((w) => [
      w("Hâl değiştirme sıcaklığındaki saf bir madde hâl değiştirirken sıcaklığı sabit kalır; alınan ya da verilen ısı Q = m·L'dir (L: hâl değiştirme ısısı, J/g). m g, L J/g ise Q J çıkar; 1 kJ = 1000 J.",
        "While a pure substance at its transition temperature changes state, its temperature stays constant; the heat absorbed or released is Q = m·L (L: latent heat, J/g). With m in g and L in J/g, Q is in J; 1 kJ = 1000 J.",
        "Ändert ein reiner Stoff bei seiner Umwandlungstemperatur den Aggregatzustand, bleibt seine Temperatur konstant; die aufgenommene oder abgegebene Wärme ist Q = m·L (L: Umwandlungswärme, J/g). Mit m in g und L in J/g erhält man Q in J; 1 kJ = 1000 J."),
      w("{if:kurgu == 1|Q = m·L_e = {m} · 334 = {=m*334} J = {Q:1} kJ.|{if:kurgu == 2|Q = m·L_b = {m} · 2260 = {=m*2260} J = {Q:2} kJ.|{if:kurgu == 3|Q = m·L_e = {m} · 25 = {=m*25} J = {Q:2} kJ.|{if:kurgu == 4|L = Q / m = {=Q*1000:0} J / {m} g = {L} J/g.|m = Q / L_e = {=Q*1000:0} J / 334 J/g = {m} g.}}}}",
        "{if:kurgu == 1|Q = m·L_f = {m} · 334 = {=m*334} J = {Q:1} kJ.|{if:kurgu == 2|Q = m·L_v = {m} · 2260 = {=m*2260} J = {Q:2} kJ.|{if:kurgu == 3|Q = m·L_f = {m} · 25 = {=m*25} J = {Q:2} kJ.|{if:kurgu == 4|L = Q / m = {=Q*1000:0} J / {m} g = {L} J/g.|m = Q / L_f = {=Q*1000:0} J / 334 J/g = {m} g.}}}}",
        "{if:kurgu == 1|Q = m·L_s = {m} · 334 = {=m*334} J = {Q:1} kJ.|{if:kurgu == 2|Q = m·L_v = {m} · 2260 = {=m*2260} J = {Q:2} kJ.|{if:kurgu == 3|Q = m·L_s = {m} · 25 = {=m*25} J = {Q:2} kJ.|{if:kurgu == 4|L = Q / m = {=Q*1000:0} J / {m} g = {L} J/g.|m = Q / L_s = {=Q*1000:0} J / 334 J/g = {m} g.}}}}"),
      w("(Sık hatalar: hâl değişirken de m·c·ΔT hesaplamak; erime ile buharlaşma ısısını karıştırmak; J ile kJ'yi karıştırmak.)", "(Common mistakes: also computing m·c·ΔT during the change of state; mixing up melting and vaporisation heats; confusing J and kJ.)", "(Häufige Fehler: beim Zustandswechsel zusätzlich m·c·ΔT rechnen; Schmelz- und Verdampfungswärme verwechseln; J und kJ verwechseln.)"),
    ]),
    scenarios: [
      { // k1 buz erir (0 °C)
        vars: { m: { values: [100, 150, 200, 300, 400, 500, 600] }, Q: "0.334 * m" },
        where: DW("Q", ["2.26 * m", "Q * 1000", "Q / 1000", "Q / 10"], [ex("Q", 1)]),
        unit: "kJ", decimals: 1, answer: "Q", distractors: ["2.26 * m", "Q * 1000", "Q / 1000", "Q / 10"],
        figure: (v, f) => { const s = f.svg(300, 170); s.add(f.isiKap(60, 46, 100, 70, "kalorimetre", { sivi: 0.45, buz: 4, kapak: false }), f.isitici(70, 130, 80, "plaka"), f.text(110, 30, v.m + " g " + FC(f, "buz, 0 °C", "ice, 0 °C", "Eis, 0 °C"), { halo: true }), f.text(232, 70, FC(f, "tamamı erir", "melts completely", "schmilzt vollständig"), { size: 11, halo: true }), f.text(232, 96, "0 °C → 0 °C", { halo: true })); return s; },
        text: X((w) => w("0 °C'deki {m} g buzun tamamı, sıcaklığı değişmeden 0 °C'deki suya dönüşecek biçimde eritiliyor. Buzun erime ısısı 334 J/g olduğuna göre buza verilmesi gereken ısı kaç kJ'dür?",
          "All of {m} g of ice at 0 °C is melted into water at 0 °C without any change in temperature. If the latent heat of fusion of ice is 334 J/g, how much heat, in kJ, must be given to the ice?",
          "{m} g Eis von 0 °C werden vollständig zu Wasser von 0 °C geschmolzen, ohne dass sich die Temperatur ändert. Die Schmelzwärme von Eis beträgt 334 J/g. Wie viel Wärme in kJ muss dem Eis zugeführt werden?")),
      },
      { // k2 kaynayan su buharlaşır (100 °C)
        vars: { m: { values: [50, 100, 150, 200, 250, 300] }, Q: "2.26 * m" },
        where: DW("Q", ["0.334 * m", "Q * 1000", "Q / 1000", "Q / 10"], [ex("Q", 2)]),
        unit: "kJ", decimals: 2, answer: "Q", distractors: ["0.334 * m", "Q * 1000", "Q / 1000", "Q / 10"],
        figure: (v, f) => { const s = f.svg(300, 170); s.add(f.isiKap(50, 62, 100, 50, "tencere", { sivi: 0.6, kapak: false }), f.buhar(100, 52, 3, 30), f.isitici(54, 124, 92, "ocak"), f.text(100, 82, v.m + " g", { halo: true }), f.text(232, 70, "100 °C", { halo: true }), f.text(232, 96, FC(f, "tamamı buharlaşır", "evaporates completely", "verdampft vollständig"), { size: 11, halo: true })); return s; },
        text: X((w) => w("Ocak üzerindeki tencerede kaynama sıcaklığında (100 °C) bulunan {m} g suyun tamamı buharlaştırılıyor. Suyun buharlaşma ısısı 2260 J/g olduğuna göre suya verilen ısı kaç kJ'dür?",
          "All of {m} g of water at its boiling point (100 °C) in a pan on a stove is evaporated. If the latent heat of vaporisation of water is 2260 J/g, how much heat, in kJ, is given to the water?",
          "{m} g Wasser am Siedepunkt (100 °C) in einem Topf auf dem Herd werden vollständig verdampft. Die Verdampfungswärme von Wasser beträgt 2260 J/g. Wie viel Wärme in kJ wird dem Wasser zugeführt?")),
      },
      { // k3 kurşun erime noktasında (327 °C), L = 25 J/g
        vars: { m: { values: [200, 400, 500, 600, 800, 1000] }, Q: "0.025 * m" },
        where: DW("Q", ["Q * 10", "Q / 10", "Q * 1000", "Q / 1000"], [ex("Q", 2)]),
        unit: "kJ", decimals: 2, answer: "Q", distractors: ["Q * 10", "Q / 10", "Q * 1000", "Q / 1000"],
        figure: (v, f) => { const s = f.svg(300, 170); s.add(f.isiKap(70, 56, 80, 56, "fincan", { sivi: 0.55, cls: "liq2" }), f.isitici(70, 124, 80, "ocak"), f.text(110, 36, FC(f, "kurşun", "lead", "Blei") + " " + v.m + " g", { halo: true }), f.text(232, 70, "327 °C", { halo: true }), f.text(232, 96, FC(f, "erime sıcaklığı", "melting point", "Schmelzpunkt"), { size: 11, halo: true })); return s; },
        text: X((w) => w("Bir döküm atölyesinde erime sıcaklığına (327 °C) kadar ısıtılmış {m} g katı kurşun, aynı sıcaklıkta sıvı kurşuna dönüştürülüyor. Kurşunun erime ısısı 25 J/g olduğuna göre bu hâl değişimi için gereken ısı kaç kJ'dür?",
          "In a foundry, {m} g of solid lead already heated to its melting point (327 °C) is turned into liquid lead at the same temperature. If the latent heat of fusion of lead is 25 J/g, how much heat, in kJ, does this change of state need?",
          "In einer Gießerei werden {m} g festes Blei, bereits auf den Schmelzpunkt (327 °C) erhitzt, bei gleicher Temperatur zu flüssigem Blei. Die Schmelzwärme von Blei beträgt 25 J/g. Wie viel Wärme in kJ braucht dieser Zustandswechsel?")),
      },
      { // k4 bilinmeyen madde: hâl değişimi ısısı L
        vars: { m: { values: [100, 200, 250, 400, 500] }, L: { values: [25, 50, 100, 150, 200, 250] }, Q: "L * m / 1000" },
        where: DW("L", ["Q / m", "Q * m", "1000 * Q * m", "m / Q"], [ex("Q", 2)]),
        unit: "J/g", decimals: 0, answer: "L", distractors: ["Q / m", "Q * m", "1000 * Q * m", "m / Q"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.isiKap(60, 56, 100, 56, "blok", { etiket: "" }), f.isitici(100, 124, 40, "lamba"), f.text(110, 99, "X, " + v.m + " g", { halo: true }), f.text(110, 36, FC(f, "erime sıcaklığında", "at its melting point", "am Schmelzpunkt"), { size: 11, halo: true }), f.text(232, 70, "Q = " + f.n(v.Q) + " kJ", { halo: true }), f.text(232, 96, "L = ?", { halo: true })); return s; },
        text: X((w) => w("Erime sıcaklığında bulunan {m} g'lık katı bir X maddesinin tamamını aynı sıcaklıkta sıvıya dönüştürmek için {Q} kJ ısı veriliyor. X maddesinin erime ısısı kaç J/g'dır?",
          "{Q} kJ of heat is supplied to turn all of a {m} g solid sample of substance X, at its melting point, into liquid at the same temperature. What is the latent heat of fusion of X, in J/g?",
          "Um eine feste Probe des Stoffes X von {m} g am Schmelzpunkt vollständig bei gleicher Temperatur zu verflüssigen, werden {Q} kJ Wärme zugeführt. Wie groß ist die Schmelzwärme von X in J/g?")),
      },
      { // k5 ters: erimiş buz kütlesi
        vars: { m: { values: [100, 150, 200, 300, 400, 500, 600] }, Q: "0.334 * m" },
        where: DW("m", ["Q * 1000 / 2260", "Q * 334", "Q / 334", "Q"], [ex("Q", 1)]),
        unit: "g", decimals: 0, answer: "m", distractors: ["Q * 1000 / 2260", "Q * 334", "Q / 334", "Q"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.isiKap(60, 40, 90, 74, "beher", { sivi: 0.5, buz: 3 }), f.isitici(78, 50, 54, "daldirma"), f.text(105, 134, "0 °C", { halo: true }), f.text(232, 62, "Q = " + f.n(v.Q) + " kJ", { halo: true }), f.text(232, 90, "m = ?", { halo: true })); return s; },
        text: X((w) => w("0 °C'deki buz–su karışımına daldırma ısıtıcı ile {Q} kJ ısı veriliyor ve karışımın sıcaklığı değişmiyor. Buzun erime ısısı 334 J/g olduğuna göre kaç g buz erimiştir? (Çevreyle ısı alışverişi ihmal edilecek.)",
          "{Q} kJ of heat is supplied by an immersion heater to an ice–water mixture at 0 °C and the temperature of the mixture does not change. If the latent heat of fusion of ice is 334 J/g, how many g of ice have melted? (Heat exchange with the surroundings is neglected.)",
          "Einem Eis-Wasser-Gemisch von 0 °C werden mit einem Tauchsieder {Q} kJ Wärme zugeführt, und die Temperatur des Gemischs ändert sich nicht. Die Schmelzwärme von Eis beträgt 334 J/g. Wie viel g Eis sind geschmolzen? (Wärmeaustausch mit der Umgebung wird vernachlässigt.)")),
      },
    ],
  });

  // ---------- Aile "isi-sicaklik-olcegi" (kolay): sıcaklık ölçekleri — buz noktası / kaynama noktası ile doğrusal dönüşüm, °C ↔ K ----------
  { // blok kapsamı
    // termometre: tüp x'te, üst işaret (kaynayan su) y = 30, alt işaret (erimekte buz) y = 110; okuma oku y = ro. sol/sağ etiketler.
    const yr = (fr) => 110 - 80 * Math.max(-0.1, Math.min(1.05, fr));
    const tube = (f, s, x, fr) => s.add(f.termometre(x, 22, 96, (118 - yr(fr)) / 96, ""), f.line(x - 12, 30, x + 12, 30, "ln"), f.line(x - 12, 110, x + 12, 110, "ln"));
    const okuma = (f, s, x, y, sol, sag) => { s.add(f.arrow(x - 18, y, x - 6, y, "acc", 6), f.dashed(x + 6, y, x + 16, y)); if (sol) s.add(f.text(x - 22, y, sol, { a: "end", halo: true })); if (sag) s.add(f.text(x + 20, y, sag, { a: "start", halo: true })); };
    const AB = (t) => ({ a: `pick(${t}, -20, 10, -10, 0)`, b: `pick(${t}, 180, 60, 140, 250)` });
    QB.add({
      id: "fiz9-isi-sicaklik-olcegi-kolay", subject: "fizik", topic: "isi", grade: 9, level: 1,
      aile: "isi-sicaklik-olcegi",
      unit: "°C", decimals: 0,
      steps: X((w) => [
        w("Her sıcaklık ölçeği iki sabit noktaya (erimekte olan buz, kaynayan su) göre bölmelenir; ölçekler arasında doğrusal dönüşüm vardır: (okunan − buz noktası) / (kaynama − buz noktası) her ölçekte aynıdır. Celsius'ta bu aralık 100 °C, Kelvin'de T(K) = t(°C) + 273'tür.",
          "Every temperature scale is divided using two fixed points (melting ice, boiling water); the scales are linearly related: (reading − ice point) / (boiling point − ice point) is the same in every scale. In Celsius this interval is 100 °C; in Kelvin T(K) = t(°C) + 273.",
          "Jede Temperaturskala wird anhand zweier Fixpunkte (schmelzendes Eis, siedendes Wasser) eingeteilt; die Skalen hängen linear zusammen: (Ablesung − Eispunkt) / (Siedepunkt − Eispunkt) ist in jeder Skala gleich. In Celsius beträgt dieses Intervall 100 °C; in Kelvin gilt T(K) = t(°C) + 273."),
        w("{if:kurgu == 1|(x − a)/(b − a) = ({x} − ({a}))/({b} − ({a})) = {=(x-a)/(b-a):2} → t = 100 · {=(x-a)/(b-a):2} = {C} °C.|{if:kurgu == 2|Oran = t/100 = {C}/100 = {=C/100:2}; X = a + oran·(b − a) = ({a}) + {=C/100:2} · {=b-a} = {x} °X.|{if:kurgu == 3|T = t + 273 = {C} + 273 = {K} K.|{if:kurgu == 4|Celsius'ta {dC} °C'lik fark, tüm aralığın {dC}/100'üdür; X'te tüm aralık {=b-a} bölme: ΔX = {dC}/100 · {=b-a} = {dX} °X.|Oran = (x − a₁)/(b₁ − a₁) = ({x} − ({a1}))/({=b1-a1}) = {=(x-a1)/(b1-a1):2}; y = a₂ + oran·(b₂ − a₂) = ({a2}) + {=(x-a1)/(b1-a1):2} · {=b2-a2} = {y} °Y.}}}}",
          "{if:kurgu == 1|(x − a)/(b − a) = ({x} − ({a}))/({b} − ({a})) = {=(x-a)/(b-a):2} → t = 100 · {=(x-a)/(b-a):2} = {C} °C.|{if:kurgu == 2|Ratio = t/100 = {C}/100 = {=C/100:2}; X = a + ratio·(b − a) = ({a}) + {=C/100:2} · {=b-a} = {x} °X.|{if:kurgu == 3|T = t + 273 = {C} + 273 = {K} K.|{if:kurgu == 4|A difference of {dC} °C is {dC}/100 of the whole interval; on X the whole interval is {=b-a} divisions: ΔX = {dC}/100 · {=b-a} = {dX} °X.|Ratio = (x − a₁)/(b₁ − a₁) = ({x} − ({a1}))/({=b1-a1}) = {=(x-a1)/(b1-a1):2}; y = a₂ + ratio·(b₂ − a₂) = ({a2}) + {=(x-a1)/(b1-a1):2} · {=b2-a2} = {y} °Y.}}}}",
          "{if:kurgu == 1|(x − a)/(b − a) = ({x} − ({a}))/({b} − ({a})) = {=(x-a)/(b-a):2} → t = 100 · {=(x-a)/(b-a):2} = {C} °C.|{if:kurgu == 2|Verhältnis = t/100 = {C}/100 = {=C/100:2}; X = a + Verhältnis·(b − a) = ({a}) + {=C/100:2} · {=b-a} = {x} °X.|{if:kurgu == 3|T = t + 273 = {C} + 273 = {K} K.|{if:kurgu == 4|Ein Unterschied von {dC} °C ist {dC}/100 des gesamten Intervalls; auf X hat das ganze Intervall {=b-a} Teilstriche: ΔX = {dC}/100 · {=b-a} = {dX} °X.|Verhältnis = (x − a₁)/(b₁ − a₁) = ({x} − ({a1}))/({=b1-a1}) = {=(x-a1)/(b1-a1):2}; y = a₂ + Verhältnis·(b₂ − a₂) = ({a2}) + {=(x-a1)/(b1-a1):2} · {=b2-a2} = {y} °Y.}}}}"),
        w("(Sık hatalar: buz noktasını çıkarmadan oranlamak; farkı 100 yerine kaynama noktasına bölmek; Kelvin'e çevirirken 273 yerine 373 eklemek.)", "(Common mistakes: forming the ratio without subtracting the ice point; dividing by the boiling point instead of the interval; adding 373 instead of 273 for Kelvin.)", "(Häufige Fehler: das Verhältnis ohne Abzug des Eispunktes bilden; durch den Siedepunkt statt durch das Intervall teilen; für Kelvin 373 statt 273 addieren.)"),
      ]),
      scenarios: [
        { // k1 X termometresi: okunan değer → °C
          vars: { t: { values: [1, 2, 3, 4] }, a: AB("t").a, b: AB("t").b, C: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90] }, x: "a + (b - a) * C / 100" },
          where: DW("C", ["x - a", "100 * x / (b - a)", "100 * (x - a) / b", "x"], ["x >= 1"]),
          unit: "°C", decimals: 0, answer: "C", distractors: ["x - a", "100 * x / (b - a)", "100 * (x - a) / b", "x"],
          figure: (v, f) => { const s = f.svg(300, 150); tube(f, s, 150, v.C / 100); s.add(f.text(130, 30, v.b + " °X", { a: "end", halo: true }), f.text(130, 110, v.a + " °X", { a: "end", halo: true }), f.text(172, 30, FC(f, "kaynayan su", "boiling water", "siedendes Wasser"), { a: "start", size: 11, cls: "mut", halo: true }), f.text(172, 110, FC(f, "erimekte buz", "melting ice", "schmelzendes Eis"), { a: "start", size: 11, cls: "mut", halo: true })); okuma(f, s, 150, yr(v.C / 100), "", ""); s.add(f.text(28, yr(v.C / 100), "x = " + v.x + " °X", { a: "start", halo: true }), f.text(172, yr(v.C / 100), "t = ?", { a: "start", halo: true })); return s; },
          text: X((w) => w("Bir öğrenci kendi yaptığı X termometresini, erimekte olan buzda {a} °X, kaynayan suda {b} °X gösterecek biçimde ayarlıyor. Termometre bir bardak çayda {x} °X gösterdiğine göre çayın sıcaklığı kaç °C'dir?",
            "A student calibrates a home-made X thermometer so that it reads {a} °X in melting ice and {b} °X in boiling water. If the thermometer reads {x} °X in a cup of tea, what is the temperature of the tea in °C?",
            "Ein Schüler eicht sein selbst gebautes X-Thermometer so, dass es in schmelzendem Eis {a} °X und in siedendem Wasser {b} °X anzeigt. Zeigt das Thermometer in einer Tasse Tee {x} °X an, wie hoch ist die Temperatur des Tees in °C?")),
        },
        { // k2 °C → X okuması
          vars: { t: { values: [1, 2, 3, 4] }, a: AB("t").a, b: AB("t").b, C: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90] }, x: "a + (b - a) * C / 100" },
          where: DW("x", ["C", "a + C", "b * C / 100", "(b - a) * C / 100"], ["x >= 1", "a + C >= 1", "(b - a) * C / 100 >= 1"]),
          unit: "°X", decimals: 0, answer: "x", distractors: ["C", "a + C", "b * C / 100", "(b - a) * C / 100"],
          figure: (v, f) => { const s = f.svg(300, 150); tube(f, s, 150, v.C / 100); s.add(f.text(130, 30, v.b + " °X", { a: "end", halo: true }), f.text(130, 110, v.a + " °X", { a: "end", halo: true }), f.text(172, 30, "100 °C", { a: "start", halo: true }), f.text(172, 110, "0 °C", { a: "start", halo: true })); okuma(f, s, 150, yr(v.C / 100), "", ""); s.add(f.text(28, yr(v.C / 100), "x = ?", { a: "start", halo: true }), f.text(172, yr(v.C / 100), "t = " + v.C + " °C", { a: "start", halo: true })); return s; },
          text: X((w) => w("Erimekte olan buzda {a} °X, kaynayan suda {b} °X gösteren bir X termometresi, sıcaklığı {C} °C olan bir su ölçüyor. Termometrenin okuması kaç °X'tir?",
            "An X thermometer that reads {a} °X in melting ice and {b} °X in boiling water is used to measure water at {C} °C. What does the thermometer read, in °X?",
            "Ein X-Thermometer, das in schmelzendem Eis {a} °X und in siedendem Wasser {b} °X anzeigt, misst Wasser von {C} °C. Was zeigt das Thermometer in °X an?")),
        },
        { // k3 °C → K
          vars: { C: { values: [20, 27, 37, 47, 57, 67, 77] }, K: "C + 273" },
          where: DW("K", ["C + 373", "C + 27.3", "C + 100", "C * 1.8 + 32"], ["K >= 1"]),
          unit: "K", decimals: 0, answer: "K", distractors: ["C + 373", "C + 27.3", "C + 100", "C * 1.8 + 32"],
          figure: (v, f) => { const s = f.svg(300, 150); tube(f, s, 150, v.C / 100); s.add(f.text(130, 30, "100 °C", { a: "end", halo: true }), f.text(130, 110, "0 °C", { a: "end", halo: true }), f.text(172, 30, "373 K", { a: "start", halo: true }), f.text(172, 110, "273 K", { a: "start", halo: true })); okuma(f, s, 150, yr(v.C / 100), "", ""); s.add(f.text(28, yr(v.C / 100), "t = " + v.C + " °C", { a: "start", halo: true }), f.text(172, yr(v.C / 100), "T = ? K", { a: "start", halo: true })); return s; },
          text: X((w) => w("Bir termometre, bir deney ortamının sıcaklığını {C} °C olarak gösteriyor. Aynı ortamın Kelvin cinsinden mutlak sıcaklığı kaç K'dir? (T = t + 273)",
            "A thermometer shows the temperature of an experimental setting as {C} °C. What is the absolute temperature of the same setting in kelvin? (T = t + 273)",
            "Ein Thermometer zeigt die Temperatur einer Versuchsumgebung mit {C} °C an. Wie groß ist die absolute Temperatur derselben Umgebung in Kelvin? (T = t + 273)")),
        },
        { // k4 sıcaklık farkı: °C farkı → X farkı
          vars: { t: { values: [1, 2, 3, 4] }, a: AB("t").a, b: AB("t").b, dC: { values: [10, 20, 30, 40, 50] }, dX: "(b - a) * dC / 100" },
          where: DW("dX", ["dC", "dC * b / 100", "dC * 100 / (b - a)", "dC * (b + a) / 100"], ["dX >= 1", "dC * (b + a) / 100 >= 1"]),
          unit: "°X", decimals: 0, answer: "dX", distractors: ["dC", "dC * b / 100", "dC * 100 / (b - a)", "dC * (b + a) / 100"],
          figure: (v, f) => { const s = f.svg(300, 150), fa = 0.2, ya = yr(fa), yb = yr(fa + v.dC / 100); tube(f, s, 150, fa + v.dC / 100); s.add(f.text(130, 30, v.b + " °X", { a: "end", halo: true }), f.text(130, 110, v.a + " °X", { a: "end", halo: true }), f.dashed(150, ya, 190, ya), f.dashed(150, yb, 190, yb), f.dimV(204, yb, ya, "Δt = " + v.dC + " °C", false), f.text(20, 70, "ΔX = ?", { a: "start", halo: true })); return s; },
          text: X((w) => w("Erimekte olan buzda {a} °X, kaynayan suda {b} °X gösteren bir X termometresiyle bir sıvının ısıtılması izleniyor. Sıvının sıcaklığı {dC} °C arttığına göre X termometresinin okuması kaç °X artar?",
            "The heating of a liquid is followed with an X thermometer that reads {a} °X in melting ice and {b} °X in boiling water. If the temperature of the liquid rises by {dC} °C, by how many °X does the X thermometer reading rise?",
            "Die Erwärmung einer Flüssigkeit wird mit einem X-Thermometer verfolgt, das in schmelzendem Eis {a} °X und in siedendem Wasser {b} °X anzeigt. Steigt die Temperatur der Flüssigkeit um {dC} °C, um wie viele °X steigt die Anzeige des X-Thermometers?")),
        },
        { // k5 iki ölçek: X okuması → Y okuması
          vars: { u: { values: [1, 2, 3, 4] }, a1: "pick(u, -20, 0, 10, -10)", b1: "pick(u, 180, 250, 60, 140)", a2: "pick(u, 10, -10, -20, 0)", b2: "pick(u, 60, 140, 180, 250)", C: { values: [10, 20, 30, 40, 50, 60, 70, 80, 90] }, x: "a1 + (b1 - a1) * C / 100", y: "a2 + (b2 - a2) * C / 100" },
          where: DW("y", ["C", "x * (b2 - a2) / (b1 - a1)", "(x - a1) + a2", "x"], ["x >= 1", "y >= 1", "(x - a1) + a2 >= 1", "x * (b2 - a2) / (b1 - a1) >= 1"]),
          unit: "°Y", decimals: 0, answer: "y", distractors: ["C", "x * (b2 - a2) / (b1 - a1)", "(x - a1) + a2", "x"],
          figure: (v, f) => { const s = f.svg(300, 150); tube(f, s, 90, v.C / 100); tube(f, s, 210, v.C / 100); const yy = yr(v.C / 100); s.add(f.text(70, 30, v.b1 + " °X", { a: "end", halo: true }), f.text(70, 110, v.a1 + " °X", { a: "end", halo: true }), f.text(230, 30, v.b2 + " °Y", { a: "start", halo: true }), f.text(230, 110, v.a2 + " °Y", { a: "start", halo: true }), f.dashed(98, yy, 202, yy), f.text(108, yy - 12, "x = " + v.x + " °X", { a: "start", size: 12, halo: true }), f.text(192, yy + 14, "y = ?", { a: "end", size: 12, halo: true })); return s; },
          text: X((w) => w("X termometresi erimekte olan buzda {a1} °X, kaynayan suda {b1} °X; Y termometresi ise aynı noktalarda sırasıyla {a2} °Y ve {b2} °Y gösteriyor. İkisi aynı suya batırıldığında X termometresi {x} °X gösterdiğine göre Y termometresi kaç °Y gösterir?",
            "Thermometer X reads {a1} °X in melting ice and {b1} °X in boiling water, while thermometer Y reads {a2} °Y and {b2} °Y at the same points. When both are dipped into the same water, X reads {x} °X. What does Y read, in °Y?",
            "Thermometer X zeigt in schmelzendem Eis {a1} °X und in siedendem Wasser {b1} °X, Thermometer Y an denselben Punkten {a2} °Y und {b2} °Y. Tauchen beide in dasselbe Wasser und X zeigt {x} °X, was zeigt Y in °Y an?")),
        },
      ],
    });
  }

  // ---------- Aile "hareket-sabit-surat" (kolay): sabit sürat — x = v·t, birim dönüşümü (1 m/s = 3,6 km/h) ----------
  QB.add({
    id: "fiz9-hareket-sabit-surat-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
    aile: "hareket-sabit-surat",
    unit: "m", decimals: 0,
    steps: X((w) => [
      w("Sabit süratle giden cisim için v = x / t, x = v·t ve t = x / v'dir. Birimleri uyumlu yap: 1 m/s = 3,6 km/h, 1 h = 60 dk = 3600 s.",
        "For a body moving at constant speed v = x / t, x = v·t and t = x / v. Make the units consistent: 1 m/s = 3.6 km/h, 1 h = 60 min = 3600 s.",
        "Für einen Körper mit konstanter Geschwindigkeit gilt v = x / t, x = v·t und t = x / v. Einheiten angleichen: 1 m/s = 3,6 km/h, 1 h = 60 min = 3600 s."),
      w("{if:kurgu == 1|{v} km/h = {=v/3.6:0} m/s; x = v·t = {=v/3.6:0} · {t} = {x} m.|{if:kurgu == 2|v = x / t = {x} / {t} = {v:2} m/s.|{if:kurgu == 3|t = x / v = {x} / {v} = {=x/v:2} h = {tm} dk.|{if:kurgu == 4|v = 400 m / {t} s = {=400/t:2} m/s = {=400/t:2} · 3,6 = {vk:1} km/h.|x = v·t = {v} · {=t/60:2} h = {x} km.}}}}",
        "{if:kurgu == 1|{v} km/h = {=v/3.6:0} m/s; x = v·t = {=v/3.6:0} · {t} = {x} m.|{if:kurgu == 2|v = x / t = {x} / {t} = {v:2} m/s.|{if:kurgu == 3|t = x / v = {x} / {v} = {=x/v:2} h = {tm} min.|{if:kurgu == 4|v = 400 m / {t} s = {=400/t:2} m/s = {=400/t:2} · 3.6 = {vk:1} km/h.|x = v·t = {v} · {=t/60:2} h = {x} km.}}}}",
        "{if:kurgu == 1|{v} km/h = {=v/3.6:0} m/s; x = v·t = {=v/3.6:0} · {t} = {x} m.|{if:kurgu == 2|v = x / t = {x} / {t} = {v:2} m/s.|{if:kurgu == 3|t = x / v = {x} / {v} = {=x/v:2} h = {tm} min.|{if:kurgu == 4|v = 400 m / {t} s = {=400/t:2} m/s = {=400/t:2} · 3.6 = {vk:1} km/h.|x = v·t = {v} · {=t/60:2} h = {x} km.}}}}"),
      w("(Sık hatalar: km/h'yi m/s'ye çevirmeden saniyeyle çarpmak; dakikayı saate çevirmemek; bölme yerine çarpmak.)", "(Common mistakes: multiplying km/h by seconds without converting; not converting minutes to hours; multiplying instead of dividing.)", "(Häufige Fehler: km/h ohne Umrechnung mit Sekunden multiplizieren; Minuten nicht in Stunden umrechnen; multiplizieren statt dividieren.)"),
    ]),
    scenarios: [
      { // k1 otomobil: km/h tabelası → yol (m)
        vars: { v: { values: [36, 54, 72, 90, 108] }, t: { values: [10, 15, 20, 30] }, x: "v / 3.6 * t" },
        where: DW("x", ["v * t", "v / 3.6", "v * t / 10", "x / 3.6"], ["abs(x - round(x)) < 0.000001"]),
        unit: "m", decimals: 0, answer: "x", distractors: ["v * t", "v / 3.6", "v * t / 10", "x / 3.6"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.ground(16, 284, 100), f.car(40, 98, 60), f.arrow(110, 80, 160, 80, "acc"), f.text(70, 52, v.v + " km/h", { halo: true }), f.text(200, 68, "t = " + v.t + " s", { halo: true }), f.dimH(70, 250, 122, "x = ?", true), f.dashed(70, 100, 70, 118), f.dashed(250, 100, 250, 118)); return s; },
        text: X((w) => w("Bir otomobil, düz bir yolda hız göstergesi {v} km/h'i gösterecek biçimde sabit süratle gidiyor. Araç bu süratle {t} s boyunca hareket ederse kaç m yol alır?",
          "A car travels along a straight road at a constant speed, its speedometer reading {v} km/h. How many metres does it cover in {t} s at this speed?",
          "Ein Auto fährt auf einer geraden Straße mit konstanter Geschwindigkeit; der Tacho zeigt {v} km/h an. Wie viele Meter legt es bei dieser Geschwindigkeit in {t} s zurück?")),
      },
      { // k2 açık denizde yüzücü: sürat (m/s)
        vars: { x: { values: [100, 200, 400, 600, 800, 1200] }, v: { values: [1, 1.2, 1.25, 1.5, 1.6, 2] }, t: "x / v" },
        where: DW("v", ["x * t", "x / (t + 60)", "v * 3.6", "x / (t * 60)"], ["abs(t - round(t)) < 0.000001", "t <= 1000"]),
        unit: "m/s", decimals: 2, answer: "v", distractors: ["x * t", "x / (t + 60)", "v * 3.6", "x / (t * 60)"],
        figure: (v, f) => { const s = f.svg(300, 140); s.add(f.wave(16, 70, 40, 3, 268), f.dot(40, 70, 5), f.dot(260, 70, 5), f.text(40, 52, FC(f, "şamandıra A", "buoy A", "Boje A"), { size: 11, halo: true }), f.text(260, 52, FC(f, "şamandıra B", "buoy B", "Boje B"), { size: 11, halo: true }), f.dimH(40, 260, 100, "x = " + v.x + " m", true), f.text(150, 24, "t = " + v.t + " s", { halo: true })); return s; },
        text: X((w) => w("Açık denizde, aralarında {x} m bulunan iki şamandıra arasında bir yüzücü sabit süratle yüzüyor ve A şamandırasından B şamandırasına {t} s'de ulaşıyor. Yüzücünün sürati kaç m/s'dir?",
          "In open water a swimmer swims at constant speed between two buoys {x} m apart, reaching buoy B from buoy A in {t} s. What is the swimmer's speed, in m/s?",
          "Im offenen Wasser schwimmt ein Schwimmer mit konstanter Geschwindigkeit zwischen zwei {x} m voneinander entfernten Bojen und erreicht Boje B von Boje A aus in {t} s. Wie groß ist seine Geschwindigkeit in m/s?")),
      },
      { // k3 tren: yol ve sürat verilmiş → süre (dk)
        vars: { x: { values: [60, 90, 120, 150, 180, 240, 300] }, v: { values: [60, 80, 90, 100, 120] }, tm: "60 * x / v" },
        where: DW("tm", ["x / v", "x / v * 100", "60 * v / x", "x * v / 60"], ["abs(tm - round(tm)) < 0.000001", "tm >= 20", "tm <= 300"]),
        unit: "dk", decimals: 0, answer: "tm", distractors: ["x / v", "x / v * 100", "60 * v / x", "x * v / 60"],
        figure: (v, f) => { const s = f.svg(330, 150); s.add(f.line(16, 98, 314, 98), f.nesne("wagon", 70, 64, 52, 34, ""), f.nesne("wagon", 128, 64, 52, 34, ""), f.nesne("wagon", 186, 64, 52, 34, ""), f.arrow(250, 80, 296, 80, "acc"), f.text(150, 40, "v = " + v.v + " km/h", { halo: true }), f.dimH(30, 300, 126, "x = " + v.x + " km", true)); return s; },
        text: X((w) => w("Bir yolcu treni, iki şehir arasındaki {x} km'lik düz hatta sabit {v} km/h süratle gidiyor. Tren bu yolu kaç dakikada alır?",
          "A passenger train travels the straight {x} km line between two cities at a constant {v} km/h. In how many minutes does it cover this distance?",
          "Ein Personenzug fährt auf der geraden {x} km langen Strecke zwischen zwei Städten mit konstant {v} km/h. In wie vielen Minuten legt er diese Strecke zurück?")),
      },
      { // k4 atletizm pisti: tur süresi → sürat (km/h)
        vars: { t: { values: [40, 50, 60, 80, 100, 120, 160] }, vk: "400 / t * 3.6" },
        where: DW("vk", ["400 / t", "400 * t / 3.6", "vk * 3.6", "vk / 60"], [ex("vk", 1), "vk >= 8", "vk <= 40"]),
        unit: "km/h", decimals: 1, answer: "vk", distractors: ["400 / t", "400 * t / 3.6", "vk * 3.6", "vk / 60"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.rect(60, 28, 180, 84, "ghost", 42), f.dot(150, 28, 4), f.text(150, 14, FC(f, "başlangıç", "start", "Start"), { size: 11, halo: true }), f.text(150, 62, "t = " + v.t + " s", { halo: true }), f.text(150, 86, FC(f, "1 tur = 400 m", "1 lap = 400 m", "1 Runde = 400 m"), { size: 12, cls: "mut", halo: true }), f.arrow(222, 40, 238, 62, "acc", 8)); return s; },
        text: X((w) => w("400 m'lik bir atletizm pistinde bir sporcu tam bir turu, sabit süratle {t} s'de koşuyor. Sporcunun sürati kaç km/h'tir?",
          "On a 400 m athletics track an athlete runs one complete lap at constant speed in {t} s. What is the athlete's speed, in km/h?",
          "Auf einer 400-m-Laufbahn läuft eine Sportlerin eine volle Runde mit konstanter Geschwindigkeit in {t} s. Wie groß ist ihre Geschwindigkeit in km/h?")),
      },
      { // k5 uçak: sürat (km/h) ve süre (dk) → yol (km)
        vars: { v: { values: [600, 720, 800, 900] }, t: { values: [30, 45, 60, 75, 90, 120] }, x: "v * t / 60" },
        where: DW("x", ["v * t", "v / t", "v * t / 3.6", "x / 60"], ["abs(x - round(x)) < 0.000001"]),
        unit: "km", decimals: 0, answer: "x", distractors: ["v * t", "v / t", "v * t / 3.6", "x / 60"],
        figure: (v, f) => { const s = f.svg(300, 140); s.add(f.dot(40, 96, 4), f.dot(260, 96, 4), f.text(40, 114, "A", { halo: true }), f.text(260, 114, "B", { halo: true }), f.path("M40,96 C100,40 200,40 260,96", "dash"), f.poly([[150, 52], [134, 58], [134, 46]], "obj"), f.text(150, 28, "v = " + v.v + " km/h", { halo: true }), f.text(150, 128, "t = " + v.t + " " + FC(f, "dk", "min", "min"), { halo: true })); return s; },
        text: X((w) => w("Bir uçak, A ve B şehirleri arasında {v} km/h'lik sabit yer sürati ile uçarak yolculuğu {t} dakikada tamamlıyor. İki şehir arasındaki uçuş yolu kaç km'dir?",
          "An aeroplane flies between cities A and B at a constant ground speed of {v} km/h and completes the trip in {t} minutes. How long, in km, is the flight path between the two cities?",
          "Ein Flugzeug fliegt zwischen den Städten A und B mit konstanter Bodengeschwindigkeit von {v} km/h und braucht für die Strecke {t} Minuten. Wie lang ist der Flugweg zwischen den beiden Städten in km?")),
      },
    ],
  });

  // ---------- Aile "hareket-konum-zaman" (kolay): konum–zaman grafiğinin eğimi = sürat ----------
  { // blok kapsamı
    const gr = (f, o) => { const s = f.svg(320, 190); s.add(f.graph({ x: 52, y: 26, w: 190, h: 124, xmax: o.xmax, ymax: o.ymax, xticks: o.xt, yticks: o.yt, xLabel: "t (s)", xLabelDx: 34, yLabel: "x (m)", pts: o.pts, fx: f.n, fy: f.n })); if (o.alt) s.add(f.text(160, 178, o.alt, { cls: "mut", halo: true })); return s; };
    QB.add({
      id: "fiz9-hareket-konum-zaman-grafik-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
      aile: "hareket-konum-zaman",
      unit: "m/s", decimals: 0,
      steps: X((w) => [
        w("Konum–zaman grafiğinde doğrunun eğimi hareketin süratini verir: v = Δx / Δt. Bekleme anlarında grafik yataydır (sürat 0); sürat her zaman pozitif büyüklüktür, yön eğimin işaretinden anlaşılır.",
          "On a position–time graph the slope of the line gives the speed: v = Δx / Δt. A horizontal segment means waiting (speed 0); speed is always a positive magnitude, the direction shows in the sign of the slope.",
          "Im Ort-Zeit-Diagramm gibt die Steigung der Geraden die Geschwindigkeit an: v = Δx / Δt. Ein waagerechter Abschnitt bedeutet Stillstand (Geschwindigkeit 0); der Betrag ist immer positiv, die Richtung zeigt das Vorzeichen der Steigung."),
        w("{if:kurgu == 1|v = Δx / Δt = {x1} / {t1} = {v} m/s.|{if:kurgu == 2|v = (x₁ − x₀) / t₁ = ({x1} − {x0}) / {t1} = {=x1-x0} / {t1} = {v} m/s.|{if:kurgu == 3|Konum {x0} m azalıyor: yer değiştirmenin büyüklüğü {x0} m, Δt = {t1} s; sürat = {x0} / {t1} = {v} m/s (konum azaldığı için hız yönü ters, büyüklüğü {v} m/s).|{if:kurgu == 4|İlk {t1} s'de grafik yatay (bekleme). Hareketli bölüm: Δt = {t2} − {t1} = {dt} s, Δx = {x2} − {x0} = {=x2-x0} m; v = {=x2-x0} / {dt} = {v} m/s.|Önce hız: v = ({x1} − {x0}) / {t1} = {v} m/s. Sonra x(T) = x₀ + v·T = {x0} + {v}·{T} = {xT} m.}}}}",
          "{if:kurgu == 1|v = Δx / Δt = {x1} / {t1} = {v} m/s.|{if:kurgu == 2|v = (x₁ − x₀) / t₁ = ({x1} − {x0}) / {t1} = {=x1-x0} / {t1} = {v} m/s.|{if:kurgu == 3|Δx = {x0} m in magnitude, Δt = {t1} s; speed = {x0} / {t1} = {v} m/s (the position decreases, so the velocity points the other way, its magnitude is {v} m/s).|{if:kurgu == 4|For the first {t1} s the graph is horizontal (waiting). Moving part: Δt = {t2} − {t1} = {dt} s, Δx = {x2} − {x0} = {=x2-x0} m; v = {=x2-x0} / {dt} = {v} m/s.|First the speed: v = ({x1} − {x0}) / {t1} = {v} m/s. Then x(T) = x₀ + v·T = {x0} + {v}·{T} = {xT} m.}}}}",
          "{if:kurgu == 1|v = Δx / Δt = {x1} / {t1} = {v} m/s.|{if:kurgu == 2|v = (x₁ − x₀) / t₁ = ({x1} − {x0}) / {t1} = {=x1-x0} / {t1} = {v} m/s.|{if:kurgu == 3|Δx hat den Betrag {x0} m, Δt = {t1} s; Geschwindigkeitsbetrag = {x0} / {t1} = {v} m/s (der Ort nimmt ab, die Geschwindigkeit zeigt also in die Gegenrichtung, ihr Betrag ist {v} m/s).|{if:kurgu == 4|In den ersten {t1} s ist der Graph waagerecht (Stillstand). Bewegter Teil: Δt = {t2} − {t1} = {dt} s, Δx = {x2} − {x0} = {=x2-x0} m; v = {=x2-x0} / {dt} = {v} m/s.|Zuerst die Geschwindigkeit: v = ({x1} − {x0}) / {t1} = {v} m/s. Dann x(T) = x₀ + v·T = {x0} + {v}·{T} = {xT} m.}}}}"),
        w("(Sık hatalar: eğim yerine x/t oranını başlangıç konumu sıfır değilken kullanmak; bekleme süresini hareket süresine katmak; eksenlerin birimini karıştırmak.)", "(Common mistakes: using x/t when the start position is not zero; including waiting time in the moving time; mixing up the axis units.)", "(Häufige Fehler: x/t verwenden, wenn der Startort nicht null ist; Wartezeit in die Bewegungszeit einrechnen; Achseneinheiten verwechseln.)"),
      ]),
      scenarios: [
        { // k1 orijinden başlayan doğru
          vars: { v: { values: [2, 3, 4, 5, 6, 8] }, t1: { values: [4, 5, 8, 10] }, x1: "v * t1" },
          where: DW("v", ["x1 * t1", "t1 / x1 * 10", "x1 + t1", "x1 - t1"], []),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["x1 * t1", "t1 / x1 * 10", "x1 + t1", "x1 - t1"],
          figure: (v, f) => gr(f, { xmax: v.t1 * 1.4, ymax: v.x1 * 1.4, xt: [v.t1], yt: [v.x1], pts: [[0, 0], [v.t1, v.x1]], alt: FC(f, "bisikletli, düz yol", "cyclist, straight road", "Radfahrer, gerade Straße") }),
          text: X((w) => w("Düz bir yolda giden bir bisikletlinin konum–zaman grafiği şekilde verilmiştir. Bisikletli başlangıç noktasından hareket ettiğine göre sürati kaç m/s'dir?",
            "The position–time graph of a cyclist on a straight road is shown. The cyclist starts from the origin. What is the cyclist's speed, in m/s?",
            "Das Ort-Zeit-Diagramm eines Radfahrers auf einer geraden Straße ist abgebildet. Der Radfahrer startet im Ursprung. Wie groß ist seine Geschwindigkeit in m/s?")),
        },
        { // k2 başlangıç konumu sıfırdan farklı
          vars: { x0: { values: [10, 20, 30] }, v: { values: [1, 2, 3, 4, 5, 6] }, t1: { values: [4, 5, 6, 8, 10] }, x1: "x0 + v * t1" },
          where: DW("v", ["x1 / t1", "x1 - x0", "(x1 + x0) / t1", "x0 / t1"], []),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["x1 / t1", "x1 - x0", "(x1 + x0) / t1", "x0 / t1"],
          figure: (v, f) => gr(f, { xmax: v.t1 * 1.4, ymax: v.x1 * 1.3, xt: [v.t1], yt: [v.x0, v.x1], pts: [[0, v.x0], [v.t1, v.x1]], alt: FC(f, "koşucu, park yolu", "runner, park path", "Läufer, Parkweg") }),
          text: X((w) => w("Bir park yolunda koşan kişinin konum–zaman grafiği şekilde verilmiştir. Kişi, ölçüm başladığında referans noktasından uzakta bulunuyordu. Kişinin sürati kaç m/s'dir?",
            "The position–time graph of a person jogging along a park path is shown. When the measurement started the person was already away from the reference point. What is the person's speed, in m/s?",
            "Das Ort-Zeit-Diagramm einer Person, die auf einem Parkweg joggt, ist abgebildet. Beim Start der Messung war die Person bereits vom Bezugspunkt entfernt. Wie groß ist ihre Geschwindigkeit in m/s?")),
        },
        { // k3 azalan konum: eve doğru yürüyüş, sürat büyüklüğü
          vars: { v: { values: [1, 2, 3, 4, 5, 6] }, t1: { values: [6, 8, 10, 12, 15] }, x0: "v * t1" },
          where: DW("v", ["x0 * t1", "t1 / x0 * 10", "x0 + t1", "x0 / 2"], ["x0 <= 75"]),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["x0 * t1", "t1 / x0 * 10", "x0 + t1", "x0 / 2"],
          figure: (v, f) => gr(f, { xmax: v.t1 * 1.3, ymax: v.x0 * 1.3, xt: [v.t1], yt: [v.x0], pts: [[0, v.x0], [v.t1, 0]], alt: FC(f, "eve doğru koşuş", "running towards home", "Lauf nach Hause") }),
          text: X((w) => w("Bir öğrenci, okul çıkışında evine doğru düz bir yolda sabit süratle koşuyor. Konumun evden uzaklık olarak ölçüldüğü konum–zaman grafiği şekildeki gibidir. Öğrencinin sürati kaç m/s'dir?",
            "A student runs straight home at constant speed after school. The position–time graph, with position measured as distance from home, is shown. What is the student's speed, in m/s?",
            "Ein Schüler rennt nach der Schule mit konstanter Geschwindigkeit geradeaus nach Hause. Das Ort-Zeit-Diagramm, bei dem der Ort als Entfernung von zu Hause gemessen wird, ist abgebildet. Wie groß ist die Geschwindigkeit des Schülers in m/s?")),
        },
        { // k4 önce bekleme, sonra hareket
          vars: { x0: { values: [10, 20, 30] }, t1: { values: [2, 4, 5] }, dt: { values: [4, 5, 6, 8] }, v: { values: [1, 2, 3, 4, 5, 6] }, t2: "t1 + dt", x2: "x0 + v * dt" },
          where: DW("v", ["(x2 - x0) / t2", "x2 / t2", "(x2 - x0) / t1", "x2 / dt"], []),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["(x2 - x0) / t2", "x2 / t2", "(x2 - x0) / t1", "x2 / dt"],
          figure: (v, f) => gr(f, { xmax: v.t2 * 1.3, ymax: v.x2 * 1.25, xt: [v.t1, v.t2], yt: [v.x0, v.x2], pts: [[0, v.x0], [v.t1, v.x0], [v.t2, v.x2]], alt: FC(f, "kurye: durak, sonra yola devam", "courier: stop, then moving on", "Kurier: Halt, dann Weiterfahrt") }),
          text: X((w) => w("Bir kuryenin düz bir caddedeki konum–zaman grafiği şekilde verilmiştir: kurye önce bir süre durmuş, sonra sabit süratle yoluna devam etmiştir. Hareket ettiği bölümdeki sürati kaç m/s'dir?",
            "The position–time graph of a courier on a straight avenue is shown: the courier first stopped for a while and then carried on at constant speed. What is the speed in the moving part, in m/s?",
            "Das Ort-Zeit-Diagramm eines Kuriers auf einer geraden Allee ist abgebildet: Der Kurier hielt zuerst eine Weile an und fuhr dann mit konstanter Geschwindigkeit weiter. Wie groß ist die Geschwindigkeit im bewegten Abschnitt in m/s?")),
        },
        { // k5 grafikten sürat, sonra ileri konum
          vars: { x0: { values: [10, 20, 30] }, v: { values: [2, 3, 4, 5, 6] }, t1: { values: [4, 5, 10] }, T: { values: [12, 15, 20, 25] }, x1: "x0 + v * t1", xT: "x0 + v * T" },
          where: DW("xT", ["v * T", "x1 + T", "x0 + T", "x1 * T / t1"], ["T > t1 + 2", "abs(x1 * T / t1 - round(x1 * T / t1)) < 0.000001"]),
          unit: "m", decimals: 0, answer: "xT", distractors: ["v * T", "x1 + T", "x0 + T", "x1 * T / t1"],
          figure: (v, f) => gr(f, { xmax: v.t1 * 1.5, ymax: v.x1 * 1.3, xt: [v.t1], yt: [v.x0, v.x1], pts: [[0, v.x0], [v.t1, v.x1]], alt: FC(f, "ölçüm yalnızca ilk saniyelerde yapılmış", "measured only during the first seconds", "nur in den ersten Sekunden gemessen") }),
          text: X((w) => w("Düz bir yolda sabit süratle giden bir aracın konumu yalnızca ilk {t1} s boyunca ölçülmüş ve konum–zaman grafiği şekildeki gibi çizilmiştir. Araç aynı süratle gitmeye devam ederse t = {T} s anında konumu kaç m olur?",
            "The position of a vehicle moving at constant speed on a straight road was measured only during the first {t1} s and the position–time graph is shown. If the vehicle keeps the same speed, what is its position, in m, at t = {T} s?",
            "Der Ort eines Fahrzeugs, das auf einer geraden Straße mit konstanter Geschwindigkeit fährt, wurde nur in den ersten {t1} s gemessen; das Ort-Zeit-Diagramm ist abgebildet. Behält das Fahrzeug die Geschwindigkeit bei, wie groß ist sein Ort in m zur Zeit t = {T} s?")),
        },
      ],
    });
  }

  // ---------- Aile "hareket-konum-tablo" (kolay): eşit zaman aralıklarında konum tablosu — sabit sürat ----------
  { // blok kapsamı
    const tab = (f, o) => { const s = f.svg(300, o.h || 98), ts = [0, 1, 2, 3].map((i) => i * o.dt), rows = [["t (s)"].concat(ts.map((t) => f.n(t)))].concat(o.rows.map((r) => [r.ad].concat(ts.map((t) => f.n(r.x0 + r.v * t)))));
      s.add(f.table(20, 18, [62, 54, 54, 54, 54].slice(0, 5), 28, rows)); if (o.alt) s.add(f.text(150, (o.h || 98) - 12, o.alt, { cls: "mut", halo: true })); return s; };
    QB.add({
      id: "fiz9-hareket-konum-tablo-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
      aile: "hareket-konum-tablo",
      unit: "m/s", decimals: 0,
      steps: X((w) => [
        w("Eşit zaman aralıklarında konum eşit miktarda değişiyorsa sürat sabittir: v = Δx / Δt (herhangi iki sütun alınabilir). Konum azalıyorsa hareket ters yöndedir; sürat büyüklüğü yine |Δx| / Δt'dir. Sonraki konum x = x₀ + v·t, ulaşma zamanı t = (x − x₀) / v.",
          "If the position changes by equal amounts in equal time intervals the speed is constant: v = Δx / Δt (any two columns will do). If the position decreases the motion is in the opposite direction; the speed is still the magnitude of Δx divided by Δt. Later position x = x₀ + v·t, time to reach a position t = (x − x₀) / v.",
          "Ändert sich der Ort in gleichen Zeitintervallen um gleiche Beträge, ist die Geschwindigkeit konstant: v = Δx / Δt (zwei beliebige Spalten genügen). Nimmt der Ort ab, verläuft die Bewegung in Gegenrichtung; der Betrag ist weiterhin Δx durch Δt. Späterer Ort x = x₀ + v·t, Zeit bis zum Erreichen eines Ortes t = (x − x₀) / v."),
        w("{if:kurgu == 1|Δx = {=x0+v*dt} − {x0} = {=v*dt} m, Δt = {dt} s; v = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 2|Her {dt} s'de konum {=v*dt} m azalıyor: sürat = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 3|Önce sürat: v = {=v*dt} / {dt} = {v} m/s. Sonra x({T}) = {x0} + {v} · {T} = {xT} m.|{if:kurgu == 4|Önce sürat: v = {=v*dt} / {dt} = {v} m/s. Hedefe kalan yol {X} − {x0} = {=X-x0} m; t = {=X-x0} / {v} = {t} s.|Hızlar: v_K = {=vK*dt} / {dt} = {vK} m/s, v_L = {=vL*dt} / {dt} = {vL} m/s; fark = {vL} − {vK} = {dv} m/s.}}}}",
          "{if:kurgu == 1|Δx = {=x0+v*dt} − {x0} = {=v*dt} m, Δt = {dt} s; v = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 2|The position decreases by {=v*dt} m every {dt} s: speed = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 3|First the speed: v = {=v*dt} / {dt} = {v} m/s. Then x({T}) = {x0} + {v} · {T} = {xT} m.|{if:kurgu == 4|First the speed: v = {=v*dt} / {dt} = {v} m/s. Distance still to go {X} − {x0} = {=X-x0} m; t = {=X-x0} / {v} = {t} s.|Speeds: v_K = {=vK*dt} / {dt} = {vK} m/s, v_L = {=vL*dt} / {dt} = {vL} m/s; difference = {vL} − {vK} = {dv} m/s.}}}}",
          "{if:kurgu == 1|Δx = {=x0+v*dt} − {x0} = {=v*dt} m, Δt = {dt} s; v = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 2|Der Ort nimmt alle {dt} s um {=v*dt} m ab: Geschwindigkeitsbetrag = {=v*dt} / {dt} = {v} m/s.|{if:kurgu == 3|Zuerst die Geschwindigkeit: v = {=v*dt} / {dt} = {v} m/s. Dann x({T}) = {x0} + {v} · {T} = {xT} m.|{if:kurgu == 4|Zuerst die Geschwindigkeit: v = {=v*dt} / {dt} = {v} m/s. Restweg {X} − {x0} = {=X-x0} m; t = {=X-x0} / {v} = {t} s.|Geschwindigkeiten: v_K = {=vK*dt} / {dt} = {vK} m/s, v_L = {=vL*dt} / {dt} = {vL} m/s; Unterschied = {vL} − {vK} = {dv} m/s.}}}}"),
        w("(Sık hatalar: son konumu son zamana bölmek (başlangıç konumu sıfır değilse yanlış); konumları toplamak; tablodaki aralığı 1 s sanmak.)", "(Common mistakes: dividing the last position by the last time (wrong unless the start is at zero); adding positions; assuming the interval is 1 s.)", "(Häufige Fehler: den letzten Ort durch die letzte Zeit teilen (falsch, wenn der Start nicht bei null liegt); Orte addieren; das Intervall für 1 s halten.)"),
      ]),
      scenarios: [
        { // k1 kaykaycı: konum artıyor, sürat
          vars: { x0: { values: [5, 10, 20] }, v: { values: [2, 3, 4, 5, 6, 8] }, dt: { values: [1, 2, 3] } },
          where: DW("v", ["(x0 + 3 * v * dt) / (3 * dt)", "v * dt", "3 * v * dt", "x0 + v"], []),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["(x0 + 3 * v * dt) / (3 * dt)", "v * dt", "3 * v * dt", "x0 + v"],
          figure: (v, f) => tab(f, { dt: v.dt, rows: [{ ad: "x (m)", x0: v.x0, v: v.v }], alt: FC(f, "kaykaycı, düz yol", "skateboarder, straight path", "Skateboarder, gerader Weg") }),
          text: X((w) => w("Düz bir yolda sabit süratle ilerleyen bir kaykaycının, eşit aralıklarla alınan konum ölçümleri tabloda verilmiştir. Kaykaycının sürati kaç m/s'dir?",
            "The position measurements of a skateboarder moving along a straight path at constant speed, taken at equal intervals, are given in the table. What is the skateboarder's speed, in m/s?",
            "Die in gleichen Abständen gemessenen Orte eines Skateboarders, der mit konstanter Geschwindigkeit auf einem geraden Weg fährt, stehen in der Tabelle. Wie groß ist seine Geschwindigkeit in m/s?")),
        },
        { // k2 azalan konum: kamyon geri geri
          vars: { x0: { values: [40, 60, 80, 100] }, v: { values: [2, 3, 4, 5, 6, 8] }, dt: { values: [2, 3, 4] }, xs: "x0 - 3 * v * dt" },
          where: DW("v", ["x0 / (3 * dt)", "xs / (3 * dt)", "v * dt", "3 * v * dt"], ["xs >= 1"]),
          unit: "m/s", decimals: 0, answer: "v", distractors: ["x0 / (3 * dt)", "xs / (3 * dt)", "v * dt", "3 * v * dt"],
          figure: (v, f) => tab(f, { dt: v.dt, rows: [{ ad: "x (m)", x0: v.x0, v: -v.v }], alt: FC(f, "kamyon, kilometre taşına göre konum", "lorry, position measured from a marker", "Lkw, Ort gemessen von einer Markierung") }),
          text: X((w) => w("Düz bir yolda bir sabitleme noktasından ölçülen bir kamyonun konumu, eşit zaman aralıklarında tabloda verilmiştir. Kamyonun konumu azalmaktadır. Kamyonun sürati kaç m/s'dir?",
            "The position of a lorry on a straight road, measured from a fixed point at equal time intervals, is given in the table. The position is decreasing. What is the lorry's speed, in m/s?",
            "Der von einem festen Punkt gemessene Ort eines Lkw auf einer geraden Straße steht in gleichen Zeitabständen in der Tabelle. Der Ort nimmt ab. Wie groß ist die Geschwindigkeit des Lkw in m/s?")),
        },
        { // k3 koşucu: tablodan sürat, sonra ileri zaman
          vars: { x0: { values: [10, 20, 30] }, v: { values: [2, 3, 4, 5, 6] }, dt: { values: [2, 3, 4] }, T: { values: [12, 15, 20, 24] }, xT: "x0 + v * T", xl: "x0 + 3 * v * dt" },
          where: DW("xT", ["v * T", "xl + T", "xl * T / (3 * dt)", "x0 + T"], ["T > 3 * dt + 2", "abs(xl * T / (3 * dt) - round(xl * T / (3 * dt))) < 0.000001"]),
          unit: "m", decimals: 0, answer: "xT", distractors: ["v * T", "xl + T", "xl * T / (3 * dt)", "x0 + T"],
          figure: (v, f) => tab(f, { dt: v.dt, rows: [{ ad: "x (m)", x0: v.x0, v: v.v }], alt: FC(f, "koşucu, ilk ölçümler", "runner, first measurements", "Läufer, erste Messungen") }),
          text: X((w) => w("Bir koşucu düz bir pistte sabit süratle koşuyor; ilk saniyelerdeki konum ölçümleri tabloda verilmiştir. Koşucu aynı süratle koşmaya devam ederse t = {T} s anında konumu kaç m olur?",
            "A runner runs along a straight track at constant speed; the position measurements of the first seconds are in the table. If the runner keeps the same speed, what is the position, in m, at t = {T} s?",
            "Ein Läufer läuft mit konstanter Geschwindigkeit auf einer geraden Bahn; die Ortsmessungen der ersten Sekunden stehen in der Tabelle. Behält er die Geschwindigkeit bei, wie groß ist sein Ort in m zur Zeit t = {T} s?")),
        },
        { // k4 bisikletli: hedefe varış zamanı
          vars: { x0: { values: [10, 20, 30] }, v: { values: [2, 3, 4, 5, 6] }, dt: { values: [2, 3, 4] }, Tn: { values: [10, 12, 15, 20, 25, 30] }, X: "x0 + v * Tn", t: "Tn" },
          where: DW("t", ["X / v", "(X - x0) * v", "X - x0", "(X + x0) / v"], ["Tn > 3 * dt"]),
          unit: "s", decimals: 0, answer: "t", distractors: ["X / v", "(X - x0) * v", "X - x0", "(X + x0) / v"],
          figure: (v, f) => tab(f, { dt: v.dt, rows: [{ ad: "x (m)", x0: v.x0, v: v.v }], alt: "x = " + v.X + " m ?" }),
          text: X((w) => w("Düz bir bisiklet yolunda sabit süratle giden bir bisikletlinin konum ölçümleri tabloda verilmiştir. Bisikletli, referans noktasından {X} m uzaktaki tabelaya kaç saniye sonra ulaşır? (Zaman, tablodaki t = 0 anından itibaren ölçülür.)",
            "The position measurements of a cyclist riding along a straight cycle path at constant speed are in the table. How many seconds after t = 0 in the table does the cyclist reach the sign {X} m from the reference point?",
            "Die Ortsmessungen eines Radfahrers, der mit konstanter Geschwindigkeit auf einem geraden Radweg fährt, stehen in der Tabelle. Wie viele Sekunden nach t = 0 der Tabelle erreicht der Radfahrer das {X} m vom Bezugspunkt entfernte Schild?")),
        },
        { // k5 iki araç: sürat farkı
          vars: { xK0: { values: [0, 10, 20] }, xL0: { values: [5, 15, 30] }, vK: { values: [2, 3, 4, 5] }, dv: { values: [1, 2, 3, 4, 5, 6] }, dt: { values: [1, 2, 3] }, vL: "vK + dv" },
          where: DW("dv", ["vL + vK", "vL * dt", "xL0 - xK0", "vL / vK"], []),
          unit: "m/s", decimals: 0, answer: "dv", distractors: ["vL + vK", "vL * dt", "xL0 - xK0", "vL / vK"],
          figure: (v, f) => tab(f, { dt: v.dt, h: 128, rows: [{ ad: "K, x (m)", x0: v.xK0, v: v.vK }, { ad: "L, x (m)", x0: v.xL0, v: v.vL }], alt: FC(f, "iki araç, aynı yolda", "two vehicles on the same road", "zwei Fahrzeuge auf derselben Straße") }),
          text: X((w) => w("Aynı düz yolda, sabit süratlerle giden K ve L araçlarının eşit zaman aralıklarında ölçülen konumları tabloda verilmiştir. L aracı K'dan kaç m/s daha süratlidir?",
            "The positions of vehicles K and L, travelling on the same straight road at constant speeds and measured at equal time intervals, are in the table. By how many m/s is L faster than K?",
            "Die in gleichen Zeitabständen gemessenen Orte der Fahrzeuge K und L, die auf derselben geraden Straße mit konstanten Geschwindigkeiten fahren, stehen in der Tabelle. Um wie viele m/s ist L schneller als K?")),
        },
      ],
    });
  }


  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
