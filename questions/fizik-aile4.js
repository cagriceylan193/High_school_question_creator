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

  // ---------- Aile "manyetizma-duz-tel" (açık uçlu / yazılı): tek telin alanı, uzaklık oranı, zıt yönlü iki telin ortası ----------
  { // blok kapsamı
    const ikili = (f, v, ad, dek) => {
      const s = f.svg(300, 150);
      if (dek) s.add(dek(f));
      s.add(f.dikTel(70, 62, v.sg === 0), f.dikTel(230, 62, v.sg === 1), f.text(70, 34, ad[0] + ": I = " + v.I + " A", { halo: true }), f.text(230, 34, ad[1] + ": I = " + v.I2 + " A", { halo: true }),
        f.dot(150, 62, 4), f.text(150, 38, "P", { halo: true }), f.dashed(82, 62, 144, 62), f.dashed(156, 62, 218, 62), f.dimH(70, 230, 122, "d = " + v.d + " cm", true));
      return s;
    };
    const ex2 = ["B1", "B2", "Bm"].map((n) => ex(n));
    const yon = (t) => L3("Yukarı (↑)", "Upwards (↑)", "Nach oben (↑)");
    QB.add({
      id: "fiz10-manyetizma-duz-tel-yazili", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-duz-tel",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "μT", answer: "B1", decimals: 2,
          text: L3("A iletkeninden r = {r1} cm uzaktaki bir noktada yalnız A'nın oluşturduğu manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)", "What is the magnetic field, in μT, produced by conductor A alone at a point r = {r1} cm from it? (μ₀ = 4π·10⁻⁷ T·m/A)", "Wie groß ist in μT das Magnetfeld, das allein der Leiter A in einem Punkt r = {r1} cm von ihm erzeugt? (μ₀ = 4π·10⁻⁷ T·m/A)"),
          solution: L3("B = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r1/100:2} = {B1:2}·10⁻⁶ T = {B1:2} μT.", "B = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r1/100:2} = {B1:2}·10⁻⁶ T = {B1:2} μT.", "B = μ₀·I / (2π·r) = 2·10⁻⁷ · {I} / {=r1/100:2} = {B1:2}·10⁻⁶ T = {B1:2} μT.") },
        { kind: "number", points: 2, unit: "μT", answer: "B2", decimals: 2,
          text: L3("A iletkeninin, kendisinden {=kk*r1} cm uzaktaki bir noktada oluşturduğu alan kaç μT'dir? (Önceki maddenin sonucunu kullanabilirsiniz.)", "What field, in μT, does conductor A produce at a point {=kk*r1} cm from it? (You may use the result of the previous part.)", "Welches Feld in μT erzeugt der Leiter A in einem Punkt {=kk*r1} cm von ihm? (Das Ergebnis des vorigen Teils darf benutzt werden.)"),
          solution: L3("B ∝ 1/r: uzaklık {kk} katına çıktığı için alan {kk} kat azalır: B′ = {B1:2} / {kk} = {B2:2} μT.", "B ∝ 1/r: the distance is {kk} times larger, so the field is {kk} times smaller: B′ = {B1:2} / {kk} = {B2:2} μT.", "B ∝ 1/r: Der Abstand ist {kk}-mal größer, also ist das Feld {kk}-mal kleiner: B′ = {B1:2} / {kk} = {B2:2} μT.") },
        { kind: "select", points: 1,
          text: L3("A ve B iletkenlerinin tam ortasındaki P noktasında bileşke manyetik alan kâğıt düzleminde hangi yöndedir?", "In which direction does the resultant magnetic field point at the point P midway between conductors A and B?", "In welche Richtung zeigt das resultierende Magnetfeld im Punkt P in der Mitte zwischen den Leitern A und B?"),
          options: [L3("Yukarı (↑)", "Upwards (↑)", "Nach oben (↑)"), L3("Aşağı (↓)", "Downwards (↓)", "Nach unten (↓)"), L3("Sola (←)", "To the left (←)", "Nach links (←)"), L3("Sağa (→)", "To the right (→)", "Nach rechts (→)")],
          answer: "if(sg == 0, 1, 2)",
          solution: L3("Sağ el kuralı: sayfadan dışarı akım alan çizgilerini saat yönünün tersine, içeri akım saat yönünde döndürür. Zıt yönlü akımların alanları iki telin arasında aynı yönlüdür; P'de her ikisi de {if:sg == 0|yukarı|aşağı} doğrudur.", "Right-hand rule: a current out of the page makes counter-clockwise field lines, a current into the page clockwise ones. Opposite currents give fields in the same direction between the wires; at P both point {if:sg == 0|upwards|downwards}.", "Rechte-Hand-Regel: Ein Strom aus der Ebene heraus erzeugt Feldlinien gegen den Uhrzeigersinn, ein Strom in die Ebene hinein im Uhrzeigersinn. Entgegengesetzte Ströme erzeugen zwischen den Drähten gleichgerichtete Felder; in P zeigen beide {if:sg == 0|nach oben|nach unten}.") },
        { kind: "number", points: 3, unit: "μT", answer: "Bm", decimals: 2,
          text: L3("P noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dir?", "What is the magnitude of the resultant magnetic field at P, in μT?", "Wie groß ist der Betrag des resultierenden Magnetfeldes in P in μT?"),
          partial: [{ points: 1, text: L3("P'nin her iletkene uzaklığını d/2 = {=d/2} cm olarak alır.", "Takes the distance from P to each conductor as d/2 = {=d/2} cm.", "Nimmt den Abstand von P zu jedem Leiter als d/2 = {=d/2} cm.") }],
          solution: L3("Her iletkenin P'ye uzaklığı d/2 = {=d/2} cm = {=d/200:3} m. B<sub>A</sub> = 2·10⁻⁷ · {I} / {=d/200:3} = {=40*I/d:2} μT, B<sub>B</sub> = 2·10⁻⁷ · {I2} / {=d/200:3} = {=40*I2/d:2} μT. Alanlar aynı yönlü olduğundan B = B<sub>A</sub> + B<sub>B</sub> = {Bm:2} μT.", "Each conductor is d/2 = {=d/2} cm = {=d/200:3} m from P. B<sub>A</sub> = 2·10⁻⁷ · {I} / {=d/200:3} = {=40*I/d:2} μT, B<sub>B</sub> = 2·10⁻⁷ · {I2} / {=d/200:3} = {=40*I2/d:2} μT. The fields point the same way, so B = B<sub>A</sub> + B<sub>B</sub> = {Bm:2} μT.", "Jeder Leiter ist d/2 = {=d/2} cm = {=d/200:3} m von P entfernt. B<sub>A</sub> = 2·10⁻⁷ · {I} / {=d/200:3} = {=40*I/d:2} μT, B<sub>B</sub> = 2·10⁻⁷ · {I2} / {=d/200:3} = {=40*I2/d:2} μT. Die Felder sind gleichgerichtet, also B = B<sub>A</sub> + B<sub>B</sub> = {Bm:2} μT.") },
      ],
      scenarios: [
        { // k1 laboratuvar: iki bakır çubuk
          vars: { I: { values: [4, 5, 6, 8, 10] }, I2: { values: [3, 4, 5, 6, 8] }, r1: { values: [2, 4, 5, 10] }, kk: { values: [2, 4, 5] }, d: { values: [8, 10, 20, 25] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.ground(20, 280, 98)),
          text: X((w) => w("Bir fizik laboratuvarında, aralarında d = {d} cm bulunan iki uzun ve paralel bakır çubuk kâğıt düzlemine dik olarak tutuluyor. A çubuğundan {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B çubuğundan {if:sg == 0|sayfadan içeri|sayfadan dışarı} doğru I = {I2} A akım geçiyor. P noktası iki çubuğun tam ortasındadır (şekil). Çubuklar çok uzun kabul edilecek.",
            "In a physics lab two long parallel copper rods, d = {d} cm apart, are held perpendicular to the page. Rod A carries I = {I} A {if:sg == 0|out of the page|into the page} and rod B carries I = {I2} A {if:sg == 0|into the page|out of the page}. The point P is midway between the rods (figure). Treat the rods as very long.",
            "In einem Physiklabor werden zwei lange, parallele Kupferstäbe im Abstand d = {d} cm senkrecht zur Blattebene gehalten. Stab A führt I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, Stab B führt I = {I2} A {if:sg == 0|in die Ebene hinein|aus der Ebene heraus}. Der Punkt P liegt genau in der Mitte zwischen den Stäben (Abbildung). Die Stäbe gelten als sehr lang.")),
        },
        { // k2 elektrik kablosu: gidiş–dönüş telleri
          vars: { I: { values: [6, 10, 13, 16] }, I2: "I", r1: { values: [1, 2, 4, 5] }, kk: { values: [2, 4, 5] }, d: { values: [2, 4, 5, 8] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.rect(44, 48, 212, 30, "ghost", 15) + f.text(150, 100, "kablo", { cls: "mut" })),
          text: X((w) => w("Bir elektrikli ısıtıcıyı besleyen kablonun gidiş (A) ve dönüş (B) damarları, birbirinden d = {d} cm uzaklıkta paralel olarak döşenmiştir (şekil; teller kâğıt düzlemine diktir). Isıtıcı çalışırken A damarından {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B damarından aynı büyüklükte, ters yönde akım geçer. P noktası iki damarın tam ortasındadır. Damarlar çok uzun ve ince kabul edilecek.",
            "The outgoing (A) and return (B) cores of the cable supplying an electric heater run in parallel, d = {d} cm apart (figure; the wires are perpendicular to the page). While the heater is on, core A carries I = {I} A {if:sg == 0|out of the page|into the page} and core B carries the same current in the opposite direction. The point P is midway between the cores. Treat the cores as very long and thin.",
            "Hin- (A) und Rückleiter (B) des Kabels eines Elektroheizgeräts verlaufen parallel im Abstand d = {d} cm (Abbildung; die Drähte stehen senkrecht zur Blattebene). Bei laufendem Gerät führt der Leiter A I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, der Leiter B den gleichen Strom in entgegengesetzter Richtung. Der Punkt P liegt genau in der Mitte zwischen den Leitern. Die Leiter gelten als sehr lang und dünn.")),
        },
        { // k3 pano içi bakır baralar
          vars: { I: { values: [100, 150, 200, 250] }, I2: { values: [100, 150, 200, 250] }, r1: { values: [4, 5, 10, 20] }, kk: { values: [2, 4, 5] }, d: { values: [5, 8, 10, 16] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.rect(12, 22, 276, 90, "ghost") + f.text(280, 100, "pano", { a: "end", cls: "mut" })),
          text: X((w) => w("Bir elektrik panosunda aralarında d = {d} cm uzaklık bulunan iki uzun bakır bara paralel döşenmiştir (şekil; baralar kâğıt düzlemine diktir). A barasından {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B barasından {if:sg == 0|sayfadan içeri|sayfadan dışarı} doğru I = {I2} A akım geçmektedir. P noktası iki baranın tam ortasındadır; baralar ince ve çok uzun kabul edilecek.",
            "Two long copper busbars, d = {d} cm apart, run in parallel inside a switchboard (figure; the busbars are perpendicular to the page). Busbar A carries I = {I} A {if:sg == 0|out of the page|into the page}, busbar B carries I = {I2} A {if:sg == 0|into the page|out of the page}. The point P is midway between the busbars; treat them as thin and very long.",
            "In einem Schaltschrank verlaufen zwei lange Kupferschienen im Abstand d = {d} cm parallel (Abbildung; die Schienen stehen senkrecht zur Blattebene). Schiene A führt I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, Schiene B führt I = {I2} A {if:sg == 0|in die Ebene hinein|aus der Ebene heraus}. Der Punkt P liegt genau in der Mitte zwischen den Schienen; sie gelten als dünn und sehr lang.")),
        },
        { // k4 hoparlör kabloları
          vars: { I: { values: [1, 2, 3, 4] }, I2: "I", r1: { values: [1, 2, 4, 5] }, kk: { values: [2, 4, 5] }, d: { values: [1, 2, 4, 5] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.box(236, 90, 54, 20, "hoparlör")),
          text: X((w) => w("Bir hoparlöre giden iki paralel kablo iletkeni (A ve B), birbirinden d = {d} cm uzaktadır (şekil; iletkenler kâğıt düzlemine diktir). Hoparlörün sinyal akımının bir anında A'dan {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B'den aynı büyüklükte ve ters yönde akım geçer. P noktası iki iletkenin tam ortasındadır. İletkenler uzun ve ince kabul edilecek.",
            "Two parallel cable conductors (A and B) leading to a loudspeaker are d = {d} cm apart (figure; the conductors are perpendicular to the page). At one instant of the signal, A carries I = {I} A {if:sg == 0|out of the page|into the page} and B carries the same current in the opposite direction. The point P is midway between the conductors. Treat the conductors as long and thin.",
            "Zwei parallele Kabelleiter (A und B) zu einem Lautsprecher haben den Abstand d = {d} cm (Abbildung; die Leiter stehen senkrecht zur Blattebene). In einem Augenblick des Signals führt A I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, B den gleichen Strom in entgegengesetzter Richtung. Der Punkt P liegt genau in der Mitte zwischen den Leitern. Die Leiter gelten als lang und dünn.")),
        },
        { // k5 kaynak makinesi kabloları
          vars: { I: { values: [100, 120, 160, 200] }, I2: "I", r1: { values: [5, 8, 10, 20] }, kk: { values: [2, 4, 5] }, d: { values: [10, 16, 20, 25] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.box(8, 90, 56, 20, "kaynak")),
          text: X((w) => w("Bir kaynak makinesinin yan yana paralel serilmiş iki kablosunda (A ve B) kaynak sırasında I = {I} A'lik akım, A'da {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru, B'de ters yönde geçer; kablolar arasındaki uzaklık d = {d} cm'dir (şekil; kablolar kâğıt düzlemine diktir). P noktası iki kablonun tam ortasındadır. Kablolar çok uzun ve ince kabul edilecek.",
            "During welding a current I = {I} A flows through two parallel cables (A and B) of a welding machine, in A {if:sg == 0|out of the page|into the page} and in B in the opposite direction; the cables are d = {d} cm apart (figure; the cables are perpendicular to the page). The point P is midway between the cables. Treat the cables as very long and thin.",
            "Beim Schweißen fließt ein Strom I = {I} A durch zwei parallel verlegte Kabel (A und B) eines Schweißgeräts, in A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, in B in Gegenrichtung; die Kabel haben den Abstand d = {d} cm (Abbildung; die Kabel stehen senkrecht zur Blattebene). Der Punkt P liegt genau in der Mitte zwischen den Kabeln. Die Kabel gelten als sehr lang und dünn.")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-bobin" (kolay): uzun bobinin ortasındaki alan B = μ₀·n·I ----------
  { // blok kapsamı
    const bob = (f, o) => {
      const s = f.svg(300, 150);
      s.add(f.bobin(60, 38, 180, 52, 8, { akim: 1, cekirdek: !!o.cek }), f.text(150, 20, o.ust, { halo: true }), f.dimH(60, 240, 130, o.alt, true));
      if (o.sol) s.add(f.text(150, 108, o.sol, { halo: true }));
      return s;
    };
    QB.add({
      id: "fiz10-manyetizma-bobin-alan-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "manyetizma-bobin",
      unit: "mT", decimals: 2,
      steps: X((w) => [
        w("Birim uzunluktaki sarım sayısı: n = {n} sarım/m.", "Turns per unit length: n = {n} turns/m.", "Windungen pro Längeneinheit: n = {n} Windungen/m."),
        w("Uzun bobinin içinde B = μ₀·n·I = 4π·10⁻⁷ · {n} · {IA} T = {Bm:2} {if:kurgu == 5|μT|mT}.", "Inside a long coil B = μ₀·n·I = 4π·10⁻⁷ · {n} · {IA} T = {Bm:2} {if:kurgu == 5|μT|mT}.", "Im Inneren einer langen Spule gilt B = μ₀·n·I = 4π·10⁻⁷ · {n} · {IA} T = {Bm:2} {if:kurgu == 5|μT|mT}."),
        w("(Sık hatalar: uzunluğu cm olarak bırakmak; n yerine N kullanmak; μ₀'ı 2π·10⁻⁷ almak.)", "(Common mistakes: leaving the length in cm; using N instead of n; taking μ₀ as 2π·10⁻⁷.)", "(Häufige Fehler: die Länge in cm lassen; N statt n verwenden; μ₀ als 2π·10⁻⁷ nehmen.)"),
      ]),
      scenarios: [
        { // k1 laboratuvar bobini
          vars: { N: { values: [200, 400, 500, 800, 1000] }, L: { values: [20, 25, 40, 50] }, I: { values: [1, 2, 3, 4, 5] }, n: "100 * N / L", IA: "I", Bm: "0.04 * pi * N * I / L" },
          unit: "mT", answer: "Bm", distractors: ["Bm / 100", "Bm / 2", "Bm * 2", "Bm / pi"],
          figure: (v, f) => bob(f, { ust: "N = " + v.N + " sarım", alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
          text: X((w) => w("Bir fizik laboratuvarında, uzunluğu L = {L} cm olan ve üzerine N = {N} sarım yalıtkan tel sarılmış uzun bir bobinden I = {I} A akım geçiriliyor. Bobinin içindeki, orta bölgedeki manyetik alanın büyüklüğü kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long coil in a physics lab, of length L = {L} cm, carries I = {I} A through N = {N} turns of insulated wire. What is the magnitude of the magnetic field in the middle region inside the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Durch eine lange Spule im Physiklabor der Länge L = {L} cm mit N = {N} Windungen isolierten Drahtes fließt I = {I} A. Wie groß ist in mT das Magnetfeld im mittleren Bereich im Inneren der Spule? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k2 sarım yoğunluğu cm başına verilir
          vars: { nc: { values: [10, 20, 25, 40, 50] }, I: { values: [0.5, 1, 1.5, 2, 3] }, n: "100 * nc", IA: "I", Bm: "0.04 * pi * nc * I" },
          unit: "mT", answer: "Bm", distractors: ["Bm / 100", "Bm / 2", "Bm * 2", "Bm * 100"],
          figure: (v, f) => bob(f, { ust: "her cm'de " + v.nc + " sarım", alt: "uzun bobin", sol: "I = " + f.n(v.I) + " A", cek: false }),
          text: X((w) => w("Bir öğrenci, karton boruya her santimetrede {nc} sarım olacak biçimde tek katman tel sarıyor ve bobinden I = {I} A akım geçiriyor. Bobin çok uzun kabul edilirse içindeki manyetik alanın büyüklüğü kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A student winds a single layer of wire on a cardboard tube with {nc} turns per centimetre and sends I = {I} A through it. Treating the coil as very long, what is the magnitude of the magnetic field inside it, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine Schülerin wickelt eine einlagige Drahtwicklung mit {nc} Windungen pro Zentimeter auf ein Papprohr und schickt I = {I} A hindurch. Wie groß ist in mT das Magnetfeld im Inneren, wenn die Spule als sehr lang gilt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k3 röle bobini, mA
          vars: { N: { values: [1000, 1500, 2000, 3000] }, L: { values: [2, 3, 4, 5] }, I: { values: [20, 40, 50, 100] }, n: "100 * N / L", IA: "I / 1000", Bm: "0.04 * pi * N * (I / 1000) / L" },
          unit: "mT", answer: "Bm", distractors: ["Bm * 1000", "Bm / 100", "Bm / 2", "Bm * 2"],
          figure: (v, f) => bob(f, { ust: "röle: N = " + v.N, alt: "L = " + v.L + " cm", sol: "I = " + v.I + " mA", cek: false }),
          text: X((w) => w("Bir rölenin bobininde N = {N} sarım tel, L = {L} cm'lik bir uzunluğa düzgün sarılmıştır. Röle çalışırken bobinden I = {I} mA akım geçiyor. Bobinin ortasındaki manyetik alanı uzun bobin yaklaşımıyla hesaplayınız (demir çekirdeğin etkisi dikkate alınmayacak); alan kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The coil of a relay has N = {N} turns of wire wound uniformly over a length L = {L} cm. While the relay operates the coil carries I = {I} mA. Using the long-coil approximation (ignore the effect of the iron core), what is the magnetic field at the middle of the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die Spule eines Relais hat N = {N} Windungen, gleichmäßig auf einer Länge L = {L} cm gewickelt. Im Betrieb führt sie I = {I} mA. Wie groß ist in mT das Magnetfeld in der Spulenmitte nach der Näherung für lange Spulen (Eisenkern bleibt unberücksichtigt)? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k4 elektromıknatıs (vinç)
          vars: { N: { values: [2000, 4000, 5000] }, L: { values: [40, 50, 80] }, I: { values: [5, 8, 10] }, n: "100 * N / L", IA: "I", Bm: "0.04 * pi * N * I / L" },
          unit: "mT", answer: "Bm", distractors: ["Bm / 1000", "Bm * 4", "Bm / 100", "Bm * 2"],
          figure: (v, f) => bob(f, { ust: "vinç elektromıknatısı: N = " + v.N, alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
          text: X((w) => w("Bir hurdalık vincinin elektromıknatısının sargısı, L = {L} cm uzunluğa sarılmış N = {N} sarımdan oluşuyor. Sargıdan I = {I} A akım geçerken hava çekirdekli kabul edilen sargının içindeki manyetik alan kaç mT olur? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The winding of a scrapyard crane's electromagnet has N = {N} turns over a length L = {L} cm. With I = {I} A in the winding, what is the magnetic field inside the winding, treated as an air-core coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die Wicklung des Elektromagneten eines Schrottplatzkrans hat N = {N} Windungen auf einer Länge L = {L} cm. Wie groß ist in mT das Magnetfeld im Inneren der als luftgefüllt betrachteten Wicklung bei I = {I} A? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k5 ince bobin, μT, pusula karşılaştırması
          vars: { N: { values: [100, 200, 250, 400] }, L: { values: [10, 20, 25, 40] }, I: { values: [0.05, 0.1, 0.2, 0.25] }, n: "100 * N / L", IA: "I", Bm: "40 * pi * N * I / L" },
          unit: "μT", decimals: 1, answer: "Bm", distractors: ["Bm / 1000", "Bm * 1000", "Bm / 2", "Bm / 100"],
          figure: (v, f) => bob(f, { ust: "N = " + v.N + " sarım", alt: "L = " + v.L + " cm", sol: "I = " + (v.I * 1000) + " mA" }),
          text: X((w) => w("Dünya'nın manyetik alanıyla karşılaştırma deneyinde bir öğrenci, L = {L} cm uzunluğunda uzun bir boruya N = {N} sarım tel sarıyor ve bobinden I = {I} A akım geçiriyor. Bobinin içindeki manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In an experiment comparing a coil's field with Earth's, a student winds N = {N} turns of wire on a long tube of length L = {L} cm and passes I = {I} A through the coil. What is the magnetic field inside the coil, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einem Versuch zum Vergleich mit dem Erdfeld wickelt eine Schülerin N = {N} Windungen Draht auf ein langes Rohr der Länge L = {L} cm und schickt I = {I} A durch die Spule. Wie groß ist in μT das Magnetfeld im Inneren der Spule? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-bobin" (zor): iki adım — sarım sayısını/akımı/uzunluğu önce bul, sonra B = μ₀·n·I ----------
  { // blok kapsamı
    const bob2 = (f, o) => {
      const s = f.svg(300, o.h || 150);
      s.add(f.bobin(60, 38, 180, 52, 8, { akim: o.akim === undefined ? 1 : o.akim }), f.text(150, 20, o.ust, { halo: true }), f.dimH(60, 240, 130, o.alt, true));
      if (o.sol) s.add(f.text(150, 108, o.sol, { halo: true }));
      return s;
    };
    const U = "{if:kurgu == 5|μT|mT}";
    QB.add({
      id: "fiz10-manyetizma-bobin-alan-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-bobin",
      unit: "mT", decimals: 2,
      scenarios: [
        { // k1 kare çerçeveli bobin: tel boyundan sarım sayısı
          vars: { N: { values: [200, 300, 400, 500] }, a: { values: [4, 5, 10] }, L: { values: [25, 40, 50] }, I: { values: [1, 2, 3] }, ell: "N * a * 0.04", Bm: "0.04 * pi * N * I / L" },
          where: ex("ell", 2),
          answer: "Bm", distractors: ["Bm * 4", "Bm * 2", "Bm / 4", "Bm / 100"],
          figure: (v, f) => bob2(f, { ust: "tel boyu ℓ = " + v.ell + " m, kare kenarı a = " + v.a + " cm", alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
          text: X((w) => w("Kenar uzunluğu a = {a} cm olan kare biçimli bir kalıba, toplam ℓ = {ell} m uzunluğunda ince yalıtkan tel, aralıksız tek sıra hâlinde sarılarak L = {L} cm uzunluğunda bir bobin yapılıyor. Bobinden I = {I} A akım geçirildiğinde bobinin içindeki orta bölgede manyetik alan kaç mT olur? (Bobin uzun kabul edilecek; μ₀ = 4π·10⁻⁷ T·m/A)",
            "A total length ℓ = {ell} m of thin insulated wire is wound in a single row on a square former of side a = {a} cm, giving a coil of length L = {L} cm. When the coil carries I = {I} A, what is the magnetic field in the middle region inside it, in mT? (Treat the coil as long; μ₀ = 4π·10⁻⁷ T·m/A)",
            "Insgesamt ℓ = {ell} m dünner isolierter Draht werden einlagig auf einen quadratischen Wickelkörper der Seitenlänge a = {a} cm gewickelt, sodass eine Spule der Länge L = {L} cm entsteht. Wie groß ist in mT das Magnetfeld im mittleren Bereich im Inneren, wenn die Spule I = {I} A führt? (Die Spule gilt als lang; μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Bir sarımın tel uzunluğu 4a = {=4*a} cm = {=a/25:2} m; sarım sayısı N = ℓ / (4a) = {ell} / {=a/25:2} = {N}.", "One turn uses 4a = {=4*a} cm = {=a/25:2} m of wire; the number of turns is N = ℓ / (4a) = {ell} / {=a/25:2} = {N}.", "Eine Windung braucht 4a = {=4*a} cm = {=a/25:2} m Draht; die Windungszahl ist N = ℓ / (4a) = {ell} / {=a/25:2} = {N}."),
            w("B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I} / {=L/100:2} T = {Bm:2} mT.", "B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I} / {=L/100:2} T = {Bm:2} mT.", "B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I} / {=L/100:2} T = {Bm:2} mT."),
          ]),
        },
        { // k2 tel kalınlığından sarım yoğunluğu (sıkı tek katman)
          vars: { d: { values: [0.5, 0.8, 1, 2] }, L: { values: [10, 20, 30, 40] }, I: { values: [0.5, 1, 1.5, 2] }, N: "L * 10 / d", Bm: "0.4 * pi * I / d" },
          where: "abs(N - round(N)) < 0.000001",
          answer: "Bm", distractors: ["Bm / 1000", "Bm * 2", "Bm / 2", "Bm / 100"],
          figure: (v, f) => bob2(f, { ust: "tel çapı d = " + f.n(v.d) + " mm, sıkı tek sıra", alt: "L = " + v.L + " cm", sol: "I = " + f.n(v.I) + " A" }),
          text: X((w) => w("Çapı d = {d} mm olan yalıtkan bakır tel, bir boruya aralıksız ve tek sıra hâlinde sarılarak L = {L} cm uzunluğunda bir bobin yapılıyor. Bobinden I = {I} A akım geçirildiğinde bobinin içindeki manyetik alanın büyüklüğü kaç mT olur? (Bobin uzun kabul edilecek; μ₀ = 4π·10⁻⁷ T·m/A)",
            "Insulated copper wire of diameter d = {d} mm is wound closely in a single row on a tube to make a coil of length L = {L} cm. When the coil carries I = {I} A, what is the magnitude of the magnetic field inside it, in mT? (Treat the coil as long; μ₀ = 4π·10⁻⁷ T·m/A)",
            "Isolierter Kupferdraht mit dem Durchmesser d = {d} mm wird dicht und einlagig auf ein Rohr gewickelt, sodass eine Spule der Länge L = {L} cm entsteht. Wie groß ist in mT das Magnetfeld im Inneren, wenn die Spule I = {I} A führt? (Die Spule gilt als lang; μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Her sarım tel çapı kadar yer kaplar: N = L / d = {=L*10} mm / {d} mm = {N}; sarım yoğunluğu n = 1 / d = {=1000/d} sarım/m.", "Each turn takes up one wire diameter: N = L / d = {=L*10} mm / {d} mm = {N}; turn density n = 1 / d = {=1000/d} turns/m.", "Jede Windung belegt einen Drahtdurchmesser: N = L / d = {=L*10} mm / {d} mm = {N}; Windungsdichte n = 1 / d = {=1000/d} Windungen/m."),
            w("B = μ₀·n·I = 4π·10⁻⁷ · {=1000/d} · {I} T = {Bm:2} mT.", "B = μ₀·n·I = 4π·10⁻⁷ · {=1000/d} · {I} T = {Bm:2} mT.", "B = μ₀·n·I = 4π·10⁻⁷ · {=1000/d} · {I} T = {Bm:2} mT."),
          ]),
        },
        { // k3 pil + bobin direnci: önce akım
          vars: { eps: { values: [6, 9, 12, 24] }, R: { values: [3, 4, 6, 8, 12, 15] }, N: { values: [500, 1000, 1500, 2000] }, L: { values: [20, 25, 40, 50] }, I: "eps / R", Bm: "0.04 * pi * N * I / L" },
          where: ["I >= 0.4", "I <= 5"],
          answer: "Bm", distractors: ["Bm * R", "Bm / R", "Bm * R * R", "Bm / 100"],
          figure: (v, f) => bob2(f, { ust: "ε = " + v.eps + " V, bobin direnci R = " + v.R + " Ω", alt: "L = " + v.L + " cm, N = " + v.N, sol: "" }),
          text: X((w) => w("Elektromotor kuvveti ε = {eps} V olan ve iç direnci önemsenmeyen bir pil, N = {N} sarımlı, L = {L} cm uzunluğundaki bir bobine bağlanmıştır. Bobinin (telinin) direnci R = {R} Ω'dur. Devre tamamlandığında bobinin içindeki orta bölgede manyetik alan kaç mT olur? (Bobin uzun kabul edilecek; μ₀ = 4π·10⁻⁷ T·m/A)",
            "A cell of emf ε = {eps} V with negligible internal resistance is connected to a coil of N = {N} turns and length L = {L} cm. The resistance of the coil's wire is R = {R} Ω. Once the circuit is closed, what is the magnetic field in the middle region inside the coil, in mT? (Treat the coil as long; μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine Zelle mit der EMK ε = {eps} V und vernachlässigbarem Innenwiderstand ist an eine Spule mit N = {N} Windungen und der Länge L = {L} cm angeschlossen. Der Widerstand des Spulendrahtes beträgt R = {R} Ω. Wie groß ist in mT das Magnetfeld im mittleren Bereich im Inneren der Spule bei geschlossenem Stromkreis? (Die Spule gilt als lang; μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Ohm yasası: I = ε / R = {eps} / {R} = {I:2} A.", "Ohm's law: I = ε / R = {eps} / {R} = {I:2} A.", "Ohmsches Gesetz: I = ε / R = {eps} / {R} = {I:2} A."),
            w("B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I:2} / {=L/100:2} T = {Bm:2} mT.", "B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I:2} / {=L/100:2} T = {Bm:2} mT.", "B = μ₀·N·I / L = 4π·10⁻⁷ · {N} · {I:2} / {=L/100:2} T = {Bm:2} mT."),
          ]),
        },
        { // k4 yay bobin (slinky) gerilir: önce sarım sayısı, sonra yeni alan
          vars: { B1: { values: [2, 4, 5, 8, 10, 12] }, L1: { values: [20, 30, 40] }, L2: { values: [10, 15, 60, 80] }, I1: { values: [1, 2, 3] }, I2: { values: [2, 3, 4, 6] }, Bm: "B1 * I2 * L1 / (I1 * L2)", N: "B1 * 0.001 * (L1 / 100) / (4e-7 * pi * I1)" },
          where: [ex("Bm", 2), "I1 != I2", "Bm >= 0.3", "Bm <= 60"],
          answer: "Bm", distractors: ["B1 * I2 / I1", "B1 * L1 / L2", "B1 * I1 * L2 / (I2 * L1)", "B1 * I2 * L2 / (I1 * L1)"],
          figure: (v, f) => { const s = f.svg(300, 215), M = Math.max(v.L1, v.L2), w1 = (200 * v.L1) / M, w2 = (200 * v.L2) / M; s.add(f.bobin(50, 34, w1, 34, 8, { akim: 1, uclar: 12 }), f.text(150, 14, "önce: I = " + v.I1 + " A, B = " + v.B1 + " mT", { halo: true }), f.dimH(50, 50 + w1, 90, "L = " + v.L1 + " cm", true), f.bobin(50, 140, w2, 34, 8, { akim: 1, uclar: 12 }), f.text(150, 124, "sonra: I = " + v.I2 + " A", { halo: true }), f.dimH(50, 50 + w2, 196, "L′ = " + v.L2 + " cm", true)); return s; },
          text: X((w) => w("Yay biçimli bir bobinin uzunluğu L = {L1} cm iken, bobinden I = {I1} A akım geçerken içindeki manyetik alan B = {B1} mT ölçülüyor. Bobin sarımlar birbirine değmeden ve sarım sayısı değişmeden gerilerek (ya da sıkıştırılarak) L′ = {L2} cm uzunluğa getiriliyor ve akım I′ = {I2} A yapılıyor. Bobinin içindeki yeni manyetik alan kaç mT olur? (Bobin her iki durumda da uzun kabul edilecek.)",
            "A spring-shaped coil of length L = {L1} cm carrying I = {I1} A has a measured internal magnetic field B = {B1} mT. The coil is stretched (or compressed) to a length L′ = {L2} cm with no change in the number of turns and the current is changed to I′ = {I2} A. What is the new magnetic field inside the coil, in mT? (Treat the coil as long in both cases.)",
            "Bei einer federförmigen Spule der Länge L = {L1} cm mit I = {I1} A wird im Inneren B = {B1} mT gemessen. Die Spule wird ohne Änderung der Windungszahl auf die Länge L′ = {L2} cm gedehnt (oder gestaucht), und der Strom wird auf I′ = {I2} A geändert. Wie groß ist das neue Magnetfeld im Inneren in mT? (Die Spule gilt in beiden Fällen als lang.)")),
          steps: X((w) => [
            w("İlk durumdan sarım sayısı: N = B·L / (μ₀·I) = {B1}·10⁻³ · {=L1/100:2} / (4π·10⁻⁷ · {I1}) = {=N:0}.", "Number of turns from the first state: N = B·L / (μ₀·I) = {B1}·10⁻³ · {=L1/100:2} / (4π·10⁻⁷ · {I1}) = {=N:0}.", "Windungszahl aus dem ersten Zustand: N = B·L / (μ₀·I) = {B1}·10⁻³ · {=L1/100:2} / (4π·10⁻⁷ · {I1}) = {=N:0}."),
            w("Yeni durumda B′ = μ₀·N·I′ / L′ = 4π·10⁻⁷ · {=N:0} · {I2} / {=L2/100:2} T = {Bm:2} mT. (Oran yoluyla: B′ = B·(I′/I)·(L/L′).)", "In the new state B′ = μ₀·N·I′ / L′ = 4π·10⁻⁷ · {=N:0} · {I2} / {=L2/100:2} T = {Bm:2} mT. (By ratios: B′ = B·(I′/I)·(L/L′).)", "Im neuen Zustand B′ = μ₀·N·I′ / L′ = 4π·10⁻⁷ · {=N:0} · {I2} / {=L2/100:2} T = {Bm:2} mT. (Über Verhältnisse: B′ = B·(I′/I)·(L/L′).)"),
          ]),
        },
        { // k5 aynı boruya zıt yönde iki kat sarım
          vars: { N1: { values: [800, 1000, 1200, 1500] }, N2: { values: [200, 300, 400, 500, 600] }, L: { values: [25, 40, 50] }, I: { values: [1, 2, 3] }, Bm: "0.04 * pi * (N1 - N2) * I / L" },
          answer: "Bm", distractors: ["0.04 * pi * (N1 + N2) * I / L", "0.04 * pi * N1 * I / L", "0.04 * pi * N2 * I / L", "Bm / 100"],
          figure: (v, f) => { const s = f.svg(300, 160); s.add(f.bobin(60, 50, 180, 28, 8, { akim: 1 }), f.bobin(60, 30, 180, 68, 8, { akim: 0, uclar: 0 }), f.text(150, 14, "iç kat N₁ = " + v.N1 + ", dış kat N₂ = " + v.N2 + " (zıt yönlü)", { halo: true }), f.text(150, 116, "I = " + v.I + " A (iki kat seri)", { halo: true }), f.dimH(60, 240, 142, "L = " + v.L + " cm", true)); return s; },
          text: X((w) => w("L = {L} cm uzunluğundaki bir boruya önce N₁ = {N1} sarımlık bir kat tel sarılıyor; sonra bunun üzerine, ters yönde N₂ = {N2} sarımlık ikinci bir kat tel sarılıyor. İki kat seri bağlanıp devreden I = {I} A akım geçirilirken akımın yönü ikinci katta birinci kata göre ters dolaştığına göre borunun içindeki manyetik alan kaç mT olur? (Her iki kat da boru boyunca düzgün dağılmış kabul edilecek; μ₀ = 4π·10⁻⁷ T·m/A)",
            "On a tube of length L = {L} cm a first layer of N₁ = {N1} turns is wound; over it a second layer of N₂ = {N2} turns is wound in the opposite sense. The two layers are connected in series and carry I = {I} A, so the current circulates opposite to the first layer in the second one. What is the magnetic field inside the tube, in mT? (Both layers are uniformly distributed along the tube; μ₀ = 4π·10⁻⁷ T·m/A)",
            "Auf ein Rohr der Länge L = {L} cm wird zuerst eine Lage mit N₁ = {N1} Windungen gewickelt; darüber folgt im Gegensinn eine zweite Lage mit N₂ = {N2} Windungen. Beide Lagen sind in Reihe geschaltet und führen I = {I} A, wobei der Strom in der zweiten Lage gegenläufig zur ersten fließt. Wie groß ist in mT das Magnetfeld im Rohr? (Beide Lagen sind gleichmäßig über das Rohr verteilt; μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Her kat kendi alanını oluşturur: B₁ = μ₀·N₁·I / L = {=0.04*pi*N1*I/L:2} mT, B₂ = μ₀·N₂·I / L = {=0.04*pi*N2*I/L:2} mT; akım zıt dolaştığından alanlar zıt yönlüdür.", "Each layer makes its own field: B₁ = μ₀·N₁·I / L = {=0.04*pi*N1*I/L:2} mT, B₂ = μ₀·N₂·I / L = {=0.04*pi*N2*I/L:2} mT; the currents circulate oppositely, so the fields are opposed.", "Jede Lage erzeugt ihr eigenes Feld: B₁ = μ₀·N₁·I / L = {=0.04*pi*N1*I/L:2} mT, B₂ = μ₀·N₂·I / L = {=0.04*pi*N2*I/L:2} mT; die Ströme laufen gegensinnig, die Felder sind also entgegengesetzt."),
            w("B = B₁ − B₂ = μ₀·(N₁ − N₂)·I / L = {Bm:2} mT.", "B = B₁ − B₂ = μ₀·(N₁ − N₂)·I / L = {Bm:2} mT.", "B = B₁ − B₂ = μ₀·(N₁ − N₂)·I / L = {Bm:2} mT."),
          ]),
        },
      ],
    });
  }
})();
