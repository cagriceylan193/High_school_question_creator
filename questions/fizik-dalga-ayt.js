// FİZİK · AYT dalga mekaniği (4. tur kalıplar).
//   Tek yarıkta merkezî aydınlık saçağın genişliği (Maarif 2026, 12. sınıf FİZ.12.3.4; düzenek şekilli);
//   Young deneyinde düzenek değişince saçak aralığı, dalga boyu ve frekans (artar/azalır/değişmez; FİZ.12.3.3);
//   Young deneyinde P noktasının yol farkından saçak türü ve sırası yargıları (şekilli; FİZ.12.3.3);
//   Doppler olayında hareketli kaynak ve gözlemcilerin duyduğu frekansların sıralaması (şekilli; Maarif'te yok → 0);
//   Young deneyi havada ve suda (yazılı, şekilli; FİZ.12.3.3).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (kırınım minimumunun açısı, saçak konumlarının geometrisi, faz farkı, dalga cephelerinin varış zamanları).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Tek yarık: merkezî aydınlık saçağın genişliği (şekilli) ----------
  // Birinci karanlıklar: a·sinθ = λ → y₁ = L·λ/a ; merkezî aydınlık genişliği w = 2·λ·L/a.
  QB.add({
    id: "fiz12-dalga-tek-yarik-merkez-genislik",
    subject: "fizik", topic: "dalga", grade: 12, level: 2,
    outcome: "FİZ.12.3.4", beceri: ["FBAB7"],
    vars: {
      lam: { values: [400, 450, 500, 550, 600, 650, 700] },
      a: { values: [0.1, 0.2, 0.25, 0.4, 0.5] },
      L: { values: [1, 1.5, 2, 2.5, 3] },
      w: "2 * lam * L / a / 1000",
      d1: "lam * L / a / 1000",        // merkezden birinci karanlığa uzaklık (yarı genişlik)
      d2: "4 * lam * L / a / 1000",    // iki yandaki ikinci karanlıklar arası
      d3: "3 * lam * L / a / 1000",    // yan aydınlıkların ortaları arası (≈ 2 · 1,5·λL/a)
      d4: "2 * lam * L / a / 100",     // nm → mm çevirisinde 10 kat hata
    },
    where: ["w >= 1", "w <= 40", "abs(round(10 * w) - 10 * w) < 0.000001", ...distinct(["w", "d1", "d2", "d3", "d4"], 1)],
    answer: "w", decimals: 1, unit: "mm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dalga boyu {lam} nm olan tek renkli bir lazer ışığı, genişliği {a} mm olan tek bir yarıktan geçerek yarıktan {L} m uzaktaki perdeye düşüyor. Perdede oluşan merkezî aydınlık saçağın genişliği kaç mm'dir?",
      "Monochromatic laser light with a wavelength of {lam} nm passes through a single slit of width {a} mm and falls on a screen {L} m from the slit. What is the width of the central bright fringe on the screen, in mm?",
      "Einfarbiges Laserlicht der Wellenlänge {lam} nm fällt durch einen Einzelspalt der Breite {a} mm auf einen Schirm im Abstand {L} m. Wie breit ist das zentrale helle Maximum auf dem Schirm in mm?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 190);
      const xb = 110, xs = 290, yc = 95, g = 7;
      // gelen dalga cepheleri
      for (let i = 0; i < 4; i++) s.add(f.line(30 + i * 16, yc - 34, 30 + i * 16, yc + 34, "thin"));
      s.add(f.arrow(20, yc, 92, yc, "acc", 8), f.text(52, yc - 46, "λ = " + f.n(v.lam) + " nm", { cls: "mut" }));
      s.add(f.line(xb, 20, xb, yc - g, "ln thick"), f.line(xb, yc + g, xb, 170, "ln thick"));
      s.add(f.text(xb - 12, yc - 18, "a", { cls: "b" }));
      s.add(f.line(xs, 20, xs, 170, "screen"));
      // perdedeki şiddet dağılımı (sinc²)
      const pts = [];
      for (let i = -80; i <= 80; i++) {
        const u = i / 26, I = u === 0 ? 1 : (Math.sin(Math.PI * u) / (Math.PI * u)) ** 2;
        pts.push([xs + 6 + 34 * I, yc + i]);
      }
      s.add(f.polyline(pts, "plot"));
      s.add(f.dashed(xb, yc, xs, yc), f.dashed(xb, yc, xs, yc - 26), f.dashed(xb, yc, xs, yc + 26));
      s.add(f.dimH(xb, xs, 182, "L = " + f.n(v.L) + " m"));
      s.add(f.dimHalo ? f.text(xs - 28, yc - 10, "?", { cls: "b", halo: true }) : f.text(xs - 10, yc - 40, "?", { cls: "b" }), f.dimV(xs - 18, yc - 26, yc + 26, ""));
      return s;
    },
  });

  // ---------- 2) Young deneyinde düzenek değişince saçak aralığı, dalga boyu, frekans ----------
  // sc: 1 yarık aralığı k katı, 2 perde uzaklığı k katı, 3 düzenek suya (n = 4/3), 4 kırmızı → mavi ışık,
  //     5 perde uzaklığı yarıya ve yarık aralığı üçte bire, 6 mavi → kırmızı ışık ve yarık aralığı 1,5 katı.
  QB.add({
    id: "fiz12-dalga-young-duzenek-degisim",
    subject: "fizik", topic: "dalga", grade: 12, level: 2,
    outcome: "FİZ.12.3.3", beceri: ["FBAB7"],
    vars: {
      sc: { min: 1, max: 6 },
      lb: { values: [400, 450, 500] },
      lr: { values: [600, 650, 700] },
      d: { values: [0.2, 0.3, 0.4, 0.5] },
      L: { values: [1, 1.5, 2] },
      k: { values: [2, 3] },
      l1: "if(sc == 6, lb, lr)",
      l2air: "pick(sc, lr, lr, lr, lb, lr, lr)",
      nn: "if(sc == 3, 4 / 3, 1)",
      l2: "l2air / nn",
      d2: "pick(sc, k * d, d, d, d, d / 3, 1.5 * d)",
      L2: "pick(sc, L, k * L, L, L, L / 2, L)",
    },
    where: ["sc != 6 or lr != 1.5 * lb"],
    changes: [
      { label: T("Ardışık iki aydınlık saçak arasındaki uzaklık", "Distance between two adjacent bright fringes", "Abstand zweier benachbarter heller Streifen"), before: "l1 * L / d", after: "l2 * L2 / d2" },
      { label: T("Işığın düzeneğin bulunduğu ortamdaki dalga boyu", "Wavelength of the light in the medium of the setup", "Wellenlänge des Lichts im Medium der Anordnung"), before: "l1", after: "l2" },
      { label: T("Işığın frekansı", "Frequency of the light", "Frequenz des Lichts"), before: "1 / l1", after: "1 / l2air" },
    ],
    text: T(
      "Havada yapılan bir Young çift yarık deneyinde yarıklar arası uzaklık {d} mm, yarıklar ile perde arasındaki uzaklık {L} m'dir ve havadaki dalga boyu {l1} nm olan tek renkli ışık kullanılmaktadır. " +
        flat("sc", [
          "Yarıklar arası uzaklık {=k*d} mm yapılıyor.",
          "Perde, yarıklardan {=k*L} m uzağa taşınıyor.",
          "Düzenek hiçbir uzaklık değiştirilmeden kırıcılık indisi 4/3 olan suyun içine yerleştiriliyor.",
          "Işık kaynağı, havadaki dalga boyu {lb} nm olan tek renkli bir kaynakla değiştiriliyor.",
          "Perde yarıklara yaklaştırılarak uzaklık {=L/2} m yapılıyor ve yarıklar arası uzaklık {=d/3} mm'ye indiriliyor.",
          "Işık kaynağı, havadaki dalga boyu {lr} nm olan tek renkli bir kaynakla değiştiriliyor ve yarıklar arası uzaklık {=1.5*d} mm yapılıyor.",
        ]) +
        " Buna göre ardışık iki aydınlık saçak arasındaki uzaklık, ışığın düzeneğin bulunduğu ortamdaki dalga boyu ve ışığın frekansı nasıl değişir?",
      "In a Young double-slit experiment performed in air, the slit separation is {d} mm, the slit–screen distance is {L} m and monochromatic light with a wavelength of {l1} nm in air is used. " +
        flat("sc", [
          "The slit separation is changed to {=k*d} mm.",
          "The screen is moved to {=k*L} m from the slits.",
          "Without changing any distance, the whole setup is placed in water with a refractive index of 4/3.",
          "The light source is replaced by a monochromatic source with a wavelength of {lb} nm in air.",
          "The screen is moved closer so that the distance becomes {=L/2} m, and the slit separation is reduced to {=d/3} mm.",
          "The light source is replaced by a monochromatic source with a wavelength of {lr} nm in air, and the slit separation is changed to {=1.5*d} mm.",
        ]) +
        " How do the distance between two adjacent bright fringes, the wavelength of the light in the medium of the setup and the frequency of the light change?",
      "Bei einem Doppelspaltversuch nach Young in Luft beträgt der Spaltabstand {d} mm, der Abstand Spalt–Schirm {L} m, und es wird einfarbiges Licht der Wellenlänge {l1} nm (in Luft) verwendet. " +
        flat("sc", [
          "Der Spaltabstand wird auf {=k*d} mm geändert.",
          "Der Schirm wird auf {=k*L} m Abstand von den Spalten gebracht.",
          "Ohne einen Abstand zu ändern, wird die ganze Anordnung in Wasser mit der Brechzahl 4/3 gebracht.",
          "Die Lichtquelle wird durch eine einfarbige Quelle der Wellenlänge {lb} nm (in Luft) ersetzt.",
          "Der Schirm wird auf {=L/2} m herangerückt, und der Spaltabstand wird auf {=d/3} mm verkleinert.",
          "Die Lichtquelle wird durch eine einfarbige Quelle der Wellenlänge {lr} nm (in Luft) ersetzt, und der Spaltabstand wird auf {=1.5*d} mm geändert.",
        ]) +
        " Wie ändern sich der Abstand zweier benachbarter heller Streifen, die Wellenlänge des Lichts im Medium der Anordnung und die Frequenz des Lichts?",
    ),
  });

  // ---------- 3) Young deneyinde P noktası: yol farkından saçak türü ve sırası (şekilli, yargı) ----------
  // r = Δ/λ ; tam sayı → aydınlık (m = r), buçuklu → karanlık (m = r + ½).
  // Merkezî aydınlık ile P arasındaki aydınlık saçak sayısı (ikisi hariç): ceil(r) − 1.
  // III: düzenek indisi n olan sıvıya konursa yol farkı aynı, dalga boyu λ/n → r' = n·r.
  QB.add({
    id: "fiz12-dalga-young-p-noktasi-yargi",
    subject: "fizik", topic: "dalga", grade: 12, level: 3,
    outcome: "FİZ.12.3.3", beceri: ["FBAB10"],
    vars: {
      lam: { values: [400, 480, 500, 600, 640] },
      r: { values: [1, 1.5, 2, 2.5, 3, 3.5, 4] },
      ni: { values: [1, 2] },
      n: "pick(ni, 4 / 3, 1.5)",
      D: "r * lam",
      br: "if(abs(r - round(r)) < 0.000001, 1, 0)",
      r2: "n * r",
      br2: "if(abs(r2 - round(r2)) < 0.000001, 1, 0)",
      dk2: "if(abs(2 * r2 - round(2 * r2)) < 0.000001 and br2 == 0, 1, 0)",
      nb: "ceil(r - 0.000001) - 1",
      q1: { values: [0, 1] }, s2: { values: [0, 1] }, q3: { values: [0, 1] },
      nbs: "if(s2 == 1, nb, nb + 1)",
    },
    where: ["br2 == 1 or dk2 == 1"],
    statements: [
      {
        text: T("P noktasında {if:q1 == 1|aydınlık|karanlık} saçak oluşur.", "A {if:q1 == 1|bright|dark} fringe forms at P.", "In P entsteht ein {if:q1 == 1|heller|dunkler} Streifen."),
        truth: "if(q1 == 1, br == 1, br == 0)",
      },
      {
        text: T(
          "Merkezî aydınlık saçak ile P noktası arasında (ikisi hariç) {nbs} tane aydınlık saçak vardır.",
          "There {if:nbs == 1|is|are} {nbs} bright fringe{if:nbs == 1||s} between the central bright fringe and P (both excluded).",
          "Zwischen dem zentralen hellen Streifen und P (beide ausgenommen) {if:nbs == 1|liegt|liegen} {nbs} helle{if:nbs == 1|r|} Streifen.",
        ),
        truth: "nbs == nb",
      },
      {
        text: T(
          "Düzenek, kırıcılık indisi {if:ni == 1|4/3|1,5} olan saydam bir sıvının içine konursa P noktasında {if:q3 == 1|aydınlık|karanlık} saçak oluşur.",
          "If the setup is placed in a transparent liquid with a refractive index of {if:ni == 1|4/3|1.5}, a {if:q3 == 1|bright|dark} fringe forms at P.",
          "Wird die Anordnung in eine durchsichtige Flüssigkeit der Brechzahl {if:ni == 1|4/3|1,5} gebracht, entsteht in P ein {if:q3 == 1|heller|dunkler} Streifen.",
        ),
        truth: "if(q3 == 1, br2 == 1, dk2 == 1)",
      },
    ],
    text: T(
      "Havada yapılan bir Young çift yarık deneyinde dalga boyu {lam} nm olan tek renkli ışık kullanılıyor. Perde üzerindeki P noktasının S<sub>1</sub> ve S<sub>2</sub> yarıklarına uzaklıkları arasındaki fark |PS<sub>1</sub> − PS<sub>2</sub>| = {D} nm'dir. Buna göre,",
      "In a Young double-slit experiment in air, monochromatic light with a wavelength of {lam} nm is used. The difference between the distances of point P on the screen from slits S<sub>1</sub> and S<sub>2</sub> is |PS<sub>1</sub> − PS<sub>2</sub>| = {D} nm. Accordingly,",
      "Bei einem Doppelspaltversuch nach Young in Luft wird einfarbiges Licht der Wellenlänge {lam} nm verwendet. Die Abstände des Punktes P auf dem Schirm von den Spalten S<sub>1</sub> und S<sub>2</sub> unterscheiden sich um |PS<sub>1</sub> − PS<sub>2</sub>| = {D} nm. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 190);
      const xb = 70, xs = 280, y1 = 78, y2 = 112, yp = 30, yo = 95;
      s.add(f.line(xb, 10, xb, y1 - 5, "ln thick"), f.line(xb, y1 + 5, xb, y2 - 5, "ln thick"), f.line(xb, y2 + 5, xb, 180, "ln thick"));
      s.add(f.text(xb - 14, y1, "S_1"), f.text(xb - 14, y2, "S_2"));
      s.add(f.arrow(16, yo, 56, yo, "acc", 8));
      s.add(f.line(xs, 10, xs, 180, "screen"));
      s.add(f.line(xb, y1, xs, yp, "thin"), f.line(xb, y2, xs, yp, "thin"), f.dashed(xb, yo, xs, yo));
      s.add(f.dot(xs, yp, 4), f.text(xs + 12, yp, "P", { cls: "b", a: "start" }), f.text(xs + 12, yo, "O", { a: "start" }));
      s.add(f.text(175, 172, "|PS_1 − PS_2| = " + f.n(v.D) + " nm", { cls: "mut" }));
      return s;
    },
  });

  // ---------- 4) Doppler: hareketli kaynak ve gözlemcilerde duyulan frekans sıralaması (şekilli) ----------
  // Kaynak sağa vs ile gidiyor. Gözlemci önde (p = 1, sağda) ya da arkada (p = 2, solda);
  // hareket m: 0 duruyor, 1 kaynağa doğru, 2 kaynaktan uzağa (her biri kendi süratiyle).
  // f = f0 · (v ± vo) / (v ∓ vs): pay "+" kaynağa doğru, payda "−" kaynak gözlemciye yaklaşırken.
  const fx = (X) => `(340 + if(m${X} == 1, u${X}, if(m${X} == 2, -u${X}, 0))) / (340 - if(p${X} == 1, vs, -vs))`;
  const fy = (X) => `1 / (340 - if(p${X} == 1, vs, -vs))`;
  const sepD = (a, b) => `(abs(${a} - ${b}) < 0.0000001 or abs(${a} - ${b}) > 0.004 * ${a})`;
  QB.add({
    id: "fiz12-dalga-doppler-gozlemci-siralama",
    subject: "fizik", topic: "dalga", grade: 12, level: 3,
    vars: {
      vs: { values: [10, 20, 30, 40] },
      f0: { values: [400, 500, 600, 800] },
      pK: { values: [1, 2] }, pL: { values: [1, 2] }, pM: { values: [1, 2] },
      mK: { min: 0, max: 2 }, mL: { min: 0, max: 2 }, mM: { min: 0, max: 2 },
      uK: { values: [10, 20, 30, 40] }, uL: { values: [10, 20, 30, 40] }, uM: { values: [10, 20, 30, 40] },
      FK: fx("K"), FL: fx("L"), FM: fx("M"),
    },
    where: [
      "pK + pL + pM > 3", "pK + pL + pM < 6",
      "mK + mL + mM >= 2",
      sepD("FK", "FL"), sepD("FL", "FM"), sepD("FK", "FM"),
    ],
    items: { K: "FK", L: "FL", M: "FM" },
    // yanılgı: gözlemcinin hareketi frekansı değiştirmez, yalnız kaynağın yaklaşıp uzaklaşması önemlidir
    lures: [{ K: fy("K"), L: fy("L"), M: fy("M") }],
    symbol: "f",
    text: T(
      "Frekansı {f0} Hz olan ses yayan bir ambulans, durgun havada doğrusal bir yolda sağa doğru {vs} m/s sabit süratle gidiyor. Aynı yol üzerindeki K, L ve M gözlemcilerinin konumları ve hareketleri şekilde gösterilmiştir (oklar gözlemcilerin hız vektörleridir; ok yoksa gözlemci duruyor). Buna göre gözlemcilerin duyduğu seslerin frekansları f<sub>K</sub>, f<sub>L</sub> ve f<sub>M</sub> arasındaki ilişki nedir? (Sesin havadaki sürati 340 m/s'dir.)",
      "An ambulance emitting a sound of frequency {f0} Hz moves to the right at a constant speed of {vs} m/s on a straight road in still air. The positions and motions of observers K, L and M on the same road are shown (the arrows are the observers' velocity vectors; no arrow means the observer is at rest). How are the frequencies f<sub>K</sub>, f<sub>L</sub> and f<sub>M</sub> heard by the observers related? (The speed of sound in air is 340 m/s.)",
      "Ein Krankenwagen, der einen Ton der Frequenz {f0} Hz aussendet, fährt bei ruhender Luft auf einer geraden Straße mit der konstanten Geschwindigkeit {vs} m/s nach rechts. Lage und Bewegung der Beobachter K, L und M auf derselben Straße sind abgebildet (Pfeile sind die Geschwindigkeitsvektoren der Beobachter; ohne Pfeil ruht der Beobachter). Wie verhalten sich die gehörten Frequenzen f<sub>K</sub>, f<sub>L</sub> und f<sub>M</sub>? (Schallgeschwindigkeit in Luft: 340 m/s.)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 150);
      const yr = 100, xc = 170;
      s.add(f.line(8, yr, 332, yr, "thin"));
      s.add(f.car(xc - 23, yr, 46), f.arrow(xc - 20, yr - 46, xc + 28, yr - 46, "acc", 8), f.text(xc + 4, yr - 58, f.n(v.vs) + " m/s", { cls: "mut" }));
      // gözlemcileri yerleştir: aynı taraftakiler dıştan içe sıralanır
      const left = [], right = [];
      for (const n of ["K", "L", "M"]) (v["p" + n] === 1 ? right : left).push(n);
      const slots = f.dimHalo ? { 1: [228, 304], 2: [36, 112] } : { 1: [234, 296], 2: [44, 106] };
      const place = (arr, side) => arr.forEach((n, i) => {
        const x = side === 1 ? slots[1][i] : slots[2][slots[2].length - 1 - i];
        const m = v["m" + n], dir = m === 0 ? 0 : (m === 1) === (side === 1) ? -1 : 1;
        s.add(f.circle(x, yr - 22, 6), f.line(x, yr - 16, x, yr), f.text(x, yr + 14, n, { cls: "b" }));
        if (dir) s.add(f.arrow(x, yr - 38, x + 26 * dir, yr - 38, "ln", 7), f.text(x + 13 * dir, yr - 50, f.n(v["u" + n]) + " m/s", { cls: "mut", size: 11 }));
      });
      place(right, 1); place(left, 2);
      return s;
    },
  });

  // ---------- 5) Yazılı: Young deneyi havada ve suda (şekilli) ----------
  QB.add({
    id: "yazili-dalga-young-hava-su",
    subject: "fizik", topic: "dalga", grade: 12, level: 2,
    outcome: "FİZ.12.3.3", beceri: ["FBAB7"],
    vars: {
      lam: { values: [480, 540, 600, 640, 660] },
      d: { values: [0.3, 0.4, 0.5, 0.6] },
      L: { values: [1.2, 1.5, 2] },
      r: { values: [1, 1.5, 2, 2.5, 3, 3.5] },
      dx: "lam * L / d / 1000",
      yP: "r * dx",
      dxw: "dx * 3 / 4",
    },
    where: ["abs(round(100 * dx) - 100 * dx) < 0.000001", "abs(round(100 * yP) - 100 * yP) < 0.000001"],
    text: T(
      "Bir öğrenci, havada Young çift yarık deneyi yapıyor. Yarıklar arası uzaklık {d} mm, yarıklar ile perde arasındaki uzaklık {L} m'dir; dalga boyu {lam} nm olan tek renkli ışık kullanılıyor. Perdedeki P noktası, merkezî aydınlık saçağın ortası O'dan {yP} mm uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
      "A student performs a Young double-slit experiment in air. The slit separation is {d} mm, the slit–screen distance is {L} m, and monochromatic light with a wavelength of {lam} nm is used. Point P on the screen is {yP} mm from O, the middle of the central bright fringe. Answer the following questions.",
      "Eine Schülerin führt in Luft einen Doppelspaltversuch nach Young durch. Der Spaltabstand beträgt {d} mm, der Abstand Spalt–Schirm {L} m; es wird einfarbiges Licht der Wellenlänge {lam} nm verwendet. Der Punkt P auf dem Schirm liegt {yP} mm von O, der Mitte des zentralen hellen Streifens, entfernt. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 180);
      const xb = 70, xs = 270, yo = 95;
      s.add(f.line(xb, 12, xb, yo - 22, "ln thick"), f.line(xb, yo - 12, xb, yo + 12, "ln thick"), f.line(xb, yo + 22, xb, 170, "ln thick"));
      s.add(f.arrow(16, yo, 56, yo, "acc", 8), f.line(xs, 12, xs, 170, "screen"), f.dashed(xb, yo, xs, yo));
      s.add(f.dot(xs, yo - 52, 4), f.text(xs + 12, yo - 52, "P", { cls: "b", a: "start" }), f.text(xs + 12, yo, "O", { a: "start" }));
      s.add(f.dimV(xs - 24, yo - 52, yo, f.n(v.yP) + " mm", true));
      s.add(f.text(xb - 10, yo - 34, "d", { a: "end" }), f.dimH(xb, xs, 174, "L = " + f.n(v.L) + " m"));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "mm", answer: "dx", decimals: 2,
        text: T("Ardışık iki aydınlık saçak arasındaki uzaklık kaç mm'dir?", "What is the distance between two adjacent bright fringes, in mm?", "Wie groß ist der Abstand zweier benachbarter heller Streifen in mm?"),
        solution: T(
          "Δx = λ·L / d = {lam}·10⁻⁹ m · {L} m / ({d}·10⁻³ m) = {dx} mm",
          "Δx = λ·L / d = {lam}·10⁻⁹ m · {L} m / ({d}·10⁻³ m) = {dx} mm",
          "Δx = λ·L / d = {lam}·10⁻⁹ m · {L} m / ({d}·10⁻³ m) = {dx} mm",
        ),
      },
      {
        kind: "number", points: 2, unit: "nm", answer: "r * lam", decimals: 0,
        text: T("P noktasının iki yarığa uzaklıkları arasındaki fark (yol farkı) kaç nm'dir?", "What is the path difference from the two slits to P, in nm?", "Wie groß ist der Gangunterschied der beiden Spalte zum Punkt P in nm?"),
        partial: [{ points: 1, text: T("Yol farkını Δ = d·y / L ile yazar.", "Writes the path difference as Δ = d·y / L.", "Schreibt den Gangunterschied als Δ = d·y / L.") }],
        solution: T(
          "Δ = d·y / L = {d}·10⁻³ m · {yP}·10⁻³ m / {L} m = {=r*lam} nm (= {r}·λ)",
          "Δ = d·y / L = {d}·10⁻³ m · {yP}·10⁻³ m / {L} m = {=r*lam} nm (= {r}·λ)",
          "Δ = d·y / L = {d}·10⁻³ m · {yP}·10⁻³ m / {L} m = {=r*lam} nm (= {r}·λ)",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("P noktasında hangi saçak oluşur?", "Which fringe forms at P?", "Welcher Streifen entsteht in P?"),
        options: [
          T("{=ceil(r)}. aydınlık saçak", "bright fringe no. {=ceil(r)}", "{=ceil(r)}. heller Streifen"),
          T("{=ceil(r)}. karanlık saçak", "dark fringe no. {=ceil(r)}", "{=ceil(r)}. dunkler Streifen"),
          T("{=ceil(r)+1}. karanlık saçak", "dark fringe no. {=ceil(r)+1}", "{=ceil(r)+1}. dunkler Streifen"),
          T("{=ceil(r)+1}. aydınlık saçak", "bright fringe no. {=ceil(r)+1}", "{=ceil(r)+1}. heller Streifen"),
        ],
        answer: "if(abs(r - round(r)) < 0.000001, 1, 2)",
        solution: T(
          "Δ / λ = {r}: {if:abs(r - round(r)) < 0.000001|tam sayı → {r}. aydınlık saçak.|buçuklu → Δ = (n − ½)·λ ile n = {=r+0.5} → {=r+0.5}. karanlık saçak.}",
          "Δ / λ = {r}: {if:abs(r - round(r)) < 0.000001|a whole number → bright fringe no. {r}.|a half-integer → Δ = (n − ½)·λ gives n = {=r+0.5} → dark fringe no. {=r+0.5}.}",
          "Δ / λ = {r}: {if:abs(r - round(r)) < 0.000001|ganzzahlig → {r}. heller Streifen.|halbzahlig → Δ = (n − ½)·λ ergibt n = {=r+0.5} → {=r+0.5}. dunkler Streifen.}",
        ),
      },
      {
        kind: "number", points: 2, unit: "mm", answer: "dxw", decimals: 3,
        text: T("Düzenek hiçbir uzaklık değiştirilmeden kırıcılık indisi 4/3 olan suyun içine konursa ardışık iki aydınlık saçak arasındaki uzaklık kaç mm olur?", "If the setup is placed in water with a refractive index of 4/3 without changing any distance, what is the distance between two adjacent bright fringes, in mm?", "Wie groß wird der Abstand zweier benachbarter heller Streifen in mm, wenn die Anordnung ohne Änderung der Abstände in Wasser der Brechzahl 4/3 gebracht wird?"),
        partial: [{ points: 1, text: T("Sudaki dalga boyunu λ/n ile bulur.", "Finds the wavelength in water as λ/n.", "Bestimmt die Wellenlänge im Wasser als λ/n.") }],
        solution: T(
          "Suda λ' = λ / n = {lam} · 3/4 = {=lam*0.75} nm → Δx' = λ'·L / d = {dx} · 3/4 = {dxw:3} mm",
          "In water λ' = λ / n = {lam} · 3/4 = {=lam*0.75} nm → Δx' = λ'·L / d = {dx} · 3/4 = {dxw:3} mm",
          "Im Wasser λ' = λ / n = {lam} · 3/4 = {=lam*0.75} nm → Δx' = λ'·L / d = {dx} · 3/4 = {dxw:3} mm",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir arkadaşınız “Suda ışığın frekansı azaldığı için saçaklar sıklaşır.” diyor. Bu görüşü değerlendiriniz.",
          "A classmate says: “The fringes get closer in water because the frequency of the light decreases.” Evaluate this claim.",
          "Ein Mitschüler sagt: „Im Wasser rücken die Streifen zusammen, weil die Frequenz des Lichts kleiner wird.“ Beurteile diese Aussage.",
        ),
        model: T(
          "Sonuç doğru, gerekçe yanlış. Frekans kaynağa bağlıdır, ortam değişince değişmez. Suda ışığın sürati c/n'ye düşer; frekans aynı kaldığı için dalga boyu λ/n olur. Saçak aralığı dalga boyuyla orantılı olduğundan {dx} mm'den {dxw:3} mm'ye iner.",
          "The conclusion is right but the reason is wrong. The frequency is set by the source and does not change with the medium. In water the speed of light drops to c/n; with the same frequency the wavelength becomes λ/n. The fringe spacing is proportional to the wavelength, so it drops from {dx} mm to {dxw:3} mm.",
          "Die Folgerung stimmt, die Begründung nicht. Die Frequenz wird von der Quelle bestimmt und ändert sich im Medium nicht. Im Wasser sinkt die Lichtgeschwindigkeit auf c/n; bei gleicher Frequenz wird die Wellenlänge λ/n. Der Streifenabstand ist proportional zur Wellenlänge und sinkt daher von {dx} mm auf {dxw:3} mm.",
        ),
        rubric: [
          { points: 1, text: T("Frekansın ortamla değişmediğini belirtir.", "States that the frequency does not change with the medium.", "Gibt an, dass sich die Frequenz im Medium nicht ändert.") },
          { points: 1, text: T("Dalga boyunun λ/n'ye küçüldüğünü ve saçak aralığının bu yüzden azaldığını açıklar.", "Explains that the wavelength drops to λ/n and that this is why the spacing decreases.", "Erklärt, dass die Wellenlänge auf λ/n sinkt und der Streifenabstand deshalb kleiner wird.") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz12-dalga-tek-yarik-merkez-genislik": {
      tr: [
        "Tek yarıkta birinci karanlık saçaklar a·sinθ = λ koşulunu sağlar; küçük açıda merkezden uzaklıkları y = λ·L / a'dır.",
        "y = {lam}·10⁻⁹ m · {L} m / ({a}·10⁻³ m) = {d1} mm.",
        "Merkezî aydınlık iki yandaki birinci karanlıklar arasındadır: w = 2·y = {w} mm. (Sık hatalar: yalnız bir yanı almak ({d1} mm), nm → mm çevirisi.)",
      ],
      en: [
        "In single-slit diffraction the first dark fringes satisfy a·sinθ = λ; for small angles their distance from the centre is y = λ·L / a.",
        "y = {lam}·10⁻⁹ m · {L} m / ({a}·10⁻³ m) = {d1} mm.",
        "The central bright fringe lies between the first dark fringes on both sides: w = 2·y = {w} mm. (Common mistakes: taking only one side ({d1} mm), converting nm to mm.)",
      ],
      de: [
        "Beim Einzelspalt erfüllen die ersten dunklen Streifen a·sinθ = λ; bei kleinen Winkeln liegen sie y = λ·L / a von der Mitte entfernt.",
        "y = {lam}·10⁻⁹ m · {L} m / ({a}·10⁻³ m) = {d1} mm.",
        "Das zentrale Maximum liegt zwischen den ersten dunklen Streifen beider Seiten: w = 2·y = {w} mm. (Häufige Fehler: nur eine Seite nehmen ({d1} mm), Umrechnung nm → mm.)",
      ],
    },
    "fiz12-dalga-young-duzenek-degisim": {
      tr: [
        "Saçak aralığı Δx = λ·L / d; burada λ ışığın düzeneğin bulunduğu ortamdaki dalga boyudur. Frekans yalnız kaynağa bağlıdır.",
        "Önce: λ = {l1} nm, L = {L} m, d = {d} mm. Sonra: λ = {=l2:1} nm, L = {L2} m, d = {d2} mm.",
        "Δx oranı = ({=l2:1} · {L2} / {d2}) / ({l1} · {L} / {d}) = {=(l2*L2/d2)/(l1*L/d):3}. {if:sc == 3|Suda frekans aynı kalır, sürat ve dalga boyu n kat azalır.|}{if:sc == 4|Dalga boyu kısalınca frekans artar (f = c/λ).|}{if:sc == 6|Dalga boyu uzayınca frekans azalır (f = c/λ).|}",
      ],
      en: [
        "Fringe spacing Δx = λ·L / d, where λ is the wavelength in the medium of the setup. The frequency depends only on the source.",
        "Before: λ = {l1} nm, L = {L} m, d = {d} mm. After: λ = {=l2:1} nm, L = {L2} m, d = {d2} mm.",
        "Ratio of Δx = ({=l2:1} · {L2} / {d2}) / ({l1} · {L} / {d}) = {=(l2*L2/d2)/(l1*L/d):3}. {if:sc == 3|In water the frequency stays the same; speed and wavelength drop by the factor n.|}{if:sc == 4|A shorter wavelength means a higher frequency (f = c/λ).|}{if:sc == 6|A longer wavelength means a lower frequency (f = c/λ).|}",
      ],
      de: [
        "Streifenabstand Δx = λ·L / d, wobei λ die Wellenlänge im Medium der Anordnung ist. Die Frequenz hängt nur von der Quelle ab.",
        "Vorher: λ = {l1} nm, L = {L} m, d = {d} mm. Nachher: λ = {=l2:1} nm, L = {L2} m, d = {d2} mm.",
        "Verhältnis von Δx = ({=l2:1} · {L2} / {d2}) / ({l1} · {L} / {d}) = {=(l2*L2/d2)/(l1*L/d):3}. {if:sc == 3|Im Wasser bleibt die Frequenz gleich; Geschwindigkeit und Wellenlänge sinken um den Faktor n.|}{if:sc == 4|Kürzere Wellenlänge bedeutet höhere Frequenz (f = c/λ).|}{if:sc == 6|Längere Wellenlänge bedeutet kleinere Frequenz (f = c/λ).|}",
      ],
    },
    "fiz12-dalga-young-p-noktasi-yargi": {
      tr: [
        "Yol farkının dalga boyuna oranı: Δ / λ = {D} / {lam} = {r}. Tam sayıysa aydınlık, buçukluysa karanlık saçak oluşur → P'de {if:br == 1|aydınlık ({r}. aydınlık)|karanlık ({=r+0.5}. karanlık)} saçak var. I {if:q1 == 1|\"aydınlık\"|\"karanlık\"} diyor → I {if:(q1 == 1) == (br == 1)|doğru|yanlış}.",
        "II. Merkezî aydınlık ile P arasında yol farkı λ, 2λ, … olan aydınlık saçaklar vardır: Δ'dan küçük {nb} tane. II {nbs} diyor → II {if:nbs == nb|doğru|yanlış}.",
        "III. Sıvıda yol farkı aynı kalır, dalga boyu λ/n olur: Δ / (λ/n) = {=r2:2}. {if:br2 == 1|Tam sayı → aydınlık.|Buçuklu → karanlık.} III {if:q3 == 1|\"aydınlık\"|\"karanlık\"} diyor → III {if:(q3 == 1) == (br2 == 1)|doğru|yanlış}.",
      ],
      en: [
        "Ratio of path difference to wavelength: Δ / λ = {D} / {lam} = {r}. A whole number gives a bright fringe, a half-integer a dark one → at P there is a {if:br == 1|bright fringe (bright no. {r})|dark fringe (dark no. {=r+0.5})}. I says {if:q1 == 1|\"bright\"|\"dark\"} → I is {if:(q1 == 1) == (br == 1)|true|false}.",
        "II. Between the central bright fringe and P lie the bright fringes with path differences λ, 2λ, … smaller than Δ: {nb} of them. II says {nbs} → II is {if:nbs == nb|true|false}.",
        "III. In the liquid the path difference is unchanged and the wavelength becomes λ/n: Δ / (λ/n) = {=r2:2}. {if:br2 == 1|Whole number → bright.|Half-integer → dark.} III says {if:q3 == 1|\"bright\"|\"dark\"} → III is {if:(q3 == 1) == (br2 == 1)|true|false}.",
      ],
      de: [
        "Verhältnis von Gangunterschied zu Wellenlänge: Δ / λ = {D} / {lam} = {r}. Ganzzahlig → heller, halbzahlig → dunkler Streifen → in P liegt ein {if:br == 1|heller Streifen ({r}. heller)|dunkler Streifen ({=r+0.5}. dunkler)}. I sagt {if:q1 == 1|„hell“|„dunkel“} → I ist {if:(q1 == 1) == (br == 1)|richtig|falsch}.",
        "II. Zwischen dem zentralen Maximum und P liegen die hellen Streifen mit den Gangunterschieden λ, 2λ, … unterhalb von Δ: {nb} Stück. II sagt {nbs} → II ist {if:nbs == nb|richtig|falsch}.",
        "III. In der Flüssigkeit bleibt der Gangunterschied gleich, die Wellenlänge wird λ/n: Δ / (λ/n) = {=r2:2}. {if:br2 == 1|Ganzzahlig → hell.|Halbzahlig → dunkel.} III sagt {if:q3 == 1|„hell“|„dunkel“} → III ist {if:(q3 == 1) == (br2 == 1)|richtig|falsch}.",
      ],
    },
    "fiz12-dalga-doppler-gozlemci-siralama": {
      tr: [
        "Doppler bağıntısı: f = f₀ · (v ± v<sub>g</sub>) / (v ∓ v<sub>k</sub>). Gözlemci kaynağa doğru gidiyorsa payda +, uzaklaşıyorsa −; kaynak gözlemciye yaklaşıyorsa paydada −, uzaklaşıyorsa + alınır (v = 340 m/s).",
        "f<sub>K</sub> = {f0} · {=FK:4} ≈ {=f0*FK:1} Hz, f<sub>L</sub> ≈ {=f0*FL:1} Hz, f<sub>M</sub> ≈ {=f0*FM:1} Hz.",
        "Hem kaynağın hem de gözlemcinin hareketi frekansı değiştirir. (Sık yanılgı: yalnız ambulansın yaklaşıp uzaklaştığına bakmak.)",
      ],
      en: [
        "Doppler relation: f = f₀ · (v ± v<sub>o</sub>) / (v ∓ v<sub>s</sub>). In the numerator use + if the observer moves towards the source and − if away; in the denominator use − if the source approaches the observer and + if it recedes (v = 340 m/s).",
        "f<sub>K</sub> = {f0} · {=FK:4} ≈ {=f0*FK:1} Hz, f<sub>L</sub> ≈ {=f0*FL:1} Hz, f<sub>M</sub> ≈ {=f0*FM:1} Hz.",
        "Both the motion of the source and that of the observer change the frequency. (Common misconception: looking only at whether the ambulance approaches or recedes.)",
      ],
      de: [
        "Doppler-Beziehung: f = f₀ · (v ± v<sub>B</sub>) / (v ∓ v<sub>Q</sub>). Im Zähler + bei Bewegung des Beobachters zur Quelle hin, − bei Bewegung weg; im Nenner −, wenn sich die Quelle dem Beobachter nähert, + wenn sie sich entfernt (v = 340 m/s).",
        "f<sub>K</sub> = {f0} · {=FK:4} ≈ {=f0*FK:1} Hz, f<sub>L</sub> ≈ {=f0*FL:1} Hz, f<sub>M</sub> ≈ {=f0*FM:1} Hz.",
        "Sowohl die Bewegung der Quelle als auch die des Beobachters ändern die Frequenz. (Häufiger Irrtum: nur darauf achten, ob sich der Krankenwagen nähert oder entfernt.)",
      ],
    },
  });
})();
