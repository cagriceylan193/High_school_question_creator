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
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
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
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.rect(44, 48, 212, 30, "ghost", 15) + f.text(150, 100, f.t({ tr: "kablo", en: "cable", de: "Kabel" }), { cls: "mut" })),
          text: X((w) => w("Bir elektrikli ısıtıcıyı besleyen kablonun gidiş (A) ve dönüş (B) damarları, birbirinden d = {d} cm uzaklıkta paralel olarak döşenmiştir (şekil; teller kâğıt düzlemine diktir). Isıtıcı çalışırken A damarından {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B damarından aynı büyüklükte, ters yönde akım geçer. P noktası iki damarın tam ortasındadır. Damarlar çok uzun ve ince kabul edilecek.",
            "The outgoing (A) and return (B) cores of the cable supplying an electric heater run in parallel, d = {d} cm apart (figure; the wires are perpendicular to the page). While the heater is on, core A carries I = {I} A {if:sg == 0|out of the page|into the page} and core B carries the same current in the opposite direction. The point P is midway between the cores. Treat the cores as very long and thin.",
            "Hin- (A) und Rückleiter (B) des Kabels eines Elektroheizgeräts verlaufen parallel im Abstand d = {d} cm (Abbildung; die Drähte stehen senkrecht zur Blattebene). Bei laufendem Gerät führt der Leiter A I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, der Leiter B den gleichen Strom in entgegengesetzter Richtung. Der Punkt P liegt genau in der Mitte zwischen den Leitern. Die Leiter gelten als sehr lang und dünn.")),
        },
        { // k3 pano içi bakır baralar
          vars: { I: { values: [100, 150, 200, 250] }, I2: { values: [100, 150, 200, 250] }, r1: { values: [4, 5, 10, 20] }, kk: { values: [2, 4, 5] }, d: { values: [5, 8, 10, 16] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.rect(12, 22, 276, 90, "ghost") + f.text(280, 100, f.t({ tr: "pano", en: "panel", de: "Verteiler" }), { a: "end", cls: "mut" })),
          text: X((w) => w("Bir elektrik panosunda aralarında d = {d} cm uzaklık bulunan iki uzun bakır bara paralel döşenmiştir (şekil; baralar kâğıt düzlemine diktir). A barasından {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B barasından {if:sg == 0|sayfadan içeri|sayfadan dışarı} doğru I = {I2} A akım geçmektedir. P noktası iki baranın tam ortasındadır; baralar ince ve çok uzun kabul edilecek.",
            "Two long copper busbars, d = {d} cm apart, run in parallel inside a switchboard (figure; the busbars are perpendicular to the page). Busbar A carries I = {I} A {if:sg == 0|out of the page|into the page}, busbar B carries I = {I2} A {if:sg == 0|into the page|out of the page}. The point P is midway between the busbars; treat them as thin and very long.",
            "In einem Schaltschrank verlaufen zwei lange Kupferschienen im Abstand d = {d} cm parallel (Abbildung; die Schienen stehen senkrecht zur Blattebene). Schiene A führt I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, Schiene B führt I = {I2} A {if:sg == 0|in die Ebene hinein|aus der Ebene heraus}. Der Punkt P liegt genau in der Mitte zwischen den Schienen; sie gelten als dünn und sehr lang.")),
        },
        { // k4 hoparlör kabloları
          vars: { I: { values: [1, 2, 3, 4] }, I2: "I", r1: { values: [1, 2, 4, 5] }, kk: { values: [2, 4, 5] }, d: { values: [1, 2, 4, 5] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.box(200, 90, 90, 20, f.t({ tr: "hoparlör", en: "speaker", de: "Lautsprecher" }))),
          text: X((w) => w("Bir hoparlöre giden iki paralel kablo iletkeni (A ve B), birbirinden d = {d} cm uzaktadır (şekil; iletkenler kâğıt düzlemine diktir). Hoparlörün sinyal akımının bir anında A'dan {if:sg == 0|sayfadan dışarı|sayfadan içeri} doğru I = {I} A, B'den aynı büyüklükte ve ters yönde akım geçer. P noktası iki iletkenin tam ortasındadır. İletkenler uzun ve ince kabul edilecek.",
            "Two parallel cable conductors (A and B) leading to a loudspeaker are d = {d} cm apart (figure; the conductors are perpendicular to the page). At one instant of the signal, A carries I = {I} A {if:sg == 0|out of the page|into the page} and B carries the same current in the opposite direction. The point P is midway between the conductors. Treat the conductors as long and thin.",
            "Zwei parallele Kabelleiter (A und B) zu einem Lautsprecher haben den Abstand d = {d} cm (Abbildung; die Leiter stehen senkrecht zur Blattebene). In einem Augenblick des Signals führt A I = {I} A {if:sg == 0|aus der Ebene heraus|in die Ebene hinein}, B den gleichen Strom in entgegengesetzter Richtung. Der Punkt P liegt genau in der Mitte zwischen den Leitern. Die Leiter gelten als lang und dünn.")),
        },
        { // k5 kaynak makinesi kabloları
          vars: { I: { values: [100, 120, 160, 200] }, I2: "I", r1: { values: [5, 8, 10, 20] }, kk: { values: [2, 4, 5] }, d: { values: [10, 16, 20, 25] }, sg: { values: [0, 1] }, B1: "20 * I / r1", B2: "B1 / kk", Bm: "40 * (I + I2) / d" },
          where: ex2,
          figure: (v, f) => ikili(f, v, ["A", "B"], (f) => f.box(8, 90, 90, 20, f.t({ tr: "kaynak", en: "welder", de: "Schweißgerät" }))),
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
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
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
          figure: (v, f) => bob(f, { ust: "N = " + v.N + " " + f.t({ tr: "sarım", en: "turns", de: "Windungen" }), alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
          text: X((w) => w("Bir fizik laboratuvarında, uzunluğu L = {L} cm olan ve üzerine N = {N} sarım yalıtkan tel sarılmış uzun bir bobinden I = {I} A akım geçiriliyor. Bobinin içindeki, orta bölgedeki manyetik alanın büyüklüğü kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A long coil in a physics lab, of length L = {L} cm, carries I = {I} A through N = {N} turns of insulated wire. What is the magnitude of the magnetic field in the middle region inside the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Durch eine lange Spule im Physiklabor der Länge L = {L} cm mit N = {N} Windungen isolierten Drahtes fließt I = {I} A. Wie groß ist in mT das Magnetfeld im mittleren Bereich im Inneren der Spule? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k2 sarım yoğunluğu cm başına verilir
          vars: { nc: { values: [10, 20, 25, 40, 50] }, I: { values: [0.5, 1, 1.5, 2, 3] }, n: "100 * nc", IA: "I", Bm: "0.04 * pi * nc * I" },
          unit: "mT", answer: "Bm", distractors: ["Bm / 100", "Bm / 2", "Bm * 2", "Bm * 100"],
          figure: (v, f) => bob(f, { ust: f.t({ tr: "her cm'de " + v.nc + " sarım", en: v.nc + " turns per cm", de: v.nc + " Windungen pro cm" }), alt: f.t({ tr: "uzun bobin", en: "long coil", de: "lange Spule" }), sol: "I = " + f.n(v.I) + " A", cek: false }),
          text: X((w) => w("Bir öğrenci, karton boruya her santimetrede {nc} sarım olacak biçimde tek katman tel sarıyor ve bobinden I = {I} A akım geçiriyor. Bobin çok uzun kabul edilirse içindeki manyetik alanın büyüklüğü kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "A student winds a single layer of wire on a cardboard tube with {nc} turns per centimetre and sends I = {I} A through it. Treating the coil as very long, what is the magnitude of the magnetic field inside it, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Eine Schülerin wickelt eine einlagige Drahtwicklung mit {nc} Windungen pro Zentimeter auf ein Papprohr und schickt I = {I} A hindurch. Wie groß ist in mT das Magnetfeld im Inneren, wenn die Spule als sehr lang gilt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k3 röle bobini, mA
          vars: { N: { values: [1000, 1500, 2000, 3000] }, L: { values: [2, 3, 4, 5] }, I: { values: [20, 40, 50, 100] }, n: "100 * N / L", IA: "I / 1000", Bm: "0.04 * pi * N * (I / 1000) / L" },
          unit: "mT", answer: "Bm", distractors: ["Bm * 1000", "Bm / 100", "Bm / 2", "Bm * 2"],
          figure: (v, f) => bob(f, { ust: f.t({ tr: "röle", en: "relay", de: "Relais" }) + ": N = " + v.N, alt: "L = " + v.L + " cm", sol: "I = " + v.I + " mA", cek: false }),
          text: X((w) => w("Bir rölenin bobininde N = {N} sarım tel, L = {L} cm'lik bir uzunluğa düzgün sarılmıştır. Röle çalışırken bobinden I = {I} mA akım geçiyor. Bobinin ortasındaki manyetik alanı uzun bobin yaklaşımıyla hesaplayınız (demir çekirdeğin etkisi dikkate alınmayacak); alan kaç mT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The coil of a relay has N = {N} turns of wire wound uniformly over a length L = {L} cm. While the relay operates the coil carries I = {I} mA. Using the long-coil approximation (ignore the effect of the iron core), what is the magnetic field at the middle of the coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die Spule eines Relais hat N = {N} Windungen, gleichmäßig auf einer Länge L = {L} cm gewickelt. Im Betrieb führt sie I = {I} mA. Wie groß ist in mT das Magnetfeld in der Spulenmitte nach der Näherung für lange Spulen (Eisenkern bleibt unberücksichtigt)? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k4 elektromıknatıs (vinç)
          vars: { N: { values: [2000, 4000, 5000] }, L: { values: [40, 50, 80] }, I: { values: [5, 8, 10] }, n: "100 * N / L", IA: "I", Bm: "0.04 * pi * N * I / L" },
          unit: "mT", answer: "Bm", distractors: ["Bm / 1000", "Bm * 4", "Bm / 100", "Bm * 2"],
          figure: (v, f) => bob(f, { ust: f.t({ tr: "vinç elektromıknatısı", en: "crane electromagnet", de: "Kranelektromagnet" }) + ": N = " + v.N, alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
          text: X((w) => w("Bir hurdalık vincinin elektromıknatısının sargısı, L = {L} cm uzunluğa sarılmış N = {N} sarımdan oluşuyor. Sargıdan I = {I} A akım geçerken hava çekirdekli kabul edilen sargının içindeki manyetik alan kaç mT olur? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The winding of a scrapyard crane's electromagnet has N = {N} turns over a length L = {L} cm. With I = {I} A in the winding, what is the magnetic field inside the winding, treated as an air-core coil, in mT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die Wicklung des Elektromagneten eines Schrottplatzkrans hat N = {N} Windungen auf einer Länge L = {L} cm. Wie groß ist in mT das Magnetfeld im Inneren der als luftgefüllt betrachteten Wicklung bei I = {I} A? (μ₀ = 4π·10⁻⁷ T·m/A)")),
        },
        { // k5 ince bobin, μT, pusula karşılaştırması
          vars: { N: { values: [100, 200, 250, 400] }, L: { values: [10, 20, 25, 40] }, I: { values: [0.05, 0.1, 0.2, 0.25] }, n: "100 * N / L", IA: "I", Bm: "40 * pi * N * I / L" },
          unit: "μT", decimals: 1, answer: "Bm", distractors: ["Bm / 1000", "Bm * 1000", "Bm / 2", "Bm / 100"],
          figure: (v, f) => bob(f, { ust: "N = " + v.N + " " + f.t({ tr: "sarım", en: "turns", de: "Windungen" }), alt: "L = " + v.L + " cm", sol: "I = " + (v.I * 1000) + " mA" }),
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
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "manyetizma-bobin",
      unit: "mT", decimals: 2,
      scenarios: [
        { // k1 kare çerçeveli bobin: tel boyundan sarım sayısı
          vars: { N: { values: [200, 300, 400, 500] }, a: { values: [4, 5, 10] }, L: { values: [25, 40, 50] }, I: { values: [1, 2, 3] }, ell: "N * a * 0.04", Bm: "0.04 * pi * N * I / L" },
          where: ex("ell", 2),
          answer: "Bm", distractors: ["Bm * 4", "Bm * 2", "Bm / 4", "Bm / 100"],
          figure: (v, f) => bob2(f, { ust: f.t({ tr: "tel boyu", en: "wire length", de: "Drahtlänge" }) + " ℓ = " + v.ell + " m, " + f.t({ tr: "kare kenarı", en: "square side", de: "Quadratseite" }) + " a = " + v.a + " cm", alt: "L = " + v.L + " cm", sol: "I = " + v.I + " A" }),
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
          figure: (v, f) => bob2(f, { ust: f.t({ tr: "tel çapı", en: "wire diameter", de: "Drahtdurchmesser" }) + " d = " + f.n(v.d) + " mm, " + f.t({ tr: "sıkı tek sıra", en: "one tight layer", de: "eine dichte Lage" }), alt: "L = " + v.L + " cm", sol: "I = " + f.n(v.I) + " A" }),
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
          figure: (v, f) => bob2(f, { ust: "ε = " + v.eps + " V, " + f.t({ tr: "bobin direnci", en: "coil resistance", de: "Spulenwiderstand" }) + " R = " + v.R + " Ω", alt: "L = " + v.L + " cm, N = " + v.N, sol: "" }),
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
          figure: (v, f) => { const s = f.svg(300, 215), M = Math.max(v.L1, v.L2), w1 = (200 * v.L1) / M, w2 = (200 * v.L2) / M; s.add(f.bobin(50, 34, w1, 34, 8, { akim: 1, uclar: 12 }), f.text(150, 14, f.t({ tr: "önce", en: "before", de: "vorher" }) + ": I = " + v.I1 + " A, B = " + v.B1 + " mT", { halo: true }), f.dimH(50, 50 + w1, 90, "L = " + v.L1 + " cm", true), f.bobin(50, 140, w2, 34, 8, { akim: 1, uclar: 12 }), f.text(150, 124, f.t({ tr: "sonra", en: "after", de: "nachher" }) + ": I = " + v.I2 + " A", { halo: true }), f.dimH(50, 50 + w2, 196, "L′ = " + v.L2 + " cm", true)); return s; },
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
          figure: (v, f) => { const s = f.svg(300, 160); s.add(f.bobin(60, 50, 180, 28, 8, { akim: 1 }), f.bobin(60, 30, 180, 68, 8, { akim: 0, uclar: 0 }), f.text(150, 14, f.t({ tr: "iç kat", en: "inner", de: "innen" }) + " N₁ = " + v.N1 + ", " + f.t({ tr: "dış kat", en: "outer", de: "außen" }) + " N₂ = " + v.N2 + " (" + f.t({ tr: "zıt yönlü", en: "opposite", de: "gegensinnig" }) + ")", { halo: true }), f.text(150, 116, "I = " + v.I + " A (" + f.t({ tr: "iki kat seri", en: "layers in series", de: "Lagen in Reihe" }) + ")", { halo: true }), f.dimH(60, 240, 142, "L = " + v.L + " cm", true)); return s; },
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

  // ---------- Aile "manyetizma-bobin" (açık uçlu / yazılı): sarım yoğunluğu, alan, kutup, kısaltılan bobinde akım ----------
  { // blok kapsamı
    const bobY = (f, v, ad, dek) => {
      const s = f.svg(300, 150);
      s.add(f.bobin(60, 40, 180, 50, 8, { akim: v.sg === 0 ? 1 : -1 }), f.text(150, 18, ad + ": N = " + v.N + " " + f.t({ tr: "sarım", en: "turns", de: "Windungen" }), { halo: true }), f.text(40, 66, "X", { cls: "b", halo: true }), f.text(260, 66, "Y", { cls: "b", halo: true }), f.text(150, 108, "I = " + f.n(v.I) + " A", { halo: true }), f.dimH(60, 240, 134, "L = " + v.L + " cm", true));
      if (dek) s.add(dek(f));
      return s;
    };
    const wh = ["abs(n - round(n)) < 0.000001", "abs(100 * I2 - round(100 * I2)) < 0.000001"];
    const gen = (N, L, I, q) => ({ N: { values: N }, L: { values: L }, I: { values: I }, q: { values: q }, sg: { values: [0, 1] }, n: "100 * N / L", Bm: "0.04 * pi * N * I / L", I2: "I / q" });
    QB.add({
      id: "fiz10-manyetizma-bobin-yazili", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
      aile: "manyetizma-bobin",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "sarım/m", answer: "n", decimals: 0,
          text: L3("Bobinin birim uzunluğundaki sarım sayısı (sarım yoğunluğu) n kaç sarım/m'dir?", "What is the number of turns per unit length n of the coil, in turns/m?", "Wie groß ist die Windungszahl pro Längeneinheit n der Spule in Windungen/m?"),
          solution: L3("n = N / L = {N} / {=L/100:2} m = {n} sarım/m.", "n = N / L = {N} / {=L/100:2} m = {n} turns/m.", "n = N / L = {N} / {=L/100:2} m = {n} Windungen/m.") },
        { kind: "number", points: 3, unit: "mT", answer: "Bm", decimals: 2,
          text: L3("Bobinin içindeki orta bölgede manyetik alanın büyüklüğü kaç mT'dir?", "What is the magnitude of the magnetic field in the middle region inside the coil, in mT?", "Wie groß ist in mT der Betrag des Magnetfeldes im mittleren Bereich im Inneren der Spule?"),
          partial: [{ points: 1, text: L3("B = μ₀·n·I bağıntısını yazar.", "Writes B = μ₀·n·I.", "Schreibt B = μ₀·n·I auf.") }],
          solution: L3("B = μ₀·n·I = 4π·10⁻⁷ · {n} · {=I:2} T = {Bm:2} mT.", "B = μ₀·n·I = 4π·10⁻⁷ · {n} · {=I:2} T = {Bm:2} mT.", "B = μ₀·n·I = 4π·10⁻⁷ · {n} · {=I:2} T = {Bm:2} mT.") },
        { kind: "select", points: 1,
          text: L3("Şekilde ön yüzdeki tellerde akımın yönü oklarla gösterilmiştir. Bobinin X ucu hangi kutup gibi davranır?", "The arrows in the figure show the direction of the current in the front wires. Which pole does end X of the coil behave as?", "Die Pfeile in der Abbildung zeigen die Stromrichtung in den vorderen Windungen. Wie verhält sich das Ende X der Spule?"),
          options: [L3("N kutbu", "N pole", "Nordpol"), L3("S kutbu", "S pole", "Südpol")],
          answer: "if(sg == 0, 1, 2)",
          solution: L3("Sağ el kuralı: dört parmak akımın dolandığı yönü gösterirse başparmak bobinin içindeki alan yönünü, yani N ucunu gösterir. Ön tellerde akım {if:sg == 0|aşağıdan yukarı|yukarıdan aşağı} olduğundan alan {if:sg == 0|sola (X ucuna)|sağa (Y ucuna)} doğrudur; X ucu {if:sg == 0|N|S} kutbu gibi davranır.", "Right-hand rule: if the fingers curl in the direction of the current, the thumb gives the field inside the coil, i.e. the N end. The current in the front wires runs {if:sg == 0|upwards|downwards}, so the field points {if:sg == 0|to the left (towards X)|to the right (towards Y)}; X behaves as the {if:sg == 0|N|S} pole.", "Rechte-Hand-Regel: Zeigen die Finger in Stromrichtung, zeigt der Daumen die Feldrichtung im Inneren, also den Nordpol. Der Strom in den vorderen Windungen läuft {if:sg == 0|aufwärts|abwärts}, das Feld zeigt also {if:sg == 0|nach links (zu X)|nach rechts (zu Y)}; X verhält sich wie der {if:sg == 0|Nord|Süd}pol.") },
        { kind: "number", points: 3, unit: "A", answer: "I2", decimals: 2,
          text: L3("Sarım sayısı değişmeden bobin L′ = L / {q} uzunluğuna sıkıştırılıyor. Bobinin içindeki alanın büyüklüğü ilk değerinde kalacaksa akım kaç A olmalıdır?", "Without changing the number of turns, the coil is compressed to a length L′ = L / {q}. What current, in A, keeps the field inside the coil at its original value?", "Ohne die Windungszahl zu ändern, wird die Spule auf die Länge L′ = L / {q} gestaucht. Welche Stromstärke in A hält das Feld im Inneren auf dem ursprünglichen Wert?"),
          partial: [{ points: 1, text: L3("Sarım yoğunluğunun {q} katına çıktığını belirtir.", "States that the turn density becomes {q} times larger.", "Stellt fest, dass die Windungsdichte {q}-mal größer wird.") }],
          solution: L3("n′ = N / L′ = {q}·n olur. B = μ₀·n′·I′ = μ₀·n·I ⇒ I′ = I / {q} = {=I:2} / {q} = {I2:2} A.", "n′ = N / L′ = {q}·n. B = μ₀·n′·I′ = μ₀·n·I ⇒ I′ = I / {q} = {=I:2} / {q} = {I2:2} A.", "n′ = N / L′ = {q}·n. B = μ₀·n′·I′ = μ₀·n·I ⇒ I′ = I / {q} = {=I:2} / {q} = {I2:2} A.") },
      ],
      scenarios: [
        { // k1 laboratuvar bobini
          vars: gen([400, 500, 800, 1000], [20, 25, 40, 50], [1, 2, 3, 4], [2, 4, 5]),
          where: wh,
          figure: (v, f) => bobY(f, v, f.t({ tr: "laboratuvar bobini", en: "lab coil", de: "Laborspule" })),
          text: X((w) => w("Bir fizik laboratuvarında, uzunluğu L = {L} cm olan uzun bir makaraya N = {N} sarım yalıtkan tel sarılmıştır. Makaradan I = {I} A akım geçmektedir; ön yüzdeki tellerde akımın yönü şekilde oklarla verilmiştir. Bobinin sol ucu X, sağ ucu Y ile adlandırılmıştır. (μ₀ = 4π·10⁻⁷ T·m/A; bobin uzun kabul edilecek.)",
            "In a physics lab N = {N} turns of insulated wire are wound on a long former of length L = {L} cm. The coil carries I = {I} A; the arrows in the figure show the current in the front wires. The left end of the coil is called X and the right end Y. (μ₀ = 4π·10⁻⁷ T·m/A; treat the coil as long.)",
            "In einem Physiklabor sind N = {N} Windungen isolierten Drahtes auf einen langen Wickelkörper der Länge L = {L} cm gewickelt. Die Spule führt I = {I} A; die Pfeile in der Abbildung zeigen den Strom in den vorderen Windungen. Das linke Ende heißt X, das rechte Y. (μ₀ = 4π·10⁻⁷ T·m/A; die Spule gilt als lang.)")),
        },
        { // k2 röle bobini
          vars: gen([1000, 1500, 2000, 3000], [2, 3, 4, 5], [0.1, 0.2, 0.5], [2, 4, 5]),
          where: wh,
          figure: (v, f) => bobY(f, v, f.t({ tr: "röle bobini", en: "relay coil", de: "Relaisspule" })),
          text: X((w) => w("Bir rölenin bobininde N = {N} sarım tel, L = {L} cm'lik bir uzunluğa düzgün sarılmıştır. Röle çalışırken bobinden I = {I} A akım geçer; ön yüzdeki tellerde akımın yönü şekilde oklarla verilmiştir. Sol uç X, sağ uç Y ile adlandırılmıştır. (μ₀ = 4π·10⁻⁷ T·m/A; demir çekirdeğin etkisi ve uç etkileri dikkate alınmayacak.)",
            "The coil of a relay has N = {N} turns of wire wound evenly over a length L = {L} cm. While the relay operates the coil carries I = {I} A; the arrows in the figure show the current in the front wires. The left end is called X and the right end Y. (μ₀ = 4π·10⁻⁷ T·m/A; ignore the iron core and end effects.)",
            "Die Spule eines Relais hat N = {N} Windungen, gleichmäßig auf einer Länge L = {L} cm gewickelt. Im Betrieb führt sie I = {I} A; die Pfeile in der Abbildung zeigen den Strom in den vorderen Windungen. Das linke Ende heißt X, das rechte Y. (μ₀ = 4π·10⁻⁷ T·m/A; Eisenkern und Randeffekte bleiben unberücksichtigt.)")),
        },
        { // k3 vinç elektromıknatısı
          vars: gen([2000, 4000, 5000], [40, 50, 80], [5, 8, 10], [2, 4, 5]),
          where: wh,
          figure: (v, f) => bobY(f, v, f.t({ tr: "vinç elektromıknatısı", en: "crane electromagnet", de: "Kranelektromagnet" })),
          text: X((w) => w("Bir hurdalık vincinin elektromıknatısının sargısı, L = {L} cm uzunluğa sarılmış N = {N} sarımdan oluşur. Sargıdan I = {I} A akım geçer; ön yüzdeki tellerde akımın yönü şekilde oklarla verilmiştir. Sargının sol ucu X, sağ ucu Y ile adlandırılmıştır. (μ₀ = 4π·10⁻⁷ T·m/A; sargı hava çekirdekli ve uzun kabul edilecek.)",
            "The winding of a scrapyard crane's electromagnet consists of N = {N} turns over a length L = {L} cm. It carries I = {I} A; the arrows in the figure show the current in the front wires. The left end of the winding is called X and the right end Y. (μ₀ = 4π·10⁻⁷ T·m/A; treat the winding as air-cored and long.)",
            "Die Wicklung des Elektromagneten eines Schrottplatzkrans besteht aus N = {N} Windungen auf einer Länge L = {L} cm. Sie führt I = {I} A; die Pfeile in der Abbildung zeigen den Strom in den vorderen Windungen. Das linke Ende der Wicklung heißt X, das rechte Y. (μ₀ = 4π·10⁻⁷ T·m/A; die Wicklung gilt als luftgefüllt und lang.)")),
        },
        { // k4 kapı kilidi solenoidi
          vars: gen([600, 800, 1200, 1500], [3, 4, 5, 6], [0.25, 0.5, 1, 2], [2, 4, 5]),
          where: wh,
          figure: (v, f) => bobY(f, v, f.t({ tr: "kilit solenoidi", en: "lock solenoid", de: "Schlossmagnet" })),
          text: X((w) => w("Bir kapı kilidinin solenoidinde N = {N} sarım tel, L = {L} cm'lik bir uzunluğa sarılmıştır. Kilit açılırken solenoidden I = {I} A akım geçer; ön yüzdeki tellerde akımın yönü şekilde oklarla verilmiştir. Sol uç X, sağ uç Y ile adlandırılmıştır. (μ₀ = 4π·10⁻⁷ T·m/A; uç etkileri ve çekirdek dikkate alınmayacak.)",
            "The solenoid of a door lock has N = {N} turns of wire over a length L = {L} cm. While the lock opens it carries I = {I} A; the arrows in the figure show the current in the front wires. The left end is called X and the right end Y. (μ₀ = 4π·10⁻⁷ T·m/A; ignore end effects and the core.)",
            "Der Solenoid eines Türschlosses hat N = {N} Windungen auf einer Länge L = {L} cm. Beim Öffnen führt er I = {I} A; die Pfeile in der Abbildung zeigen den Strom in den vorderen Windungen. Das linke Ende heißt X, das rechte Y. (μ₀ = 4π·10⁻⁷ T·m/A; Randeffekte und Kern bleiben unberücksichtigt.)")),
        },
        { // k5 öğrenci bobini (karton boru, pil)
          vars: gen([200, 300, 400, 600], [10, 15, 20, 30], [0.5, 1, 1.5, 2], [2, 4, 5]),
          where: wh,
          figure: (v, f) => bobY(f, v, f.t({ tr: "karton boru bobini", en: "cardboard-tube coil", de: "Papprohrspule" })),
          text: X((w) => w("Bir öğrenci, uzunluğu L = {L} cm olan bir karton boruya N = {N} sarım bakır tel sarıp uçlarını bir pile bağlıyor; bobinden I = {I} A akım geçiyor. Ön yüzdeki tellerde akımın yönü şekilde oklarla verilmiştir. Bobinin sol ucu X, sağ ucu Y ile adlandırılmıştır. (μ₀ = 4π·10⁻⁷ T·m/A; bobin uzun kabul edilecek.)",
            "A student winds N = {N} turns of copper wire on a cardboard tube of length L = {L} cm and connects its ends to a cell; the coil carries I = {I} A. The arrows in the figure show the current in the front wires. The left end of the coil is called X and the right end Y. (μ₀ = 4π·10⁻⁷ T·m/A; treat the coil as long.)",
            "Eine Schülerin wickelt N = {N} Windungen Kupferdraht auf ein Papprohr der Länge L = {L} cm und schließt die Enden an eine Zelle an; die Spule führt I = {I} A. Die Pfeile in der Abbildung zeigen den Strom in den vorderen Windungen. Das linke Ende der Spule heißt X, das rechte Y. (μ₀ = 4π·10⁻⁷ T·m/A; die Spule gilt als lang.)")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-tel-kuvvet" (kolay): alana dik telin kuvveti F = B·I·L ----------
  { // blok kapsamı
        QB.add({
      id: "fiz10-manyetizma-tel-kuvvet-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
      aile: "manyetizma-tel-kuvvet",
      unit: "N", decimals: 2,
      steps: X((w) => [
        w("SI birimleri: B = {BT} T, I = {IA} A, L = {Lm} m. (Akım alana diktir, sin90° = 1.)", "SI units: B = {BT} T, I = {IA} A, L = {Lm} m. (The current is perpendicular to the field, sin90° = 1.)", "SI-Einheiten: B = {BT} T, I = {IA} A, L = {Lm} m. (Der Strom steht senkrecht zum Feld, sin90° = 1.)"),
        w("F = B·I·L = {BT} · {IA} · {Lm} = {=BT*IA*Lm:4} N = {F:2} {if:kurgu == 1|mN|{if:kurgu == 4|mN|N}}.", "F = B·I·L = {BT} · {IA} · {Lm} = {=BT*IA*Lm:4} N = {F:2} {if:kurgu == 1|mN|{if:kurgu == 4|mN|N}}.", "F = B·I·L = {BT} · {IA} · {Lm} = {=BT*IA*Lm:4} N = {F:2} {if:kurgu == 1|mN|{if:kurgu == 4|mN|N}}."),
      ]),
      scenarios: [
        { // k1 kutuplar arasında bakır çubuk, mN
          vars: { BT: { values: [0.05, 0.1, 0.2, 0.4] }, IA: { values: [2, 4, 5, 10] }, L: { values: [5, 8, 10, 20] }, Lm: "L / 100", F: "1000 * BT * IA * Lm" },
          unit: "mN", answer: "F", distractors: ["F / 10", "F * 10", "F / 100", "F / 1000"],
          figure: (v, f) => { const s = f.svg(300, 150); s.add(f.rect(70, 24, 160, 88, "ghost"), f.alanDik(86, 230, 40, 110, 60), f.akimTeli(30, 70, 270, 70, { et: "", off: -14 }), f.text(150, 12, "B = " + f.n(v.BT) + " T (" + f.t({ tr: "kâğıda dik, içeri", en: "into page", de: "in die Ebene hinein" }) + ")", { halo: true }), f.text(50, 56, "I = " + v.IA + " A", { halo: true }), f.dimH(70, 230, 128, "L = " + v.L + " cm", true)); return s; },
          text: X((w) => w("Bir mıknatısın kutupları arasındaki düzgün manyetik alan (B = {BT} T) kâğıt düzlemine diktir ve alan yalnızca L = {L} cm'lik bölgede vardır. Alana dik, yatay bir bakır çubuktan I = {IA} A akım geçiyor (şekil). Çubuğun alan içindeki L uzunluğuna etki eden manyetik kuvvetin büyüklüğü kaç mN'dir?",
            "The uniform magnetic field between the poles of a magnet (B = {BT} T) is perpendicular to the page and exists only over a region of width L = {L} cm. A horizontal copper rod perpendicular to the field carries I = {IA} A (figure). What is the magnitude of the magnetic force on the length L of the rod inside the field, in mN?",
            "Das homogene Magnetfeld zwischen den Polen eines Magneten (B = {BT} T) steht senkrecht zur Blattebene und besteht nur über einen Bereich der Breite L = {L} cm. Ein waagerechter Kupferstab senkrecht zum Feld führt I = {IA} A (Abbildung). Wie groß ist in mN die magnetische Kraft auf die Länge L des Stabes im Feld?")),
        },
        { // k2 hoparlör ses bobini: toplam tel boyu
          vars: { BT: { values: [0.5, 0.8, 1, 1.2] }, IA: { values: [0.5, 1, 1.5, 2] }, ell: { values: [10, 12, 15, 20] }, Lm: "ell", F: "BT * IA * Lm" },
          where: ex("F", 2),
          unit: "N", answer: "F", distractors: ["F / 10", "F * 10", "F / 100", "F / 2"],
          figure: (v, f) => { const s = f.svg(300, 150); s.add(f.rect(40, 24, 220, 100, "ghost"), f.alanDik(60, 260, 40, 110, 68), f.bobin(100, 52, 100, 44, 6, { akim: 1, uclar: 0 }), f.text(150, 138, f.t({ tr: "ses bobini", en: "voice coil", de: "Schwingspule" }) + ": B = " + f.n(v.BT) + " T, I = " + f.n(v.IA) + " A", { halo: true })); return s; },
          text: X((w) => w("Bir hoparlörün ses bobinindeki telin alan içinde kalan toplam uzunluğu ℓ = {ell} m'dir. Tel, her noktasında kendisine dik olan B = {BT} T'lık manyetik alan içindedir ve telden I = {IA} A akım geçmektedir. Bobine etki eden toplam manyetik kuvvetin büyüklüğü kaç N'dur?",
            "The wire of a loudspeaker voice coil has a total length ℓ = {ell} m inside the field. At every point the wire is perpendicular to the magnetic field of B = {BT} T and carries I = {IA} A. What is the magnitude of the total magnetic force on the coil, in N?",
            "Der Draht der Schwingspule eines Lautsprechers hat im Feld eine Gesamtlänge ℓ = {ell} m. An jeder Stelle steht er senkrecht zum Magnetfeld B = {BT} T und führt I = {IA} A. Wie groß ist die gesamte magnetische Kraft auf die Spule in N?")),
        },
        { // k3 ray üzerindeki çubuk
          vars: { BT: { values: [0.1, 0.2, 0.5] }, IA: { values: [5, 10, 20] }, d: { values: [10, 20, 25, 30] }, Lm: "d / 100", F: "BT * IA * Lm" },
          where: ex("F", 2),
          unit: "N", answer: "F", distractors: ["F * 100", "F / 100", "F * 10", "F / 10"],
          figure: (v, f) => { const s = f.svg(330, 160); s.add(f.rect(70, 24, 180, 100, "ghost"), f.alanDik(92, 250, 58, 100, 32), f.line(70, 40, 250, 40, "ln thick"), f.line(70, 108, 250, 108, "ln thick"), f.line(140, 40, 140, 108, "ln thick"), f.arrow(172, 98, 172, 50, "acc"), f.text(262, 74, "I = " + v.IA + " A", { a: "start", halo: true }), f.dimV(52, 40, 108, "d = " + v.d + " cm", true), f.text(160, 140, "B = " + f.n(v.BT) + " T (" + f.t({ tr: "içeri", en: "into page", de: "hinein" }) + ")", { halo: true })); return s; },
          text: X((w) => w("Birbirine paralel, yatay ve aralarındaki uzaklık d = {d} cm olan iki iletken ray üzerine dik duran bir bakır çubuktan I = {IA} A akım geçiyor. Raylar ve çubuk, düzleme dik, B = {BT} T'lık düzgün bir manyetik alan içindedir (şekil). Çubuğa etki eden manyetik kuvvetin büyüklüğü kaç N'dur?",
            "A copper rod lying across two parallel horizontal conducting rails, d = {d} cm apart, carries I = {IA} A. The rails and rod are in a uniform magnetic field of B = {BT} T perpendicular to their plane (figure). What is the magnitude of the magnetic force on the rod, in N?",
            "Ein Kupferstab liegt quer über zwei parallelen waagerechten Leiterschienen im Abstand d = {d} cm und führt I = {IA} A. Schienen und Stab befinden sich in einem homogenen Magnetfeld von B = {BT} T senkrecht zu ihrer Ebene (Abbildung). Wie groß ist die magnetische Kraft auf den Stab in N?")),
        },
        { // k4 akım terazisi
          vars: { Bm: { values: [50, 100, 200] }, IA: { values: [0.5, 1, 2, 3] }, L: { values: [2, 4, 5] }, BT: "Bm / 1000", Lm: "L / 100", F: "1000 * BT * IA * Lm" },
          where: ex("F", 2),
          unit: "mN", answer: "F", distractors: ["F / 10", "F * 10", "F / 1000", "F * 1000"],
          figure: (v, f) => { const s = f.svg(300, 165); s.add(f.rect(40, 66, 220, 68, "ghost"), f.alanDik(52, 260, 76, 130, 44), f.polyline([[100, 16], [100, 98], [200, 98], [200, 16]], "ln thick"), f.arrow(128, 90, 172, 90, "acc"), f.text(150, 54, "I = " + f.n(v.IA) + " A", { halo: true }), f.dimH(100, 200, 148, "L = " + v.L + " cm", true), f.text(236, 150, "B = " + v.Bm + " mT", { halo: true })); return s; },
          text: X((w) => w("Bir akım terazisinde, dikdörtgen biçimli bir tel çerçevenin alt kenarı (uzunluğu L = {L} cm) kâğıt düzlemine dik B = {Bm} mT'lık düzgün bir manyetik alanın içindedir; çerçevenin diğer kenarları alanın dışındadır (şekil). Çerçeveden I = {IA} A akım geçerken alt kenara etki eden manyetik kuvvetin büyüklüğü kaç mN'dur?",
            "In a current balance the lower side (length L = {L} cm) of a rectangular wire frame lies in a uniform magnetic field of B = {Bm} mT perpendicular to the page, while the other sides are outside the field (figure). With I = {IA} A in the frame, what is the magnitude of the magnetic force on the lower side, in mN?",
            "In einer Stromwaage liegt die untere Seite (Länge L = {L} cm) eines rechteckigen Drahtrahmens in einem homogenen Magnetfeld von B = {Bm} mT senkrecht zur Blattebene; die übrigen Seiten liegen außerhalb des Feldes (Abbildung). Wie groß ist in mN die magnetische Kraft auf die untere Seite bei I = {IA} A im Rahmen?")),
        },
        { // k5 Dünya alanında uzun havai tel, μT
          vars: { Bu: { values: [30, 40, 50, 60] }, IA: { values: [100, 200, 500] }, L: { values: [50, 100, 200] }, BT: "Bu / 1000000", Lm: "L", F: "BT * IA * Lm" },
          where: ex("F", 2),
          unit: "N", answer: "F", distractors: ["F * 1000", "F / 1000", "F * 1000000", "F / 10"],
          figure: (v, f) => { const s = f.svg(300, 165); s.add(f.alanDik(60, 250, 22, 130, 100), f.kule(40, 70, 132), f.kule(260, 70, 132), f.line(40, 76, 260, 76, "ln thick"), f.arrow(120, 90, 180, 90, "acc"), f.text(150, 50, "I = " + v.IA + " A", { halo: true }), f.ground(20, 280, 132), f.dimH(40, 260, 150, "L = " + v.L + " m", true), f.text(150, 106, "B = " + v.Bu + " μT (" + f.t({ tr: "dik, içeri", en: "into page", de: "senkrecht hinein" }) + ")", { halo: true })); return s; },
          text: X((w) => w("İki direk arasında yatay olarak gerilmiş, L = {L} m uzunluğunda bir iletkenden I = {IA} A akım geçiyor. İletkenin bulunduğu yerde Dünya'nın manyetik alanı B = {Bu} μT'dır ve iletkene diktir (şekil). İletkene etki eden manyetik kuvvetin büyüklüğü kaç N'dur?",
            "A conductor of length L = {L} m stretched horizontally between two poles carries I = {IA} A. At its location Earth's magnetic field is B = {Bu} μT, perpendicular to the conductor (figure). What is the magnitude of the magnetic force on the conductor, in N?",
            "Ein waagerecht zwischen zwei Masten gespannter Leiter der Länge L = {L} m führt I = {IA} A. Am Ort des Leiters beträgt das Erdmagnetfeld B = {Bu} μT, senkrecht zum Leiter (Abbildung). Wie groß ist die magnetische Kraft auf den Leiter in N?")),
        },
      ],
    });
  }

  // ==================== aile-21 (K14 parti 18, #27): 10. sınıf manyetizma KOLAY +3 ====================
  // ---------- Aile "manyetizma-iki-tel" (kolay): iki uzun telin bir noktadaki bileşke alanı (B = 2·10⁻⁷·I / r) ----------
  { // blok kapsamı
    const ust = (f, x, y, s, a) => f.text(x, y, s, a ? { halo: true, a } : { halo: true });
    QB.add({
      id: "fiz10-manyetizma-iki-tel-net-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "manyetizma-iki-tel",
      unit: "μT", decimals: 1,
      scenarios: [
        { // k1 laboratuvar: zıt akımlı iki çubuk, tam ortadaki nokta → alanlar aynı yönde, toplanır
          vars: { I1: { values: [2, 3, 4, 5] }, I2: { values: [1, 2, 3, 4, 6] }, d: { values: [4, 5, 8, 10] }, B: "40 * (I1 + I2) / d" },
          where: ["I1 != I2", ex("B", 1)],
          answer: "B", distractors: ["40 * abs(I1 - I2) / d", "20 * (I1 + I2) / d", "2 * B", "2 * pi * B"],
          figure: (v, f) => { const s = f.svg(300, 120); s.add(f.dikTel(70, 55, true), ust(f, 70, 28, "I₁ = " + v.I1 + " A"), f.dikTel(230, 55, false), ust(f, 230, 28, "I₂ = " + v.I2 + " A"), f.dot(150, 55, 4), ust(f, 150, 38, "P"), f.dimH(70, 230, 92, "d = " + v.d + " cm", true)); return s; },
          text: X((w) => w("Bir laboratuvarda kâğıt düzlemine dik, uzun ve birbirine paralel iki bakır çubuk arasındaki uzaklık d = {d} cm'dir. Çubuklardan birinden sayfadan dışarı I₁ = {I1} A, ötekinden sayfadan içeri I₂ = {I2} A akım geçiyor. Çubukların tam ortasındaki P noktasında bileşke manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a lab, two long parallel copper rods perpendicular to the page are d = {d} cm apart. One carries I₁ = {I1} A out of the page, the other I₂ = {I2} A into the page. What is the magnitude, in μT, of the net magnetic field at the point P exactly midway between the rods? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einem Labor stehen zwei lange parallele Kupferstäbe senkrecht zur Blattebene im Abstand d = {d} cm. Einer führt I₁ = {I1} A aus der Ebene heraus, der andere I₂ = {I2} A in die Ebene hinein. Wie groß ist in μT das resultierende Magnetfeld im Punkt P genau in der Mitte zwischen den Stäben? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("P her çubuktan r = {=d/2:1} cm = {=d/200:3} m uzaktadır. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT.", "P is r = {=d/2:1} cm = {=d/200:3} m from each rod. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT.", "P ist von jedem Stab r = {=d/2:1} cm = {=d/200:3} m entfernt. B₁ = 2·10⁻⁷·{I1} / {=d/200:3} = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT."),
            w("Akımlar zıt yönlü olduğundan iki telin arasında alanlar aynı yöndedir ve toplanır: B = {=40*I1/d:1} + {=40*I2/d:1} = {B:1} μT.", "With opposite currents the two fields point the same way between the wires and add: B = {=40*I1/d:1} + {=40*I2/d:1} = {B:1} μT.", "Bei entgegengesetzten Strömen zeigen die Felder zwischen den Drähten in dieselbe Richtung und addieren sich: B = {=40*I1/d:1} + {=40*I2/d:1} = {B:1} μT."),
          ]),
        },
        { // k2 duvar içinde aynı yönde akım taşıyan iki düşey kablo, ortadaki pusula → alanlar zıt, çıkarılır
          vars: { I1: { values: [10, 16, 20, 25] }, I2: { values: [4, 5, 8, 10] }, d: { values: [20, 40, 50] }, B: "40 * (I1 - I2) / d" },
          where: ["I1 > I2", ex("B", 1)],
          answer: "B", distractors: ["40 * (I1 + I2) / d", "20 * (I1 - I2) / d", "2 * B", "B / 2"],
          figure: (v, f) => { const s = f.svg(300, 180); s.add(f.rect(40, 8, 220, 140, "ghost"), f.akimTeli(100, 140, 100, 16, { et: "", off: 14 }), f.akimTeli(200, 140, 200, 16, { et: "", off: -14 }), ust(f, 92, 40, "I₁ = " + v.I1 + " A", "end"), ust(f, 208, 40, "I₂ = " + v.I2 + " A", "start"), f.pusula(150, 90, 10), ust(f, 150, 70, "P"), f.dimH(100, 200, 156, "d = " + v.d + " cm", true)); return s; },
          text: X((w) => w("Bir binada duvarın içinden birbirine paralel, düşey ve uzun iki elektrik kablosu geçiyor; kablolar arası uzaklık d = {d} cm'dir. Kablolardan birinde I₁ = {I1} A, ötekinde I₂ = {I2} A akım vardır ve iki akım da yukarı doğrudur. Kabloların tam ortasındaki P noktasına konan pusulanın bulunduğu yerde, kabloların oluşturduğu bileşke manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Two long, parallel, vertical electric cables run inside a wall, d = {d} cm apart. One carries I₁ = {I1} A and the other I₂ = {I2} A, both upward. A compass is placed at the point P exactly midway between them. What is the net magnetic field of the cables at P, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einer Wand verlaufen zwei lange, parallele, senkrechte Stromkabel im Abstand d = {d} cm. Eines führt I₁ = {I1} A, das andere I₂ = {I2} A, beide nach oben. Im Punkt P genau in der Mitte steht ein Kompass. Wie groß ist in μT das resultierende Magnetfeld der Kabel in P? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("P her kablodan {=d/2:0} cm = {=d/200:2} m uzaktadır: B₁ = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT.", "P is {=d/2:0} cm = {=d/200:2} m from each cable: B₁ = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT.", "P ist von jedem Kabel {=d/2:0} cm = {=d/200:2} m entfernt: B₁ = {=40*I1/d:1} μT, B₂ = {=40*I2/d:1} μT."),
            w("Aynı yönlü akımlarda iki telin arasında alanlar zıt yöndedir: B = {=40*I1/d:1} − {=40*I2/d:1} = {B:1} μT.", "For currents in the same direction the fields oppose between the wires: B = {=40*I1/d:1} − {=40*I2/d:1} = {B:1} μT.", "Bei gleichgerichteten Strömen sind die Felder zwischen den Drähten entgegengesetzt: B = {=40*I1/d:1} − {=40*I2/d:1} = {B:1} μT."),
          ]),
        },
        { // k3 uzatma kablosunun iki damarı (zıt akım), damarların dışındaki nokta → fark
          vars: { I: { values: [4, 5, 8, 10, 16] }, r: { values: [0.5, 2] }, B: "20 * I / r - 20 * I / (r + 0.5)" },
          where: [ex("B", 1)],
          answer: "B", distractors: ["20 * I / r + 20 * I / (r + 0.5)", "20 * I / r", "20 * I / (r + 0.5)", "2 * B"],
          figure: (v, f) => { const s = f.svg(300, 135), k = v.r > 1 ? 60 : 100, x1 = 50, x2 = x1 + 0.5 * k, px = x2 + k * v.r; s.add(f.rect(x1 - 16, 38, x2 - x1 + 32, 34, "ghost"), f.dikTel(x1, 55, false, { r: 9 }), f.dikTel(x2, 55, true, { r: 9 }), ust(f, (x1 + x2) / 2, 24, "I = " + v.I + " A"), f.dot(px, 55, 4), ust(f, px, 38, "P"), f.dimH(x1, x2, 88, f.n(0.5) + " cm", true), f.dimH(x2, px, 108, "r = " + f.n(v.r) + " cm", true)); return s; },
          text: X((w) => w("Bir uzatma kablosunun içindeki iki damar birbirine paralel ve aralarındaki uzaklık 0,5 cm'dir. Prize takılı bir ısıtıcı çalışırken damarlardan I = {I} A'lik akım zıt yönlerde geçiyor (biri gidiş, öteki dönüş). Damarların bulunduğu doğru üzerinde, damarların dışında ve yakın damardan r = {r} cm uzaktaki P noktasında bileşke manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "The two conductors inside an extension cord are parallel and 0.5 cm apart. While a heater plugged into it is on, a current I = {I} A flows in opposite directions in the two conductors (out and back). On the line through the conductors, outside them, at the point P a distance r = {r} cm from the nearer conductor, what is the net magnetic field, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Die beiden Adern in einem Verlängerungskabel sind parallel und 0,5 cm voneinander entfernt. Während ein angeschlossener Heizlüfter läuft, fließt in den Adern I = {I} A in entgegengesetzten Richtungen (hin und zurück). Wie groß ist in μT das resultierende Magnetfeld im Punkt P auf der Verbindungslinie der Adern, außerhalb davon, r = {r} cm von der näheren Ader entfernt? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Yakın damar: B₁ = 2·10⁻⁷·{I} / {=r/100:3} = {=20*I/r:1} μT. Uzak damar r + 0,5 = {=r+0.5:1} cm uzakta: B₂ = {=20*I/(r+0.5):1} μT.", "Near conductor: B₁ = 2·10⁻⁷·{I} / {=r/100:3} = {=20*I/r:1} μT. Far conductor at r + 0.5 = {=r+0.5:1} cm: B₂ = {=20*I/(r+0.5):1} μT.", "Nahe Ader: B₁ = 2·10⁻⁷·{I} / {=r/100:3} = {=20*I/r:1} μT. Ferne Ader in r + 0,5 = {=r+0.5:1} cm: B₂ = {=20*I/(r+0.5):1} μT."),
            w("Zıt akımlarda tellerin dışında alanlar zıt yöndedir: B = {=20*I/r:1} − {=20*I/(r+0.5):1} = {B:1} μT.", "For opposite currents the fields oppose outside the wires: B = {=20*I/r:1} − {=20*I/(r+0.5):1} = {B:1} μT.", "Bei entgegengesetzten Strömen sind die Felder außerhalb der Drähte entgegengesetzt: B = {=20*I/r:1} − {=20*I/(r+0.5):1} = {B:1} μT."),
          ]),
        },
        { // k4 trafo merkezinde aynı yönlü iki bara, baraların dışındaki nokta → toplam
          vars: { I1: { values: [100, 200, 300, 400] }, I2: { values: [100, 200, 300] }, d: { values: [10, 20] }, x: { values: [10, 20, 30] }, B: "20 * I1 / x + 20 * I2 / (x + d)" },
          where: [ex("B", 1), "abs(I1 / x - I2 / (x + d)) > 1"],
          answer: "B", distractors: ["abs(20 * I1 / x - 20 * I2 / (x + d))", "20 * (I1 + I2) / x", "20 * I1 / x", "B / 2"],
          figure: (v, f) => { const s = f.svg(300, 125), xK = 40, xL = 40 + 4 * v.d, xP = xL + 4 * v.x; s.add(f.dikTel(xK, 50, true, { r: 9 }), f.dikTel(xL, 50, true, { r: 9 }), ust(f, xK, 24, "K"), ust(f, xL, 24, "L"), f.dot(xP, 50, 4), ust(f, xP, 32, "P"), f.dimH(xK, xL, 84, "d = " + v.d + " cm", true), f.dimH(xL, xP, 104, "x = " + v.x + " cm", true)); return s; },
          text: X((w) => w("Bir trafo merkezinde kâğıt düzlemine dik, uzun ve birbirine paralel K ve L bakır baralarından aynı yönde (sayfadan dışarı) akım geçiyor: K'de {I2} A, L'de {I1} A. Baralar arası uzaklık d = {d} cm'dir. Baraların bulunduğu doğru üzerinde, L barasından x = {x} cm uzaktaki (K'nın karşı tarafındaki) P noktasında bileşke manyetik alan kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In a substation, two long parallel copper busbars K and L, perpendicular to the page, carry currents in the same direction (out of the page): {I2} A in K and {I1} A in L. The busbars are d = {d} cm apart. On the line through them, at the point P a distance x = {x} cm from L (on the side away from K), what is the net magnetic field, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "In einem Umspannwerk führen zwei lange parallele Kupferschienen K und L senkrecht zur Blattebene Ströme in gleicher Richtung (aus der Ebene heraus): {I2} A in K und {I1} A in L. Die Schienen sind d = {d} cm voneinander entfernt. Wie groß ist in μT das resultierende Magnetfeld im Punkt P auf ihrer Verbindungslinie, x = {x} cm von L entfernt (auf der von K abgewandten Seite)? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("L'nin alanı: B_L = 2·10⁻⁷·{I1} / {=x/100:2} = {=20*I1/x:1} μT. K, P'den {=x+d:0} cm uzakta: B_K = {=20*I2/(x+d):1} μT.", "Field of L: B_L = 2·10⁻⁷·{I1} / {=x/100:2} = {=20*I1/x:1} μT. K is {=x+d:0} cm from P: B_K = {=20*I2/(x+d):1} μT.", "Feld von L: B_L = 2·10⁻⁷·{I1} / {=x/100:2} = {=20*I1/x:1} μT. K ist {=x+d:0} cm von P entfernt: B_K = {=20*I2/(x+d):1} μT."),
            w("Aynı yönlü akımlarda tellerin dışında alanlar aynı yöndedir: B = {=20*I1/x:1} + {=20*I2/(x+d):1} = {B:1} μT.", "For currents in the same direction the fields add outside the wires: B = {=20*I1/x:1} + {=20*I2/(x+d):1} = {B:1} μT.", "Bei gleichgerichteten Strömen addieren sich die Felder außerhalb der Drähte: B = {=20*I1/x:1} + {=20*I2/(x+d):1} = {B:1} μT."),
          ]),
        },
        { // k5 biri kâğıt düzleminde, öteki düzleme dik iki tel → alanlar birbirine dik
          vars: { s: { min: 1, max: 5 }, I1: "pick(s, 6, 15, 10, 20, 9)", r1: "pick(s, 4, 5, 4, 5, 4)", I2: "pick(s, 10, 20, 12, 15, 12)", r2: "pick(s, 5, 5, 2, 5, 4)", B: "sqrt((20 * I1 / r1) ^ 2 + (20 * I2 / r2) ^ 2)" },
          answer: "B", distractors: ["20 * I1 / r1 + 20 * I2 / r2", "abs(20 * I1 / r1 - 20 * I2 / r2)", "20 * I1 / r1", "20 * I2 / r2"],
          figure: (v, f) => { const s = f.svg(300, 150), xP = 210, yP = 30 + 12 * v.r1, xO = xP - 12 * v.r2; s.add(f.akimTeli(20, 30, 280, 30, { et: "I₁ = " + v.I1 + " A", off: -14 }), f.dikTel(xO, yP, true, { r: 9 }), f.text(xO - 14, yP, "I₂ = " + v.I2 + " A", { a: "end", halo: true }), f.dot(xP, yP, 4), f.text(xP + 10, yP, "P", { a: "start", halo: true }), f.dimV(xP + 34, 30, yP, "r₁ = " + v.r1 + " cm", false, true), f.dimH(xO, xP, yP + 24, "r₂ = " + v.r2 + " cm", true, true)); return s; },
          text: X((w) => w("Bir deney masasında, kâğıt düzleminde yatay duran uzun bir telden I₁ = {I1} A, kâğıt düzlemine dik duran uzun bir telden I₂ = {I2} A akım geçiyor; teller birbirine değmiyor. P noktası yatay telden r₁ = {r1} cm, dik telden r₂ = {r2} cm uzaktadır (şekil). P'de bileşke manyetik alanın büyüklüğü kaç μT'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "On a lab bench, a long horizontal wire lying in the plane of the page carries I₁ = {I1} A and a long wire perpendicular to the page carries I₂ = {I2} A; the wires do not touch. The point P is r₁ = {r1} cm from the horizontal wire and r₂ = {r2} cm from the perpendicular wire (see figure). What is the magnitude of the net magnetic field at P, in μT? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Auf einem Labortisch führt ein langer waagerechter Draht in der Blattebene I₁ = {I1} A und ein langer Draht senkrecht zur Blattebene I₂ = {I2} A; die Drähte berühren sich nicht. Der Punkt P ist r₁ = {r1} cm vom waagerechten und r₂ = {r2} cm vom senkrechten Draht entfernt (Abbildung). Wie groß ist in μT das resultierende Magnetfeld in P? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Yatay telin P'deki alanı kâğıt düzlemine diktir: B₁ = {=20*I1/r1:1} μT. Dik telin alanı ise kâğıt düzlemindedir: B₂ = {=20*I2/r2:1} μT.", "The horizontal wire's field at P is perpendicular to the page: B₁ = {=20*I1/r1:1} μT. The perpendicular wire's field lies in the page: B₂ = {=20*I2/r2:1} μT.", "Das Feld des waagerechten Drahts in P steht senkrecht zur Blattebene: B₁ = {=20*I1/r1:1} μT. Das Feld des senkrechten Drahts liegt in der Ebene: B₂ = {=20*I2/r2:1} μT."),
            w("Alanlar birbirine dik: B = √({=20*I1/r1:1}² + {=20*I2/r2:1}²) = {B:1} μT.", "The fields are perpendicular: B = √({=20*I1/r1:1}² + {=20*I2/r2:1}²) = {B:1} μT.", "Die Felder stehen senkrecht aufeinander: B = √({=20*I1/r1:1}² + {=20*I2/r2:1}²) = {B:1} μT."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-tel-oran" (kolay): tek düz telde B ∝ I / r — akım ya da uzaklık değişince alan kaç B? ----------
  {
    QB.add({
      id: "fiz10-manyetizma-tel-oran-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "manyetizma-tel-oran",
      unit: "B", decimals: 2,
      steps: X((w) => [
        w("Uzun düz telin alanı B = μ₀·I / (2π·r): akımla doğru, uzaklıkla ters orantılıdır.", "For a long straight wire B = μ₀·I / (2π·r): proportional to the current, inversely proportional to the distance.", "Für einen langen geraden Draht gilt B = μ₀·I / (2π·r): proportional zum Strom, umgekehrt proportional zum Abstand."),
        w("{if:kurgu == 2|B'/B = r₁ / r₂ = {r1} / {r2}|{if:kurgu == 3|B'/B = (I₂ / I₁)·(r₁ / r₂) = ({b} / {a})·({r1} / {r2})|{if:kurgu == 5|B'/B = r / (r + x) = {r1} / {=r1+x:0}|{if:kurgu == 4|Akımın yönü yalnız alanın yönünü değiştirir; büyüklük için B'/B = I₂ / I₁ = {I2} / {I1}|B'/B = I₂ / I₁ = {I2} / {I1}}}}} = {=ans:2}, yani alan {=ans:2}·B olur.",
          "{if:kurgu == 2|B'/B = r₁ / r₂ = {r1} / {r2}|{if:kurgu == 3|B'/B = (I₂ / I₁)·(r₁ / r₂) = ({b} / {a})·({r1} / {r2})|{if:kurgu == 5|B'/B = r / (r + x) = {r1} / {=r1+x:0}|{if:kurgu == 4|Reversing the current only changes the field's direction; for the magnitude B'/B = I₂ / I₁ = {I2} / {I1}|B'/B = I₂ / I₁ = {I2} / {I1}}}}} = {=ans:2}, so the field becomes {=ans:2}·B.",
          "{if:kurgu == 2|B'/B = r₁ / r₂ = {r1} / {r2}|{if:kurgu == 3|B'/B = (I₂ / I₁)·(r₁ / r₂) = ({b} / {a})·({r1} / {r2})|{if:kurgu == 5|B'/B = r / (r + x) = {r1} / {=r1+x:0}|{if:kurgu == 4|Die Stromumkehr ändert nur die Feldrichtung; für den Betrag gilt B'/B = I₂ / I₁ = {I2} / {I1}|B'/B = I₂ / I₁ = {I2} / {I1}}}}} = {=ans:2}, das Feld wird also {=ans:2}·B."),
      ]),
      scenarios: [
        { // k1 havai hat: gündüz ve akşam akımı, aynı yer noktası
          vars: { I1: { values: [200, 300, 400] }, I2: { values: [100, 150, 500, 600, 800] }, ans: "I2 / I1" },
          where: [ex("ans")],
          answer: "ans", distractors: ["I1 / I2", "2 * I2 / I1", "I2 / (2 * I1)", "(I2 / I1) * (I2 / I1)"],
          figure: (v, f) => { const s = f.svg(300, 130); s.add(f.akimTeli(30, 30, 270, 30, { et: "I: " + v.I1 + " A → " + v.I2 + " A", off: -14 }), f.ground(40, 260, 112), f.dot(210, 112, 4), f.text(224, 102, "P", { halo: true }), f.dimV(210, 30, 112, "h", false)); return s; },
          text: X((w) => w("Bir havai enerji hattının uzun ve düz iletkeninden gündüz I₁ = {I1} A akım geçerken, iletkenin tam altındaki P yer noktasında akımın oluşturduğu manyetik alanın büyüklüğü B'dir. Akşam saatlerinde hattın akımı I₂ = {I2} A oluyor. Aynı P noktasında alanın büyüklüğü kaç B olur?",
            "During the day the long straight conductor of an overhead power line carries I₁ = {I1} A, and the magnetic field of this current at the ground point P directly below it has magnitude B. In the evening the line carries I₂ = {I2} A. What is the magnitude of the field at the same point P, in terms of B?",
            "Tagsüber führt der lange gerade Leiter einer Freileitung I₁ = {I1} A; das Magnetfeld dieses Stroms am Bodenpunkt P genau darunter hat den Betrag B. Am Abend führt die Leitung I₂ = {I2} A. Wie groß ist das Feld im selben Punkt P, ausgedrückt in B?")),
        },
        { // k2 laboratuvar: algılayıcı telden uzaklaştırılıyor ya da yaklaştırılıyor
          vars: { r1: { values: [2, 3, 4, 6] }, r2: { values: [1, 4, 6, 8, 12] }, ans: "r1 / r2" },
          where: ["r1 != r2", ex("ans")],
          answer: "ans", distractors: ["r2 / r1", "(r1 / r2) * (r1 / r2)", "2 * r1 / r2", "r1 / (2 * r2)"],
          figure: (v, f) => { const s = f.svg(300, 130), k = Math.min(40, 220 / Math.max(v.r1, v.r2)), x1 = 50 + k * v.r1, x2 = 50 + k * v.r2; s.add(f.dikTel(50, 55, true), f.circle(x1, 55, 6, "ghost"), f.text(x1, 37, "1", { halo: true }), f.rect(x2 - 6, 49, 12, 12), f.text(x2, 33, "S", { cls: "b", halo: true }), f.dimH(50, x1, 82, "r₁ = " + v.r1 + " cm", true, true), f.dimH(50, x2, 104, "r₂ = " + v.r2 + " cm", true, true)); return s; },
          text: X((w) => w("Bir fizik laboratuvarında kâğıt düzlemine dik uzun bir iletkenden sabit akım geçiyor. İletkenden r₁ = {r1} cm uzaktaki 1 noktasında bulunan S manyetik alan algılayıcısı B büyüklüğünde alan ölçüyor. Algılayıcı, iletkenden r₂ = {r2} cm uzaktaki yeni yerine taşınıyor. Algılayıcı şimdi kaç B ölçer?",
            "In a physics lab a long conductor perpendicular to the page carries a constant current. A magnetic-field sensor S at point 1, r₁ = {r1} cm from the conductor, measures a field of magnitude B. The sensor is moved to a new place r₂ = {r2} cm from the conductor. What does it measure now, in terms of B?",
            "In einem Physiklabor führt ein langer Leiter senkrecht zur Blattebene einen konstanten Strom. Ein Magnetfeldsensor S im Punkt 1, r₁ = {r1} cm vom Leiter entfernt, misst ein Feld vom Betrag B. Der Sensor wird an eine neue Stelle r₂ = {r2} cm vom Leiter versetzt. Was misst er jetzt, ausgedrückt in B?")),
        },
        { // k3 öğrenci deneyi: hem akım hem uzaklık değişiyor
          vars: { a: { values: [2, 3, 4] }, b: { values: [1, 6, 8, 12] }, r1: { values: [2, 4, 5] }, r2: { values: [4, 8, 10] }, ans: "(b / a) * (r1 / r2)" },
          where: [ex("ans"), "ans != 1"],
          answer: "ans", distractors: ["(b / a) * (r2 / r1)", "(a / b) * (r1 / r2)", "b / a", "r1 / r2"],
          figure: (v, f) => { const s = f.svg(300, 150), y1 = 30 + 10 * v.r1, y2 = 30 + 10 * v.r2; s.add(f.akimTeli(20, 30, 280, 30, { et: "I: " + v.a + " A → " + v.b + " A", off: -14 }), f.dot(90, y1, 4), f.text(102, y1, "1", { a: "start", halo: true }), f.dot(200, y2, 4), f.text(188, y2, "2", { a: "end", halo: true }), f.dimV(76, 30, y1, "r₁ = " + v.r1 + " cm", true, true), f.dimV(214, 30, y2, "r₂ = " + v.r2 + " cm", false, true)); return s; },
          text: X((w) => w("Bir öğrenci, masaya gerdiği uzun düz telden I₁ = {a} A akım geçirirken telden r₁ = {r1} cm uzaktaki 1 noktasında manyetik alanı B ölçüyor. Sonra akımı I₂ = {b} A yapıyor ve ölçümü telden r₂ = {r2} cm uzaktaki 2 noktasında tekrarlıyor. 2 noktasında ölçtüğü alan kaç B'dir?",
            "A student passes I₁ = {a} A through a long straight wire stretched across a table and measures the magnetic field B at point 1, r₁ = {r1} cm from the wire. The student then changes the current to I₂ = {b} A and repeats the measurement at point 2, r₂ = {r2} cm from the wire. What field is measured at point 2, in terms of B?",
            "Eine Schülerin schickt I₁ = {a} A durch einen langen geraden Draht, der über einen Tisch gespannt ist, und misst im Punkt 1, r₁ = {r1} cm vom Draht entfernt, das Magnetfeld B. Dann stellt sie den Strom auf I₂ = {b} A und wiederholt die Messung im Punkt 2, r₂ = {r2} cm vom Draht entfernt. Welches Feld misst sie im Punkt 2, ausgedrückt in B?")),
        },
        { // k4 vinç motoru: yük indirilirken akımın yönü ters, büyüklüğü değişiyor
          vars: { I1: { values: [10, 20, 25] }, I2: { values: [5, 15, 30, 40] }, ans: "I2 / I1" },
          where: [ex("ans")],
          answer: "ans", distractors: ["I1 / I2", "2 * I2 / I1", "I2 / I1 + 1", "(I2 / I1) * (I2 / I1)"],
          figure: (v, f) => { const s = f.svg(300, 120); s.add(f.dikTel(60, 55, true), f.text(60, 28, "I₁ = " + v.I1 + " A", { halo: true }), f.dot(120, 55, 4), f.text(120, 38, "P", { halo: true }), f.dimH(60, 120, 92, "r", true), f.line(150, 12, 150, 108, "thin"), f.dikTel(190, 55, false), f.text(190, 28, "I₂ = " + v.I2 + " A", { halo: true }), f.dot(250, 55, 4), f.text(250, 38, "P", { halo: true }), f.dimH(190, 250, 92, "r", true)); return s; },
          text: X((w) => w("Bir vincin motorunu besleyen uzun ve düz kablodan, yük kaldırılırken I₁ = {I1} A akım geçiyor ve kablodan r uzaktaki P noktasında alanın büyüklüğü B oluyor. Yük indirilirken motor ters yönde dönüyor: kablodaki akımın yönü tersine dönüyor ve büyüklüğü I₂ = {I2} A oluyor. P noktasında alanın büyüklüğü kaç B olur?",
            "The long straight cable feeding a crane motor carries I₁ = {I1} A while a load is being lifted, and the field at the point P a distance r from the cable has magnitude B. While the load is lowered the motor runs backwards: the current in the cable reverses direction and its magnitude becomes I₂ = {I2} A. What is the magnitude of the field at P now, in terms of B?",
            "Das lange gerade Kabel eines Kranmotors führt beim Heben einer Last I₁ = {I1} A; das Feld im Punkt P im Abstand r vom Kabel hat den Betrag B. Beim Absenken läuft der Motor rückwärts: Der Strom im Kabel kehrt seine Richtung um und hat den Betrag I₂ = {I2} A. Wie groß ist das Feld in P jetzt, ausgedrückt in B?")),
        },
        { // k5 kablo kanalı: kablo P'den uzaklaşacak biçimde kaydırılıyor, akım aynı
          vars: { r1: { values: [2, 4, 5, 10] }, x: { values: [2, 3, 5, 6, 10, 15] }, ans: "r1 / (r1 + x)" },
          where: [ex("ans"), "r1 + x <= 20"],
          answer: "ans", distractors: ["(r1 + x) / r1", "r1 / x", "x / (r1 + x)", "(r1 / (r1 + x)) * (r1 / (r1 + x))"],
          figure: (v, f) => { const s = f.svg(300, 130), k = Math.min(40, 220 / (v.r1 + v.x)), xP = 270, xa = xP - k * v.r1, xb = xa - k * v.x; s.add(f.dikTel(xa, 50, true, { cls: "ghost" }), f.dikTel(xb, 50, true), f.pusula(xP, 50, 9), f.text(xP, 30, "P", { halo: true }), f.dimH(xa, xP, 82, "r = " + v.r1 + " cm", true, true), f.dimH(xb, xa, 104, "x = " + v.x + " cm", true, true)); return s; },
          text: X((w) => w("Bir binanın kablo kanalında kâğıt düzlemine dik uzun bir kablo, P noktasındaki pusuladan r = {r1} cm uzaktadır ve P'de B büyüklüğünde manyetik alan oluşturur. Tadilat sırasında kablo, akımı değişmeden, P'den uzaklaşacak biçimde x = {x} cm kaydırılıyor (şekilde soluk çizilen eski yeridir). Kablonun P'deki alanı kaç B olur?",
            "In a building's cable duct, a long cable perpendicular to the page is r = {r1} cm from a compass at point P and produces a magnetic field of magnitude B at P. During renovation the cable, with its current unchanged, is moved x = {x} cm further away from P (its old place is drawn faintly). What is the cable's field at P now, in terms of B?",
            "In einem Kabelkanal eines Gebäudes ist ein langes Kabel senkrecht zur Blattebene r = {r1} cm von einem Kompass im Punkt P entfernt und erzeugt dort ein Magnetfeld vom Betrag B. Bei einer Renovierung wird das Kabel bei gleichem Strom um x = {x} cm von P weg verschoben (die alte Lage ist blass gezeichnet). Wie groß ist das Feld des Kabels in P jetzt, ausgedrückt in B?")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-bobin-oran" (kolay): bobin içinde B = μ₀·N·I / L — değişiklikten sonra alan kaç B? ----------
  {
    const sarim = (w, N, N0) => Math.max(3, Math.min(Math.floor(w / 6), Math.round(4 * N / N0)));   // çizilecek sarım: N ile orantılı, sarım arası ≥ 6 px
    QB.add({
      id: "fiz10-manyetizma-bobin-oran-kolay", subject: "fizik", topic: "manyetizma", grade: 10, level: 1,
      aile: "manyetizma-bobin-oran",
      unit: "B", decimals: 2,
      scenarios: [
        { // k1 aynı uzunluğa daha çok sarım (sıklaştırma)
          vars: { N1: { values: [100, 200, 300] }, N2: { values: [150, 400, 500, 600] }, L: { values: [10, 15, 20] }, ans: "N2 / N1" },
          where: ["N2 > N1", ex("ans")],
          answer: "ans", distractors: ["N1 / N2", "(N2 / N1) * (N2 / N1)", "N2 / N1 / 2", "N2 / N1 + 1"],
          figure: (v, f) => { const s = f.svg(300, 170), w = Math.min(210, 12 * v.L); s.add(f.bobin(40, 18, w, 36, sarim(w, v.N1, v.N1), { akim: 1, uclar: 10 }), f.text(50 + w, 36, "N₁ = " + v.N1, { a: "start", halo: true }), f.bobin(40, 100, w, 36, sarim(w, v.N2, v.N1), { akim: 1, uclar: 10 }), f.text(50 + w, 118, "N₂ = " + v.N2, { a: "start", halo: true }), f.dimH(40, 40 + w, 162, "L = " + v.L + " cm", false, true)); return s; },
          text: X((w) => w("Bir laboratuvarda L = {L} cm uzunluğundaki karton boruya N₁ = {N1} sarım tel sarılmış bir bobinden I akımı geçerken bobinin içinde manyetik alan B'dir. Tel sökülüp aynı boruya, yine aynı {L} cm'lik uzunluğa N₂ = {N2} sarım olacak biçimde daha sık sarılıyor ve bobinden yine aynı I akımı geçiriliyor. Bobinin içindeki alan kaç B olur?",
            "In a lab a coil of N₁ = {N1} turns wound on a cardboard tube of length L = {L} cm carries a current I, and the magnetic field inside is B. The wire is rewound more tightly on the same tube, giving N₂ = {N2} turns over the same {L} cm, and the same current I is passed again. What is the field inside the coil now, in terms of B?",
            "In einem Labor führt eine Spule mit N₁ = {N1} Windungen auf einem L = {L} cm langen Papprohr den Strom I; das Magnetfeld innen ist B. Der Draht wird dichter auf dasselbe Rohr gewickelt, sodass auf denselben {L} cm N₂ = {N2} Windungen liegen, und es fließt wieder derselbe Strom I. Wie groß ist das Feld in der Spule jetzt, ausgedrückt in B?")),
          steps: X((w) => [
            w("Bobinin içinde B = μ₀·N·I / L; I ve L değişmediğinden B sarım sayısıyla doğru orantılıdır.", "Inside a coil B = μ₀·N·I / L; with I and L unchanged, B is proportional to the number of turns.", "In einer Spule gilt B = μ₀·N·I / L; da I und L gleich bleiben, ist B proportional zur Windungszahl."),
            w("B'/B = N₂ / N₁ = {N2} / {N1} = {ans:2} ⇒ alan {ans:2}·B.", "B'/B = N₂ / N₁ = {N2} / {N1} = {ans:2} ⇒ the field is {ans:2}·B.", "B'/B = N₂ / N₁ = {N2} / {N1} = {ans:2} ⇒ das Feld ist {ans:2}·B."),
          ]),
        },
        { // k2 bobin yay gibi gerilerek uzatılıyor (sarım ve akım aynı)
          vars: { L1: { values: [10, 12, 15, 20] }, L2: { values: [20, 24, 30, 40] }, N: { values: [200, 300, 400] }, ans: "L1 / L2" },
          where: ["L2 > L1", ex("ans")],
          answer: "ans", distractors: ["L2 / L1", "(L1 / L2) * (L1 / L2)", "L1 / L2 / 2", "1"],
          figure: (v, f) => { const s = f.svg(300, 170), k = Math.min(8, 250 / v.L2), w1 = k * v.L1, w2 = k * v.L2; s.add(f.bobin(30, 14, w1, 32, 6, { akim: 1, uclar: 10 }), f.dimH(30, 30 + w1, 70, "L₁ = " + v.L1 + " cm", true, true), f.bobin(30, 96, w2, 32, 6, { akim: 1, uclar: 10 }), f.dimH(30, 30 + w2, 152, "L₂ = " + v.L2 + " cm", true, true)); return s; },
          text: X((w) => w("Esnek bir bobin, N = {N} sarımlı ve L₁ = {L1} cm uzunluğundayken içinden I akımı geçince içinde B büyüklüğünde manyetik alan oluşuyor. Bobin bir yay gibi çekilerek sarımları düzgün aralıklı kalacak biçimde L₂ = {L2} cm uzunluğa getiriliyor; sarım sayısı ve akım değişmiyor. Bobinin içindeki alan kaç B olur?",
            "A flexible coil with N = {N} turns and length L₁ = {L1} cm carries a current I and has a magnetic field of magnitude B inside. The coil is stretched like a spring to a length L₂ = {L2} cm with its turns still evenly spaced; the number of turns and the current stay the same. What is the field inside the coil now, in terms of B?",
            "Eine biegsame Spule mit N = {N} Windungen und der Länge L₁ = {L1} cm führt den Strom I; das Feld innen hat den Betrag B. Die Spule wird wie eine Feder auf L₂ = {L2} cm auseinandergezogen, die Windungen bleiben gleichmäßig verteilt; Windungszahl und Strom ändern sich nicht. Wie groß ist das Feld in der Spule jetzt, ausgedrückt in B?")),
          steps: X((w) => [
            w("B = μ₀·N·I / L; N ve I aynı kaldığından B uzunlukla ters orantılıdır.", "B = μ₀·N·I / L; with N and I unchanged, B is inversely proportional to the length.", "B = μ₀·N·I / L; da N und I gleich bleiben, ist B umgekehrt proportional zur Länge."),
            w("B'/B = L₁ / L₂ = {L1} / {L2} = {ans:2} ⇒ alan {ans:2}·B.", "B'/B = L₁ / L₂ = {L1} / {L2} = {ans:2} ⇒ the field is {ans:2}·B.", "B'/B = L₁ / L₂ = {L1} / {L2} = {ans:2} ⇒ das Feld ist {ans:2}·B."),
          ]),
        },
        { // k3 bobin ortadan ikiye kesiliyor; yarısından aynı akım geçiyor
          vars: { N: { values: [200, 400, 600, 800] }, L: { values: [20, 30, 40] }, ans: "((N / 2) / (L / 2)) / (N / L)" },
          answer: "ans", distractors: ["0.5", "2", "0.25", "4"],
          figure: (v, f) => { const s = f.svg(300, 132), w = Math.min(8, 230 / v.L) * v.L; s.add(f.bobin(30, 30, w / 2, 34, 6, { akim: 1, uclar: 12 }), f.bobin(30 + w / 2 + 16, 30, w / 2, 34, 6, { akim: 0, uclar: 0 }), f.line(30 + w / 2 + 8, 16, 30 + w / 2 + 8, 82, "thin"), f.dimH(30, 30 + w + 16, 104, "L = " + v.L + " cm, N = " + v.N, true, true)); return s; },
          text: X((w) => w("N = {N} sarımlı, L = {L} cm uzunluğundaki uzun bir bobinden I akımı geçerken içindeki manyetik alan B'dir. Bobin, sarımları düzgün dağılmış hâliyle tam ortasından ikiye kesiliyor. Parçalardan birinin uçları aynı üretece bağlanıyor ve ondan da I akımı geçiyor. Bu yarım bobinin içindeki alan kaç B'dir?",
            "A long coil with N = {N} turns and length L = {L} cm carries a current I and the field inside is B. With its turns evenly spread, the coil is cut exactly in half. One piece is connected so that it also carries the current I. What is the field inside this half coil, in terms of B?",
            "Eine lange Spule mit N = {N} Windungen und der Länge L = {L} cm führt den Strom I; das Feld innen ist B. Die Spule mit gleichmäßig verteilten Windungen wird genau in der Mitte durchgeschnitten. Eines der Stücke wird so angeschlossen, dass es ebenfalls den Strom I führt. Wie groß ist das Feld in dieser halben Spule, ausgedrückt in B?")),
          steps: X((w) => [
            w("Yarım bobinde sarım sayısı N/2 = {=N/2:0}, uzunluk L/2 = {=L/2:0} cm olur; birim uzunluktaki sarım sayısı N/L değişmez.", "The half coil has N/2 = {=N/2:0} turns over L/2 = {=L/2:0} cm; the number of turns per unit length N/L is unchanged.", "Die halbe Spule hat N/2 = {=N/2:0} Windungen auf L/2 = {=L/2:0} cm; die Windungszahl pro Länge N/L bleibt gleich."),
            w("B = μ₀·(N/L)·I aynı kaldığından alan yine B'dir: 1·B.", "Since B = μ₀·(N/L)·I is unchanged, the field is still B: 1·B.", "Da B = μ₀·(N/L)·I gleich bleibt, ist das Feld weiterhin B: 1·B."),
          ]),
        },
        { // k4 seri bağlı iki farklı bobin, aynı akım: M'nin alanı kaç B_K?
          vars: { NK: { values: [200, 300] }, LK: { values: [10, 20] }, a: { values: [2, 3, 4] }, b: { values: [1, 2, 3, 4] }, NM: "a * NK", LM: "b * LK", ans: "(NM / LM) / (NK / LK)" },
          where: ["a != b", ex("ans"), "LM <= 40"],
          answer: "ans", distractors: ["(NK / LK) / (NM / LM)", "NM / NK", "LM / LK", "(NM / NK) * (LM / LK)"],
          figure: (v, f) => { const s = f.svg(300, 130), k = Math.min(5, 220 / (v.LK + v.LM)), wK = k * v.LK, wM = k * v.LM, xM = 70 + wK; s.add(f.bobin(30, 30, wK, 30, sarim(wK, v.NK, v.NK), { akim: 1, uclar: 0 }), f.text(30 + wK / 2, 16, "K", { halo: true }), f.line(30 + wK, 60, xM, 60, "thin"), f.bobin(xM, 30, wM, 30, sarim(wM, v.NM, v.NK), { akim: 1, uclar: 0 }), f.text(xM + wM / 2, 16, "M", { halo: true }), f.text(30, 84, "K: N = " + v.NK + ", L = " + v.LK + " cm", { a: "start", halo: true }), f.text(30, 104, "M: N = " + v.NM + ", L = " + v.LM + " cm", { a: "start", halo: true })); return s; },
          text: X((w) => w("Bir rölede K ve M bobinleri seri bağlıdır, yani ikisinden de aynı akım geçer. K bobini {NK} sarımlı ve {LK} cm uzunluğunda, M bobini {NM} sarımlı ve {LM} cm uzunluğundadır. K bobininin içindeki manyetik alan B ise M bobininin içindeki alan kaç B'dir?",
            "In a relay the coils K and M are connected in series, so the same current flows through both. Coil K has {NK} turns and a length of {LK} cm; coil M has {NM} turns and a length of {LM} cm. If the magnetic field inside K is B, what is the field inside M, in terms of B?",
            "In einem Relais sind die Spulen K und M in Reihe geschaltet, beide führen also denselben Strom. Spule K hat {NK} Windungen und ist {LK} cm lang, Spule M hat {NM} Windungen und ist {LM} cm lang. Wenn das Feld in K gleich B ist, wie groß ist das Feld in M, ausgedrückt in B?")),
          steps: X((w) => [
            w("Akım aynı; alan birim uzunluktaki sarım sayısıyla orantılıdır: K'de {NK}/{LK} = {=NK/LK:0} sarım/cm, M'de {NM}/{LM} = {=NM/LM:1} sarım/cm.", "The current is the same; the field is proportional to the turns per unit length: K has {NK}/{LK} = {=NK/LK:0} turns/cm, M has {NM}/{LM} = {=NM/LM:1} turns/cm.", "Der Strom ist gleich; das Feld ist proportional zur Windungszahl pro Länge: K hat {NK}/{LK} = {=NK/LK:0} Windungen/cm, M hat {NM}/{LM} = {=NM/LM:1} Windungen/cm."),
            w("B_M / B_K = {=NM/LM:1} / {=NK/LK:0} = {ans:2} ⇒ B_M = {ans:2}·B.", "B_M / B_K = {=NM/LM:1} / {=NK/LK:0} = {ans:2} ⇒ B_M = {ans:2}·B.", "B_M / B_K = {=NM/LM:1} / {=NK/LK:0} = {ans:2} ⇒ B_M = {ans:2}·B."),
          ]),
        },
        { // k5 reosta ile akım artırılıyor ve bobin sıkıştırılıyor (sarım aynı)
          vars: { I1: { values: [1, 2] }, I2: { values: [3, 4, 5] }, L1: { values: [20, 30] }, L2: { values: [10, 15, 25] }, ans: "(I2 / I1) * (L1 / L2)" },
          where: ["L2 < L1", ex("ans")],
          answer: "ans", distractors: ["(I2 / I1) * (L2 / L1)", "(I1 / I2) * (L1 / L2)", "I2 / I1", "L1 / L2"],
          figure: (v, f) => { const s = f.svg(300, 170), k = Math.min(8, 220 / v.L1), w1 = k * v.L1, w2 = k * v.L2; s.add(f.bobin(30, 14, w1, 30, 6, { akim: 1, uclar: 10 }), f.text(40 + w1, 30, "I₁ = " + v.I1 + " A", { a: "start", halo: true }), f.dimH(30, 30 + w1, 66, "L₁ = " + v.L1 + " cm", true, true), f.bobin(30, 96, w2, 30, 6, { akim: 1, uclar: 10 }), f.text(40 + w2, 112, "I₂ = " + v.I2 + " A", { a: "start", halo: true }), f.dimH(30, 30 + w2, 148, "L₂ = " + v.L2 + " cm", true, true)); return s; },
          text: X((w) => w("Bir öğrenci, reostalı bir devreye bağladığı esnek bir bobinden I₁ = {I1} A akım geçirirken, bobin L₁ = {L1} cm uzunluğundadır ve içindeki manyetik alan B'dir. Öğrenci reostayı ayarlayarak akımı I₂ = {I2} A'e çıkarıyor ve bobini sıkıştırarak (sarım sayısı değişmeden) uzunluğunu L₂ = {L2} cm yapıyor. Bobinin içindeki alan kaç B olur?",
            "A student passes I₁ = {I1} A through a flexible coil in a circuit with a rheostat; the coil is L₁ = {L1} cm long and the field inside is B. Using the rheostat the student raises the current to I₂ = {I2} A and squeezes the coil (same number of turns) to a length L₂ = {L2} cm. What is the field inside the coil now, in terms of B?",
            "Eine Schülerin schickt durch eine biegsame Spule in einem Stromkreis mit Schiebewiderstand I₁ = {I1} A; die Spule ist L₁ = {L1} cm lang, das Feld innen ist B. Mit dem Schiebewiderstand erhöht sie den Strom auf I₂ = {I2} A und drückt die Spule (gleiche Windungszahl) auf L₂ = {L2} cm zusammen. Wie groß ist das Feld in der Spule jetzt, ausgedrückt in B?")),
          steps: X((w) => [
            w("B = μ₀·N·I / L; N aynı. Akım {=I2/I1:2} katına çıkar, uzunluk {=L2/L1:2} katına iner.", "B = μ₀·N·I / L; N is unchanged. The current becomes {=I2/I1:2} times larger, the length {=L2/L1:2} times as long.", "B = μ₀·N·I / L; N bleibt gleich. Der Strom wird {=I2/I1:2}-mal so groß, die Länge {=L2/L1:2}-mal so lang."),
            w("B'/B = ({I2}/{I1}) · ({L1}/{L2}) = {ans:2} ⇒ alan {ans:2}·B.", "B'/B = ({I2}/{I1}) · ({L1}/{L2}) = {ans:2} ⇒ the field is {ans:2}·B.", "B'/B = ({I2}/{I1}) · ({L1}/{L2}) = {ans:2} ⇒ das Feld ist {ans:2}·B."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-vagon" (zor): halatla bağlı üç cisim — önce ortak ivme, sonra bağlantı gerilmesi ----------
  { // blok kapsamı
    const tren = (f, o) => {   // o: {tur, et:[m1,m2,m3], F, soru (1: 1–2 arası, 2: 2–3 arası), Fet}
      const s = f.svg(300, 100), w = 62, y = 80, xs = [176, 96, 16];
      s.add(f.zemin("plain", 6, 294, y));
      xs.forEach((x, i) => s.add(f.nesne(o.tur, x, y - 36, w, 36, o.et[i])));
      s.add(f.line(xs[2] + w, y - 18, xs[1], y - 18, "thin"), f.line(xs[1] + w, y - 18, xs[0], y - 18, "thin"), f.arrow(xs[0] + w, y - 18, 292, y - 18, "acc"), f.text(262, y - 48, o.F, { halo: true }));
      const rx = o.soru === 1 ? xs[1] + w + 9 : xs[2] + w + 9;
      s.add(f.text(rx, y - 52, "T = ?", { halo: true, cls: "b" }), f.dashed(rx, y - 44, rx, y - 21));
      return s;
    };
    QB.add({
      id: "fiz9-kuvvet-vagon-zinciri-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-vagon",
      unit: "N", decimals: 2,
      scenarios: [
        { // k1 lokomotif + iki vagon, ton / kN, 1–2 arası
          vars: { m1: { values: [80, 100] }, m2: { values: [40, 60] }, m3: { values: [40, 60] }, F: { values: [80, 100, 120, 150, 200] }, M: "m1 + m2 + m3", a: "F / M", T: "(m2 + m3) * F / M" },
          where: ex("T", 2),
          unit: "kN", answer: "T", distractors: ["F", "m2 * F / M", "m3 * F / M", "m1 * F / M"],
          figure: (v, f) => tren(f, { tur: "wagon", et: [f.t({ tr: "lok", en: "loco", de: "Lok" }), "V1", "V2"], F: "F = " + v.F + " kN", soru: 1 }),
          steps: X((w) => [
            w("Üç cisim aynı ivmeyle gider (ton ve kN ile m/s² elde edilir): a = F / (m<sub>lok</sub> + m<sub>1</sub> + m<sub>2</sub>) = {F} / {M} = {a:2} m/s².", "The three bodies share the same acceleration (tonnes and kN give m/s²): a = F / (m<sub>loco</sub> + m<sub>1</sub> + m<sub>2</sub>) = {F} / {M} = {a:2} m/s².", "Die drei Körper haben dieselbe Beschleunigung (Tonnen und kN ergeben m/s²): a = F / (m<sub>Lok</sub> + m<sub>1</sub> + m<sub>2</sub>) = {F} / {M} = {a:2} m/s²."),
            w("Lokomotif ile 1. vagon arasındaki kavrama, arkadaki iki vagonu çeker: T = (m<sub>1</sub> + m<sub>2</sub>)·a = ({m2} + {m3}) · {a:2} = {T:2} kN.", "The coupling between the locomotive and wagon 1 pulls the two wagons behind it: T = (m<sub>1</sub> + m<sub>2</sub>)·a = ({m2} + {m3}) · {a:2} = {T:2} kN.", "Die Kupplung zwischen Lok und Wagen 1 zieht die zwei Wagen dahinter: T = (m<sub>1</sub> + m<sub>2</sub>)·a = ({m2} + {m3}) · {a:2} = {T:2} kN."),
          ]),
          text: X((w) => w("Sürtünmenin önemsenmediği düz bir rayda, kütlesi {m1} ton olan lokomotif, kütleleri {m2} ton ve {m3} ton olan iki vagonu birbirine bağlı kavramalarla çekiyor. Lokomotifin raya uyguladığı ileri doğru itme kuvveti F = {F} kN'dur (şekil). Lokomotif ile 1. vagonu bağlayan kavramadaki gerilme kuvveti kaç kN'dur?",
            "On a straight track where friction is neglected, a locomotive of mass {m1} t pulls two wagons of masses {m2} t and {m3} t through couplings. The forward drive force of the locomotive on the rail is F = {F} kN (figure). What is the tension in the coupling between the locomotive and wagon 1, in kN?",
            "Auf einem geraden Gleis ohne Reibung zieht eine Lokomotive der Masse {m1} t über Kupplungen zwei Wagen der Massen {m2} t und {m3} t. Die Vortriebskraft der Lok auf die Schiene beträgt F = {F} kN (Abbildung). Wie groß ist die Zugkraft in der Kupplung zwischen Lok und Wagen 1 in kN?")),
        },
        { // k2 buz üzerinde üç kızak, N, 2–3 arası
          vars: { m1: { values: [30, 40, 50] }, m2: { values: [20, 30, 40] }, m3: { values: [10, 20, 30] }, F: { values: [30, 45, 60, 75, 90, 120] }, M: "m1 + m2 + m3", a: "F / M", T: "m3 * F / M" },
          where: ex("T", 2),
          unit: "N", answer: "T", distractors: ["F", "(m2 + m3) * F / M", "m2 * F / M", "m1 * F / M"],
          figure: (v, f) => tren(f, { tur: "sled", et: ["m₁ " + v.m1, "m₂ " + v.m2, "m₃ " + v.m3], F: "F = " + v.F + " N", soru: 2 }),
          steps: X((w) => [
            w("Birbirine iplerle bağlı kızaklar aynı ivmeyle gider: a = F / (m<sub>1</sub> + m<sub>2</sub> + m<sub>3</sub>) = {F} / {M} = {a:2} m/s².", "The sleds tied together by ropes share one acceleration: a = F / (m<sub>1</sub> + m<sub>2</sub> + m<sub>3</sub>) = {F} / {M} = {a:2} m/s².", "Die durch Seile verbundenen Schlitten haben dieselbe Beschleunigung: a = F / (m<sub>1</sub> + m<sub>2</sub> + m<sub>3</sub>) = {F} / {M} = {a:2} m/s²."),
            w("En arkadaki 3. kızağı yalnızca 2–3 arasındaki ip çeker: T = m<sub>3</sub>·a = {m3} · {a:2} = {T:2} N.", "Only the rope between sleds 2 and 3 pulls the last sled: T = m<sub>3</sub>·a = {m3} · {a:2} = {T:2} N.", "Das letzte Schlitten 3 zieht nur das Seil zwischen 2 und 3: T = m<sub>3</sub>·a = {m3} · {a:2} = {T:2} N."),
          ]),
          text: X((w) => w("Sürtünmesiz buz üzerinde, kütleleri (yükleriyle birlikte) {m1} kg, {m2} kg ve {m3} kg olan üç kızak art arda iplerle bağlanmıştır (şekil). Önde giden kişi, 1. kızağı yatay doğrultuda F = {F} N'luk sabit kuvvetle çekiyor. 2. ve 3. kızağı birbirine bağlayan ipteki gerilme kuvveti kaç N'dur? (İpler hafif ve uzamaz.)",
            "On frictionless ice three sleds with masses (including loads) of {m1} kg, {m2} kg and {m3} kg are tied one behind the other with ropes (figure). The person in front pulls sled 1 horizontally with a constant force F = {F} N. What is the tension in the rope joining sleds 2 and 3, in N? (The ropes are light and inextensible.)",
            "Auf reibungsfreiem Eis sind drei Schlitten mit den Massen (samt Ladung) {m1} kg, {m2} kg und {m3} kg hintereinander durch Seile verbunden (Abbildung). Die Person vorn zieht Schlitten 1 waagerecht mit der konstanten Kraft F = {F} N. Wie groß ist die Seilkraft zwischen Schlitten 2 und 3 in N? (Die Seile sind leicht und undehnbar.)")),
        },
        { // k3 sürtünmeli kamyon + iki römork (her cisme ayrı sürtünme kuvveti)
          vars: { m1: { values: [6000, 8000] }, m2: { values: [4000, 6000] }, m3: { values: [3000, 4000] }, f1: { values: [800, 1000, 1200] }, f2: { values: [400, 600, 800] }, f3: { values: [200, 400] }, F: { values: [4000, 5000, 6000, 7000, 8000] }, M: "m1 + m2 + m3", a: "(F - f1 - f2 - f3) / M", T: "(m2 + m3) * a + f2 + f3" },
          where: ["a >= 0.1", "abs(T - round(T)) < 0.000001"],
          unit: "N", decimals: 0, answer: "T", distractors: ["(m2 + m3) * a", "(m2 + m3) * F / M", "F - f1", "(m2 + m3) * a + f2"],
          figure: (v, f) => tren(f, { tur: "cart", et: [f.t({ tr: "kamyon", en: "truck", de: "Lkw" }), f.t({ tr: "römork 1", en: "trailer 1", de: "Anhänger 1" }), f.t({ tr: "römork 2", en: "trailer 2", de: "Anhänger 2" })], F: "F = " + v.F + " N", soru: 1 }),
          steps: X((w) => [
            w("Net kuvvet: F − (f₁ + f₂ + f₃) = {F} − {=f1+f2+f3} = {=F-f1-f2-f3} N; a = {=F-f1-f2-f3} / {M} = {a:3} m/s².", "Net force: F − (f₁ + f₂ + f₃) = {F} − {=f1+f2+f3} = {=F-f1-f2-f3} N; a = {=F-f1-f2-f3} / {M} = {a:3} m/s².", "Nettokraft: F − (f₁ + f₂ + f₃) = {F} − {=f1+f2+f3} = {=F-f1-f2-f3} N; a = {=F-f1-f2-f3} / {M} = {a:3} m/s²."),
            w("İki römorka: T − (f₂ + f₃) = (m₂ + m₃)·a ⇒ T = ({m2} + {m3}) · {a:3} + {=f2+f3} = {T:0} N.", "For the two trailers: T − (f₂ + f₃) = (m₂ + m₃)·a ⇒ T = ({m2} + {m3}) · {a:3} + {=f2+f3} = {T:0} N.", "Für die beiden Anhänger: T − (f₂ + f₃) = (m₂ + m₃)·a ⇒ T = ({m2} + {m3}) · {a:3} + {=f2+f3} = {T:0} N."),
          ]),
          text: X((w) => w("Yatay bir yolda bir kamyon ({m1} kg), iki römorku ({m2} kg ve {m3} kg) birbirine bağlı çeki demirleriyle çekiyor. Yolun kamyona, 1. römorka ve 2. römorka uyguladığı sürtünme kuvvetleri sırasıyla {f1} N, {f2} N ve {f3} N'dur. Kamyonun tekerleklerinin yola uyguladığı ileri doğru itme kuvveti F = {F} N'dur (şekil). Kamyon ile 1. römork arasındaki çeki demirindeki gerilme kuvveti kaç N'dur?",
            "On a level road a truck ({m1} kg) pulls two trailers ({m2} kg and {m3} kg) through tow bars. The friction forces from the road on the truck, trailer 1 and trailer 2 are {f1} N, {f2} N and {f3} N respectively. The forward drive force of the truck's wheels on the road is F = {F} N (figure). What is the tension in the tow bar between the truck and trailer 1, in N?",
            "Auf einer ebenen Straße zieht ein Lkw ({m1} kg) über Zugstangen zwei Anhänger ({m2} kg und {m3} kg). Die Reibungskräfte der Straße auf Lkw, Anhänger 1 und Anhänger 2 betragen {f1} N, {f2} N bzw. {f3} N. Die Vortriebskraft der Lkw-Räder auf die Straße ist F = {F} N (Abbildung). Wie groß ist die Zugkraft in der Zugstange zwischen Lkw und Anhänger 1 in N?")),
        },
        { // k4 ters: halat dayanımından en büyük çekme kuvveti
          vars: { m1: { values: [2000, 3000, 4000] }, m2: { values: [1000, 2000] }, m3: { values: [1000, 2000] }, Tm: { values: [1000, 1500, 2000, 3000] }, M: "m1 + m2 + m3", F: "Tm * M / (m2 + m3)", a: "Tm / (m2 + m3)" },
          where: ["abs(F - round(F)) < 0.000001", "a <= 3"],
          unit: "N", decimals: 0, answer: "F", distractors: ["Tm", "Tm * M / m3", "Tm * m1 / (m2 + m3)", "Tm * (m2 + m3) / M"],
          figure: (v, f) => tren(f, { tur: "cart", et: [f.t({ tr: "traktör", en: "tractor", de: "Traktor" }), f.t({ tr: "römork 1", en: "trailer 1", de: "Anhänger 1" }), f.t({ tr: "römork 2", en: "trailer 2", de: "Anhänger 2" })], F: "F = ?", soru: 1 }),
          steps: X((w) => [
            w("Traktör ile 1. römork arasındaki halat arkadaki iki römorku çeker: T<sub>maks</sub> = (m₂ + m₃)·a ⇒ a = {Tm} / ({m2} + {m3}) = {a:2} m/s².", "The rope between the tractor and trailer 1 pulls the two trailers behind it: T<sub>max</sub> = (m₂ + m₃)·a ⇒ a = {Tm} / ({m2} + {m3}) = {a:2} m/s².", "Das Seil zwischen Traktor und Anhänger 1 zieht die zwei Anhänger dahinter: T<sub>max</sub> = (m₂ + m₃)·a ⇒ a = {Tm} / ({m2} + {m3}) = {a:2} m/s²."),
            w("Tüm takım için F = (m₁ + m₂ + m₃)·a = {M} · {a:2} = {F:0} N.", "For the whole train F = (m₁ + m₂ + m₃)·a = {M} · {a:2} = {F:0} N.", "Für den ganzen Zug gilt F = (m₁ + m₂ + m₃)·a = {M} · {a:2} = {F:0} N."),
          ]),
          text: X((w) => w("Sürtünmesiz düz bir zeminde kütlesi {m1} kg olan bir traktör, kütleleri {m2} kg ve {m3} kg olan iki römorku birbirine bağlı halatlarla çekiyor (şekil). Traktör ile 1. römork arasındaki halat en fazla {Tm} N'luk gerilmeye dayanabiliyor. Halatlar kopmadan traktöre uygulanabilecek en büyük yatay kuvvet F kaç N'dur?",
            "On smooth level ground a tractor of mass {m1} kg pulls two trailers of masses {m2} kg and {m3} kg through ropes (figure). The rope between the tractor and trailer 1 can withstand a tension of at most {Tm} N. What is the largest horizontal force F, in N, that can be applied to the tractor without breaking the ropes?",
            "Auf glattem ebenem Boden zieht ein Traktor der Masse {m1} kg über Seile zwei Anhänger der Massen {m2} kg und {m3} kg (Abbildung). Das Seil zwischen Traktor und Anhänger 1 hält höchstens eine Zugkraft von {Tm} N aus. Wie groß darf die waagerechte Kraft F auf den Traktor höchstens sein, ohne dass die Seile reißen, in N?")),
        },
        { // k5 aynı yüzeyde üç palet, kinetik sürtünme katsayısı μ
          vars: { m1: { values: [20, 30, 40] }, m2: { values: [20, 30, 40] }, m3: { values: [10, 20, 30] }, mu: { values: [0.1, 0.2, 0.25, 0.3] }, F: { values: [120, 150, 180, 240, 300] }, M: "m1 + m2 + m3", a: "F / M - 10 * mu", T: "m3 * F / M" },
          where: ["a >= 0.2", ex("T", 2)],
          unit: "N", answer: "T", distractors: ["F", "m3 * a", "m3 * (F / M - 10 * mu) + 10 * mu * m1", "(m2 + m3) * F / M"],
          figure: (v, f) => tren(f, { tur: "crate", et: ["m₁ " + v.m1, "m₂ " + v.m2, "m₃ " + v.m3], F: "F = " + v.F + " N", soru: 2 }),
          steps: X((w) => [
            w("Her kasa için sürtünme f = μ·m·g (g = 10): toplam sürtünme μ·M·g = {mu} · {M} · 10 = {=mu*M*10:1} N. a = (F − μ·M·g) / M = ({F} − {=mu*M*10:1}) / {M} = {a:2} m/s².", "Friction on each crate is f = μ·m·g (g = 10): total friction μ·M·g = {mu} · {M} · 10 = {=mu*M*10:1} N. a = (F − μ·M·g) / M = ({F} − {=mu*M*10:1}) / {M} = {a:2} m/s².", "Die Reibung an jeder Kiste ist f = μ·m·g (g = 10): Gesamtreibung μ·M·g = {mu} · {M} · 10 = {=mu*M*10:1} N. a = (F − μ·M·g) / M = ({F} − {=mu*M*10:1}) / {M} = {a:2} m/s²."),
            w("3. kasa için: T − μ·m₃·g = m₃·a ⇒ T = {m3} · {a:2} + {mu} · {m3} · 10 = {T:2} N (sürtünme terimleri sadeleşir: T = m₃·F / M).", "For crate 3: T − μ·m₃·g = m₃·a ⇒ T = {m3} · {a:2} + {mu} · {m3} · 10 = {T:2} N (the friction terms cancel: T = m₃·F / M).", "Für Kiste 3: T − μ·m₃·g = m₃·a ⇒ T = {m3} · {a:2} + {mu} · {m3} · 10 = {T:2} N (die Reibungsterme kürzen sich: T = m₃·F / M)."),
          ]),
          text: X((w) => w("Bir depoda, kütleleri {m1} kg, {m2} kg ve {m3} kg olan üç kasa aynı betonlu zeminde art arda hafif iplerle bağlanmıştır. Kasalarla zemin arasındaki kinetik sürtünme katsayısı μ = {mu} olarak verilmiştir. Bir transpalet 1. kasayı yatay doğrultuda F = {F} N'luk sabit kuvvetle çekiyor (şekil; g = 10 m/s²). 2. ve 3. kasayı bağlayan ipteki gerilme kuvveti kaç N'dur?",
            "In a warehouse three crates of masses {m1} kg, {m2} kg and {m3} kg are tied one behind another with light ropes on the same concrete floor. The coefficient of kinetic friction between the crates and the floor is μ = {mu}. A pallet truck pulls crate 1 horizontally with a constant force F = {F} N (figure; g = 10 m/s²). What is the tension in the rope joining crates 2 and 3, in N?",
            "In einem Lager sind drei Kisten der Massen {m1} kg, {m2} kg und {m3} kg auf demselben Betonboden hintereinander mit leichten Seilen verbunden. Die Gleitreibungszahl zwischen Kisten und Boden beträgt μ = {mu}. Ein Hubwagen zieht Kiste 1 waagerecht mit der konstanten Kraft F = {F} N (Abbildung; g = 10 m/s²). Wie groß ist die Seilkraft zwischen Kiste 2 und 3 in N?")),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-vagon" (açık uçlu / yazılı): ortak ivme, iki bağlantı gerilmesi, kopma sonrası ivme ----------
  { // blok kapsamı
    const zin = (f, o) => {   // o: {draw(f, x, y, w, ad), et:[...], F, zemin: "plain"|"su"|"yok"}
      const s = f.svg(300, 100), w = 62, y = 80, xs = [176, 96, 16];
      if (o.zemin === "su") s.add(f.su(6, 294, y)); else if (o.zemin !== "yok") s.add(f.zemin("plain", 6, 294, y));
      xs.forEach((x, i) => s.add(o.draw(f, x, y, w, o.et[i])));
      s.add(f.line(xs[2] + w, y - 18, xs[1], y - 18, "thin"), f.line(xs[1] + w, y - 18, xs[0], y - 18, "thin"), f.arrow(xs[0] + w, y - 18, 292, y - 18, "acc"), f.text(262, y - 48, o.F, { halo: true }));
      return s;
    };
    const cisim = (tur) => (f, x, y, w, ad) => f.nesne(tur, x, y - 36, w, 36, ad);
    const tekneci = (f, x, y, w, ad) => f.tekne(x + w / 2, y - 4, ad, w);
    const kutu = (f, x, y, w, ad) => f.box(x, y - 36, w, 30, ad);
    const wh = [ex("a", 2), ex("T1", 2), ex("T2", 2), ex("a2", 2), "a >= 0.05"];
    const mk = (m1, m2, m3, F) => ({ m1: { values: m1 }, m2: { values: m2 }, m3: { values: m3 }, F: { values: F }, M: "m1 + m2 + m3", a: "F / M", T1: "(m2 + m3) * F / M", T2: "m3 * F / M", a2: "F / (m1 + m2)" });
    QB.add({
      id: "fiz9-kuvvet-vagon-zinciri-yazili", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-vagon",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Üç cismin ortak ivmesi kaç m/s²'dir?", "What is the common acceleration of the three bodies, in m/s²?", "Wie groß ist die gemeinsame Beschleunigung der drei Körper in m/s²?"),
          solution: L3("Üçü aynı ivmeyle hareket eder: a = F / (m₁ + m₂ + m₃) = {F} / {M} = {a:2} m/s².", "All three move with the same acceleration: a = F / (m₁ + m₂ + m₃) = {F} / {M} = {a:2} m/s².", "Alle drei bewegen sich mit derselben Beschleunigung: a = F / (m₁ + m₂ + m₃) = {F} / {M} = {a:2} m/s².") },
        { kind: "number", points: 2, unit: "N", answer: "T1", decimals: 2,
          text: L3("1. ve 2. cismi bağlayan halattaki gerilme kuvveti T₁ kaçtır?", "What is the tension T₁ in the rope joining bodies 1 and 2?", "Wie groß ist die Seilkraft T₁ zwischen Körper 1 und 2?"),
          partial: [{ points: 1, text: L3("Halatın, kendisinin arkasındaki iki cismi (m₂ + m₃) çektiğini belirtir.", "States that the rope pulls the two bodies behind it (m₂ + m₃).", "Stellt fest, dass das Seil die beiden Körper dahinter (m₂ + m₃) zieht.") }],
          solution: L3("T₁ arkadaki iki cismi çeker: T₁ = (m₂ + m₃)·a = ({m2} + {m3}) · {a:2} = {T1:2}.", "T₁ pulls the two bodies behind it: T₁ = (m₂ + m₃)·a = ({m2} + {m3}) · {a:2} = {T1:2}.", "T₁ zieht die zwei Körper dahinter: T₁ = (m₂ + m₃)·a = ({m2} + {m3}) · {a:2} = {T1:2}.") },
        { kind: "number", points: 2, unit: "N", answer: "T2", decimals: 2,
          text: L3("2. ve 3. cismi bağlayan halattaki gerilme kuvveti T₂ kaçtır?", "What is the tension T₂ in the rope joining bodies 2 and 3?", "Wie groß ist die Seilkraft T₂ zwischen Körper 2 und 3?"),
          solution: L3("T₂ yalnız son cismi çeker: T₂ = m₃·a = {m3} · {a:2} = {T2:2}.", "T₂ pulls only the last body: T₂ = m₃·a = {m3} · {a:2} = {T2:2}.", "T₂ zieht nur den letzten Körper: T₂ = m₃·a = {m3} · {a:2} = {T2:2}.") },
        { kind: "select", points: 1,
          text: L3("Hangi halat daha büyük gerilmeye maruz kalır ve neden?", "Which rope carries the larger tension, and why?", "Welches Seil trägt die größere Zugkraft, und warum?"),
          options: [L3("1–2 arasındaki; çünkü arkasında daha fazla kütle çekiliyor", "The one between 1 and 2; more mass is pulled behind it", "Das zwischen 1 und 2; dahinter wird mehr Masse gezogen"), L3("2–3 arasındaki; çünkü son cisme daha yakın", "The one between 2 and 3; it is closer to the last body", "Das zwischen 2 und 3; es liegt näher am letzten Körper"), L3("İkisi de eşit; çünkü ivme aynı", "Both are equal; the acceleration is the same", "Beide gleich; die Beschleunigung ist dieselbe")],
          answer: "1",
          solution: L3("T₁ = (m₂ + m₃)·a, T₂ = m₃·a; ivme ortak olduğundan arkasında daha çok kütle çeken halat (T₁ = {T1:2}) daha büyük gerilmeye maruzdur (T₂ = {T2:2}).", "T₁ = (m₂ + m₃)·a and T₂ = m₃·a; with a common acceleration the rope that pulls more mass (T₁ = {T1:2}) carries the larger tension (T₂ = {T2:2}).", "T₁ = (m₂ + m₃)·a und T₂ = m₃·a; bei gemeinsamer Beschleunigung trägt das Seil, das mehr Masse zieht (T₁ = {T1:2}), die größere Kraft (T₂ = {T2:2}).") },
        { kind: "number", points: 3, unit: "m/s²", answer: "a2", decimals: 2,
          text: L3("2. ve 3. cismi bağlayan halat kopuyor, F aynı kalıyor. Kopmadan hemen sonra 1. ve 2. cismin ortak ivmesi kaç m/s² olur?", "The rope joining bodies 2 and 3 breaks while F stays the same. Just after it breaks, what is the common acceleration of bodies 1 and 2, in m/s²?", "Das Seil zwischen Körper 2 und 3 reißt, F bleibt gleich. Wie groß ist unmittelbar danach die gemeinsame Beschleunigung von Körper 1 und 2 in m/s²?"),
          partial: [{ points: 1, text: L3("Artık yalnız m₁ + m₂ kütlesinin hareket ettiğini belirtir.", "States that only the mass m₁ + m₂ is accelerated now.", "Stellt fest, dass nun nur die Masse m₁ + m₂ beschleunigt wird.") }],
          solution: L3("Halat koptuktan sonra F yalnız m₁ + m₂ kütlesini hızlandırır: a′ = F / (m₁ + m₂) = {F} / ({m1} + {m2}) = {a2:2} m/s² (önceki ivmeden büyüktür).", "After the rope breaks F accelerates only m₁ + m₂: a′ = F / (m₁ + m₂) = {F} / ({m1} + {m2}) = {a2:2} m/s² (larger than before).", "Nach dem Reißen beschleunigt F nur m₁ + m₂: a′ = F / (m₁ + m₂) = {F} / ({m1} + {m2}) = {a2:2} m/s² (größer als vorher).") },
      ],
      scenarios: [
        { // k1 römorkör + iki mavna, ton / kN
          vars: mk([20, 30, 40], [30, 40, 60], [20, 30, 50], [30, 40, 60, 80, 100]), where: wh,
          parts: [{}, { unit: "kN" }, { unit: "kN" }, {}, {}],
          figure: (v, f) => zin(f, { draw: tekneci, et: [f.t({ tr: "römorkör", en: "tug", de: "Schlepper" }), f.t({ tr: "mavna 1", en: "barge 1", de: "Leichter 1" }), f.t({ tr: "mavna 2", en: "barge 2", de: "Leichter 2" })], F: "F = " + v.F + " kN", zemin: "su" }),
          text: X((w) => w("Sakin bir limanda, kütlesi m₁ = {m1} ton olan bir römorkör, kütleleri m₂ = {m2} ton ve m₃ = {m3} ton olan iki mavnayı art arda halatlarla çekiyor (şekil). Römorkörün pervanelerinin sağladığı ileri doğru kuvvet F = {F} kN'dur. Suyun direnci ve halatların kütlesi ihmal edilecektir. Halatlar sürekli gergindir. (Bu soruda kuvvetler kN, kütleler ton cinsindendir: kN / ton = m/s².)",
            "In a calm harbour a tug of mass m₁ = {m1} t tows two barges of masses m₂ = {m2} t and m₃ = {m3} t one behind the other with ropes (figure). The forward force from the tug's propellers is F = {F} kN. Water resistance and the mass of the ropes are neglected, and the ropes stay taut. (In this question forces are in kN and masses in tonnes: kN / t = m/s².)",
            "In einem ruhigen Hafen schleppt ein Schlepper der Masse m₁ = {m1} t zwei Lastkähne der Massen m₂ = {m2} t und m₃ = {m3} t hintereinander an Seilen (Abbildung). Die Vortriebskraft der Schlepperschrauben beträgt F = {F} kN. Wasserwiderstand und Seilmasse werden vernachlässigt, die Seile bleiben gespannt. (In dieser Aufgabe sind Kräfte in kN und Massen in t angegeben: kN / t = m/s².)")),
        },
        { // k2 laboratuvar hava rayı, kg / N
          vars: mk([0.4, 0.5, 0.6], [0.2, 0.3, 0.4], [0.2, 0.3], [0.3, 0.45, 0.6, 0.9, 1.2]), where: wh,
          parts: [{}, { unit: "N" }, { unit: "N" }, {}, {}],
          figure: (v, f) => zin(f, { draw: cisim("cart"), et: ["A1", "A2", "A3"], F: "F = " + f.n(v.F) + " N", zemin: "plain" }),
          text: X((w) => w("Bir fizik laboratuvarındaki sürtünmesiz hava rayında, kütleleri m₁ = {m1} kg, m₂ = {m2} kg ve m₃ = {m3} kg olan A1, A2 ve A3 arabaları ince iplerle art arda bağlanmıştır (şekil). A1 arabasına, bir ağırlık düzeneğinden gelen yatay ve sabit F = {F} N'luk kuvvet uygulanıyor. İpler hafif ve uzamazdır.",
            "On a frictionless air track in a physics lab, carts A1, A2 and A3 of masses m₁ = {m1} kg, m₂ = {m2} kg and m₃ = {m3} kg are tied one behind another by thin threads (figure). A horizontal constant force F = {F} N from a falling-weight arrangement acts on cart A1. The threads are light and inextensible.",
            "Auf einer reibungsfreien Luftkissenbahn im Physiklabor sind die Wagen A1, A2 und A3 mit den Massen m₁ = {m1} kg, m₂ = {m2} kg und m₃ = {m3} kg durch dünne Fäden hintereinander verbunden (Abbildung). Auf Wagen A1 wirkt die waagerechte konstante Kraft F = {F} N einer Fallgewichtsanordnung. Die Fäden sind leicht und undehnbar.")),
        },
        { // k3 yük treni, ton / kN
          vars: mk([60, 80, 100], [40, 60, 80], [40, 60, 80], [60, 80, 100, 120, 160]), where: wh,
          parts: [{}, { unit: "kN" }, { unit: "kN" }, {}, {}],
          figure: (v, f) => zin(f, { draw: cisim("wagon"), et: [f.t({ tr: "lok", en: "loco", de: "Lok" }), f.t({ tr: "vagon 1", en: "wagon 1", de: "Wagen 1" }), f.t({ tr: "vagon 2", en: "wagon 2", de: "Wagen 2" })], F: "F = " + v.F + " kN", zemin: "plain" }),
          text: X((w) => w("Düz bir rayda, kütlesi m₁ = {m1} ton olan lokomotif, kütleleri m₂ = {m2} ton ve m₃ = {m3} ton olan iki yük vagonunu kavramalarla çekiyor (şekil). Lokomotifin raya uyguladığı ileri doğru itme kuvveti F = {F} kN'dur; raydaki sürtünme ihmal edilecektir. (Bu soruda kuvvetler kN, kütleler ton cinsindendir: kN / ton = m/s².)",
            "On a straight track a locomotive of mass m₁ = {m1} t pulls two freight wagons of masses m₂ = {m2} t and m₃ = {m3} t through couplings (figure). The locomotive's forward drive force on the rail is F = {F} kN; friction on the track is neglected. (In this question forces are in kN and masses in tonnes: kN / t = m/s².)",
            "Auf einem geraden Gleis zieht eine Lokomotive der Masse m₁ = {m1} t über Kupplungen zwei Güterwagen der Massen m₂ = {m2} t und m₃ = {m3} t (Abbildung). Die Vortriebskraft der Lok auf die Schiene beträgt F = {F} kN; die Reibung auf dem Gleis wird vernachlässigt. (In dieser Aufgabe sind Kräfte in kN und Massen in t angegeben: kN / t = m/s².)")),
        },
        { // k4 otomobil + karavan + tekne römorku, kg / N (düz yol, sürtünme ihmal)
          vars: mk([1000, 1200, 1500], [800, 1000, 1200], [800, 1000], [1800, 2400, 3000, 3600, 4800]), where: wh,
          parts: [{}, { unit: "N" }, { unit: "N" }, {}, {}],
          figure: (v, f) => zin(f, { draw: cisim("cart"), et: [f.t({ tr: "otomobil", en: "car", de: "Auto" }), f.t({ tr: "karavan", en: "caravan", de: "Wohnwagen" }), f.t({ tr: "tekne", en: "boat", de: "Boot" })], F: "F = " + v.F + " N", zemin: "plain" }),
          text: X((w) => w("Düz ve yatay bir yolda kütlesi m₁ = {m1} kg olan bir otomobil, arkasına çeki demiriyle bağlı kütlesi m₂ = {m2} kg olan bir karavanı ve onun arkasındaki m₃ = {m3} kg kütleli tekne römorkunu çekiyor (şekil). Otomobilin tekerleklerinin yola uyguladığı ileri doğru kuvvet F = {F} N'dur. Yol ve hava direnci toplam olarak ihmal edilecektir.",
            "On a straight level road a car of mass m₁ = {m1} kg tows a caravan of mass m₂ = {m2} kg through a tow bar, and behind it a boat trailer of mass m₃ = {m3} kg (figure). The forward force of the car's wheels on the road is F = {F} N. Road and air resistance are neglected altogether.",
            "Auf einer geraden ebenen Straße zieht ein Pkw der Masse m₁ = {m1} kg über eine Zugstange einen Wohnwagen der Masse m₂ = {m2} kg und dahinter einen Bootsanhänger der Masse m₃ = {m3} kg (Abbildung). Die Vortriebskraft der Pkw-Räder auf die Straße beträgt F = {F} N. Straßen- und Luftwiderstand werden insgesamt vernachlässigt.")),
        },
        { // k5 yörüngede uzay çekicisi + iki kargo modülü, ton / kN
          vars: mk([10, 15, 20], [5, 10, 15], [5, 10, 20], [6, 9, 12, 15, 20]), where: wh,
          parts: [{}, { unit: "kN" }, { unit: "kN" }, {}, {}],
          figure: (v, f) => zin(f, { draw: kutu, et: [f.t({ tr: "çekici", en: "tug", de: "Schlepper" }), f.t({ tr: "modül 1", en: "module 1", de: "Modul 1" }), f.t({ tr: "modül 2", en: "module 2", de: "Modul 2" })], F: "F = " + v.F + " kN", zemin: "yok" }),
          text: X((w) => w("Uzay boşluğunda, kütlesi m₁ = {m1} ton olan bir uzay çekicisi, kütleleri m₂ = {m2} ton ve m₃ = {m3} ton olan iki kargo modülünü art arda kablolarla sürüklüyor (şekil). Çekicinin motorlarının sabit itme kuvveti F = {F} kN'dur; başka hiçbir kuvvet etkimemektedir. (Bu soruda kuvvetler kN, kütleler ton cinsindendir: kN / ton = m/s².)",
            "In open space a space tug of mass m₁ = {m1} t drags two cargo modules of masses m₂ = {m2} t and m₃ = {m3} t one behind the other on cables (figure). The tug's engines give a constant thrust F = {F} kN; no other force acts. (In this question forces are in kN and masses in tonnes: kN / t = m/s².)",
            "Im freien Weltraum schleppt ein Raumschlepper der Masse m₁ = {m1} t zwei Frachtmodule der Massen m₂ = {m2} t und m₃ = {m3} t hintereinander an Kabeln (Abbildung). Die Triebwerke des Schleppers liefern den konstanten Schub F = {F} kN; sonst wirkt keine Kraft. (In dieser Aufgabe sind Kräfte in kN und Massen in t angegeben: kN / t = m/s².)")),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-iki-evre" (zor): kuvvetli hızlanma evresi + kuvvet kalkınca yavaşlama evresi ----------
  { // blok kapsamı
    // yatay iki evre şekli: üstte F etkili, altta F = 0; o: {draw(f, x, yZ), w, e1, e2, F, fs, ek}
    const evre = (f, o) => {
      const s = f.svg(300, 150), yA = 60, yB = 130;
      s.add(f.ground(10, 290, yA), f.ground(10, 290, yB));
      s.add(o.draw(f, 40, yA), f.arrow(40 + o.w + 2, yA - 18, 40 + o.w + 52, yA - 18, "acc"), f.text(40 + o.w + 60, yA - 18, o.F, { a: "start", halo: true }), f.text(150, 16, o.e1, { halo: true }));
      s.add(o.draw(f, 150, yB), f.arrow(148, yB - 14, 108, yB - 14, "acc"), f.text(104, yB - 14, o.fs, { a: "end", halo: true }), f.text(150, 80, o.e2, { halo: true }));
      return s;
    };
    const yazi = (tr) => tr;
    const kara = (f, x, y) => f.car(x, y - 4, 60);
    QB.add({
      id: "fiz9-kuvvet-iki-evre-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "kuvvet-iki-evre",
      unit: "m", decimals: 0,
      scenarios: [
        { // k1 otomobil: motor itmesi t₁ süre, sonra boşa alma; toplam yol
          vars: { m: { values: [1000, 1200, 1500] }, f: { values: [300, 400, 500, 600] }, a1: { values: [1, 1.5, 2] }, t1: { values: [5, 8, 10] }, F: "f + m * a1", v: "a1 * t1", x1: "0.5 * a1 * t1^2", x2: "v * v * m / (2 * f)", xT: "x1 + x2" },
          where: ["abs(F - round(F)) < 0.000001", "v <= 30", "abs(xT - round(xT)) < 0.000001", "xT <= 1500"],
          unit: "m", answer: "xT", distractors: ["x1", "x2", "v * t1", "x1 + x2 + v"],
          figure: (v, f) => evre(f, { draw: (g, x, y) => g.car(x, y - 4, 60), w: 60, e1: "① " + f.t({ tr: "F etkili", en: "F acts", de: "F wirkt" }) + " (t₁ = " + v.t1 + " s)", e2: "② F = 0, " + f.t({ tr: "yalnız sürtünme", en: "friction only", de: "nur Reibung" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          steps: X((w) => [
            w("1. evre: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; t₁ sonunda hız v = a₁·t₁ = {v:1} m/s, alınan yol x₁ = ½·a₁·t₁² = {x1:1} m.", "Phase 1: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; at the end of t₁ the speed is v = a₁·t₁ = {v:1} m/s and the distance covered is x₁ = ½·a₁·t₁² = {x1:1} m.", "Phase 1: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; am Ende von t₁ ist v = a₁·t₁ = {v:1} m/s und die Strecke x₁ = ½·a₁·t₁² = {x1:1} m."),
            w("2. evre: yalnız sürtünme yavaşlatır: a₂ = f / m = {=f/m:2} m/s²; durana kadar x₂ = v² / (2·a₂) = {x2:1} m. Toplam yol x = x₁ + x₂ = {xT:0} m.", "Phase 2: only friction slows the car: a₂ = f / m = {=f/m:2} m/s²; until it stops x₂ = v² / (2·a₂) = {x2:1} m. Total distance x = x₁ + x₂ = {xT:0} m.", "Phase 2: nur die Reibung bremst: a₂ = f / m = {=f/m:2} m/s²; bis zum Stillstand x₂ = v² / (2·a₂) = {x2:1} m. Gesamtstrecke x = x₁ + x₂ = {xT:0} m."),
          ]),
          text: X((w) => w("Kütlesi {m} kg olan bir otomobil, düz ve yatay bir yolda durgun hâlden harekete geçiyor. Motorun tekerlekler aracılığıyla sağladığı sabit ileri kuvvet F = {F} N, yolun (ve havanın) toplam sürtünme kuvveti f = {f} N'dur. Sürücü t₁ = {t1} s sonra motoru tamamen devreden çıkarıyor (F = 0) ve araç, sürtünme kuvvetiyle yavaşlayarak duruyor. Aracın hareketi boyunca aldığı toplam yol kaç m'dir?",
            "A car of mass {m} kg starts from rest on a straight level road. The constant forward force from the engine through the wheels is F = {F} N and the total friction force of road and air is f = {f} N. After t₁ = {t1} s the driver disengages the engine completely (F = 0) and the car slows down to a stop under friction alone. What total distance does the car cover, in m?",
            "Ein Pkw der Masse {m} kg startet auf einer geraden ebenen Straße aus der Ruhe. Die konstante Vortriebskraft des Motors über die Räder beträgt F = {F} N, die gesamte Reibungskraft von Straße und Luft f = {f} N. Nach t₁ = {t1} s kuppelt der Fahrer den Motor ganz aus (F = 0), und der Wagen kommt allein durch die Reibung zum Stehen. Welche Gesamtstrecke legt der Pkw zurück, in m?")),
        },
        { // k2 kızak: çocuk iter, bırakır; toplam süre
          vars: { m: { values: [30, 40, 50] }, f: { values: [10, 15, 20, 25] }, a1: { values: [0.5, 1, 1.5] }, t1: { values: [2, 3, 4, 5] }, F: "f + m * a1", v: "a1 * t1", a2: "f / m", t2: "v / a2", tT: "t1 + t2" },
          where: ["abs(F - round(F)) < 0.000001", ex("tT", 2), "tT <= 30"],
          unit: "s", decimals: 2, answer: "tT", distractors: ["t1", "t2", "t1 + v / a1", "2 * t1"],
          figure: (v, f) => evre(f, { draw: (g, x, y) => g.nesne("sled", x, y - 34, 56, 34, ""), w: 56, e1: "① " + f.t({ tr: "itme", en: "push", de: "Schub" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "bırakıldı: yalnız sürtünme", en: "released: friction only", de: "losgelassen: nur Reibung" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          steps: X((w) => [
            w("İtme evresi: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; t₁ sonunda v = a₁·t₁ = {v:2} m/s.", "Pushing phase: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; at the end of t₁ v = a₁·t₁ = {v:2} m/s.", "Schiebephase: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; am Ende von t₁ gilt v = a₁·t₁ = {v:2} m/s."),
            w("Kızak serbest bırakılınca a₂ = f / m = {a2:2} m/s² ile yavaşlar: t₂ = v / a₂ = {t2:2} s. Toplam süre t = t₁ + t₂ = {tT:2} s.", "Once released the sled decelerates at a₂ = f / m = {a2:2} m/s²: t₂ = v / a₂ = {t2:2} s. Total time t = t₁ + t₂ = {tT:2} s.", "Nach dem Loslassen bremst der Schlitten mit a₂ = f / m = {a2:2} m/s²: t₂ = v / a₂ = {t2:2} s. Gesamtzeit t = t₁ + t₂ = {tT:2} s."),
          ]),
          text: X((w) => w("Kütlesi (üzerindeki çocukla birlikte) {m} kg olan bir kızak, yatay ve düz bir kar yüzeyinde durgun hâldeyken bir yetişkin tarafından arkadan t₁ = {t1} s boyunca F = {F} N'luk sabit yatay kuvvetle itiliyor. Kar yüzeyinin kızağa uyguladığı sürtünme kuvveti f = {f} N'dur. Yetişkin itmeyi bıraktıktan sonra kızak yalnızca sürtünmeyle yavaşlayarak duruyor. Kızağın harekete başlamasından durmasına kadar geçen toplam süre kaç s'dir?",
            "A sled with its child, total mass {m} kg, rests on level snow and is pushed from behind by an adult with a constant horizontal force F = {F} N for t₁ = {t1} s. The friction force of the snow on the sled is f = {f} N. After the adult stops pushing, the sled slows down to a stop under friction alone. What is the total time from the start of the motion until the sled stops, in s?",
            "Ein Schlitten samt Kind mit der Gesamtmasse {m} kg steht auf ebenem Schnee und wird von einem Erwachsenen von hinten t₁ = {t1} s lang mit der konstanten waagerechten Kraft F = {F} N geschoben. Die Reibungskraft des Schnees auf den Schlitten beträgt f = {f} N. Nach dem Loslassen kommt der Schlitten allein durch die Reibung zum Stehen. Wie groß ist die Gesamtzeit vom Beginn der Bewegung bis zum Stillstand, in s?")),
        },
        { // k3 depo kutusu: itme, sonra bırakma; kayma yolu (yalnız 2. evre)
          vars: { m: { values: [20, 30, 40, 50] }, f: { values: [40, 60, 80, 100] }, a1: { values: [0.5, 1, 1.5] }, t1: { values: [2, 3, 4] }, F: "f + m * a1", v: "a1 * t1", x1: "0.5 * a1 * t1^2", x2: "v * v * m / (2 * f)" },
          where: ["abs(F - round(F)) < 0.000001", ex("x2", 2)],
          unit: "m", decimals: 2, answer: "x2", distractors: ["x1", "x1 + x2", "v * v * m / (2 * F)", "v * v * m / f"],
          figure: (v, f) => evre(f, { draw: (g, x, y) => g.nesne("crate", x, y - 34, 56, 34, ""), w: 56, e1: "① " + f.t({ tr: "itiliyor", en: "pushed", de: "geschoben" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "bırakıldı: kayarak duruyor", en: "released: slides to rest", de: "losgelassen: gleitet aus" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          steps: X((w) => [
            w("İtme evresi: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; hız v = a₁·t₁ = {v:2} m/s.", "Pushing phase: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; speed v = a₁·t₁ = {v:2} m/s.", "Schiebephase: a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; Geschwindigkeit v = a₁·t₁ = {v:2} m/s."),
            w("Bırakıldıktan sonra a₂ = f / m = {=f/m:2} m/s² ile durur: x₂ = v² / (2·a₂) = {x2:2} m.", "After release it stops with a₂ = f / m = {=f/m:2} m/s²: x₂ = v² / (2·a₂) = {x2:2} m.", "Nach dem Loslassen bremst die Kiste mit a₂ = f / m = {=f/m:2} m/s²: x₂ = v² / (2·a₂) = {x2:2} m."),
          ]),
          text: X((w) => w("Bir depoda kütlesi {m} kg olan bir kutu, betonlu yatay zeminde durgun hâldeyken bir işçi tarafından t₁ = {t1} s boyunca F = {F} N'luk sabit yatay kuvvetle itiliyor. Zeminin kutuya uyguladığı kayma sürtünme kuvveti f = {f} N'dur. İşçi itmeyi bıraktığı andan itibaren kutu, yalnızca sürtünmeyle yavaşlayarak duruyor. Kutunun itme bittikten sonra durana kadar kaydığı yol kaç m'dir?",
            "In a warehouse a crate of mass {m} kg rests on a level concrete floor and is pushed by a worker with a constant horizontal force F = {F} N for t₁ = {t1} s. The kinetic friction force of the floor on the crate is f = {f} N. From the moment the worker stops pushing, the crate slows down to a stop under friction alone. How far does the crate slide after the push ends, in m?",
            "In einem Lager steht eine Kiste der Masse {m} kg auf ebenem Betonboden und wird von einem Arbeiter t₁ = {t1} s lang mit der konstanten waagerechten Kraft F = {F} N geschoben. Die Gleitreibungskraft des Bodens auf die Kiste beträgt f = {f} N. Ab dem Moment, in dem der Arbeiter loslässt, kommt die Kiste allein durch die Reibung zum Stillstand. Wie weit rutscht die Kiste nach dem Ende des Schiebens, in m?")),
        },
        { // k4 su roketi: itki ile yükselme, yakıt bitince serbest yükselme (g = 10); modeli değiştirir: yerçekimi
          vars: { m: { values: [0.5, 1, 2] }, a1: { values: [10, 15, 20] }, t1: { values: [0.5, 1, 1.5, 2] }, T: "m * (10 + a1)", v: "a1 * t1", h1: "0.5 * a1 * t1^2", h2: "v * v / 20", hT: "h1 + h2" },
          where: ["abs(T - round(T)) < 0.000001", ex("hT", 2), "hT <= 120"],
          unit: "m", decimals: 2, answer: "hT", distractors: ["h1", "h2", "h1 + v * v / (2 * a1)", "h1 + v * v / 10"],
          figure: (v, f) => { const s = f.svg(300, 160), rok = (x, y) => f.rect(x - 8, y, 16, 44, "obj", 4) + f.poly([[x - 8, y], [x + 8, y], [x, y - 14]], "obj"); s.add(rok(80, 50), f.arrow(110, 96, 110, 52, "acc"), f.text(118, 74, "T = " + f.n(v.T) + " N", { a: "start", halo: true }), f.arrow(80, 96, 80, 128, "ln"), f.text(70, 120, "mg", { a: "end", halo: true }), f.text(90, 16, "① " + f.t({ tr: "T etkili", en: "T acts", de: "T wirkt" }), { halo: true }), rok(230, 50), f.arrow(230, 96, 230, 128, "ln"), f.text(240, 120, "mg", { a: "start", halo: true }), f.text(230, 16, "② " + f.t({ tr: "yakıt bitti", en: "fuel used up", de: "Treibstoff leer" }), { halo: true }), f.ground(20, 280, 148)); return s; },
          steps: X((w) => [
            w("1. evre: net kuvvet T − m·g ⇒ a₁ = (T − m·g) / m = ({T} − {=m*10}) / {m} = {a1} m/s²; v = a₁·t₁ = {v:2} m/s, h₁ = ½·a₁·t₁² = {h1:2} m.", "Phase 1: net force T − m·g ⇒ a₁ = (T − m·g) / m = ({T} − {=m*10}) / {m} = {a1} m/s²; v = a₁·t₁ = {v:2} m/s, h₁ = ½·a₁·t₁² = {h1:2} m.", "Phase 1: Nettokraft T − m·g ⇒ a₁ = (T − m·g) / m = ({T} − {=m*10}) / {m} = {a1} m/s²; v = a₁·t₁ = {v:2} m/s, h₁ = ½·a₁·t₁² = {h1:2} m."),
            w("2. evre: yalnız ağırlık (a = g = 10 m/s², aşağı): h₂ = v² / (2g) = {h2:2} m. Ulaştığı en büyük yükseklik h = h₁ + h₂ = {hT:2} m.", "Phase 2: only weight acts (a = g = 10 m/s², downwards): h₂ = v² / (2g) = {h2:2} m. Maximum height h = h₁ + h₂ = {hT:2} m.", "Phase 2: nur das Gewicht wirkt (a = g = 10 m/s², abwärts): h₂ = v² / (2g) = {h2:2} m. Maximale Höhe h = h₁ + h₂ = {hT:2} m."),
          ]),
          text: X((w) => w("Kütlesi {m} kg olan bir su roketi, rampadan düşey doğrultuda durgun hâlden fırlatılıyor. Su püskürürken roketi yukarı iten sabit itki kuvveti T = {T} N'dur ve itki t₁ = {t1} s sürüyor; bu süre boyunca roketin kütlesindeki değişim ve hava direnci ihmal edilecektir. Su bitince roket yalnızca yer çekiminin etkisiyle yükselmeye devam ediyor (g = 10 m/s²). Roketin fırlatıldığı noktadan ulaştığı en büyük yükseklik kaç m'dir?",
            "A water rocket of mass {m} kg is launched vertically from rest on a pad. While water is expelled a constant thrust T = {T} N pushes the rocket upwards for t₁ = {t1} s; during this time the change of mass and air resistance are neglected. Once the water is used up the rocket keeps rising under gravity alone (g = 10 m/s²). What maximum height above the launch point does the rocket reach, in m?",
            "Eine Wasserrakete der Masse {m} kg wird senkrecht aus der Ruhe von einer Rampe gestartet. Während Wasser ausgestoßen wird, treibt der konstante Schub T = {T} N die Rakete t₁ = {t1} s lang nach oben; Massenänderung und Luftwiderstand werden dabei vernachlässigt. Ist das Wasser aufgebraucht, steigt die Rakete allein unter der Wirkung der Schwerkraft weiter (g = 10 m/s²). Welche maximale Höhe über dem Startpunkt erreicht die Rakete, in m?")),
        },
        { // k5 curling taşı: kuvvet d₁ yolu boyunca, sonra bırakılır; durma noktası
          vars: { m: { values: [19, 20] }, f: { values: [2, 4] }, a1: { values: [1, 2, 3] }, d1: { values: [1, 2, 3, 4] }, F: "f + m * a1", v2: "2 * a1 * d1", x2: "v2 * m / (2 * f)", xT: "d1 + x2" },
          where: ["abs(F - round(F)) < 0.000001", ex("xT", 2), "xT <= 150"],
          unit: "m", decimals: 2, answer: "xT", distractors: ["d1", "x2", "d1 * F / (F - f)", "d1 * (F - f) / f"],
          figure: (v, f) => { const s = f.svg(300, 150); s.add(f.ground(10, 290, 56), f.simgeBuyuk("stone", 70, 40, 1.2), f.arrow(94, 44, 144, 44, "acc"), f.text(150, 44, "F = " + v.F + " N", { a: "start", halo: true }), f.dimH(70, 190, 22, f.t({ tr: "itme yolu", en: "push distance", de: "Schubweg" }) + " d₁ = " + v.d1 + " m", false), f.text(150, 76, "② " + f.t({ tr: "bırakıldı: yalnız sürtünme", en: "released: friction only", de: "losgelassen: nur Reibung" }) + " f = " + v.f + " N", { halo: true }), f.ground(10, 290, 126), f.simgeBuyuk("stone", 230, 110, 1.2), f.arrow(206, 112, 166, 112, "acc"), f.text(160, 112, "f", { a: "end", halo: true }), f.text(60, 100, f.t({ tr: "durma noktası", en: "stopping point", de: "Haltepunkt" }) + " ?", { a: "start", cls: "mut", halo: true })); return s; },
          steps: X((w) => [
            w("İtme sırasında a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; d₁ sonunda v² = 2·a₁·d₁ = {v2:1} m²/s².", "While being pushed a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; at the end of d₁ v² = 2·a₁·d₁ = {v2:1} m²/s².", "Beim Schieben gilt a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1} m/s²; am Ende von d₁ ist v² = 2·a₁·d₁ = {v2:1} m²/s²."),
            w("Bırakılınca a₂ = f / m = {=f/m:3} m/s²; x₂ = v² / (2·a₂) = {x2:2} m. Taş başlangıçtan toplam d₁ + x₂ = {xT:2} m uzakta durur.", "After release a₂ = f / m = {=f/m:3} m/s²; x₂ = v² / (2·a₂) = {x2:2} m. The stone stops a total of d₁ + x₂ = {xT:2} m from the start.", "Nach dem Loslassen ist a₂ = f / m = {=f/m:3} m/s²; x₂ = v² / (2·a₂) = {x2:2} m. Der Stein bleibt insgesamt d₁ + x₂ = {xT:2} m vom Start entfernt liegen."),
          ]),
          text: X((w) => w("Bir curling müsabakasında kütlesi {m} kg olan taş, buzda durgun hâldeyken oyuncu tarafından d₁ = {d1} m'lik yol boyunca F = {F} N'luk sabit yatay kuvvetle itiliyor ve sonra bırakılıyor. Buzun taşa uyguladığı sürtünme kuvveti f = {f} N'dur (itme sırasında da, sonrasında da). Taş, başlangıç noktasından kaç m uzakta durur?",
            "In a curling match a stone of mass {m} kg rests on the ice and is pushed by a player with a constant horizontal force F = {F} N over a distance d₁ = {d1} m, then released. The friction force of the ice on the stone is f = {f} N (both while pushed and afterwards). How far from the starting point does the stone stop, in m?",
            "Bei einem Curling-Wettkampf ruht ein Stein der Masse {m} kg auf dem Eis und wird von einem Spieler über die Strecke d₁ = {d1} m mit der konstanten waagerechten Kraft F = {F} N geschoben und dann losgelassen. Die Reibungskraft des Eises auf den Stein beträgt f = {f} N (beim Schieben und danach). Wie weit vom Startpunkt entfernt bleibt der Stein liegen, in m?")),
        },
      ],
    });
  }

  // ---------- Aile "kuvvet-iki-evre" (açık uçlu / yazılı): hızlanma ivmesi, hız, yavaşlama ivmesi, toplam yol ----------
  { // blok kapsamı
    const evre2 = (f, o) => {
      const s = f.svg(300, 150), yA = 60, yB = 130;
      s.add(f.ground(10, 290, yA), f.ground(10, 290, yB));
      s.add(o.draw(f, 40, yA), f.arrow(40 + o.w + 2, yA - 18, 40 + o.w + 52, yA - 18, "acc"), f.text(40 + o.w + 60, yA - 18, o.F, { a: "start", halo: true }), f.text(150, 16, o.e1, { halo: true }));
      s.add(o.draw(f, 150, yB), f.arrow(148, yB - 14, 108, yB - 14, "acc"), f.text(104, yB - 14, o.fs, { a: "end", halo: true }), f.text(150, 80, o.e2, { halo: true }));
      return s;
    };
    const wh = ["abs(F - round(F)) < 0.000001", ex("a2", 2), ex("x2", 2), "xT <= 400"];
    const mk = (m, fv, a1, t1) => ({ m: { values: m }, f: { values: fv }, a1: { values: a1 }, t1: { values: t1 }, F: "f + m * a1", v: "a1 * t1", a2: "f / m", x1: "0.5 * a1 * t1^2", x2: "v * v / (2 * a2)", xT: "x1 + x2" });
    QB.add({
      id: "fiz9-kuvvet-iki-evre-yazili", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "kuvvet-iki-evre",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "a1", decimals: 2,
          text: L3("Kuvvetin etkili olduğu birinci evredeki ivme kaç m/s²'dir?", "What is the acceleration in the first phase, while the force acts, in m/s²?", "Wie groß ist die Beschleunigung in der ersten Phase, solange die Kraft wirkt, in m/s²?"),
          partial: [{ points: 1, text: L3("Net kuvvetin F − f olduğunu yazar.", "Writes the net force as F − f.", "Schreibt die Nettokraft als F − f.") }],
          solution: L3("Net kuvvet F − f olduğundan a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1:2} m/s².", "The net force is F − f, so a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1:2} m/s².", "Die Nettokraft ist F − f, also a₁ = (F − f) / m = ({F} − {f}) / {m} = {a1:2} m/s².") },
        { kind: "number", points: 1, unit: "m/s", answer: "v", decimals: 2,
          text: L3("Kuvvetin kalktığı andaki hız kaç m/s'dir?", "What is the speed at the moment the force is removed, in m/s?", "Wie groß ist die Geschwindigkeit in dem Moment, in dem die Kraft wegfällt, in m/s?"),
          solution: L3("v = a₁·t₁ = {a1:2} · {t1} = {v:2} m/s.", "v = a₁·t₁ = {a1:2} · {t1} = {v:2} m/s.", "v = a₁·t₁ = {a1:2} · {t1} = {v:2} m/s.") },
        { kind: "number", points: 2, unit: "m/s²", answer: "a2", decimals: 2,
          text: L3("Kuvvet kalktıktan sonra cismin yavaşlamasının büyüklüğü (ivmenin büyüklüğü) kaç m/s²'dir?", "After the force is removed, what is the magnitude of the deceleration, in m/s²?", "Wie groß ist nach dem Wegfall der Kraft der Betrag der Verzögerung in m/s²?"),
          solution: L3("Yalnız sürtünme etkir: a₂ = f / m = {f} / {m} = {a2:2} m/s².", "Only friction acts: a₂ = f / m = {f} / {m} = {a2:2} m/s².", "Nur die Reibung wirkt: a₂ = f / m = {f} / {m} = {a2:2} m/s².") },
        { kind: "number", points: 3, unit: "m", answer: "xT", decimals: 2,
          text: L3("Cismin harekete başlamasından durmasına kadar aldığı toplam yol kaç m'dir?", "What is the total distance covered from the start of the motion until the body stops, in m?", "Welche Gesamtstrecke legt der Körper vom Beginn der Bewegung bis zum Stillstand zurück, in m?"),
          partial: [{ points: 1, text: L3("İlk evredeki yolu x₁ = ½·a₁·t₁² olarak hesaplar.", "Calculates the first-phase distance x₁ = ½·a₁·t₁².", "Berechnet die Strecke der ersten Phase x₁ = ½·a₁·t₁²."), }, { points: 1, text: L3("İkinci evredeki yolu x₂ = v² / (2·a₂) olarak hesaplar.", "Calculates the second-phase distance x₂ = v² / (2·a₂).", "Berechnet die Strecke der zweiten Phase x₂ = v² / (2·a₂).") }],
          solution: L3("x₁ = ½·a₁·t₁² = {x1:2} m; x₂ = v² / (2·a₂) = {v:2}² / (2 · {a2:2}) = {x2:2} m. Toplam x = x₁ + x₂ = {xT:2} m.", "x₁ = ½·a₁·t₁² = {x1:2} m; x₂ = v² / (2·a₂) = {v:2}² / (2 · {a2:2}) = {x2:2} m. Total x = x₁ + x₂ = {xT:2} m.", "x₁ = ½·a₁·t₁² = {x1:2} m; x₂ = v² / (2·a₂) = {v:2}² / (2 · {a2:2}) = {x2:2} m. Gesamt x = x₁ + x₂ = {xT:2} m.") },
      ],
      scenarios: [
        { // k1 elektrikli scooter
          vars: mk([80, 100, 120], [20, 30, 40, 50], [0.5, 1], [4, 6, 8, 10]), where: wh,
          figure: (v, f) => evre2(f, { draw: (g, x, y) => g.simge("bike", x + 30, y - 14), w: 60, e1: "① " + f.t({ tr: "motor çalışıyor", en: "engine on", de: "Motor an" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "motor kapalı", en: "engine off", de: "Motor aus" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          text: X((w) => w("Sürücüsüyle birlikte kütlesi {m} kg olan bir elektrikli scooter, düz ve yatay bir yolda durgun hâlden hareket ediyor. Motorun sağladığı sabit ileri kuvvet F = {F} N, yolun ve havanın toplam sürtünme kuvveti f = {f} N'dur (şekil). Sürücü t₁ = {t1} s sonra motoru kapatıyor ve scooter yalnızca sürtünmeyle yavaşlayarak duruyor.",
            "An electric scooter with its rider, total mass {m} kg, starts from rest on a straight level road. The constant forward force of the motor is F = {F} N and the total friction force of road and air is f = {f} N (figure). After t₁ = {t1} s the rider switches the motor off and the scooter slows down to a stop under friction alone.",
            "Ein Elektroroller samt Fahrer mit der Gesamtmasse {m} kg fährt auf einer geraden ebenen Straße aus der Ruhe an. Die konstante Vortriebskraft des Motors beträgt F = {F} N, die gesamte Reibungskraft von Straße und Luft f = {f} N (Abbildung). Nach t₁ = {t1} s schaltet der Fahrer den Motor aus, und der Roller kommt allein durch die Reibung zum Stehen.")),
        },
        { // k2 market arabası
          vars: mk([20, 30, 40], [6, 8, 10, 12], [0.5, 1], [2, 3, 4, 5]), where: wh,
          figure: (v, f) => evre2(f, { draw: (g, x, y) => g.nesne("cart", x, y - 34, 56, 34, ""), w: 56, e1: "① " + f.t({ tr: "itiliyor", en: "pushed", de: "geschoben" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "bırakıldı", en: "released", de: "losgelassen" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          text: X((w) => w("Bir marketin düz zemininde, yüküyle birlikte kütlesi {m} kg olan bir alışveriş arabası durgun hâldeyken bir müşteri tarafından t₁ = {t1} s boyunca F = {F} N'luk sabit yatay kuvvetle itiliyor (şekil). Zeminin arabaya uyguladığı toplam sürtünme kuvveti f = {f} N'dur. Müşteri arabayı bırakıyor ve araba yalnızca sürtünmeyle yavaşlayarak duruyor.",
            "In a supermarket a shopping trolley with its load, total mass {m} kg, is at rest on the level floor and is pushed by a customer with a constant horizontal force F = {F} N for t₁ = {t1} s (figure). The total friction force of the floor on the trolley is f = {f} N. The customer lets go and the trolley slows down to a stop under friction alone.",
            "Im Supermarkt steht ein Einkaufswagen samt Ladung mit der Gesamtmasse {m} kg auf dem ebenen Boden und wird von einem Kunden t₁ = {t1} s lang mit der konstanten waagerechten Kraft F = {F} N geschoben (Abbildung). Die gesamte Reibungskraft des Bodens auf den Wagen beträgt f = {f} N. Der Kunde lässt los, und der Wagen kommt allein durch die Reibung zum Stehen.")),
        },
        { // k3 kamyon
          vars: mk([3000, 4000, 5000], [1000, 1500, 2000], [0.5, 1], [5, 8, 10]), where: wh,
          figure: (v, f) => evre2(f, { draw: (g, x, y) => g.car(x, y - 4, 70), w: 70, e1: "① " + f.t({ tr: "motor kuvveti", en: "engine force", de: "Motorkraft" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "motor devre dışı", en: "engine off", de: "Motor aus" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          text: X((w) => w("Kütlesi {m} kg olan bir kamyon, düz ve yatay bir yolda durgun hâlden kalkıyor. Motorun tekerlekler aracılığıyla sağladığı sabit ileri kuvvet F = {F} N, yolun ve havanın toplam sürtünme kuvveti f = {f} N'dur (şekil). Sürücü t₁ = {t1} s sonra motoru devreden çıkarıyor ve kamyon yalnızca sürtünmeyle yavaşlayarak duruyor.",
            "A truck of mass {m} kg pulls away from rest on a straight level road. The constant forward force from the engine through the wheels is F = {F} N and the total friction force of road and air is f = {f} N (figure). After t₁ = {t1} s the driver disengages the engine and the truck slows down to a stop under friction alone.",
            "Ein Lkw der Masse {m} kg fährt auf einer geraden ebenen Straße aus der Ruhe an. Die konstante Vortriebskraft des Motors über die Räder beträgt F = {F} N, die gesamte Reibungskraft von Straße und Luft f = {f} N (Abbildung). Nach t₁ = {t1} s kuppelt der Fahrer den Motor aus, und der Lkw kommt allein durch die Reibung zum Stehen.")),
        },
        { // k4 tekne (su direnci sabit varsayılır)
          vars: mk([200, 300, 400], [40, 60, 80, 100], [0.5, 1], [6, 8, 10]), where: wh,
          figure: (v, f) => { const s = f.svg(300, 150); const dr = (x, yw) => f.tekne(x + 30, yw - 4, "", 60); s.add(f.su(10, 290, 60), dr(40, 60), f.arrow(102, 42, 152, 42, "acc"), f.text(160, 42, "F = " + v.F + " N", { a: "start", halo: true }), f.text(150, 16, "① " + f.t({ tr: "motor çalışıyor", en: "engine on", de: "Motor an" }) + ": t₁ = " + v.t1 + " s", { halo: true }), f.su(10, 290, 130), dr(150, 130), f.arrow(148, 112, 108, 112, "acc"), f.text(104, 112, "f = " + v.f + " N", { a: "end", halo: true }), f.text(150, 80, "② " + f.t({ tr: "motor kapalı", en: "engine off", de: "Motor aus" }), { halo: true })); return s; },
          text: X((w) => w("Kütlesi (yükü ve yolcularıyla) {m} kg olan küçük bir tekne, durgun bir gölde durgun hâlden hareket ediyor. Dıştan takma motorun sağladığı sabit ileri itme kuvveti F = {F} N, suyun teknenin hareketine karşı uyguladığı direnç kuvvetinin ise sabit f = {f} N olduğu varsayılıyor (şekil). t₁ = {t1} s sonra motor kapatılıyor ve tekne yalnızca su direnciyle yavaşlayarak duruyor.",
            "A small boat of mass {m} kg (including load and passengers) sets off from rest on a still lake. The outboard motor gives a constant forward thrust F = {F} N, and the water's resistance to the motion is assumed to be a constant f = {f} N (figure). After t₁ = {t1} s the motor is switched off and the boat slows down to a stop under water resistance alone.",
            "Ein kleines Boot der Masse {m} kg (samt Ladung und Passagieren) fährt auf einem stillen See aus der Ruhe an. Der Außenbordmotor liefert den konstanten Vortrieb F = {F} N, der Wasserwiderstand gegen die Bewegung wird als konstant f = {f} N angenommen (Abbildung). Nach t₁ = {t1} s wird der Motor abgestellt, und das Boot kommt allein durch den Wasserwiderstand zum Stehen.")),
        },
        { // k5 bagaj tepsisi (havalimanı)
          vars: mk([15, 25, 30], [5, 10, 15], [0.5, 1, 2], [2, 3, 4]), where: wh,
          figure: (v, f) => evre2(f, { draw: (g, x, y) => g.nesne("tray", x, y - 30, 56, 30, ""), w: 56, e1: "① " + f.t({ tr: "itiliyor", en: "pushed", de: "geschoben" }) + ": t₁ = " + v.t1 + " s", e2: "② " + f.t({ tr: "bırakıldı", en: "released", de: "losgelassen" }), F: "F = " + v.F + " N", fs: "f = " + v.f + " N" }),
          text: X((w) => w("Bir havalimanında kütlesi (bavullarıyla birlikte) {m} kg olan bir bagaj tepsisi, düz yatay bir zeminde durgun hâldeyken bir görevli tarafından t₁ = {t1} s boyunca F = {F} N'luk sabit yatay kuvvetle itiliyor (şekil). Zeminin tepsiye uyguladığı toplam sürtünme kuvveti f = {f} N'dur. Görevli tepsiyi bırakıyor ve tepsi yalnızca sürtünmeyle yavaşlayarak duruyor.",
            "At an airport a luggage tray with its suitcases, total mass {m} kg, is at rest on a level floor and is pushed by an attendant with a constant horizontal force F = {F} N for t₁ = {t1} s (figure). The total friction force of the floor on the tray is f = {f} N. The attendant lets go and the tray slows down to a stop under friction alone.",
            "Auf einem Flughafen steht ein Gepäckwagen samt Koffern mit der Gesamtmasse {m} kg auf dem ebenen Boden und wird von einem Mitarbeiter t₁ = {t1} s lang mit der konstanten waagerechten Kraft F = {F} N geschoben (Abbildung). Die gesamte Reibungskraft des Bodens auf den Wagen beträgt f = {f} N. Der Mitarbeiter lässt los, und der Wagen kommt allein durch die Reibung zum Stehen.")),
        },
      ],
    });
  }
})();
