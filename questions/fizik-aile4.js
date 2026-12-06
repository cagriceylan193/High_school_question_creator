// FİZİK · aile-4 (14 Ara 2026 öncesi, 6 Ara): 10. sınıf manyetizma + 9. sınıf kuvvet — aileler: manyetizma-duz-tel, manyetizma-bobin,
// manyetizma-tel-kuvvet, kuvvet-vagon, kuvvet-iki-evre. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle
// (tools/solvers-aile4.js) yeniden hesaplar. Tüm metin, şekil ve sayılar bu proje için özgündür.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ex = (n, d = 2) => `abs(${Math.pow(10, d)} * ${n} - round(${Math.pow(10, d)} * ${n})) < 0.000001`;

  // ---------- Aile "manyetizma-duz-tel" (kolay): uzun düz telin alanı B = μ₀I / 2πr ----------
  { // blok kapsamı
    const zem = (f, s, y) => s.add(f.ground(20, 280, y));
    QB.add({
      id: "fiz10-manyetizma-duz-tel-alan-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "manyetizma-duz-tel",
      unit: "μT", decimals: 2,
      steps: X((w) => [
        w("Uzaklığı metreye çevir: r = {rm} m.", "Convert the distance to metres: r = {rm} m.", "Abstand in Meter umrechnen: r = {rm} m."),
        w("Uzun düz telin alanı B = μ₀·I / (2π·r) = 2·10⁻⁷ · {IA} / {rm} = {=2e-7*IA/rm*1e6:2}·10⁻⁶ T.", "For a long straight wire B = μ₀·I / (2π·r) = 2·10⁻⁷ · {IA} / {rm} = {=2e-7*IA/rm*1e6:2}·10⁻⁶ T.", "Für einen langen geraden Draht gilt B = μ₀·I / (2π·r) = 2·10⁻⁷ · {IA} / {rm} = {=2e-7*IA/rm*1e6:2}·10⁻⁶ T."),
        w("B = {B:2} μT. (Sık hatalar: 2π'yi unutmak; cm veya mm'yi metreye çevirmemek.)", "B = {B:2} μT. (Common mistakes: forgetting 2π; not converting cm or mm to metres.)", "B = {B:2} μT. (Häufige Fehler: 2π vergessen; cm oder mm nicht in Meter umrechnen.)"),
      ]),
      scenarios: [
        { // k1 havai hat, tel altındaki zemin noktası
          vars: { I: { values: [200, 300, 400, 500, 600] }, r: { values: [8, 10, 20, 25] }, rm: "r", IA: "I", B: "0.2 * I / rm" },
          where: ex("B"),
          answer: "B", distractors: ["2 * pi * B", "pi * B", "2 * B", "B / 2"],
          figure: (v, f) => { const s = f.svg(300, 150); s.add(f.akimTeli(30, 24, 270, 24, { et: "I = " + v.I + " A" }), f.ground(40, 260, 130), f.dot(210, 130, 4), f.text(226, 120, "P", { halo: true }), f.dimV(210, 24, 130, "h = " + v.r + " m", false)); return s; },
          text: X((w) => w("Bir havai enerji hattının uzun ve düz bir iletkeninden I = {I} A akım geçmektedir. İletkenin tam altında, ondan h = {r} m aşağıdaki yer noktası P'de bu akımın oluşturduğu manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A; yalnız bu iletkenin alanı dikkate alınacak.)",
            "A long straight conductor of an overhead power line carries I = {I} A. What is the magnitude, in μT, of the magnetic field this current produces at the ground point P directly below the conductor, h = {r} m away? (μ₀ = 4π·10⁻⁷ T·m/A; consider only this conductor.)",
            "Ein langer gerader Leiter einer Freileitung führt I = {I} A. Wie groß ist in μT das Magnetfeld dieses Stroms am Bodenpunkt P genau unter dem Leiter, h = {r} m entfernt? (μ₀ = 4π·10⁻⁷ T·m/A; nur dieser Leiter wird berücksichtigt.)")),
        },
        { // k2 laboratuvar: sayfaya dik uzun iletken, cm
          vars: { I: { values: [2, 3, 4, 5, 6, 8, 10] }, r: { values: [2, 4, 5, 8, 10] }, rm: "r / 100", IA: "I", B: "20 * I / r" },
          where: ex("B"),
          answer: "B", distractors: ["2 * pi * B", "pi * B", "B / 100", "100 * B"],
          figure: (v, f) => { const s = f.svg(300, 130); s.add(f.dikTel(90, 60, true), f.text(90, 36, "I = " + v.I + " A", { halo: true }), f.dashed(102, 60, 206, 60), f.dot(210, 60, 4), f.text(224, 52, "P", { halo: true }), f.dimH(90, 210, 100, "r = " + v.r + " cm", true)); return s; },
          text: X((w) => w("Bir fizik laboratuvarında kâğıt düzlemine dik duran uzun bir bakır çubuktan sayfadan dışarı doğru I = {I} A akım geçiyor. Çubuğun ekseninden r = {r} cm uzaktaki P noktasında manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a physics lab a long copper rod perpendicular to the page carries I = {I} A out of the page. What is the magnitude, in μT, of the magnetic field at the point P, r = {r} cm from the axis of the rod? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einem Physiklabor führt ein langer Kupferstab senkrecht zur Blattebene I = {I} A aus der Ebene heraus. Wie groß ist in μT das Magnetfeld im Punkt P, r = {r} cm von der Stabachse entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k3 duvardaki kablo ve pusula, cm
          vars: { I: { values: [10, 16, 20, 25, 32] }, r: { values: [10, 20, 25, 40, 50] }, rm: "r / 100", IA: "I", B: "20 * I / r" },
          where: ex("B"),
          answer: "B", distractors: ["2 * pi * B", "pi * B", "B / 100", "2 * B"],
          figure: (v, f) => { const s = f.svg(300, 160); s.add(f.duvar(70, 10, 120, -1), f.akimTeli(100, 15, 100, 120, { et: "", off: -14 }), f.text(110, 32, "I = " + v.I + " A", { a: "start", halo: true }), f.pusula(210, 68, 12), f.text(210, 46, "P", { halo: true }), f.dashed(100, 68, 198, 68), f.dimH(100, 210, 140, "r = " + v.r + " cm", true)); return s; },
          text: X((w) => w("Bir binada duvar içinden düşey olarak geçen uzun bir elektrik kablosunda, ocağın çalıştığı sırada I = {I} A akım vardır. Kablodan yatayda r = {r} cm uzağa, P noktasına küçük bir pusula konuyor. Kablonun P'de oluşturduğu manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long electric cable runs vertically inside a wall and carries I = {I} A while the cooker is on. A small compass is placed at the point P, a horizontal distance r = {r} cm from the cable. What is the magnitude, in μT, of the magnetic field the cable produces at P? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Wand verläuft senkrecht ein langes Stromkabel, das bei eingeschaltetem Herd I = {I} A führt. Ein kleiner Kompass steht im Punkt P, waagerecht r = {r} cm vom Kabel entfernt. Wie groß ist in μT das Magnetfeld des Kabels in P? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k4 akım sensörü, mm
          vars: { I: { values: [5, 10, 15, 20] }, r: { values: [2, 4, 5, 8, 10] }, rm: "r / 1000", IA: "I", B: "200 * I / r" },
          where: ex("B"),
          answer: "B", distractors: ["2 * pi * B", "pi * B", "B / 1000", "B / 2"],
          figure: (v, f) => { const s = f.svg(300, 130); s.add(f.akimTeli(30, 30, 270, 30, { et: "I = " + v.I + " A", off: -14 }), f.box(132, 80, 36, 20, "S"), f.dimV(190, 30, 80, "r = " + v.r + " mm", false), f.dashed(150, 30, 150, 80)); return s; },
          text: X((w) => w("Bir akım ölçüm devresinde, uzun ve düz bir iletkenin I = {I} A'lik akımı iletkenden r = {r} mm uzaktaki S manyetik alan algılayıcısı tarafından ölçülüyor. Algılayıcının bulunduğu yerde akımın oluşturduğu manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a current-measuring circuit the magnetic-field sensor S sits r = {r} mm from a long straight conductor carrying I = {I} A. What is the magnetic field of the current, in μT, at the sensor? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Strommessschaltung sitzt der Magnetfeldsensor S r = {r} mm von einem langen geraden Leiter mit I = {I} A entfernt. Wie groß ist in μT das Magnetfeld des Stroms am Sensor? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k5 yıldırım, yerden uzak nokta, m
          vars: { I: { values: [10, 20, 30, 40] }, r: { values: [50, 100, 200, 250] }, rm: "r", IA: "1000 * I", B: "200 * I / r" },
          where: ex("B"),
          unit: "μT",
          answer: "B", distractors: ["2 * pi * B", "pi * B", "B / 1000", "2 * B"],
          figure: (v, f) => { const s = f.svg(300, 175); s.add(f.bulut(150, 30), f.akimTeli(150, 50, 150, 150, { et: "", off: -14 }), f.text(128, 80, "I = " + v.I + " kA", { a: "end", halo: true }), f.ground(60, 270, 150), f.dot(250, 110, 4), f.text(262, 102, "P", { halo: true }), f.dashed(150, 110, 244, 110), f.dimH(150, 250, 130, "r = " + v.r + " m", true)); return s; },
          text: X((w) => w("Bir yıldırımın dikey, uzun ve düz kabul edilen kanalından I = {I} kA akım geçiyor. Kanaldan yatayda r = {r} m uzaktaki P noktasında akımın oluşturduğu manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A lightning channel, taken as vertical, long and straight, carries I = {I} kA. What is the magnitude, in μT, of the magnetic field of this current at the point P, a horizontal distance r = {r} m from the channel? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein Blitzkanal, als senkrecht, lang und gerade angenommen, führt I = {I} kA. Wie groß ist in μT das Magnetfeld dieses Stroms im Punkt P, waagerecht r = {r} m vom Kanal entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-duz-tel" (zor): telin alanı + Dünya'nın yatay alanı, vektörel toplam ----------
  { // blok kapsamı
    const tri = { t: { values: [1, 2, 3, 4, 5, 6] }, BE: "pick(t, 15, 24, 20, 24, 30, 21)", Bt: "pick(t, 20, 7, 15, 32, 40, 20)", Bn: "pick(t, 25, 25, 25, 40, 50, 29)", r: { values: [2, 4, 5, 10, 20] }, I: "Bt * r / 20" };
    const triW = ["abs(I - round(I)) < 0.000001", "I >= 1", "I <= 30"];
    const kuzey = (f, s, x, y) => s.add(f.arrow(x, y + 30, x, y, "ln", 8), f.text(x, y - 9, "K", { cls: "b" }));
    const yan = (f, s) => s.add(f.text(18, 14, "← K", { a: "start", cls: "b" }), f.text(282, 14, "G →", { a: "end", cls: "b" }));
    QB.add({
      id: "fiz10-manyetizma-duz-tel-dunya-alani-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-duz-tel",
      unit: "μT", decimals: 0,
      steps: X((w) => [
        w("Telin pusula yerindeki alanı: B<sub>tel</sub> = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r/100:2} = {Bt} μT.", "Field of the wire at the compass: B<sub>wire</sub> = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r/100:2} = {Bt} μT.", "Feld des Drahtes am Kompass: B<sub>Draht</sub> = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r/100:2} = {Bt} μT."),
        w("{if:kurgu == 3|Sağ el kuralına göre telin alanı kuzeye doğrudur, B<sub>E</sub> ile aynı yönlüdür: B = B<sub>E</sub> + B<sub>tel</sub> = {BE} + {Bt} = {ans} μT.|{if:kurgu == 4|Sağ el kuralına göre telin alanı güneye doğrudur, B<sub>E</sub>'ye zıttır: B = B<sub>E</sub> − B<sub>tel</sub> = {BE} − {Bt} = {ans} μT.|Telin alanı yataydır ve B<sub>E</sub>'ye (kuzey) diktir: B = √(B<sub>E</sub>² + B<sub>tel</sub>²) = √({BE}² + {Bt}²) = {ans} μT.}}",
          "{if:kurgu == 3|By the right-hand rule the wire's field points north, the same way as B<sub>E</sub>: B = B<sub>E</sub> + B<sub>wire</sub> = {BE} + {Bt} = {ans} μT.|{if:kurgu == 4|By the right-hand rule the wire's field points south, opposite to B<sub>E</sub>: B = B<sub>E</sub> − B<sub>wire</sub> = {BE} − {Bt} = {ans} μT.|The wire's field is horizontal and perpendicular to B<sub>E</sub> (north): B = √(B<sub>E</sub>² + B<sub>wire</sub>²) = √({BE}² + {Bt}²) = {ans} μT.}}",
          "{if:kurgu == 3|Nach der Rechte-Hand-Regel zeigt das Drahtfeld nach Norden, gleichsinnig mit B<sub>E</sub>: B = B<sub>E</sub> + B<sub>Draht</sub> = {BE} + {Bt} = {ans} μT.|{if:kurgu == 4|Nach der Rechte-Hand-Regel zeigt das Drahtfeld nach Süden, entgegengesetzt zu B<sub>E</sub>: B = B<sub>E</sub> − B<sub>Draht</sub> = {BE} − {Bt} = {ans} μT.|Das Drahtfeld ist waagerecht und senkrecht zu B<sub>E</sub> (Nord): B = √(B<sub>E</sub>² + B<sub>Draht</sub>²) = √({BE}² + {Bt}²) = {ans} μT.}}"),
      ]),
      scenarios: [
        { // k1 Oersted: kuzey–güney tel, pusula telin üstünde (üstten görünüş); alanlar dik
          vars: { ...tri, ans: "sqrt(BE * BE + Bt * Bt)" },
          where: triW,
          answer: "ans", distractors: ["BE + Bt", "abs(BE - Bt)", "Bt", "BE"],
          figure: (v, f) => { const s = f.svg(300, 165); s.add(f.akimTeli(150, 140, 150, 20, { et: "", off: -14 }), f.text(165, 30, "I = " + v.I + " A", { a: "start", halo: true }), f.pusula(150, 85, 16, { aci: Math.atan2(v.BE, v.Bt) * 180 / Math.PI }), f.text(165, 112, "r = " + v.r + " cm", { a: "start", cls: "mut", halo: true })); kuzey(f, s, 40, 70); s.add(f.text(40, 118, "B_E = " + v.BE + " μT", { cls: "mut", halo: true })); return s; },
          text: X((w) => w("Oersted deneyinin bir benzerinde, kuzey–güney doğrultusunda gerilmiş yatay bir telin tam üstünde, telden r = {r} cm yukarıda küçük bir pusula bulunuyor (şekil yukarıdan görünüşü verir). Telden I = {I} A akım geçerken pusulanın bulunduğu yerde Dünya'nın manyetik alanının yatay bileşeni B<sub>E</sub> = {BE} μT'dır. Yalnızca telin ve Dünya'nın alanları dikkate alınırsa pusula yerindeki bileşke yatay manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a version of Oersted's experiment a small compass lies r = {r} cm directly above a horizontal wire stretched north–south (the figure is a top view). While the wire carries I = {I} A, the horizontal component of Earth's magnetic field at the compass is B<sub>E</sub> = {BE} μT. Considering only the wire's field and Earth's field, what is the resultant horizontal magnetic field at the compass, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Variante des Oersted-Versuchs liegt ein kleiner Kompass r = {r} cm genau über einem waagerechten, in Nord–Süd-Richtung gespannten Draht (die Abbildung zeigt die Draufsicht). Während der Draht I = {I} A führt, beträgt die Horizontalkomponente des Erdfeldes am Kompass B<sub>E</sub> = {BE} μT. Wie groß ist in μT das resultierende horizontale Magnetfeld am Kompass, wenn nur das Drahtfeld und das Erdfeld berücksichtigt werden? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k2 telefon manyetometresi, dikey şarj kablosunun güneyinde (üstten görünüş)
          vars: { ...tri, ans: "sqrt(BE * BE + Bt * Bt)" },
          where: triW,
          answer: "ans", distractors: ["BE + Bt", "abs(BE - Bt)", "Bt", "BE"],
          figure: (v, f) => { const s = f.svg(300, 165); s.add(f.dikTel(150, 40, true), f.text(172, 30, "I = " + v.I + " A", { a: "start", halo: true }), f.box(135, 112, 30, 22, "M"), f.dimV(200, 40, 112, "r = " + v.r + " cm", false), f.dashed(150, 52, 150, 112)); kuzey(f, s, 40, 70); s.add(f.text(40, 118, "B_E = " + v.BE + " μT", { cls: "mut", halo: true })); return s; },
          text: X((w) => w("Bir öğrenci, akıllı telefonunun manyetometresini (M) dikey duran bir şarj kablosunun tam güneyine, kablodan r = {r} cm uzağa yerleştiriyor (şekil yukarıdan görünüşü verir). Kablodaki tek iletkenden yukarı doğru I = {I} A akım geçerken ortamda Dünya'nın manyetik alanının yatay bileşeni B<sub>E</sub> = {BE} μT'dır ve kuzeyi gösterir. Yalnızca bu iki alan dikkate alınırsa manyetometrenin ölçeceği yatay bileşke alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A student puts the magnetometer (M) of a smartphone r = {r} cm due south of a vertical charging cable (the figure is a top view). The single conductor of the cable carries I = {I} A upwards, and the horizontal component of Earth's field is B<sub>E</sub> = {BE} μT pointing north. Considering only these two fields, what horizontal resultant field, in μT, will the magnetometer read? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine Schülerin stellt den Magnetometer (M) eines Smartphones r = {r} cm genau südlich eines senkrecht stehenden Ladekabels auf (die Abbildung zeigt die Draufsicht). Der einzelne Leiter des Kabels führt I = {I} A nach oben, und die Horizontalkomponente des Erdfeldes beträgt B<sub>E</sub> = {BE} μT nach Norden. Welches horizontale resultierende Feld in μT misst der Magnetometer, wenn nur diese beiden Felder berücksichtigt werden? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k3 doğu–batı tel, pusula üstte (batıdan görünüş), alanlar aynı yönlü
          vars: { BE: { values: [20, 24, 25, 30] }, I: { values: [2, 3, 4, 5, 6, 8] }, r: { values: [2, 4, 5, 10] }, Bt: "20 * I / r", ans: "BE + Bt" },
          answer: "ans", distractors: ["abs(BE - Bt)", "sqrt(BE * BE + Bt * Bt)", "Bt", "BE"],
          figure: (v, f) => { const s = f.svg(300, 160); yan(f, s); s.add(f.dikTel(150, 118, true), f.text(176, 126, "I = " + v.I + " A", { a: "start", halo: true }), f.dot(150, 48, 4), f.text(166, 48, "P", { a: "start", halo: true }), f.dimV(120, 48, 118, "r = " + v.r + " cm", true), f.text(150, 148, "B_E = " + v.BE + " μT (K)", { cls: "mut", halo: true })); return s; },
          text: X((w) => w("Doğu–batı doğrultusunda gerilmiş yatay bir telden I = {I} A akım doğudan batıya doğru geçiyor. Telin tam üstünde, ondan r = {r} cm yukarıdaki P noktasına küçük bir pusula konulmuştur. Şekil, tele batı yönünden bakıldığındaki görünüşü verir (tel kâğıt düzlemine diktir, sol taraf kuzeydir). P'de Dünya'nın manyetik alanının yatay bileşeni B<sub>E</sub> = {BE} μT'dır ve kuzeyi gösterir. Yalnızca telin ve Dünya'nın alanları dikkate alınırsa P'deki bileşke manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A horizontal wire stretched east–west carries I = {I} A from east to west. A small compass is placed at the point P directly above the wire, r = {r} cm from it. The figure shows the view from the west (the wire is perpendicular to the page; the left side is north). At P the horizontal component of Earth's field is B<sub>E</sub> = {BE} μT pointing north. Considering only the wire's field and Earth's field, what is the resultant magnetic field at P, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Ein in Ost–West-Richtung gespannter waagerechter Draht führt I = {I} A von Ost nach West. Ein kleiner Kompass steht im Punkt P genau über dem Draht, r = {r} cm von ihm entfernt. Die Abbildung zeigt die Ansicht von Westen (der Draht steht senkrecht zur Blattebene; links ist Norden). In P beträgt die Horizontalkomponente des Erdfeldes B<sub>E</sub> = {BE} μT nach Norden. Wie groß ist in μT das resultierende Magnetfeld in P, wenn nur das Drahtfeld und das Erdfeld berücksichtigt werden? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k4 aynı düzenek, akım ters (batıdan doğuya): alanlar zıt yönlü
          vars: { BE: { values: [20, 24, 25, 30] }, I: { values: [1, 2, 3, 4, 5, 6] }, r: { values: [2, 4, 5, 10] }, Bt: "20 * I / r", ans: "abs(BE - Bt)" },
          where: ["Bt < BE", "ans >= 2"],
          answer: "ans", distractors: ["BE + Bt", "sqrt(BE * BE - Bt * Bt)", "Bt", "BE"],
          figure: (v, f) => { const s = f.svg(300, 160); yan(f, s); s.add(f.dikTel(150, 118, false), f.text(176, 126, "I = " + v.I + " A", { a: "start", halo: true }), f.dot(150, 48, 4), f.text(166, 48, "P", { a: "start", halo: true }), f.dimV(120, 48, 118, "r = " + v.r + " cm", true), f.text(150, 148, "B_E = " + v.BE + " μT (K)", { cls: "mut", halo: true })); return s; },
          text: X((w) => w("Bir fizik laboratuvarında doğu–batı doğrultusunda gerilmiş yatay bir iletken telden I = {I} A akım batıdan doğuya doğru geçiyor. Telin tam üstünde, r = {r} cm yukarıdaki P noktasında Dünya'nın manyetik alanının yatay bileşeni B<sub>E</sub> = {BE} μT'dır ve kuzeyi gösterir. Şekil tele batı yönünden bakıldığındaki görünüşü verir (tel kâğıt düzlemine diktir, sol taraf kuzeydir). Yalnızca telin ve Dünya'nın alanları dikkate alınırsa P'deki bileşke manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a physics lab a horizontal conducting wire stretched east–west carries I = {I} A from west to east. At the point P directly above the wire, r = {r} cm away, the horizontal component of Earth's field is B<sub>E</sub> = {BE} μT pointing north. The figure shows the view from the west (the wire is perpendicular to the page; the left side is north). Considering only the wire's field and Earth's field, what is the magnitude of the resultant magnetic field at P, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einem Physiklabor führt ein in Ost–West-Richtung gespannter waagerechter Leiter I = {I} A von West nach Ost. Im Punkt P genau über dem Draht, r = {r} cm entfernt, beträgt die Horizontalkomponente des Erdfeldes B<sub>E</sub> = {BE} μT nach Norden. Die Abbildung zeigt die Ansicht von Westen (der Draht steht senkrecht zur Blattebene; links ist Norden). Wie groß ist der Betrag des resultierenden Magnetfeldes in P in μT, wenn nur das Drahtfeld und das Erdfeld berücksichtigt werden? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k5 ters: bileşke alan verilir, akım sorulur (üstten görünüş)
          vars: { ...tri, ans: "I" },
          where: triW,
          unit: "A",
          answer: "ans", distractors: ["Bn * r / 20", "(Bn - BE) * r / 20", "(Bn + BE) * r / 20", "BE * r / 20"],
          figure: (v, f) => { const s = f.svg(300, 165); s.add(f.dikTel(150, 40, true), f.text(172, 30, "I = ?", { a: "start", halo: true }), f.pusula(150, 120, 14, { aci: Math.atan2(v.BE, v.Bt) * 180 / Math.PI }), f.dimV(200, 40, 120, "r = " + v.r + " cm", false), f.dashed(150, 52, 150, 106)); kuzey(f, s, 40, 70); s.add(f.text(40, 118, "B_E = " + v.BE + " μT", { cls: "mut", halo: true }), f.text(90, 150, "B = " + v.Bn + " μT", { cls: "mut", halo: true })); return s; },
          steps: X((w) => [
            w("Telin alanı yataydır ve B<sub>E</sub>'ye diktir: B<sub>tel</sub> = √(B² − B<sub>E</sub>²) = √({Bn}² − {BE}²) = {Bt} μT.", "The wire's field is horizontal and perpendicular to B<sub>E</sub>: B<sub>wire</sub> = √(B² − B<sub>E</sub>²) = √({Bn}² − {BE}²) = {Bt} μT.", "Das Drahtfeld ist waagerecht und senkrecht zu B<sub>E</sub>: B<sub>Draht</sub> = √(B² − B<sub>E</sub>²) = √({Bn}² − {BE}²) = {Bt} μT."),
            w("B<sub>tel</sub> = 2·10⁻⁷ · I / r ⇒ I = {Bt}·10⁻⁶ · {=r/100:2} / (2·10⁻⁷) = {I} A.", "B<sub>wire</sub> = 2·10⁻⁷ · I / r ⇒ I = {Bt}·10⁻⁶ · {=r/100:2} / (2·10⁻⁷) = {I} A.", "B<sub>Draht</sub> = 2·10⁻⁷ · I / r ⇒ I = {Bt}·10⁻⁶ · {=r/100:2} / (2·10⁻⁷) = {I} A."),
          ]),
          text: X((w) => w("Bir Hall algılayıcılı pusula modülü, dikey duran uzun bir bakır telin tam güneyinde, telden r = {r} cm uzakta yatay manyetik alanın büyüklüğünü ölçüyor (şekil yukarıdan görünüşü verir). Ortamda Dünya'nın manyetik alanının yatay bileşeni B<sub>E</sub> = {BE} μT'dır ve kuzeyi gösterir; telden akım geçerken modül B = {Bn} μT'lık bileşke yatay alan okuyor. Telden geçen akım kaç A'dır? (μ₀ = 4π·10⁻⁷ T·m/A; yalnız telin ve Dünya'nın alanları dikkate alınacak.)",
            "A compass module with a Hall sensor measures the horizontal magnetic field r = {r} cm due south of a long vertical copper wire (the figure is a top view). The horizontal component of Earth's field is B<sub>E</sub> = {BE} μT pointing north; while the wire carries current the module reads a resultant horizontal field of B = {Bn} μT. What current, in A, flows in the wire? (μ₀ = 4π·10⁻⁷ T·m/A; consider only the wire's field and Earth's field.)",
            "Ein Kompassmodul mit Hall-Sensor misst r = {r} cm genau südlich eines langen senkrechten Kupferdrahtes die horizontale Feldstärke (die Abbildung zeigt die Draufsicht). Die Horizontalkomponente des Erdfeldes beträgt B<sub>E</sub> = {BE} μT nach Norden; solange der Draht Strom führt, zeigt das Modul ein resultierendes Horizontalfeld von B = {Bn} μT an. Welche Stromstärke in A fließt im Draht? (μ₀ = 4π·10⁻⁷ T·m/A; nur Drahtfeld und Erdfeld werden berücksichtigt.)")),
        },
      ],
    });
  }
})();
