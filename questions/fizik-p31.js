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


  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
