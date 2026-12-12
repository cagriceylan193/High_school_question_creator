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
        vars: { I: { values: [100, 200, 300, 400, 500] }, r: { values: [0.5, 1, 2, 4] }, B: "0.2 * I / r" },
        where: ex("B"), unit: "m", decimals: 1,
        answer: "r", distractors: ["2 * pi * r", "r / (2 * pi)", "2 * r", "r / 2"],
        figure: (v, f) => { const s = f.svg(300, 160); const y0 = 50, yk = y0 + 16 + 20 * v.r; s.add(f.ground(30, 270, y0), f.dot(150, y0, 4), f.text(166, y0 - 12, "P", { halo: true }), f.dikTel(150, yk, true), f.text(176, yk, "I = " + v.I + " A", { a: "start", halo: true }), f.dashed(150, y0 + 4, 150, yk - 11), f.dimV(110, y0, yk, "r = ?", true), f.text(150, 24, "B = " + f.n(v.B) + " μT", { halo: true })); return s; },
        text: X((w) => w("Bir kentte yer altından geçen uzun ve düz bir elektrik kablosundan I = {I} A akım geçmektedir. Kablonun hemen üstündeki yer yüzeyi noktasında akımın manyetik alanı B = {B} μT ölçülüyor. Kablo yüzeyin kaç m altından geçmektedir? (μ₀ = 4π·10⁻⁷ T·m/A; yalnız bu kablo dikkate alınacak.)",
          "A long straight underground power cable carries I = {I} A. At the ground-surface point right above it, the magnetic field of the current is measured as B = {B} μT. How many metres below the surface does the cable run? (μ₀ = 4π·10⁻⁷ T·m/A; only this cable is considered.)",
          "Ein langes gerades Erdkabel führt I = {I} A. Am Punkt der Erdoberfläche direkt darüber wird das Magnetfeld des Stroms zu B = {B} μT gemessen. Wie viele Meter unter der Oberfläche verläuft das Kabel? (μ₀ = 4π·10⁻⁷ T·m/A; nur dieses Kabel wird berücksichtigt.)")),
      },
      { // k3 duvardaki kablo + pusula: B ölçüldü → uzaklık (cm)
        vars: { I: { values: [10, 16, 20, 25, 32] }, r: { values: [10, 20, 25, 40, 50] }, B: "20 * I / r" },
        where: ex("B"), unit: "cm", decimals: 0,
        answer: "r", distractors: ["2 * pi * r", "r / (2 * pi)", "r / 100", "100 * r"],
        figure: (v, f) => { const s = f.svg(300, 160); s.add(f.duvar(70, 10, 120, -1), f.akimTeli(100, 15, 100, 120, { et: "", off: -14 }), f.text(110, 32, "I = " + v.I + " A", { a: "start", halo: true }), f.pusula(210, 68, 12), f.text(210, 46, "P", { halo: true }), f.dashed(100, 68, 198, 68), f.dimH(100, 210, 140, "r = ?", true), f.text(236, 92, "B = " + f.n(v.B) + " μT", { a: "start", halo: true })); return s; },
        text: X((w) => w("Bir duvarın içinden düşey olarak geçen uzun bir kablodan I = {I} A akım geçiyor. Kabloya yatayda bir uzaklıktaki P noktasına konan algılayıcı, yalnız kablonun alanı olarak B = {B} μT ölçüyor. P noktası kablodan kaç cm uzaktadır? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "A long cable runs vertically inside a wall and carries I = {I} A. A sensor placed at a point P, some horizontal distance from the cable, measures B = {B} μT due to the cable alone. How many cm from the cable is P? (μ₀ = 4π·10⁻⁷ T·m/A)",
          "Ein langes Kabel verläuft senkrecht in einer Wand und führt I = {I} A. Ein Sensor in einem Punkt P, waagerecht in einigem Abstand vom Kabel, misst allein durch das Kabel B = {B} μT. Wie viele cm ist P vom Kabel entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
      },
      { // k4 akım sensörü, mm: B → I
        vars: { I: { values: [5, 10, 15, 20, 25] }, r: { values: [2, 4, 5, 8, 10] }, B: "200 * I / r" },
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


  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
