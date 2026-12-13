// FİZİK · dalga (12. sınıf) — açık uçlu ve çoktan seçmeli kalıplar (#66, aile38-12).
//   Young çift yarıkta saçak aralığı (yazılı, FİZ.12.3.3); dalga leğeninde iki kaynakla girişim (yazılı, FİZ.12.3.2);
//   tek yarıkta merkezî aydınlık saçağın genişliği (yazılı, FİZ.12.3.4); anten boyu ve c = λ·f, radar/lazer yankısı d = c·t/2,
//   mikrodalga fırında duran dalga (λ/2) (çoktan seçmeli, FİZ.12.3.7).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-dalga-young-sacak-acik: Young çift yarık — saçak aralığı Δx = L·λ/d; durum değişince yeni değer ----------
  { // aile dalga-young-sacak
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const ex = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
    const YC = 100;
    // Young düzeneği (yandan): kaynak (lazer kutusu ya da lamba + filtre), çift yarık, perde/sensör, cos² girişim deseni.
    // o: {xs (perde x), per (saçak aralığı, px), kaynak: "lazer" | "lamba", lamEt, dEt, LEt, perdeEt, sensor (true: kısa sensör), tank (sıvı sınıfı)}
    const young = (f, o) => {
      const s = f.svg(340, 222), xb = 120, xs = o.xs, g = 11;
      const y1 = o.sensor ? YC - 46 : 30, y2 = o.sensor ? YC + 46 : 170;
      if (o.tank) s.add(f.rect(xb - 26, 32, xs - xb + 66, 144, o.tank), f.rect(xb - 26, 32, xs - xb + 66, 144, "ghost"));
      if (o.kaynak === "lamba") s.add(f.circle(26, YC, 11, "lamp"), f.rect(50, YC - 18, 7, 36, "obj", 2), f.arrow(60, YC, xb - 5, YC, "acc", 8));
      else s.add(f.rect(10, YC - 9, 46, 18, "obj", 4), f.rect(56, YC - 4, 5, 8, "obj", 1), f.arrow(62, YC, xb - 5, YC, "acc", 8));
      s.add(f.line(xb, 34, xb, YC - g - 3, "ln thick"), f.line(xb, YC - g + 3, xb, YC + g - 3, "ln thick"), f.line(xb, YC + g + 3, xb, 166, "ln thick"));
      if (o.sensor) s.add(f.rect(xs, y1, 9, y2 - y1, "obj", 2), f.rect(xs + 9, y1 + 10, 34, y2 - y1 - 20, "obj", 4));
      else s.add(f.line(xs, y1, xs, y2, "screen"));
      const px = o.sensor ? xs - 3 : xs - 4, pts = [];
      for (let y = y1 + 2; y <= y2 - 2; y++) { const c = Math.cos((Math.PI * (y - YC)) / o.per); pts.push([px - 24 * c * c, y]); }
      s.add(f.polyline(pts, "plot"), f.dashed(xb, YC, px - 26, YC));
      s.add(f.text(xb + 6, 22, o.dEt, { a: "start", halo: true }));
      if (o.lamEt) s.add(f.text(34, YC - 22, o.lamEt, { halo: true, size: 12 }));
      s.add(f.dimH(xb, xs, 196, o.LEt), o.sensor ? f.text(xs + 26, y2 + 14, o.perdeEt, { cls: "mut", size: 11 }) : f.text(xs + 8, 186, o.perdeEt, { a: "start", cls: "mut", size: 11 }));
      return s;
    };
    const figs = {
      1: (v, f) => { // sınıf: kırmızı lazer işaretçi, slayt, beyaz duvar; n. karanlık saçağın merkeze uzaklığı soruluyor
        const xs = 196 + 22 * v.L, per = Math.min(19, 6 + 1.6 * v.dx), s = young(f, { xs, per, lamEt: "λ = " + f.n(v.lam) + " nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "duvar", "wall", "Wand") });
        const yk = YC - (v.n - 0.5) * per;
        s.add(f.duvar(xs + 4, 30, 170, 1), f.dot(xs - 4, yk, 3.5), f.dimV(xs - 40, yk, YC, "?", true),
          f.text(xs - 34, YC + 10, "O", { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // optik masa: beyaz lamba + kırmızı filtre; filtre mor/mavi ile değiştirilecek
        const xs = 180 + 40 * v.L, s = young(f, { xs, kaynak: "lamba", per: Math.min(24, 8 + 2 * v.dx1), dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.text(54, YC - 28, FC(f, "filtre", "filter", "Filter"), { cls: "mut", size: 11 }), f.text(26, YC + 22, FC(f, "lamba", "lamp", "Lampe"), { cls: "mut", size: 11 }),
          f.text(8, 42, FC(f, "kırmızı filtre:", "red filter:", "Rotfilter:"), { a: "start", cls: "mut", size: 11 }), f.text(8, 57, "λ_1 = " + f.n(v.l1) + " nm", { a: "start", halo: true, size: 12 }),
          f.text(8, 138, FC(f, "yeni filtre:", "new filter:", "neuer Filter:"), { a: "start", cls: "mut", size: 11 }), f.text(8, 153, "λ_2 = " + f.n(v.l2) + " nm", { a: "start", halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // cam tankta yağ (n = 1,5); lazer dışarıda
        const xs = 190 + 50 * v.L, s = young(f, { xs, tank: "liq2", per: Math.min(22, 8 + 4 * v.dx), lamEt: "λ = " + f.n(v.lam) + " nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.text((xs + 120) / 2 - 12, 150, FC(f, "yağ, n = 1,5", "oil, n = 1.5", "Öl, n = 1,5"), { halo: true, size: 12 }),
          f.text(140, 40, FC(f, "cam tank", "glass tank", "Glastank"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // etiketi silinmiş lazer; cetvelle O – n. aydınlık arası ölçülüyor
        const per = Math.min(13, 7 + 0.9 * v.dx), xs = 180 + 12 * v.L, s = young(f, { xs, per, lamEt: "λ = ?", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        const yn = YC - v.n * per;
        s.add(f.dot(xs - 4, yn, 3.5), f.line(xs - 4, yn, xs + 10, yn, "thin"), f.line(xs - 4, YC, xs + 10, YC, "thin"), f.dimV(xs + 10, yn, YC, "y = " + f.n(v.y) + " mm"), f.text(xs - 34, YC + 10, "O", { halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // kamera sensörü (perde yok), L cm
        const xs = 160 + 3 * v.L, s = young(f, { xs, sensor: true, per: Math.min(22, 6 + v.dx / 50), lamEt: "λ = " + f.n(v.lam) + " nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " cm", perdeEt: FC(f, "kamera sensörü", "camera sensor", "Kamerasensor") });
        return s;
      },
    };
    const DX = ["Δx = L·λ / d = ({L} m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:2}·10⁻³ m = {dx:2} mm.", "Δx = L·λ / d = ({L} m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:2}·10⁻³ m = {dx:2} mm.", "Δx = L·λ / d = ({L} m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:2}·10⁻³ m = {dx:2} mm."];
    const QDX = ["Ardışık iki aydınlık saçağın ortaları arasındaki uzaklık (saçak aralığı) Δx kaç mm'dir?", "What is the distance Δx between the centres of two adjacent bright fringes (the fringe spacing), in mm?", "Wie groß ist der Abstand Δx zwischen den Mitten zweier benachbarter heller Streifen (Streifenabstand) in mm?"];
    const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
    QB.add({
      id: "fiz12-dalga-young-sacak-acik", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-young-sacak", outcome: "FİZ.12.3.3",
      type: "yazili",
      parts: [P("mm", "dx", 2, QDX, DX), P("mm", "y", 2, QDX, DX)],
      scenarios: [
        { // k1: sınıfta kırmızı lazer işaretçi + çift yarık slayt, duvarda saçaklar → Δx ve n. karanlık saçağın merkeze uzaklığı
          vars: { lam: { values: [630, 650, 670] }, d: { values: [0.2, 0.25, 0.4, 0.5] }, L: { values: [2, 2.5, 3, 4] }, n: { values: [2, 3, 4] },
            dx: "lam * L / d / 1000", y: "(n - 0.5) * dx" },
          where: [ex("dx", 2), ex("y", 2)],
          figure: figs[1],
          text: X((w) => w("Bir fizik dersinde öğretmen, dalga boyu {lam} nm olan kırmızı bir lazer işaretçiyi, yarıkları arasındaki uzaklık d = {d} mm olan çift yarıklı bir slayta tutuyor. Girişim saçakları, slayttan L = {L} m uzaktaki beyaz duvarda gözleniyor. " + SON[0],
            "In a physics lesson the teacher points a red laser pointer of wavelength {lam} nm at a double-slit slide whose slits are d = {d} mm apart. The interference fringes are observed on a white wall L = {L} m from the slide. " + SON[1],
            "Im Physikunterricht richtet die Lehrkraft einen roten Laserpointer der Wellenlänge {lam} nm auf ein Doppelspalt-Dia mit dem Spaltabstand d = {d} mm. Die Interferenzstreifen werden auf einer weißen Wand im Abstand L = {L} m vom Dia beobachtet. " + SON[2])),
          parts: [P("mm", "dx", 2, QDX, DX),
            P("mm", "y", 2, ["Duvarda merkezî aydınlık saçağın ortası O ile {n}. karanlık saçağın ortası arasındaki uzaklık kaç mm'dir?", "On the wall, what is the distance between O, the middle of the central bright fringe, and the middle of dark fringe no. {n}, in mm?", "Wie groß ist an der Wand der Abstand zwischen O, der Mitte des zentralen hellen Streifens, und der Mitte des {n}. dunklen Streifens in mm?"],
              ["Karanlık saçaklar iki aydınlık saçağın tam ortasındadır; n. karanlık saçak O'dan (n − ½)·Δx uzaktadır: x = ({n} − ½) · {dx:2} = {y:2} mm.", "Dark fringes lie exactly halfway between two bright ones; dark fringe no. n is (n − ½)·Δx from O: x = ({n} − ½) · {dx:2} = {y:2} mm.", "Dunkle Streifen liegen genau in der Mitte zwischen zwei hellen; der n. dunkle Streifen ist (n − ½)·Δx von O entfernt: x = ({n} − ½) · {dx:2} = {y:2} mm."])],
        },
        { // k2: beyaz lamba + kırmızı filtre; filtre mor/mavi ile değiştirilince yeni Δx
          vars: { l1: { values: [620, 660, 700] }, l2: { values: [420, 440, 460, 480] }, d: { values: [0.2, 0.3, 0.4] }, L: { values: [1, 1.2, 1.5, 2] },
            dx1: "l1 * L / d / 1000", dx2: "l2 * L / d / 1000" },
          where: [ex("dx1", 2), ex("dx2", 2)],
          figure: figs[2],
          text: X((w) => w("Bir optik masasında beyaz ışık veren bir lambanın önüne, yalnız {l1} nm dalga boylu kırmızı ışığı geçiren bir filtre konuyor. Filtreden geçen ışık, yarıkları arasındaki uzaklık d = {d} mm olan bir çift yarığı aydınlatıyor; saçaklar çift yarıktan L = {L} m uzaktaki perdede gözleniyor. " + SON[0],
            "On an optical bench a filter that lets through only red light of wavelength {l1} nm is placed in front of a lamp giving white light. The filtered light illuminates a double slit with slit separation d = {d} mm; the fringes are observed on a screen L = {L} m from the double slit. " + SON[1],
            "Auf einer optischen Bank wird vor eine Lampe mit weißem Licht ein Filter gestellt, der nur rotes Licht der Wellenlänge {l1} nm durchlässt. Das gefilterte Licht beleuchtet einen Doppelspalt mit dem Spaltabstand d = {d} mm; die Streifen werden auf einem Schirm im Abstand L = {L} m vom Doppelspalt beobachtet. " + SON[2])),
          parts: [
            P("mm", "dx1", 2, ["Kırmızı filtreyle saçak aralığı Δx kaç mm'dir?", "With the red filter, what is the fringe spacing Δx, in mm?", "Wie groß ist mit dem roten Filter der Streifenabstand Δx in mm?"],
              ["Δx = L·λ<sub>1</sub> / d = ({L} m)·({l1}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx1:2} mm.", "Δx = L·λ<sub>1</sub> / d = ({L} m)·({l1}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx1:2} mm.", "Δx = L·λ<sub>1</sub> / d = ({L} m)·({l1}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx1:2} mm."]),
            P("mm", "dx2", 2, ["Kırmızı filtre çıkarılıp yerine yalnız {l2} nm dalga boylu {if:l2 < 450|mor|mavi} ışığı geçiren bir filtre konursa saçak aralığı kaç mm olur?", "If the red filter is replaced by one that lets through only {if:l2 < 450|violet|blue} light of wavelength {l2} nm, what does the fringe spacing become, in mm?", "Wird der rote Filter durch einen ersetzt, der nur {if:l2 < 450|violettes|blaues} Licht der Wellenlänge {l2} nm durchlässt, wie groß wird dann der Streifenabstand in mm?"],
              ["L ve d değişmediği için Δx yalnız dalga boyuyla orantılı değişir: Δx' = L·λ<sub>2</sub> / d = ({L} m)·({l2}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx2:2} mm (dalga boyu kısaldığı için saçaklar sıklaşır).", "L and d are unchanged, so Δx changes only in proportion to the wavelength: Δx' = L·λ<sub>2</sub> / d = ({L} m)·({l2}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx2:2} mm (shorter wavelength, closer fringes).", "L und d bleiben gleich, also ändert sich Δx nur proportional zur Wellenlänge: Δx' = L·λ<sub>2</sub> / d = ({L} m)·({l2}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx2:2} mm (kürzere Wellenlänge, engere Streifen)."])],
        },
        { // k3: çift yarık ve perde cam tankta; tank immersiyon yağıyla (n = 1,5) doldurulunca yeni Δx
          vars: { lam: { values: [480, 540, 600, 630] }, d: { values: [0.3, 0.4, 0.6] }, L: { values: [0.9, 1.2, 1.5] },
            dx: "lam * L / d / 1000", dy: "dx / 1.5" },
          where: [ex("dx", 2), ex("dy", 2)],
          figure: figs[3],
          text: X((w) => w("Bir araştırma laboratuvarında çift yarık ve perde, cam bir tankın içine sabitlenmiştir. Tankın dışındaki lazerden çıkan {lam} nm dalga boylu ışık, tankın ince cam duvarından dik geçerek yarıkları arasındaki uzaklık d = {d} mm olan çift yarığa ulaşıyor; perde yarıklardan L = {L} m uzaktadır. Önce tank boşken (havada) ölçüm yapılıyor, sonra tank kırıcılık indisi 1,5 olan saydam bir immersiyon yağıyla dolduruluyor; uzaklıklar değişmiyor. " + SON[0],
            "In a research laboratory a double slit and a screen are fixed inside a glass tank. Light of wavelength {lam} nm from a laser outside the tank passes perpendicularly through the thin glass wall and reaches the double slit, whose slits are d = {d} mm apart; the screen is L = {L} m from the slits. First a measurement is made with the tank empty (in air); then the tank is filled with a transparent immersion oil of refractive index 1.5, and no distance changes. " + SON[1],
            "In einem Forschungslabor sind ein Doppelspalt und ein Schirm in einem Glastank befestigt. Licht der Wellenlänge {lam} nm aus einem Laser außerhalb des Tanks tritt senkrecht durch die dünne Glaswand und erreicht den Doppelspalt mit dem Spaltabstand d = {d} mm; der Schirm ist L = {L} m von den Spalten entfernt. Zuerst wird bei leerem Tank (in Luft) gemessen, dann wird der Tank mit einem durchsichtigen Immersionsöl der Brechzahl 1,5 gefüllt; die Abstände ändern sich nicht. " + SON[2])),
          parts: [
            P("mm", "dx", 2, ["Tank boşken saçak aralığı Δx kaç mm'dir?", "With the tank empty, what is the fringe spacing Δx, in mm?", "Wie groß ist bei leerem Tank der Streifenabstand Δx in mm?"], DX),
            P("mm", "dy", 2, ["Tank yağla doluyken saçak aralığı kaç mm olur?", "With the tank full of oil, what is the fringe spacing, in mm?", "Wie groß ist der Streifenabstand, wenn der Tank mit Öl gefüllt ist, in mm?"],
              ["Işığın frekansını kaynak belirler, ortam değişince frekans değişmez; yağda sürat c/n olduğundan dalga boyu λ<sub>yağ</sub> = λ / n = {lam} / 1,5 = {=lam/1.5} nm olur. Δx' = L·λ<sub>yağ</sub> / d = {dx:2} / 1,5 = {dy:2} mm.", "The source fixes the frequency, which does not change in a new medium; in the oil the speed is c/n, so the wavelength becomes λ<sub>oil</sub> = λ / n = {lam} / 1.5 = {=lam/1.5} nm. Δx' = L·λ<sub>oil</sub> / d = {dx:2} / 1.5 = {dy:2} mm.", "Die Frequenz legt die Quelle fest, sie ändert sich im neuen Medium nicht; im Öl ist die Geschwindigkeit c/n, also wird die Wellenlänge λ<sub>Öl</sub> = λ / n = {lam} / 1,5 = {=lam/1.5} nm. Δx' = L·λ<sub>Öl</sub> / d = {dx:2} / 1,5 = {dy:2} mm."])],
        },
        { // k4: ters — etiketi silinmiş lazer; O ile n. aydınlık arası ölçülüyor → Δx ve λ
          vars: { lam: { values: [450, 520, 600, 650] }, d: { values: [0.2, 0.25, 0.5] }, L: { values: [1.5, 2, 2.5] }, n: { values: [3, 4, 5] },
            dx: "lam * L / d / 1000", y: "n * dx" },
          where: [ex("y", 1), ex("dx", 2)],
          figure: figs[4],
          text: X((w) => w("Etiketi silinmiş bir lazerin dalga boyunu bulmak isteyen bir öğrenci, lazer ışığını yarıkları arasındaki uzaklık d = {d} mm olan bir çift yarıktan geçiriyor; perde yarıklardan L = {L} m uzaktadır. Öğrenci cetvelle, merkezî aydınlık saçağın ortası O ile {n}. aydınlık saçağın ortası arasındaki uzaklığı y = {y} mm olarak ölçüyor. " + SON[0],
            "A student who wants to find the wavelength of a laser whose label has worn off sends its light through a double slit with slit separation d = {d} mm; the screen is L = {L} m from the slits. With a ruler the student measures the distance between O, the middle of the central bright fringe, and the middle of bright fringe no. {n} as y = {y} mm. " + SON[1],
            "Eine Schülerin möchte die Wellenlänge eines Lasers bestimmen, dessen Etikett unleserlich ist. Sie schickt das Licht durch einen Doppelspalt mit dem Spaltabstand d = {d} mm; der Schirm ist L = {L} m von den Spalten entfernt. Mit einem Lineal misst sie den Abstand zwischen O, der Mitte des zentralen hellen Streifens, und der Mitte des {n}. hellen Streifens: y = {y} mm. " + SON[2])),
          parts: [
            P("mm", "dx", 2, QDX, ["O ile {n}. aydınlık saçak arasında {n} saçak aralığı vardır: Δx = y / {n} = {y} / {n} = {dx:2} mm.", "Between O and bright fringe no. {n} there are {n} fringe spacings: Δx = y / {n} = {y} / {n} = {dx:2} mm.", "Zwischen O und dem {n}. hellen Streifen liegen {n} Streifenabstände: Δx = y / {n} = {y} / {n} = {dx:2} mm."]),
            P("nm", "lam", 0, ["Lazer ışığının dalga boyu kaç nm'dir?", "What is the wavelength of the laser light, in nm?", "Welche Wellenlänge hat das Laserlicht in nm?"],
              ["Δx = L·λ / d ⇒ λ = Δx·d / L = ({dx:2}·10⁻³ m)·({d}·10⁻³ m) / ({L} m) = {lam}·10⁻⁹ m = {lam} nm.", "Δx = L·λ / d ⇒ λ = Δx·d / L = ({dx:2}·10⁻³ m)·({d}·10⁻³ m) / ({L} m) = {lam}·10⁻⁹ m = {lam} nm.", "Δx = L·λ / d ⇒ λ = Δx·d / L = ({dx:2}·10⁻³ m)·({d}·10⁻³ m) / ({L} m) = {lam}·10⁻⁹ m = {lam} nm."])],
        },
        { // k5: kamera sensörü (L cm); istenen saçak aralığı için sensörün yeni uzaklığı (ters)
          vars: { lam: { values: [405, 532, 633] }, d: { values: [0.1, 0.2, 0.25] }, L: { values: [10, 20, 30] }, k: { values: [1.5, 2, 2.5] },
            dx: "lam * L / d / 100", Dt: "k * dx", L2: "k * L" },
          where: [ex("dx", 1), ex("Dt", 1)],
          figure: figs[5],
          text: X((w) => w("Bir optik laboratuvarında Young deneyi bir kamerayla kaydediliyor. Dalga boyu {lam} nm olan lazer ışığı, yarıkları arasındaki uzaklık d = {d} mm olan bir çift yarıktan geçip yarıklardan L = {L} cm uzaktaki kamera sensörüne doğrudan düşüyor (perde kullanılmıyor). " + SON[0],
            "In an optics laboratory a Young experiment is recorded with a camera. Laser light of wavelength {lam} nm passes through a double slit with slit separation d = {d} mm and falls directly on a camera sensor L = {L} cm from the slits (no screen is used). " + SON[1],
            "In einem Optiklabor wird ein Young-Versuch mit einer Kamera aufgezeichnet. Laserlicht der Wellenlänge {lam} nm geht durch einen Doppelspalt mit dem Spaltabstand d = {d} mm und fällt direkt auf einen Kamerasensor im Abstand L = {L} cm von den Spalten (es wird kein Schirm verwendet). " + SON[2])),
          parts: [
            P("µm", "dx", 1, ["Sensör üzerindeki saçak aralığı kaç µm'dir?", "What is the fringe spacing on the sensor, in µm?", "Wie groß ist der Streifenabstand auf dem Sensor in µm?"],
              ["Δx = L·λ / d = ({L}·10⁻² m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:1}·10⁻⁶ m = {dx:1} µm.", "Δx = L·λ / d = ({L}·10⁻² m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:1}·10⁻⁶ m = {dx:1} µm.", "Δx = L·λ / d = ({L}·10⁻² m)·({lam}·10⁻⁹ m) / ({d}·10⁻³ m) = {dx:1}·10⁻⁶ m = {dx:1} µm."]),
            P("cm", "L2", 1, ["Sensörde saçak aralığının {Dt:1} µm olması için sensör yarıklardan kaç cm uzağa konmalıdır?", "How far from the slits, in cm, must the sensor be placed for the fringe spacing on it to be {Dt:1} µm?", "In welchem Abstand von den Spalten (in cm) muss der Sensor stehen, damit der Streifenabstand darauf {Dt:1} µm beträgt?"],
              ["λ ve d değişmediğinden Δx, L ile doğru orantılıdır: L' = L · Δx' / Δx = {L} · {Dt:1} / {dx:1} = {L2:1} cm.", "λ and d are unchanged, so Δx is proportional to L: L' = L · Δx' / Δx = {L} · {Dt:1} / {dx:1} = {L2:1} cm.", "λ und d bleiben gleich, also ist Δx proportional zu L: L' = L · Δx' / Δx = {L} · {Dt:1} / {dx:1} = {L2:1} cm."])],
        },
      ],
    });
  }

  // ---------- fiz12-dalga-su-girisim-acik: dalga leğeninde aynı fazlı iki noktasal kaynak — P'nin çizgi sırası, frekans/sürat değişince ----------
  { // aile dalga-su-girisim
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const ex = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
    // üstten görünüş: S₁, S₂ (yatay doğru üzerinde), P noktası (r1, r2 ya da doğru üzerinde x) ölçekli; halkalar λ'ya göre
    const legen = (f, o) => {
      const s = f.svg(340, o.H || 236), a = o.d / 2;
      let Px, Py;
      if (o.x !== undefined) { Px = o.x - a; Py = 0; } else { Px = (o.r1 * o.r1 - o.r2 * o.r2) / (4 * a); Py = Math.sqrt(Math.max(0, o.r1 * o.r1 - (Px + a) * (Px + a))); }
      const sc = o.x !== undefined ? 250 / o.d : Math.min(250 / (2 * Math.max(a, Math.abs(Px) + 0.15 * o.d)), 140 / Math.max(Py, 0.3 * o.d));
      const cx = 170, y0 = o.x !== undefined ? 104 : 54;
      const S1 = [cx - a * sc, y0], S2 = [cx + a * sc, y0], Pp = [cx + Px * sc, y0 + Py * sc];
      s.add(f.girisimKaynak({ x: 12, y: 12, w: 316, h: 196, s1: S1, s2: S2, lam: o.lam * sc, n: o.halka || 3, ad1: "S_1", ad2: "S_2", P: [Pp[0], Pp[1], o.Pad || "P"] }));
      return { s, S1, S2, Pp, sc };
    };
    const etiketler = (f, L, r1, r2) => { // |PS₁|, |PS₂| etiketleri kesikli çizgilerin dış yanında
      const m1 = [(L.S1[0] + L.Pp[0]) / 2, (L.S1[1] + L.Pp[1]) / 2], m2 = [(L.S2[0] + L.Pp[0]) / 2, (L.S2[1] + L.Pp[1]) / 2];
      return f.text(Math.min(m1[0], m2[0]) - 8, m1[1], r1, { a: "end", halo: true, size: 12 }) + f.text(Math.max(m1[0], m2[0]) + 8, m2[1], r2, { a: "start", halo: true, size: 12 });
    };
    const figs = {
      1: (v, f) => { // tek motorlu iki uçlu titreşim çubuğu
        const L = legen(f, { d: v.d, r1: v.r1, r2: v.r2, lam: v.lam }), s = L.s, y = L.S1[1];
        s.add(f.line(L.S1[0], y - 4, L.S1[0], 26), f.line(L.S2[0], y - 4, L.S2[0], 26), f.line(L.S1[0], 26, L.S2[0], 26), f.rect(150, 16, 40, 14, "obj", 3),
          f.text(198, 23, FC(f, "motor", "motor", "Motor"), { a: "start", cls: "mut", size: 11, halo: true }),
          etiketler(f, L, "|PS_1| = " + f.n(v.r1) + " cm", "|PS_2| = " + f.n(v.r2) + " cm"),
          f.text(170, 224, "f = " + f.n(v.f) + " Hz   ,   v = " + f.n(v.v) + " cm/s   ,   d = " + f.n(v.d) + " cm", { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // liman modeli havuzu: iki dalga üreteci, şamandıra
        const L = legen(f, { d: v.d, r1: v.r1, r2: v.r2, lam: v.lam, Pad: FC(f, "şamandıra", "buoy", "Boje") }), s = L.s, y = L.S1[1];
        s.add(f.rect(L.S1[0] - 9, y - 30, 18, 14, "obj", 2), f.rect(L.S2[0] - 9, y - 30, 18, 14, "obj", 2), f.circle(L.Pp[0], L.Pp[1], 6, "obj"),
          f.text(170, y - 42, FC(f, "dalga üreteçleri", "wave generators", "Wellenerzeuger"), { cls: "mut", size: 11, halo: true }),
          etiketler(f, L, "|PS_1| = " + f.n(v.r1) + " m", "|PS_2| = " + f.n(v.r2) + " m"),
          f.text(170, 224, "f = " + f.n(v.f) + " Hz   ,   λ = " + f.n(v.lam) + " m   ,   d = " + f.n(v.d) + " m", { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // titreşen iki bilye, mantar parçası (λ bilinmiyor)
        const L = legen(f, { d: v.d, r1: v.r1, r2: v.r2, lam: v.lam, Pad: FC(f, "mantar", "cork", "Korken") }), s = L.s;
        s.add(f.circle(L.S1[0], L.S1[1], 6, "obj"), f.circle(L.S2[0], L.S2[1], 6, "obj"), f.rect(L.Pp[0] - 5, L.Pp[1] - 4, 10, 8, "obj", 2),
          etiketler(f, L, "|PS_1| = " + f.n(v.r1) + " cm", "|PS_2| = " + f.n(v.r2) + " cm"),
          f.text(170, 224, "d = " + f.n(v.d) + " cm   ,   λ = ?", { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // sığ leğen; su eklenince derinlik artıyor (yandan kesit küçük çizim)
        const L = legen(f, { d: v.d, r1: v.r1, r2: v.r2, lam: v.lam1, H: 290 }), s = L.s;
        s.add(etiketler(f, L, "|PS_1| = " + f.n(v.r1) + " cm", "|PS_2| = " + f.n(v.r2) + " cm"),
          f.text(170, 224, "f = " + f.n(v.f) + " Hz   ,   v = " + f.n(v.v1) + " cm/s   ,   d = " + f.n(v.d) + " cm", { cls: "mut", size: 11 }),
          f.rect(100, 254, 140, 22, "liq"), f.line(100, 238, 100, 276), f.line(100, 276, 240, 276), f.line(240, 238, 240, 276), f.line(100, 254, 240, 254, "liq-edge"),
          f.line(100, 246, 240, 246, "dash"), f.arrow(222, 266, 222, 249, "ln", 6), f.text(94, 256, FC(f, "yandan", "side view", "Seitenansicht"), { a: "end", cls: "mut", size: 11 }),
          f.text(246, 246, FC(f, "su eklenir", "water added", "Wasser dazu"), { a: "start", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // P, S₁S₂ doğru parçası üzerinde
        const L = legen(f, { d: v.d, x: v.x, lam: v.lam, halka: 4 }), s = L.s, y = L.S1[1];
        s.add(f.dimH(L.S1[0], L.Pp[0], y + 34, "x = " + f.n(v.x) + " cm", true), f.dimH(L.S1[0], L.S2[0], y - 40, "d = " + f.n(v.d) + " cm"),
          f.text(170, 224, "f = " + f.n(v.f) + " Hz   ,   v = " + f.n(v.v) + " cm/s", { cls: "mut", size: 11 }));
        return s;
      },
    };
    const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
    const QDUG = ["P noktası, merkez doğrusundan itibaren sayıldığında kaçıncı düğüm çizgisi üzerindedir?", "Counting from the central line, on which nodal line (number) does point P lie?", "Auf der wievielten Knotenlinie (von der Mittellinie aus gezählt) liegt der Punkt P?"];
    QB.add({
      id: "fiz12-dalga-su-girisim-acik", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-su-girisim", outcome: "FİZ.12.3.2",
      type: "yazili",
      parts: [P("", "n", 0, QDUG, QDUG), P("cm", "lam", 1, QDUG, QDUG)],
      scenarios: [
        { // k1: tek motorlu iki uçlu çubuk; P düğüm çizgisinde → kaçıncı; frekans 2 katı → kaçıncı dalgalı çizgi
          vars: { lam: { values: [2, 3, 4] }, f: { values: [5, 8, 10] }, n: { values: [1, 2, 3] }, d: { values: [8, 10, 12] }, r1: { values: [10, 11, 12, 13, 14, 15, 16] },
            v: "lam * f", r2: "r1 + (n - 0.5) * lam" },
          where: ["(n - 0.5) * lam < d - 1", "r1 + r2 > d + 2"],
          figure: figs[1],
          text: X((w) => w("Bir dalga leğeninde, tek bir motorla çalışan iki uçlu bir titreşim çubuğu suya S<sub>1</sub> ve S<sub>2</sub> noktalarında aynı fazda dokunarak f = {f} Hz frekanslı dairesel dalgalar üretiyor. Kaynaklar arasındaki uzaklık d = {d} cm, dalgaların yayılma sürati v = {v} cm/s'dir. P noktasının kaynaklara uzaklıkları |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm'dir; P noktasında su yüzeyi hiç titreşmiyor. " + SON[0],
            "In a ripple tank a two-pronged vibrating bar driven by a single motor touches the water at S<sub>1</sub> and S<sub>2</sub> in phase and produces circular waves of frequency f = {f} Hz. The sources are d = {d} cm apart and the waves travel at v = {v} cm/s. Point P is |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm from the sources; the water surface at P does not oscillate at all. " + SON[1],
            "In einer Wellenwanne berührt ein zweizinkiger Vibrator, der von einem einzigen Motor angetrieben wird, das Wasser in S<sub>1</sub> und S<sub>2</sub> gleichphasig und erzeugt Kreiswellen der Frequenz f = {f} Hz. Die Quellen sind d = {d} cm voneinander entfernt, die Wellen breiten sich mit v = {v} cm/s aus. Der Punkt P ist |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm von den Quellen entfernt; die Wasseroberfläche in P schwingt überhaupt nicht. " + SON[2])),
          parts: [
            P("", "n", 0, QDUG,
              ["λ = v / f = {v} / {f} = {lam} cm. Yol farkı |PS<sub>2</sub>| − |PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ. Düğüm çizgilerinde yol farkı (n − ½)·λ olduğundan n − ½ = {=n-0.5} ⇒ P, {n}. düğüm çizgisi üzerindedir.", "λ = v / f = {v} / {f} = {lam} cm. Path difference |PS<sub>2</sub>| − |PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ. On nodal lines the path difference is (n − ½)·λ, so n − ½ = {=n-0.5} ⇒ P lies on nodal line no. {n}.", "λ = v / f = {v} / {f} = {lam} cm. Gangunterschied |PS<sub>2</sub>| − |PS<sub>1</sub>| = {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ. Auf Knotenlinien ist der Gangunterschied (n − ½)·λ, also n − ½ = {=n-0.5} ⇒ P liegt auf der {n}. Knotenlinie."]),
            P("", "2 * n - 1", 0, ["Motorun frekansı iki katına çıkarılırsa (dalgaların sürati değişmez) P noktası merkez doğrusundan itibaren kaçıncı dalgalı (katar) çizgi üzerinde bulunur?", "If the motor frequency is doubled (the wave speed does not change), on which antinodal line (number, counted from the central line) does P lie?", "Wird die Frequenz des Motors verdoppelt (die Wellengeschwindigkeit ändert sich nicht), auf der wievielten Bauchlinie (von der Mittellinie aus gezählt) liegt dann P?"],
              ["Sürat aynı, frekans 2 katı ⇒ λ' = λ / 2 = {=lam/2} cm. Yol farkı değişmez: {=r2-r1} / {=lam/2} = {=2*n-1} tam sayıdır ⇒ P, {=2*n-1}. dalgalı çizgi üzerindedir (merkez doğrusu 0. dalgalı çizgidir).", "Same speed, double frequency ⇒ λ' = λ / 2 = {=lam/2} cm. The path difference is unchanged: {=r2-r1} / {=lam/2} = {=2*n-1}, a whole number ⇒ P lies on antinodal line no. {=2*n-1} (the central line is antinodal line no. 0).", "Gleiche Geschwindigkeit, doppelte Frequenz ⇒ λ' = λ / 2 = {=lam/2} cm. Der Gangunterschied bleibt: {=r2-r1} / {=lam/2} = {=2*n-1} ist ganzzahlig ⇒ P liegt auf der {=2*n-1}. Bauchlinie (die Mittellinie ist die 0. Bauchlinie)."])],
        },
        { // k2: liman modeli havuzu (m); şamandıra dalgalı çizgide → kaçıncı; frekans değişince yeni λ
          vars: { lam: { values: [0.4, 0.5, 0.6] }, f: { values: [1.5, 2, 2.5] }, n: { values: [1, 2, 3] }, d: { values: [2, 2.5, 3] }, r1: { values: [3, 3.5, 4, 4.5, 5] },
            f2: { values: [1, 1.25, 3] }, r2: "r1 + n * lam", lam2: "lam * f / f2" },
          where: ["n * lam < d - 0.3", ex("lam2", 2), "f2 != f"],
          figure: figs[2],
          text: X((w) => w("Bir liman modelinin denendiği büyük bir dalga havuzunda, aynı sinyalle çalışan iki dalga üreteci S<sub>1</sub> ve S<sub>2</sub> noktalarında aynı fazda f = {f} Hz frekanslı dairesel dalgalar üretiyor. Dalga boyu λ = {lam} m, üreteçler arasındaki uzaklık d = {d} m'dir. Havuzdaki bir şamandıra (P), kaynaklardan |PS<sub>1</sub>| = {r1} m ve |PS<sub>2</sub>| = {r2} m uzaktadır. " + SON[0],
            "In a large wave basin where a harbour model is tested, two wave generators driven by the same signal produce circular waves of frequency f = {f} Hz in phase at S<sub>1</sub> and S<sub>2</sub>. The wavelength is λ = {lam} m and the generators are d = {d} m apart. A buoy (P) in the basin is |PS<sub>1</sub>| = {r1} m and |PS<sub>2</sub>| = {r2} m from the sources. " + SON[1],
            "In einem großen Wellenbecken, in dem ein Hafenmodell getestet wird, erzeugen zwei vom selben Signal angetriebene Wellenerzeuger in S<sub>1</sub> und S<sub>2</sub> gleichphasig Kreiswellen der Frequenz f = {f} Hz. Die Wellenlänge beträgt λ = {lam} m, der Abstand der Erzeuger d = {d} m. Eine Boje (P) im Becken ist |PS<sub>1</sub>| = {r1} m und |PS<sub>2</sub>| = {r2} m von den Quellen entfernt. " + SON[2])),
          parts: [
            P("", "n", 0, ["Şamandıra, merkez doğrusundan itibaren sayıldığında kaçıncı dalgalı (katar) çizgi üzerindedir?", "Counting from the central line, on which antinodal line (number) is the buoy?", "Auf der wievielten Bauchlinie (von der Mittellinie aus gezählt) liegt die Boje?"],
              ["Yol farkı {r2} − {r1} = {=r2-r1:2} m; λ'ya oranı {=r2-r1:2} / {lam} = {n} tam sayıdır. Yol farkı n·λ olan noktalar n. dalgalı çizgi üzerindedir: şamandıra {n}. dalgalı çizgidedir (en büyük genlikle salınır).", "Path difference {r2} − {r1} = {=r2-r1:2} m; divided by λ: {=r2-r1:2} / {lam} = {n}, a whole number. Points with path difference n·λ lie on antinodal line no. n: the buoy is on antinodal line no. {n} (it oscillates with the largest amplitude).", "Gangunterschied {r2} − {r1} = {=r2-r1:2} m; geteilt durch λ: {=r2-r1:2} / {lam} = {n}, ganzzahlig. Punkte mit dem Gangunterschied n·λ liegen auf der n. Bauchlinie: die Boje liegt auf der {n}. Bauchlinie (sie schwingt mit größter Amplitude)."]),
            P("m", "lam2", 2, ["Üreteçlerin frekansı {f2} Hz yapılırsa (havuzun derinliği, dolayısıyla dalga sürati değişmez) dalga boyu kaç m olur?", "If the generator frequency is set to {f2} Hz (the depth of the basin, and so the wave speed, does not change), what does the wavelength become, in m?", "Wird die Frequenz der Erzeuger auf {f2} Hz gestellt (die Beckentiefe und damit die Wellengeschwindigkeit ändern sich nicht), wie groß wird die Wellenlänge in m?"],
              ["Sürat v = λ·f = {lam} · {f} = {=lam*f:2} m/s ve değişmez. λ' = v / f' = {=lam*f:2} / {f2} = {lam2:2} m.", "Speed v = λ·f = {lam} · {f} = {=lam*f:2} m/s, unchanged. λ' = v / f' = {=lam*f:2} / {f2} = {lam2:2} m.", "Geschwindigkeit v = λ·f = {lam} · {f} = {=lam*f:2} m/s, unverändert. λ' = v / f' = {=lam*f:2} / {f2} = {lam2:2} m."])],
        },
        { // k3: ters — mantar parçası n. düğüm çizgisinde → λ; frekans 3 katı → kaçıncı düğüm çizgisi
          vars: { lam: { values: [1.5, 2, 2.5, 3] }, n: { values: [1, 2, 3] }, d: { values: [8, 10, 12] }, r1: { values: [9, 10, 11, 12, 13, 14, 15] },
            r2: "r1 + (n - 0.5) * lam" },
          where: ["(n - 0.5) * lam < d - 1", "r1 + r2 > d + 2"],
          figure: figs[3],
          text: X((w) => w("Bir dalga leğeninde, aynı sinyal üretecine bağlı iki küçük titreşen bilye S<sub>1</sub> ve S<sub>2</sub> noktalarında aynı fazda dalgalar oluşturuyor; bilyeler arasındaki uzaklık d = {d} cm'dir. Suya bırakılan küçük bir mantar parçası (P) kaynaklardan |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm uzaktadır; merkez doğrusundan itibaren {n}. düğüm çizgisi üzerinde olduğu için hiç kıpırdamıyor. " + SON[0],
            "In a ripple tank two small vibrating balls connected to the same signal generator make waves in phase at S<sub>1</sub> and S<sub>2</sub>; the balls are d = {d} cm apart. A small piece of cork (P) floating on the water is |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm from the sources; it does not move at all because it lies on nodal line no. {n}, counted from the central line. " + SON[1],
            "In einer Wellenwanne erzeugen zwei kleine schwingende Kugeln, die am selben Signalgenerator hängen, in S<sub>1</sub> und S<sub>2</sub> gleichphasig Wellen; die Kugeln sind d = {d} cm voneinander entfernt. Ein kleines Korkstück (P) auf dem Wasser ist |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm von den Quellen entfernt; es bewegt sich überhaupt nicht, weil es auf der {n}. Knotenlinie (von der Mittellinie aus gezählt) liegt. " + SON[2])),
          parts: [
            P("cm", "lam", 1, ["Dalgaların dalga boyu kaç cm'dir?", "What is the wavelength of the waves, in cm?", "Wie groß ist die Wellenlänge der Wellen in cm?"],
              ["{n}. düğüm çizgisinde yol farkı ({n} − ½)·λ'dır: {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ ⇒ λ = {=r2-r1} / {=n-0.5} = {lam} cm.", "On nodal line no. {n} the path difference is ({n} − ½)·λ: {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ ⇒ λ = {=r2-r1} / {=n-0.5} = {lam} cm.", "Auf der {n}. Knotenlinie ist der Gangunterschied ({n} − ½)·λ: {r2} − {r1} = {=r2-r1} cm = {=n-0.5}·λ ⇒ λ = {=r2-r1} / {=n-0.5} = {lam} cm."]),
            P("", "3 * n - 1", 0, ["Sinyal üretecinin frekansı 3 katına çıkarılırsa (dalga sürati değişmez) mantar parçası kaçıncı düğüm çizgisi üzerinde bulunur?", "If the frequency of the signal generator is tripled (the wave speed does not change), on which nodal line (number) does the cork lie?", "Wird die Frequenz des Signalgenerators verdreifacht (die Wellengeschwindigkeit ändert sich nicht), auf der wievielten Knotenlinie liegt dann das Korkstück?"],
              ["λ' = λ / 3 = {=lam/3:2} cm; yol farkı aynı: Δ / λ' = 3·({n} − ½) = {=3*n-1.5} = n' − ½ ⇒ n' = {=3*n-1}. Mantar, {=3*n-1}. düğüm çizgisi üzerindedir.", "λ' = λ / 3 = {=lam/3:2} cm; the path difference is the same: Δ / λ' = 3·({n} − ½) = {=3*n-1.5} = n' − ½ ⇒ n' = {=3*n-1}. The cork lies on nodal line no. {=3*n-1}.", "λ' = λ / 3 = {=lam/3:2} cm; der Gangunterschied bleibt: Δ / λ' = 3·({n} − ½) = {=3*n-1.5} = n' − ½ ⇒ n' = {=3*n-1}. Das Korkstück liegt auf der {=3*n-1}. Knotenlinie."])],
        },
        { // k4: sığ leğen; P dalgalı çizgide → kaçıncı; su eklenip sürat artınca yeni λ
          vars: { lam1: { values: [1.5, 2, 2.5, 3] }, f: { values: [6, 8, 10, 12] }, n: { values: [1, 2, 3] }, d: { values: [8, 10, 12] }, r1: { values: [9, 10, 11, 12, 13, 14] },
            q: { values: [1.2, 1.25, 1.5] }, v1: "lam1 * f", v2: "q * v1", lam2: "q * lam1", r2: "r1 + n * lam1" },
          where: ["n * lam1 < d - 1", "r1 + r2 > d + 2", ex("v2", 0), ex("lam2", 2)],
          figure: figs[4],
          text: X((w) => w("Bir dalga leğeninde aynı fazda titreşen S<sub>1</sub> ve S<sub>2</sub> noktasal kaynakları arasındaki uzaklık d = {d} cm'dir. Kaynakların frekansı f = {f} Hz'dir ve leğendeki sığ suda dalgalar v = {v1} cm/s süratle yayılıyor. P noktası kaynaklardan |PS<sub>1</sub>| = {r1} cm ve |PS<sub>2</sub>| = {r2} cm uzaktadır. " + SON[0],
            "In a ripple tank the point sources S<sub>1</sub> and S<sub>2</sub>, which oscillate in phase, are d = {d} cm apart. Their frequency is f = {f} Hz, and in the shallow water of the tank the waves travel at v = {v1} cm/s. Point P is |PS<sub>1</sub>| = {r1} cm and |PS<sub>2</sub>| = {r2} cm from the sources. " + SON[1],
            "In einer Wellenwanne sind die gleichphasig schwingenden Punktquellen S<sub>1</sub> und S<sub>2</sub> d = {d} cm voneinander entfernt. Ihre Frequenz beträgt f = {f} Hz, und im flachen Wasser der Wanne breiten sich die Wellen mit v = {v1} cm/s aus. Der Punkt P ist |PS<sub>1</sub>| = {r1} cm und |PS<sub>2</sub>| = {r2} cm von den Quellen entfernt. " + SON[2])),
          parts: [
            P("", "n", 0, ["P noktası, merkez doğrusundan itibaren sayıldığında kaçıncı dalgalı (katar) çizgi üzerindedir?", "Counting from the central line, on which antinodal line (number) does P lie?", "Auf der wievielten Bauchlinie (von der Mittellinie aus gezählt) liegt P?"],
              ["λ = v / f = {v1} / {f} = {lam1} cm. Yol farkı {r2} − {r1} = {=r2-r1} cm = {n}·λ (tam sayı katı) ⇒ P, {n}. dalgalı çizgi üzerindedir.", "λ = v / f = {v1} / {f} = {lam1} cm. Path difference {r2} − {r1} = {=r2-r1} cm = {n}·λ (a whole multiple) ⇒ P lies on antinodal line no. {n}.", "λ = v / f = {v1} / {f} = {lam1} cm. Gangunterschied {r2} − {r1} = {=r2-r1} cm = {n}·λ (ganzzahliges Vielfaches) ⇒ P liegt auf der {n}. Bauchlinie."]),
            P("cm", "lam2", 2, ["Leğene su eklenerek derinlik artırılınca dalgaların sürati {v2} cm/s oluyor, kaynakların frekansı aynı kalıyor. Yeni dalga boyu kaç cm olur?", "Water is added to the tank; with the greater depth the waves travel at {v2} cm/s while the source frequency stays the same. What is the new wavelength, in cm?", "Es wird Wasser in die Wanne gegeben; bei der größeren Tiefe breiten sich die Wellen mit {v2} cm/s aus, die Frequenz der Quellen bleibt gleich. Wie groß ist die neue Wellenlänge in cm?"],
              ["Frekansı kaynak belirler, değişmez: λ' = v' / f = {v2} / {f} = {lam2:2} cm (sürat arttığı için dalga boyu büyür).", "The source fixes the frequency, which does not change: λ' = v' / f = {v2} / {f} = {lam2:2} cm (greater speed, longer wavelength).", "Die Quelle legt die Frequenz fest, sie ändert sich nicht: λ' = v' / f = {v2} / {f} = {lam2:2} cm (größere Geschwindigkeit, größere Wellenlänge)."])],
        },
        { // k5: P, S₁S₂ doğru parçası üzerinde (kaynaklar arasında); kaçıncı düğüm çizgisi; frekans değişince yeni λ
          vars: { lam: { values: [2, 3, 4] }, f: { values: [5, 6, 8] }, n: { values: [1, 2, 3] }, d: { values: [10, 12, 14, 16] },
            f2: { values: [4, 10, 12] }, v: "lam * f", x: "(d - (n - 0.5) * lam) / 2", lam2: "v / f2" },
          where: ["(n - 0.5) * lam < d - 2", ex("lam2", 2), "f2 != f"],
          figure: figs[5],
          text: X((w) => w("Bir dalga leğeninde aynı fazda titreşen S<sub>1</sub> ve S<sub>2</sub> noktasal kaynakları arasındaki uzaklık d = {d} cm'dir. Kaynakların frekansı f = {f} Hz, dalgaların yayılma sürati v = {v} cm/s'dir. S<sub>1</sub>S<sub>2</sub> doğru parçası üzerindeki P noktası, S<sub>1</sub> kaynağından x = {x} cm uzaktadır. " + SON[0],
            "In a ripple tank the point sources S<sub>1</sub> and S<sub>2</sub>, which oscillate in phase, are d = {d} cm apart. Their frequency is f = {f} Hz and the waves travel at v = {v} cm/s. Point P on the segment S<sub>1</sub>S<sub>2</sub> is x = {x} cm from source S<sub>1</sub>. " + SON[1],
            "In einer Wellenwanne sind die gleichphasig schwingenden Punktquellen S<sub>1</sub> und S<sub>2</sub> d = {d} cm voneinander entfernt. Ihre Frequenz beträgt f = {f} Hz, die Wellen breiten sich mit v = {v} cm/s aus. Der Punkt P auf der Strecke S<sub>1</sub>S<sub>2</sub> ist x = {x} cm von der Quelle S<sub>1</sub> entfernt. " + SON[2])),
          parts: [
            P("", "n", 0, QDUG,
              ["λ = v / f = {v} / {f} = {lam} cm. |PS<sub>1</sub>| = {x} cm, |PS<sub>2</sub>| = {d} − {x} = {=d-x} cm; yol farkı {=d-x} − {x} = {=d-2*x} cm = {=n-0.5}·λ. Düğüm çizgisinde yol farkı (n − ½)·λ olduğundan n = {n}: P, {n}. düğüm çizgisi üzerindedir.", "λ = v / f = {v} / {f} = {lam} cm. |PS<sub>1</sub>| = {x} cm, |PS<sub>2</sub>| = {d} − {x} = {=d-x} cm; path difference {=d-x} − {x} = {=d-2*x} cm = {=n-0.5}·λ. On a nodal line the path difference is (n − ½)·λ, so n = {n}: P lies on nodal line no. {n}.", "λ = v / f = {v} / {f} = {lam} cm. |PS<sub>1</sub>| = {x} cm, |PS<sub>2</sub>| = {d} − {x} = {=d-x} cm; Gangunterschied {=d-x} − {x} = {=d-2*x} cm = {=n-0.5}·λ. Auf einer Knotenlinie ist der Gangunterschied (n − ½)·λ, also n = {n}: P liegt auf der {n}. Knotenlinie."]),
            P("cm", "lam2", 2, ["Kaynakların frekansı {f2} Hz yapılırsa (dalga sürati değişmez) dalga boyu kaç cm olur?", "If the source frequency is set to {f2} Hz (the wave speed does not change), what does the wavelength become, in cm?", "Wird die Frequenz der Quellen auf {f2} Hz gestellt (die Wellengeschwindigkeit ändert sich nicht), wie groß wird die Wellenlänge in cm?"],
              ["Sürat aynı kalır: λ' = v / f' = {v} / {f2} = {lam2:2} cm.", "The speed stays the same: λ' = v / f' = {v} / {f2} = {lam2:2} cm.", "Die Geschwindigkeit bleibt gleich: λ' = v / f' = {v} / {f2} = {lam2:2} cm."])],
        },
      ],
    });
  }

  // ---------- fiz12-dalga-tek-yarik-genislik-acik: tek yarık — merkezî aydınlık saçağın genişliği w = 2·L·λ/a; yarık/perde/ışık değişince ----------
  { // aile dalga-tek-yarik-genislik
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const ex = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
    const YC = 100;
    // tek yarık düzeneği: kaynak, yarık (ya da gerili tel), perde, sinc² deseni (yarı genişlik hw px, w ile ölçekli)
    // o: {xs, hw, lamEt, aEt, LEt, perdeEt, tel (true: yarık yerine gerili tel), tank (sıvı sınıfı), vida (true: mikrometre vidası)}
    const tek = (f, o) => {
      const s = f.svg(340, 222), xb = 120, xs = o.xs;
      if (o.tank) s.add(f.rect(xb - 26, 32, xs - xb + 62, 144, o.tank), f.rect(xb - 26, 32, xs - xb + 62, 144, "ghost"));
      s.add(f.rect(10, YC - 9, 46, 18, "obj", 4), f.rect(56, YC - 4, 5, 8, "obj", 1), f.arrow(62, YC, xb - 5, YC, "acc", 8));
      if (o.tel) s.add(f.line(xb, 40, xb, 160, "thin"), f.circle(xb, YC, 2.5, "dot"), f.rect(xb - 4, 34, 8, 6, "obj"), f.rect(xb - 4, 160, 8, 6, "obj"));
      else s.add(f.line(xb, 34, xb, YC - 4, "ln thick"), f.line(xb, YC + 4, xb, 166, "ln thick"));
      if (o.vida) s.add(f.rect(xb - 6, 22, 12, 12, "obj", 2), f.line(xb, 14, xb, 22));
      s.add(f.line(xs, 30, xs, 170, "screen"));
      const pts = [];
      for (let y = 32; y <= 168; y++) { const u = (y - YC) / o.hw, I = Math.abs(u) < 1e-9 ? 1 : Math.pow(Math.sin(Math.PI * u) / (Math.PI * u), 2); pts.push([xs - 4 - 30 * I, y]); }
      s.add(f.polyline(pts, "plot"), f.dashed(xb, YC, xs - 36, YC));
      s.add(f.text(o.vida ? xb + 12 : xb, o.vida ? 18 : 22, o.aEt, { a: o.vida ? "start" : "middle", halo: true }), f.text(34, YC - 22, o.lamEt, { halo: true, size: 12 }));
      s.add(f.dimH(xb, xs, 196, o.LEt), f.text(xs + 8, 186, o.perdeEt, { a: "start", cls: "mut", size: 11 }));
      return s;
    };
    const wEt = (f, s, xs, hw, et) => s.add(f.dimV(xs + 14, YC - hw, YC + hw, et));
    const PERDE = (f) => FC(f, "perde", "screen", "Schirm");
    const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
    const QW = ["Perdedeki merkezî aydınlık saçağın genişliği kaç mm'dir?", "What is the width of the central bright fringe on the screen, in mm?", "Wie breit ist der zentrale helle Streifen auf dem Schirm in mm?"];
    const SW = ["Merkezî aydınlık saçak, iki yandaki 1. karanlık saçaklar arasındadır. 1. karanlıkta a·sin θ = λ; küçük açıda bu karanlık merkezden L·λ / a uzaktadır. w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w:2} mm.", "The central bright fringe lies between the two first dark fringes. At the first dark fringe a·sin θ = λ; for small angles it is L·λ / a from the centre. w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w:2} mm.", "Der zentrale helle Streifen liegt zwischen den beiden ersten dunklen Streifen. Beim ersten Minimum gilt a·sin θ = λ; bei kleinen Winkeln liegt es L·λ / a von der Mitte entfernt. w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w:2} mm."];
    const figs = {
      1: (v, f) => { // mikrometre vidalı ayarlanabilir yarık
        const xs = 200 + 26 * v.L, hw = Math.min(54, 10 + 1.4 * v.w), s = tek(f, { xs, hw, vida: true, lamEt: "λ = " + f.n(v.lam) + " nm", aEt: "a = " + f.n(v.a) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: PERDE(f) });
        wEt(f, s, xs, hw, "w = ?");
        return s;
      },
      2: (v, f) => { // optik ray, perde kaydırılıyor
        const xs = 160 + 50 * v.L1, x2 = 160 + 50 * v.L2, hw = Math.min(54, 10 + 1.4 * v.w1), s = tek(f, { xs, hw, lamEt: "λ = " + f.n(v.lam) + " nm", aEt: "a = " + f.n(v.a) + " mm", LEt: "L_1 = " + f.n(v.L1) + " m", perdeEt: PERDE(f) });
        s.add(f.line(x2, 30, x2, 170, "ghost"), f.arrow(xs + 8, 150, x2 - 4, 150, "ln", 7), f.text(x2 + 6, 150, "+" + f.n(v.dL) + " m", { a: "start", halo: true, size: 12 }),
          f.line(14, 172, 326, 172, "ln thick"));
        return s;
      },
      3: (v, f) => { // genişliği bilinmeyen yarık; w ölçülmüş
        const xs = 180 + 20 * v.L, hw = Math.min(54, 10 + 1.4 * v.w), s = tek(f, { xs, hw, lamEt: "λ = " + f.n(v.lam) + " nm", aEt: "a = ?", LEt: "L = " + f.n(v.L) + " m", perdeEt: PERDE(f) });
        wEt(f, s, xs, hw, "w = " + f.n(v.w) + " mm");
        return s;
      },
      4: (v, f) => { // akvaryum (su doldurulacak)
        const xs = 190 + 80 * v.L, hw = Math.min(54, 10 + 2 * v.w), s = tek(f, { xs, hw, tank: "liq", lamEt: "λ = " + f.n(v.lam) + " nm", aEt: "a = " + f.n(v.a) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: PERDE(f) });
        s.add(f.text(140, 40, FC(f, "akvaryum", "aquarium", "Aquarium"), { a: "start", cls: "mut", size: 11 }), f.text((xs + 120) / 2 + 6, 150, FC(f, "su, n = 4/3", "water, n = 4/3", "Wasser, n = 4/3"), { halo: true, size: 12 }));
        wEt(f, s, xs, hw, "w = ?");
        return s;
      },
      5: (v, f) => { // gerili saç teli (Babinet)
        const xs = 200 + 40 * v.L, hw = Math.min(54, 10 + 1.2 * v.w), s = tek(f, { xs, hw, tel: true, lamEt: "λ = " + f.n(v.lam) + " nm", aEt: FC(f, "saç teli", "hair", "Haar") + ": " + f.n(v.a) + " µm", LEt: "L = " + f.n(v.L) + " m", perdeEt: PERDE(f) });
        wEt(f, s, xs, hw, "w = ?");
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-tek-yarik-genislik-acik", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-tek-yarik-genislik", outcome: "FİZ.12.3.4",
      type: "yazili",
      parts: [P("mm", "w", 2, QW, SW), P("mm", "w2", 2, QW, SW)],
      scenarios: [
        { // k1: mikrometre vidalı yarık daraltılıyor
          vars: { lam: { values: [630, 650, 670] }, j: { values: [1, 2, 3, 4, 5] }, L: { values: [1.5, 2, 2.5, 3] },
            a: "pick(j, 0.4, 0.3, 0.25, 0.5, 0.4)", a2: "pick(j, 0.2, 0.2, 0.1, 0.25, 0.25)", w: "2 * lam * L / a / 1000", w2: "2 * lam * L / a2 / 1000" },
          where: [ex("w", 2), ex("w2", 2)],
          figure: figs[1],
          text: X((w) => w("Bir öğrenci, dalga boyu {lam} nm olan kırmızı lazer ışığını, genişliği mikrometre vidasıyla ayarlanabilen bir tek yarığa dik olarak gönderiyor. Yarığın genişliği a = {a} mm, yarık ile perde arasındaki uzaklık L = {L} m'dir. " + SON[0],
            "A student sends red laser light of wavelength {lam} nm perpendicularly onto a single slit whose width can be adjusted with a micrometer screw. The slit width is a = {a} mm and the slit–screen distance is L = {L} m. " + SON[1],
            "Eine Schülerin schickt rotes Laserlicht der Wellenlänge {lam} nm senkrecht auf einen Einzelspalt, dessen Breite mit einer Mikrometerschraube einstellbar ist. Die Spaltbreite beträgt a = {a} mm, der Abstand Spalt–Schirm L = {L} m. " + SON[2])),
          parts: [P("mm", "w", 2, QW, SW),
            P("mm", "w2", 2, ["Vida çevrilerek yarığın genişliği {a2} mm'ye daraltılırsa merkezî aydınlık saçağın genişliği kaç mm olur?", "If the screw is turned so that the slit narrows to {a2} mm, what does the width of the central bright fringe become, in mm?", "Wird die Schraube so gedreht, dass der Spalt auf {a2} mm verengt wird, wie breit wird dann der zentrale helle Streifen in mm?"],
              ["w, yarık genişliğiyle ters orantılıdır: w' = w · a / a' = {w:2} · {a} / {a2} = {w2:2} mm (yarık daralınca kırınım artar, saçak genişler).", "w is inversely proportional to the slit width: w' = w · a / a' = {w:2} · {a} / {a2} = {w2:2} mm (a narrower slit diffracts more, the fringe gets wider).", "w ist umgekehrt proportional zur Spaltbreite: w' = w · a / a' = {w:2} · {a} / {a2} = {w2:2} mm (ein engerer Spalt beugt stärker, der Streifen wird breiter)."])],
        },
        { // k2: optik ray, perde ΔL uzaklaştırılıyor
          vars: { lam: { values: [450, 532, 650] }, a: { values: [0.1, 0.15, 0.2] }, L1: { values: [1, 1.2, 1.5] }, dL: { values: [0.5, 0.8, 1] },
            L2: "L1 + dL", w1: "2 * lam * L1 / a / 1000", w2: "2 * lam * L2 / a / 1000" },
          where: [ex("w1", 2), ex("w2", 2)],
          figure: figs[2],
          text: X((w) => w("Bir optik ray üzerinde {if:lam == 450|mavi|}{if:lam == 532|yeşil|}{if:lam == 650|kırmızı|} bir lazer (λ = {lam} nm), genişliği a = {a} mm olan bir tek yarık ve ray üzerinde kayabilen bir perde bulunuyor. Perde başlangıçta yarıktan L<sub>1</sub> = {L1} m uzaktadır. " + SON[0],
            "On an optical rail there are a {if:lam == 450|blue|}{if:lam == 532|green|}{if:lam == 650|red|} laser (λ = {lam} nm), a single slit of width a = {a} mm and a screen that can slide along the rail. At first the screen is L<sub>1</sub> = {L1} m from the slit. " + SON[1],
            "Auf einer optischen Schiene befinden sich ein {if:lam == 450|blauer|}{if:lam == 532|grüner|}{if:lam == 650|roter|} Laser (λ = {lam} nm), ein Einzelspalt der Breite a = {a} mm und ein auf der Schiene verschiebbarer Schirm. Anfangs ist der Schirm L<sub>1</sub> = {L1} m vom Spalt entfernt. " + SON[2])),
          parts: [
            P("mm", "w1", 2, QW, ["Merkezî aydınlık, iki yandaki 1. karanlık saçaklar arasındadır (a·sin θ = λ). w = 2·L<sub>1</sub>·λ / a = 2 · ({L1} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w1:2} mm.", "The central bright fringe lies between the two first dark fringes (a·sin θ = λ). w = 2·L<sub>1</sub>·λ / a = 2 · ({L1} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w1:2} mm.", "Der zentrale helle Streifen liegt zwischen den beiden ersten Minima (a·sin θ = λ). w = 2·L<sub>1</sub>·λ / a = 2 · ({L1} m)·({lam}·10⁻⁹ m) / ({a}·10⁻³ m) = {w1:2} mm."]),
            P("mm", "w2", 2, ["Perde ray üzerinde {dL} m daha uzağa kaydırılırsa merkezî aydınlık saçağın genişliği kaç mm olur?", "If the screen is slid {dL} m further away along the rail, what does the width of the central bright fringe become, in mm?", "Wird der Schirm auf der Schiene um {dL} m weiter weggeschoben, wie breit wird dann der zentrale helle Streifen in mm?"],
              ["Yeni uzaklık L<sub>2</sub> = {L1} + {dL} = {L2} m. Açı değişmez, w perde uzaklığıyla orantılıdır: w<sub>2</sub> = 2·L<sub>2</sub>·λ / a = {w2:2} mm.", "New distance L<sub>2</sub> = {L1} + {dL} = {L2} m. The angle is unchanged, so w is proportional to the screen distance: w<sub>2</sub> = 2·L<sub>2</sub>·λ / a = {w2:2} mm.", "Neuer Abstand L<sub>2</sub> = {L1} + {dL} = {L2} m. Der Winkel bleibt, w ist proportional zum Schirmabstand: w<sub>2</sub> = 2·L<sub>2</sub>·λ / a = {w2:2} mm."])],
        },
        { // k3: ters — ölçülen w'den yarık genişliği; yeşil lazerle yeni w
          vars: { lam: { values: [650, 680] }, a: { values: [0.1, 0.16, 0.2, 0.25] }, L: { values: [1, 1.5, 2] },
            w: "2 * lam * L / a / 1000", w2: "2 * 532 * L / a / 1000" },
          where: [ex("w", 1)],
          figure: figs[3],
          text: X((w) => w("Genişliği bilinmeyen bir tek yarık, dalga boyu {lam} nm olan kırmızı bir lazerle dik olarak aydınlatılıyor. Yarıktan L = {L} m uzaktaki perdede merkezî aydınlık saçağın genişliği w = {w} mm ölçülüyor. " + SON[0],
            "A single slit of unknown width is illuminated perpendicularly by a red laser of wavelength {lam} nm. On a screen L = {L} m from the slit the width of the central bright fringe is measured as w = {w} mm. " + SON[1],
            "Ein Einzelspalt unbekannter Breite wird senkrecht mit einem roten Laser der Wellenlänge {lam} nm beleuchtet. Auf einem Schirm im Abstand L = {L} m vom Spalt wird die Breite des zentralen hellen Streifens zu w = {w} mm gemessen. " + SON[2])),
          parts: [
            P("mm", "a", 2, ["Yarığın genişliği kaç mm'dir?", "What is the width of the slit, in mm?", "Wie breit ist der Spalt in mm?"],
              ["w = 2·L·λ / a ⇒ a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w}·10⁻³ m) = {a}·10⁻³ m = {a} mm.", "w = 2·L·λ / a ⇒ a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w}·10⁻³ m) = {a}·10⁻³ m = {a} mm.", "w = 2·L·λ / a ⇒ a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w}·10⁻³ m) = {a}·10⁻³ m = {a} mm."]),
            P("mm", "w2", 2, ["Aynı yarık ve perdeyle kırmızı lazer yerine dalga boyu 532 nm olan yeşil bir lazer kullanılırsa merkezî aydınlık saçağın genişliği kaç mm olur?", "If a green laser of wavelength 532 nm is used instead of the red one, with the same slit and screen, what is the width of the central bright fringe, in mm?", "Wird mit demselben Spalt und Schirm statt des roten ein grüner Laser der Wellenlänge 532 nm verwendet, wie breit ist dann der zentrale helle Streifen in mm?"],
              ["w dalga boyuyla doğru orantılıdır: w' = w · λ' / λ = {w} · 532 / {lam} = {w2:2} mm (yeşil ışığın dalga boyu daha kısa, saçak daralır).", "w is proportional to the wavelength: w' = w · λ' / λ = {w} · 532 / {lam} = {w2:2} mm (green light has a shorter wavelength, the fringe gets narrower).", "w ist proportional zur Wellenlänge: w' = w · λ' / λ = {w} · 532 / {lam} = {w2:2} mm (grünes Licht hat die kürzere Wellenlänge, der Streifen wird schmaler)."])],
        },
        { // k4: akvaryum suyla dolduruluyor (n = 4/3)
          vars: { lam: { values: [480, 540, 600, 660] }, a: { values: [0.15, 0.2, 0.3] }, L: { values: [0.6, 0.9, 1.2] },
            w: "2 * lam * L / a / 1000", w2: "w * 3 / 4" },
          where: [ex("w", 2), ex("w2", 2)],
          figure: figs[4],
          text: X((w) => w("Bir akvaryumun içine bir tek yarık ve buzlu cam bir perde sabitleniyor; yarığın genişliği a = {a} mm, yarık ile perde arasındaki uzaklık L = {L} m'dir. Akvaryumun dışındaki {lam} nm dalga boylu lazerin ışığı, ince cam duvardan dik geçerek yarığa ulaşıyor. Önce akvaryum boşken (havada) ölçüm yapılıyor, sonra akvaryum kırıcılık indisi 4/3 olan suyla dolduruluyor. " + SON[0],
            "A single slit and a frosted-glass screen are fixed inside an aquarium; the slit width is a = {a} mm and the slit–screen distance is L = {L} m. Light of wavelength {lam} nm from a laser outside the aquarium passes perpendicularly through the thin glass wall and reaches the slit. First a measurement is made with the aquarium empty (in air); then it is filled with water of refractive index 4/3. " + SON[1],
            "In einem Aquarium sind ein Einzelspalt und ein Mattglasschirm befestigt; die Spaltbreite beträgt a = {a} mm, der Abstand Spalt–Schirm L = {L} m. Licht der Wellenlänge {lam} nm aus einem Laser außerhalb des Aquariums tritt senkrecht durch die dünne Glaswand und erreicht den Spalt. Zuerst wird bei leerem Aquarium (in Luft) gemessen, dann wird es mit Wasser der Brechzahl 4/3 gefüllt. " + SON[2])),
          parts: [
            P("mm", "w", 2, ["Akvaryum boşken merkezî aydınlık saçağın genişliği kaç mm'dir?", "With the aquarium empty, what is the width of the central bright fringe, in mm?", "Wie breit ist bei leerem Aquarium der zentrale helle Streifen in mm?"], SW),
            P("mm", "w2", 2, ["Akvaryum suyla doluyken merkezî aydınlık saçağın genişliği kaç mm olur?", "With the aquarium full of water, what is the width of the central bright fringe, in mm?", "Wie breit ist der zentrale helle Streifen, wenn das Aquarium mit Wasser gefüllt ist, in mm?"],
              ["Suda frekans aynı kalır, sürat c/n olur ⇒ λ<sub>su</sub> = λ / n = {lam} · 3/4 = {=lam*0.75} nm. w<sub>su</sub> = 2·L·λ<sub>su</sub> / a = {w:2} · 3/4 = {w2:2} mm.", "In water the frequency stays the same and the speed becomes c/n ⇒ λ<sub>water</sub> = λ / n = {lam} · 3/4 = {=lam*0.75} nm. w<sub>water</sub> = 2·L·λ<sub>water</sub> / a = {w:2} · 3/4 = {w2:2} mm.", "Im Wasser bleibt die Frequenz gleich, die Geschwindigkeit wird c/n ⇒ λ<sub>W</sub> = λ / n = {lam} · 3/4 = {=lam*0.75} nm. w<sub>W</sub> = 2·L·λ<sub>W</sub> / a = {w:2} · 3/4 = {w2:2} mm."])],
        },
        { // k5: saç teli (Babinet) — w; ikinci telin ölçülen w'sinden kalınlık (ters)
          vars: { lam: { values: [532, 650] }, a: { values: [50, 60, 75, 80, 100] }, a2: { values: [40, 50, 65, 80, 100, 125] }, L: { values: [1, 1.5, 2] },
            w: "2 * lam * L / a", w2: "2 * lam * L / a2" },
          where: ["a2 != a", ex("w2", 1)],
          figure: figs[5],
          text: X((w) => w("Bir öğrenci saç telinin kalınlığını kırınımla ölçüyor: İnce bir tel, aynı genişlikteki bir yarıkla aynı kırınım desenini oluşturur (Babinet ilkesi). Dalga boyu {lam} nm olan bir lazerin önüne kalınlığı {a} µm olan bir saç teli geriliyor; desen telden L = {L} m uzaktaki perdede gözleniyor. " + SON[0],
            "A student measures the thickness of a hair by diffraction: a thin wire produces the same diffraction pattern as a slit of the same width (Babinet's principle). A hair {a} µm thick is stretched in front of a laser of wavelength {lam} nm; the pattern is observed on a screen L = {L} m from the hair. " + SON[1],
            "Eine Schülerin misst die Dicke eines Haares durch Beugung: Ein dünner Draht erzeugt dasselbe Beugungsbild wie ein Spalt gleicher Breite (babinetsches Prinzip). Vor einem Laser der Wellenlänge {lam} nm wird ein {a} µm dickes Haar gespannt; das Muster wird auf einem Schirm im Abstand L = {L} m vom Haar beobachtet. " + SON[2])),
          parts: [
            P("mm", "w", 1, QW, ["Tel, a = {a} µm genişliğindeki bir yarık gibi davranır: w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻⁶ m) = {w:1}·10⁻³ m = {w:1} mm.", "The hair acts like a slit of width a = {a} µm: w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻⁶ m) = {w:1}·10⁻³ m = {w:1} mm.", "Das Haar wirkt wie ein Spalt der Breite a = {a} µm: w = 2·L·λ / a = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({a}·10⁻⁶ m) = {w:1}·10⁻³ m = {w:1} mm."]),
            P("µm", "a2", 0, ["Aynı düzenekte ikinci bir saç teli için merkezî aydınlık saçağın genişliği {w2} mm ölçülüyor. İkinci telin kalınlığı kaç µm'dir?", "With the same set-up, the central bright fringe of a second hair is measured as {w2} mm wide. How thick is the second hair, in µm?", "Mit derselben Anordnung wird für ein zweites Haar die Breite des zentralen hellen Streifens zu {w2} mm gemessen. Wie dick ist das zweite Haar in µm?"],
              ["a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w2}·10⁻³ m) = {a2}·10⁻⁶ m = {a2} µm (desen genişse tel incedir).", "a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w2}·10⁻³ m) = {a2}·10⁻⁶ m = {a2} µm (a wide pattern means a thin hair).", "a = 2·L·λ / w = 2 · ({L} m)·({lam}·10⁻⁹ m) / ({w2}·10⁻³ m) = {a2}·10⁻⁶ m = {a2} µm (ein breites Muster bedeutet ein dünnes Haar)."])],
        },
      ],
    });
  }

  // ---------- fiz12-dalga-em-anten-orta: c = λ·f; yarım/çeyrek dalga anten boyu, ters soru ----------
  { // aile dalga-em-anten
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const C = ["(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)"];
    // yayın dalgası: kaynaktan çıkan üç yay (sağa ya da sola açılan)
    const yaylar = (f, x, y, yon) => [14, 24, 34].map((r) => f.path(`M ${x + yon * r * 0.5} ${y - r * 0.87} A ${r} ${r} 0 0 ${yon > 0 ? 1 : 0} ${x + yon * r * 0.5} ${y + r * 0.87}`, "thin")).join("");
    // yatay dipol: ortası (cx, y), toplam uzunluk Lpx
    const dipol = (f, cx, y, Lpx, cls = "ln thick") => f.line(cx - Lpx / 2, y, cx - 3, y, cls) + f.line(cx + 3, y, cx + Lpx / 2, y, cls);
    const figs = {
      1: (v, f) => { // FM yarım dalga dipol (direk üstünde) + istasyon kulesi
        const s = f.svg(340, 210), Lpx = 70 * v.L, cx = 100;
        s.add(f.line(cx, 70, cx, 196), f.rect(cx - 5, 66, 10, 8, "obj", 2), dipol(f, cx, 70, Lpx), f.dimH(cx - Lpx / 2, cx + Lpx / 2, 46, "L = ?"),
          f.line(10, 196, 330, 196, "thin"), f.kule(282, 60, 196), yaylar(f, 266, 70, -1),
          f.text(282, 40, "FM " + f.n(v.f) + " MHz", { halo: true }), f.text(cx, 90, FC(f, "yarım dalga dipol", "half-wave dipole", "Halbwellendipol"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      2: (v, f) => { // araç tavanında çeyrek dalga telsiz anteni
        const s = f.svg(340, 210), x0 = 90, yb = 186, ax = x0 + 52, Lpx = 1.5 * v.Lc;
        s.add(f.line(10, yb + 6, 330, yb + 6, "thin"), f.car(x0, yb, 110), f.line(ax, yb - 26, ax, yb - 26 - Lpx, "ln thick"), f.dot(ax, yb - 26 - Lpx, 2.5),
          f.dimV(ax - 18, yb - 26 - Lpx, yb - 26, "L = " + f.n(v.Lc) + " cm", true), yaylar(f, ax + 10, yb - 26 - Lpx * 0.7, 1),
          f.text(ax + 50, yb - 26 - Lpx * 0.7, "f = ?", { a: "start", halo: true }), f.text(x0 + 55, yb + 18, FC(f, "itfaiye aracı", "fire engine", "Feuerwehrauto"), { cls: "mut", size: 11 }),
          f.text(ax + 12, yb - 36, FC(f, "çeyrek dalga anten", "quarter-wave antenna", "Viertelwellenantenne"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
      3: (v, f) => { // AM verici kulesi (çeyrek dalga), yükseklik ölçekli
        const s = f.svg(340, 210), yb = 196, H = 0.95 * v.h, xt = 140;
        s.add(f.line(10, yb, 330, yb, "thin"), f.line(xt - 7, yb - H, xt - 7, yb), f.line(xt + 7, yb - H, xt + 7, yb));
        for (let y = yb; y > yb - H + 8; y -= 12) s.add(f.line(xt - 7, y, xt + 7, y - 12 < yb - H ? yb - H : y - 12, "thin"));
        s.add(f.line(xt, yb - H * 0.75, xt - 70, yb, "thin"), f.line(xt, yb - H * 0.75, xt + 70, yb, "thin"), f.dot(xt, yb - H, 3),
          f.dimV(xt + 92, yb - H, yb, "h = ?"), yaylar(f, xt + 14, yb - H + 10, 1),
          f.text(60, 30, "AM " + f.n(v.f) + " kHz", { halo: true }), f.text(260, 30, FC(f, "verici kulesi", "transmitter mast", "Sendemast"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // çatı üstünde yarım dalga dipol (boyu verili) → periyot
        const s = f.svg(340, 210), Lpx = 60 * v.L, cx = 96, yb = 196;
        s.add(f.line(10, yb, 330, yb, "thin"), f.rect(40, 140, 110, 56, "obj"), f.poly([[32, 140], [95, 104], [158, 140]], "obj"),
          f.line(cx, 112, cx, 70), dipol(f, cx, 70, Lpx), f.dimH(cx - Lpx / 2, cx + Lpx / 2, 50, "L = " + f.n(v.L) + " m"),
          f.wave(180, 80, 40, 10, 140), f.text(250, 112, "T = ?", { halo: true }),
          f.text(cx, 86, FC(f, "yarım dalga dipol", "half-wave dipole", "Halbwellendipol"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      5: (v, f) => { // iki istasyon: f₁ için boy L₁, f₂ için kısaltılmış dipol
        const s = f.svg(340, 200), cx = 160, k = 1.1, L1 = k * v.L1, L2 = k * v.L2;
        s.add(dipol(f, cx, 60, L1), f.rect(cx - 4, 55, 8, 10, "obj", 2), f.text(cx, 36, "f_1 = " + f.n(v.f1) + " MHz", { halo: true }),
          dipol(f, cx, 140, L2), f.rect(cx - 4, 135, 8, 10, "obj", 2), f.text(cx, 116, "f_2 = " + f.n(v.f2) + " MHz", { halo: true }),
          f.line(cx + L2 / 2, 140, cx + L1 / 2, 140, "ghost"), f.line(cx - L1 / 2, 140, cx - L2 / 2, 140, "ghost"),
          f.text(cx + (L1 + L2) / 4, 158, "?", { halo: true }), f.text(cx - (L1 + L2) / 4, 158, "?", { halo: true }),
          f.text(cx, 186, FC(f, "yarım dalga dipol", "half-wave dipole", "Halbwellendipol"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-em-anten-orta", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-em-anten", outcome: "FİZ.12.3.7",
      celdiriciIsaret: true,
      unit: "m", decimals: 2,
      scenarios: [
        { // k1: FM istasyonu için yarım dalga dipol boyu
          vars: { f: { values: [88, 90, 96, 100, 104, 106] }, lam: "300 / f", L: "lam / 2" },
          where: [...ayri(["L", "lam", "lam / 4", "2 * lam", "f / 600"], 2)],
          answer: "L", unit: "m", decimals: 2,
          distractors: ["lam", "lam / 4", "2 * lam", "f / 600"],
          figure: figs[1],
          text: X((w) => w("Bir öğrenci, {f} MHz frekansında yayın yapan bir FM radyo istasyonunu iyi çekebilmek için iki metal çubuktan bir yarım dalga dipol anten yapıyor (antenin toplam boyu, dalga boyunun yarısıdır). Antenin toplam boyu kaç m olmalıdır? " + C[0],
            "To receive an FM radio station broadcasting at {f} MHz well, a student builds a half-wave dipole antenna from two metal rods (the total length of the antenna is half the wavelength). What must the total length of the antenna be, in m? " + C[1],
            "Um einen UKW-Radiosender, der auf {f} MHz sendet, gut zu empfangen, baut eine Schülerin aus zwei Metallstäben eine Halbwellen-Dipolantenne (die Gesamtlänge der Antenne ist die halbe Wellenlänge). Wie lang muss die Antenne insgesamt sein, in m? " + C[2])),
          steps: X((w) => [
            w("λ = c / f = 3·10⁸ / ({f}·10⁶) = {lam:2} m.", "λ = c / f = 3·10⁸ / ({f}·10⁶) = {lam:2} m.", "λ = c / f = 3·10⁸ / ({f}·10⁶) = {lam:2} m."),
            w("Yarım dalga dipol: L = λ / 2 = {L:2} m.", "Half-wave dipole: L = λ / 2 = {L:2} m.", "Halbwellendipol: L = λ / 2 = {L:2} m."),
          ]),
        },
        { // k2: ters — itfaiye aracının çeyrek dalga telsiz anteni boyundan frekans
          vars: { Lc: { values: [25, 30, 50, 60, 75] }, f: "7500 / Lc" },
          where: [...ayri(["f", "2 * f", "4 * f", "f / 2", "75 / Lc"], 2)],
          answer: "f", unit: "MHz", decimals: 2,
          distractors: ["2 * f", "4 * f", "f / 2", "75 / Lc"],
          figure: figs[2],
          text: X((w) => w("Bir itfaiye aracının tavanındaki telsiz anteni, boyu dalga boyunun dörtte biri olan bir çeyrek dalga antendir ve uzunluğu {Lc} cm'dir. Bu anten hangi frekanstaki telsiz yayını için tasarlanmıştır (MHz)? " + C[0],
            "The radio antenna on the roof of a fire engine is a quarter-wave antenna (its length is a quarter of the wavelength) and is {Lc} cm long. For which radio frequency, in MHz, was this antenna designed? " + C[1],
            "Die Funkantenne auf dem Dach eines Feuerwehrautos ist eine Viertelwellenantenne (ihre Länge ist ein Viertel der Wellenlänge) und {Lc} cm lang. Für welche Funkfrequenz in MHz wurde diese Antenne ausgelegt? " + C[2])),
          steps: X((w) => [
            w("Çeyrek dalga anten: λ = 4·L = 4 · {Lc} cm = {=4*Lc/100} m.", "Quarter-wave antenna: λ = 4·L = 4 · {Lc} cm = {=4*Lc/100} m.", "Viertelwellenantenne: λ = 4·L = 4 · {Lc} cm = {=4*Lc/100} m."),
            w("f = c / λ = 3·10⁸ / {=4*Lc/100} = {f:2}·10⁶ Hz = {f:2} MHz.", "f = c / λ = 3·10⁸ / {=4*Lc/100} = {f:2}·10⁶ Hz = {f:2} MHz.", "f = c / λ = 3·10⁸ / {=4*Lc/100} = {f:2}·10⁶ Hz = {f:2} MHz."),
          ]),
        },
        { // k3: AM verici kulesi — çeyrek dalga yüksekliği
          vars: { f: { values: [540, 600, 750, 1000, 1200, 1500] }, lam: "300000 / f", h: "lam / 4" },
          where: [...ayri(["h", "lam / 2", "lam", "lam / 8", "1000 * h"], 1)],
          answer: "h", unit: "m", decimals: 1,
          distractors: ["lam / 2", "lam", "lam / 8", "1000 * h"],
          figure: figs[3],
          text: X((w) => w("Orta dalga (AM) bandında {f} kHz frekansta yayın yapan bir radyo istasyonunun verici anteni, yerden yükselen çelik bir kuledir; kulenin yüksekliği dalga boyunun dörtte biridir. Kulenin yüksekliği kaç m'dir? " + C[0],
            "The transmitting antenna of a radio station broadcasting at {f} kHz in the medium-wave (AM) band is a steel mast rising from the ground; the height of the mast is a quarter of the wavelength. How high is the mast, in m? " + C[1],
            "Die Sendeantenne eines Radiosenders, der im Mittelwellenbereich (AM) auf {f} kHz sendet, ist ein vom Boden aufragender Stahlmast; seine Höhe ist ein Viertel der Wellenlänge. Wie hoch ist der Mast in m? " + C[2])),
          steps: X((w) => [
            w("λ = c / f = 3·10⁸ / ({f}·10³) = {lam:1} m.", "λ = c / f = 3·10⁸ / ({f}·10³) = {lam:1} m.", "λ = c / f = 3·10⁸ / ({f}·10³) = {lam:1} m."),
            w("Çeyrek dalga kule: h = λ / 4 = {h:1} m.", "Quarter-wave mast: h = λ / 4 = {h:1} m.", "Viertelwellenmast: h = λ / 4 = {h:1} m."),
          ]),
        },
        { // k4: yarım dalga dipol boyundan dalganın periyodu
          vars: { L: { values: [0.3, 0.45, 0.75, 1.05, 1.5] }, T: "2 * L / 0.3" },
          where: [...ayri(["T", "T / 2", "2 * T", "T / 4", "4 * T"], 1)],
          answer: "T", unit: "ns", decimals: 1,
          distractors: ["T / 2", "2 * T", "T / 4", "4 * T"],
          figure: figs[4],
          text: X((w) => w("Bir amatör telsiz kulübü, çatıya toplam boyu {L} m olan bir yarım dalga dipol anten kuruyor (antenin toplam boyu, dalga boyunun yarısıdır). Bu antenle en verimli yayınlanan elektromanyetik dalganın periyodu kaç ns'dir? " + C[0] + " (1 ns = 10⁻⁹ s)",
            "An amateur radio club mounts a half-wave dipole antenna with a total length of {L} m on a roof (the total length of the antenna is half the wavelength). What is the period, in ns, of the electromagnetic wave this antenna transmits most efficiently? " + C[1] + " (1 ns = 10⁻⁹ s)",
            "Ein Amateurfunkverein montiert auf einem Dach eine Halbwellen-Dipolantenne mit {L} m Gesamtlänge (die Gesamtlänge der Antenne ist die halbe Wellenlänge). Welche Periodendauer in ns hat die elektromagnetische Welle, die diese Antenne am wirkungsvollsten abstrahlt? " + C[2] + " (1 ns = 10⁻⁹ s)")),
          steps: X((w) => [
            w("Yarım dalga dipol: λ = 2·L = {=2*L} m.", "Half-wave dipole: λ = 2·L = {=2*L} m.", "Halbwellendipol: λ = 2·L = {=2*L} m."),
            w("T = 1 / f = λ / c = {=2*L} / (3·10⁸) s = {T:1}·10⁻⁹ s = {T:1} ns.", "T = 1 / f = λ / c = {=2*L} / (3·10⁸) s = {T:1}·10⁻⁹ s = {T:1} ns.", "T = 1 / f = λ / c = {=2*L} / (3·10⁸) s = {T:1}·10⁻⁹ s = {T:1} ns."),
          ]),
        },
        { // k5: başka istasyona geçince dipol ne kadar kısaltılmalı
          vars: { f1: { values: [88, 90, 92] }, f2: { values: [100, 102, 104, 106] }, L1: "15000 / f1", L2: "15000 / f2", dL: "L1 - L2" },
          where: [...ayri(["dL", "2 * dL", "dL / 2", "L2", "L1"], 1)],
          answer: "dL", unit: "cm", decimals: 1,
          distractors: ["2 * dL", "dL / 2", "L2", "L1"],
          figure: figs[5],
          text: X((w) => w("Bir öğrenci, yarım dalga dipol antenini {f1} MHz'deki bir istasyona göre ayarlamıştır. {f2} MHz'deki başka bir istasyonu en iyi çekebilmek için antenin toplam boyunu kaç cm kısaltmalıdır? " + C[0],
            "A student has tuned a half-wave dipole antenna to a station at {f1} MHz. By how many cm must the total length of the antenna be shortened to receive another station at {f2} MHz best? " + C[1],
            "Eine Schülerin hat ihre Halbwellen-Dipolantenne auf einen Sender bei {f1} MHz abgestimmt. Um wie viele cm muss sie die Gesamtlänge der Antenne kürzen, um einen anderen Sender bei {f2} MHz am besten zu empfangen? " + C[2])),
          steps: X((w) => [
            w("L = λ / 2 = c / (2·f): L<sub>1</sub> = 3·10⁸ / (2 · {f1}·10⁶) m = {L1:1} cm; L<sub>2</sub> = 3·10⁸ / (2 · {f2}·10⁶) m = {L2:1} cm.", "L = λ / 2 = c / (2·f): L<sub>1</sub> = 3·10⁸ / (2 · {f1}·10⁶) m = {L1:1} cm; L<sub>2</sub> = 3·10⁸ / (2 · {f2}·10⁶) m = {L2:1} cm.", "L = λ / 2 = c / (2·f): L<sub>1</sub> = 3·10⁸ / (2 · {f1}·10⁶) m = {L1:1} cm; L<sub>2</sub> = 3·10⁸ / (2 · {f2}·10⁶) m = {L2:1} cm."),
            w("Kısaltma: L<sub>1</sub> − L<sub>2</sub> = {L1:1} − {L2:1} = {dL:1} cm (frekans artınca dalga boyu, dolayısıyla anten kısalır).", "Shortening: L<sub>1</sub> − L<sub>2</sub> = {L1:1} − {L2:1} = {dL:1} cm (higher frequency, shorter wavelength and antenna).", "Kürzung: L<sub>1</sub> − L<sub>2</sub> = {L1:1} − {L2:1} = {dL:1} cm (höhere Frequenz, kürzere Wellenlänge und Antenne)."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-dalga-radar-yanki-orta: radar/lazer yankısı — d = c·t/2; ters soru, iki yankı farkı ----------
  { // aile dalga-radar-yanki
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const C = ["(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)"];
    // gidiş (acc) ve dönüş (ln) okları: (x1,y1) → (x2,y2), yana kaydırılmış
    const gidisDonus = (f, x1, y1, x2, y2, k = 5) => {
      const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * k, ny = (x2 - x1) / L * k;
      return f.arrow(x1 + nx, y1 + ny, x2 + nx, y2 + ny, "acc", 8) + f.arrow(x2 - nx, y2 - ny, x1 - nx, y1 - ny, "ln", 8);
    };
    const canak = (f, x, y) => f.path(`M ${x - 14} ${y - 10} Q ${x - 4} ${y + 8} ${x + 14} ${y + 4}`, "ln thick") + f.line(x, y + 2, x, y + 20) + f.line(x - 8, y + 20, x + 8, y + 20);
    const ucak = (f, x, y) => f.poly([[x - 24, y], [x + 18, y - 3], [x + 26, y], [x + 18, y + 3]], "obj") + f.poly([[x - 2, y - 2], [x - 10, y - 16], [x - 4, y - 16], [x + 8, y - 2]], "obj") + f.poly([[x - 20, y - 1], [x - 26, y - 9], [x - 22, y - 9], [x - 14, y - 1]], "obj");
    const kirik = (f, x, y) => f.line(x - 4, y + 6, x + 2, y - 6, "ln") + f.line(x + 2, y + 6, x + 8, y - 6, "ln");
    const figs = {
      1: (v, f) => { // hava trafik radarı ve uçak
        const s = f.svg(340, 208), xu = 210 + 0.2 * v.t;
        s.add(f.line(10, 186, 330, 186, "thin"), canak(f, 40, 160), ucak(f, Math.min(xu, 300), 54), gidisDonus(f, 54, 150, Math.min(xu, 300) - 26, 60),
          f.text(130, 82, "t = " + f.n(v.t) + " µs", { halo: true }), f.text(200, 132, "d = ?", { halo: true }),
          f.text(40, 202, FC(f, "radar", "radar", "Radar"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // Dünya'dan Ay'a lazer (ölçeksiz: kırık işaret)
        const s = f.svg(340, 180);
        s.add(f.gezegen(46, 90, 34, FC(f, "Dünya", "Earth", "Erde")), f.gezegen(306, 90, 10, ""), f.text(306, 118, FC(f, "Ay", "Moon", "Mond"), { cls: "b", halo: true }),
          gidisDonus(f, 82, 90, 294, 90, 8), kirik(f, 188, 82), kirik(f, 188, 98),
          f.dimH(46, 306, 150, "d = " + f.n(v.D) + " km"), f.text(188, 50, "t = ?", { halo: true }),
          f.text(46, 30, FC(f, "lazer", "laser", "Laser"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // lazer hız tabancası, yaklaşan otomobil
        const s = f.svg(340, 200), yb = 176;
        s.add(f.line(10, yb + 4, 330, yb + 4, "thin"), f.kisi(36, yb, 64, 1), f.rect(56, yb - 50, 14, 7, "obj", 2), f.car(230, yb, 70),
          f.arrow(222, yb - 40, 186, yb - 40, "ln", 8), f.text(204, yb - 54, "v = ?", { halo: true }),
          f.arrow(74, yb - 50, 226, yb - 14, "acc", 8), f.arrow(226, yb - 4, 74, yb - 40, "ln", 8),
          f.text(150, 40, "t_1 = " + f.n(v.t1) + " µs", { halo: true }), f.text(150, 62, "t_2 = " + f.n(v.t2) + " µs", { halo: true }),
          f.text(150, 84, "Δt = " + f.n(v.tau) + " s", { cls: "mut", halo: true }));
        return s;
      },
      4: (v, f) => { // altimetre uydusu: okyanus ve buz tabakası
        const s = f.svg(340, 222), hp = 14 + v.h / 120, yb = 180;
        s.add(f.uydu(170, 30, ""), f.rect(10, yb, 160, 20, "liq"), f.su(10, 170, yb), f.rect(170, yb - hp, 160, hp + 20, "obj"),
          gidisDonus(f, 160, 40, 90, yb - 2, 5), gidisDonus(f, 180, 40, 250, yb - hp - 2, 5),
          f.text(70, 100, "t_1 = " + f.n(v.t1) + " ms", { a: "end", halo: true }), f.text(272, 100, "t_2 = " + f.n(v.t2) + " ms", { a: "start", halo: true }),
          f.dimV(318, yb - hp, yb, "?", true), f.text(90, 214, FC(f, "okyanus", "ocean", "Ozean"), { cls: "mut", size: 11 }), f.text(250, 214, FC(f, "buz tabakası", "ice sheet", "Eisschild"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // radyo teleskobundan Venüs'e radar
        const s = f.svg(340, 180);
        s.add(f.gezegen(46, 100, 34, FC(f, "Dünya", "Earth", "Erde")), canak(f, 46, 48), f.gezegen(300, 90, 16, ""), f.text(300, 124, FC(f, "Venüs", "Venus", "Venus"), { cls: "b", halo: true }),
          gidisDonus(f, 62, 50, 284, 86, 7), kirik(f, 176, 62), f.text(180, 36, "t = " + f.n(v.t) + " s", { halo: true }), f.text(186, 104, "d = ?", { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-radar-yanki-orta", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-radar-yanki", outcome: "FİZ.12.3.7",
      celdiriciIsaret: true,
      unit: "km", decimals: 1,
      scenarios: [
        { // k1: hava trafik radarı — yankı süresinden uçağın uzaklığı
          vars: { t: { values: [200, 240, 300, 360, 400] }, d: "0.15 * t" },
          where: [...ayri(["d", "2 * d", "d / 2", "10 * d", "d / 10"], 1)],
          answer: "d", unit: "km", decimals: 1,
          distractors: ["2 * d", "d / 2", "10 * d", "d / 10"],
          figure: figs[1],
          text: X((w) => w("Bir havalimanının hava trafik radarı, yaklaşan bir uçağa kısa bir radyo dalgası atımı gönderiyor. Atımın uçaktan yansıyıp radara geri dönmesi {t} µs sürüyor. Uçak radardan kaç km uzaktadır? " + C[0],
            "The air-traffic radar of an airport sends a short radio pulse towards an approaching aircraft. The pulse takes {t} µs to be reflected by the aircraft and return to the radar. How far is the aircraft from the radar, in km? " + C[1],
            "Das Flugsicherungsradar eines Flughafens sendet einen kurzen Funkimpuls zu einem anfliegenden Flugzeug. Der Impuls braucht {t} µs, bis er vom Flugzeug reflektiert zum Radar zurückkehrt. Wie weit ist das Flugzeug vom Radar entfernt, in km? " + C[2])),
          steps: X((w) => [
            w("Atım uçağa gidip geri döndüğü için toplam yol 2d'dir: 2d = c·t.", "The pulse travels to the aircraft and back, so the total path is 2d: 2d = c·t.", "Der Impuls läuft zum Flugzeug und zurück, der Gesamtweg ist 2d: 2d = c·t."),
            w("d = c·t / 2 = 3·10⁸ · {t}·10⁻⁶ / 2 = {=150*t} m = {d:1} km.", "d = c·t / 2 = 3·10⁸ · {t}·10⁻⁶ / 2 = {=150*t} m = {d:1} km.", "d = c·t / 2 = 3·10⁸ · {t}·10⁻⁶ / 2 = {=150*t} m = {d:1} km."),
          ]),
        },
        { // k2: ters — Ay'daki yansıtıcıya lazer; uzaklıktan gidiş-dönüş süresi
          vars: { D: { values: [360000, 370000, 375000, 384000, 390000, 400000] }, t: "D / 150000" },
          where: [...ayri(["t", "t / 2", "2 * t", "t / 4", "1000 * t"], 2)],
          answer: "t", unit: "s", decimals: 2,
          distractors: ["t / 2", "2 * t", "t / 4", "1000 * t"],
          figure: figs[2],
          text: X((w) => w("Apollo astronotlarının Ay yüzeyine bıraktığı yansıtıcıya, Dünya'daki bir gözlemevinden lazer atımı gönderiliyor. O anda gözlemevi ile yansıtıcı arasındaki uzaklık {D} km ise atımın gözlemeviye geri dönmesi kaç s sürer? " + C[0],
            "An observatory on Earth sends a laser pulse to the reflector left on the Moon by Apollo astronauts. If the observatory–reflector distance at that moment is {D} km, how many seconds does it take for the pulse to return to the observatory? " + C[1],
            "Eine Sternwarte auf der Erde schickt einen Laserimpuls zu dem Reflektor, den Apollo-Astronauten auf dem Mond zurückgelassen haben. Beträgt der Abstand Sternwarte–Reflektor in diesem Moment {D} km, wie viele Sekunden dauert es, bis der Impuls zur Sternwarte zurückkehrt? " + C[2])),
          steps: X((w) => [
            w("Lazer ışığı da elektromanyetik dalgadır, boşlukta c ile yayılır; atım gidip döndüğü için yol 2d'dir.", "Laser light is an electromagnetic wave too and travels at c in vacuum; the pulse goes there and back, so the path is 2d.", "Auch Laserlicht ist eine elektromagnetische Welle und breitet sich im Vakuum mit c aus; der Impuls läuft hin und zurück, der Weg ist 2d."),
            w("t = 2d / c = 2 · ({D}·10³ m) / (3·10⁸ m/s) = {t:2} s.", "t = 2d / c = 2 · ({D}·10³ m) / (3·10⁸ m/s) = {t:2} s.", "t = 2d / c = 2 · ({D}·10³ m) / (3·10⁸ m/s) = {t:2} s."),
          ]),
        },
        { // k3: lazer hız tabancası — iki yankı süresinden otomobilin sürati
          vars: { j: { values: [1, 2, 3, 4, 5] }, t1: { values: [1.6, 2, 2.4] }, dt: "pick(j, 0.12, 0.16, 0.2, 0.08, 0.1)", tau: "pick(j, 1, 1, 1, 0.5, 0.5)",
            t2: "t1 - dt", v: "150 * dt / tau" },
          where: [...ayri(["v", "2 * v", "v / 2", "3.6 * v", "150 * t1 / tau"], 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["2 * v", "v / 2", "3.6 * v", "150 * t1 / tau"],
          figure: figs[3],
          text: X((w) => w("Bir trafik polisinin lazer hız tabancası, yaklaşan bir otomobile kısa ışık atımları gönderiyor. İlk atımın yankısı t<sub>1</sub> = {t1} µs sonra, ilk atımdan Δt = {tau} s sonra gönderilen ikinci atımın yankısı ise t<sub>2</sub> = {t2} µs sonra geri dönüyor. Otomobilin sürati kaç m/s'dir? " + C[0] + " (Otomobil bu sürede düzgün hareket ediyor.)",
            "A traffic officer's laser speed gun sends short light pulses towards an approaching car. The echo of the first pulse returns after t<sub>1</sub> = {t1} µs, and the echo of a second pulse, sent Δt = {tau} s after the first, returns after t<sub>2</sub> = {t2} µs. What is the speed of the car, in m/s? " + C[1] + " (The car moves uniformly during this time.)",
            "Die Laserpistole einer Verkehrspolizistin sendet kurze Lichtimpulse zu einem herannahenden Auto. Das Echo des ersten Impulses kehrt nach t<sub>1</sub> = {t1} µs zurück, das Echo eines zweiten Impulses, der Δt = {tau} s nach dem ersten gesendet wird, nach t<sub>2</sub> = {t2} µs. Wie groß ist die Geschwindigkeit des Autos in m/s? " + C[2] + " (Das Auto bewegt sich in dieser Zeit gleichförmig.)")),
          steps: X((w) => [
            w("d<sub>1</sub> = c·t<sub>1</sub> / 2 = {=150*t1} m; d<sub>2</sub> = c·t<sub>2</sub> / 2 = {=150*t2} m.", "d<sub>1</sub> = c·t<sub>1</sub> / 2 = {=150*t1} m; d<sub>2</sub> = c·t<sub>2</sub> / 2 = {=150*t2} m.", "d<sub>1</sub> = c·t<sub>1</sub> / 2 = {=150*t1} m; d<sub>2</sub> = c·t<sub>2</sub> / 2 = {=150*t2} m."),
            w("v = (d<sub>1</sub> − d<sub>2</sub>) / Δt = {=150*dt} / {tau} = {v:1} m/s.", "v = (d<sub>1</sub> − d<sub>2</sub>) / Δt = {=150*dt} / {tau} = {v:1} m/s.", "v = (d<sub>1</sub> − d<sub>2</sub>) / Δt = {=150*dt} / {tau} = {v:1} m/s."),
          ]),
        },
        { // k4: altimetre uydusu — okyanus ve buz tabakası yankı farkından yükseklik farkı
          vars: { t1: { values: [4.8, 5, 5.2] }, dt: { values: [8, 12, 16, 20] }, t2: "t1 - dt / 1000", h: "150 * dt" },
          where: [...ayri(["h", "2 * h", "h / 2", "10 * h", "h / 10"], 0)],
          answer: "h", unit: "m", decimals: 0,
          distractors: ["2 * h", "h / 2", "10 * h", "h / 10"],
          figure: figs[4],
          text: X((w) => w("Bir altimetre uydusu, tam altına doğru radar atımları gönderiyor. Okyanus yüzeyinden yansıyan atımın gidiş-dönüş süresi t<sub>1</sub> = {t1} ms, Grönland buz tabakasının üstünden yansıyanınki ise t<sub>2</sub> = {t2} ms ölçülüyor. Uydunun yüksekliği iki ölçümde aynıysa buz yüzeyi okyanus yüzeyinden kaç m yüksektedir? " + C[0],
            "An altimetry satellite sends radar pulses straight down. The round-trip time of the pulse reflected from the ocean surface is t<sub>1</sub> = {t1} ms, and that of the pulse reflected from the top of the Greenland ice sheet is t<sub>2</sub> = {t2} ms. If the satellite's altitude is the same for both measurements, how many metres higher is the ice surface than the ocean surface? " + C[1],
            "Ein Altimetriesatellit sendet Radarimpulse senkrecht nach unten. Die Laufzeit hin und zurück des an der Meeresoberfläche reflektierten Impulses beträgt t<sub>1</sub> = {t1} ms, die des an der Oberfläche des grönländischen Eisschilds reflektierten t<sub>2</sub> = {t2} ms. Wie viele Meter liegt die Eisoberfläche höher als die Meeresoberfläche, wenn die Flughöhe bei beiden Messungen gleich ist? " + C[2])),
          steps: X((w) => [
            w("Süre farkı: t<sub>1</sub> − t<sub>2</sub> = {t1} − {t2} = {=dt/1000} ms = {dt}·10⁻⁶ s.", "Time difference: t<sub>1</sub> − t<sub>2</sub> = {t1} − {t2} = {=dt/1000} ms = {dt}·10⁻⁶ s.", "Zeitunterschied: t<sub>1</sub> − t<sub>2</sub> = {t1} − {t2} = {=dt/1000} ms = {dt}·10⁻⁶ s."),
            w("Atım bu fazladan yolu gidip döner: Δh = c·(t<sub>1</sub> − t<sub>2</sub>) / 2 = 3·10⁸ · {dt}·10⁻⁶ / 2 = {h} m.", "The pulse covers this extra distance there and back: Δh = c·(t<sub>1</sub> − t<sub>2</sub>) / 2 = 3·10⁸ · {dt}·10⁻⁶ / 2 = {h} m.", "Der Impuls legt diese Zusatzstrecke hin und zurück zurück: Δh = c·(t<sub>1</sub> − t<sub>2</sub>) / 2 = 3·10⁸ · {dt}·10⁻⁶ / 2 = {h} m."),
          ]),
        },
        { // k5: Venüs radar ölçümü — yankı süresinden uzaklık (milyon km)
          vars: { t: { values: [260, 270, 280, 290, 300] }, d: "0.15 * t" },
          where: [...ayri(["d", "2 * d", "d / 2", "10 * d", "d / 10"], 1)],
          answer: "d", unit: { tr: "milyon km", en: "million km", de: "Mio. km" }, decimals: 1,
          distractors: ["2 * d", "d / 2", "10 * d", "d / 10"],
          figure: figs[5],
          text: X((w) => w("Venüs'ün uzaklığı radar ile de ölçülür. Büyük bir radyo teleskobundan Venüs'e gönderilen radar sinyalinin yansıyıp geri dönmesi {t} s sürüyor. Venüs o anda Dünya'dan kaç milyon km uzaktadır? " + C[0],
            "The distance to Venus can also be measured by radar. A radar signal sent to Venus from a large radio telescope takes {t} s to be reflected and come back. How far is Venus from Earth at that moment, in millions of km? " + C[1],
            "Die Entfernung der Venus lässt sich auch mit Radar messen. Ein von einem großen Radioteleskop zur Venus gesendetes Radarsignal braucht {t} s, bis es reflektiert zurückkommt. Wie weit ist die Venus in diesem Moment von der Erde entfernt, in Millionen km? " + C[2])),
          steps: X((w) => [
            w("Sinyal gidip döndüğü için d = c·t / 2.", "The signal goes there and back, so d = c·t / 2.", "Das Signal läuft hin und zurück, also d = c·t / 2."),
            w("d = 3·10⁸ · {t} / 2 = {=1.5*t}·10⁸ m = {d:1}·10⁹ m = {d:1} milyon km.", "d = 3·10⁸ · {t} / 2 = {=1.5*t}·10⁸ m = {d:1}·10⁹ m = {d:1} million km.", "d = 3·10⁸ · {t} / 2 = {=1.5*t}·10⁸ m = {d:1}·10⁹ m = {d:1} Mio. km."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-dalga-mikrodalga-dugum-orta: mikrodalga fırında duran dalga — ardışık karınlar arası λ/2, c = λ·f ----------
  { // aile dalga-mikrodalga-dugum
    const { X, FC } = QB.ORTAK;
    const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const C = ["(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)", "(c = 3·10⁸ m/s)"];
    // fırın gövdesi (önden): dış kutu, kapak camı, sağda kontrol paneli
    const firin = (f, s, et) => { s.add(f.rect(14, 20, 312, 166, "obj", 8), f.rect(26, 32, 232, 142, "ghost", 4), f.rect(270, 32, 44, 142, "obj", 4), f.circle(292, 120, 9, "obj"), f.text(292, 56, et, { size: 11, halo: true })); };
    // duran dalga zarfı: karınlar x0 + i·dp (i = 0..n-1) noktalarında, genlik A, y orta
    const zarf = (f, x0, dp, n, y, A) => { const p = [], q = []; for (let x = x0 - dp / 2; x <= x0 + (n - 0.5) * dp + 0.01; x += 1) { const c = Math.cos((Math.PI * (x - x0)) / dp); p.push([x, y - A * c]); q.push([x, y + A * c]); } return f.polyline(p, "plot") + f.polyline(q, "plot"); };
    const figs = {
      1: (v, f) => { // çikolata tableti, erimiş lekeler
        const s = f.svg(340, 210), dp = 4 * v.d, x0 = 64;
        firin(f, s, f.n(2.45) + " GHz");
        s.add(f.rect(40, 122, 206, 14, "liq2", 2), f.rect(40, 122, 206, 14, "ghost", 2), zarf(f, x0, dp, 7, 82, 16));
        for (let i = 0; i < 7; i++) s.add(f.circle(x0 + i * dp, 129, 4.5, "dot"));
        s.add(f.dimH(x0 + dp, x0 + 2 * dp, 150, "d = " + f.n(v.d) + " cm", true), f.text(142, 202, FC(f, "çikolata tableti", "chocolate bar", "Schokoladentafel"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // tepside rendelenmiş peynir
        const s = f.svg(340, 210), dp = 4 * v.d, x0 = 58;
        firin(f, s, "f = ?");
        s.add(f.rect(38, 116, 210, 26, "obj", 3));
        for (let x = 44; x < 244; x += 7) for (const y of [122, 129, 136]) s.add(f.circle(x + (y % 2) * 2, y, 1.2, "thin"));
        for (let i = 0; x0 + i * dp < 246; i++) s.add(f.circle(x0 + i * dp, 129, 6, "dot"));
        s.add(f.dimH(x0, x0 + dp, 154, "d = " + f.n(v.d) + " cm", true), f.text(142, 202, FC(f, "rendelenmiş peynir", "grated cheese", "geriebener Käse"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // sıra hâlinde lokumlar; n tanesi eriyor
        const s = f.svg(340, 210), dp = 4 * v.d, x0 = 136 - ((v.n - 1) * dp) / 2;
        firin(f, s, f.n(2.45) + " GHz");
        for (let x = 36; x < 250; x += 11) { let yak = false; for (let i = 0; i < v.n; i++) if (Math.abs(x + 4 - (x0 + i * dp)) < 11) yak = true; if (!yak) s.add(f.rect(x, 120, 8, 12, "obj", 2)); }
        for (let i = 0; i < v.n; i++) s.add(f.rect(x0 + i * dp - 5, 117, 10, 15, "dot", 3));
        s.add(f.dimH(x0, x0 + (v.n - 1) * dp, 150, "D = " + f.n(v.D) + " cm", true), f.text(142, 202, FC(f, "lokumlar", "marshmallows", "Marshmallows"), { cls: "mut", size: 11 }),
          f.text(142, 96, FC(f, "eriyen: " + v.n, "melting: " + v.n, "schmelzend: " + v.n), { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // endüstriyel kurutma tüneli
        const s = f.svg(340, 200), dp = Math.min(60, 3 * v.d), x0 = 40, n = Math.floor(260 / dp) + 1;
        s.add(f.rect(14, 50, 312, 100, "obj", 4), f.rect(130, 24, 80, 26, "obj", 3), f.text(170, 37, "f = " + f.n(v.f) + " GHz", { size: 11, halo: true }),
          f.line(20, 128, 320, 128), f.line(20, 136, 320, 136));
        for (let x = 30; x < 320; x += 24) s.add(f.circle(x, 132, 3, "obj"));
        for (let x = 36; x < 300; x += 34) s.add(f.rect(x, 114, 18, 13, "liq2", 2));
        s.add(zarf(f, x0, dp, n, 82, 18), f.dimH(x0 + dp, x0 + 2 * dp, 166, "?", true),
          f.text(170, 190, FC(f, "kurutma tüneli", "drying tunnel", "Trocknungstunnel"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // üstten görünüş: fırın iç genişliği L, ıslak kâğıtta n kuru bölge
        const s = f.svg(340, 200), W = 6 * v.L, xa = 170 - W / 2, dp = W / v.n;
        s.add(f.rect(xa - 10, 30, W + 20, 120, "obj", 4), f.duvar(xa, 40, 140, -1), f.duvar(xa + W, 40, 140, 1), f.rect(xa, 84, W, 22, "liq", 2));
        for (let i = 0; i < v.n; i++) s.add(f.circle(xa + (i + 0.5) * dp, 95, 6, "obj"));
        s.add(zarf(f, xa + dp / 2, dp, v.n, 64, 14), f.dimH(xa, xa + W, 170, "L = " + f.n(v.L) + " cm", true), f.text(170, 20, "f = ?", { halo: true }),
          f.text(170, 124, FC(f, "ıslak kâğıt şerit", "wet paper strip", "nasser Papierstreifen"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-mikrodalga-dugum-orta", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-mikrodalga-dugum", outcome: "FİZ.12.3.7",
      celdiriciIsaret: true,
      unit: "GHz", decimals: 2,
      scenarios: [
        { // k1: çikolata tableti — lekeler arası uzaklık ve 2,45 GHz → ışık sürati
          vars: { d: { values: [5.8, 5.9, 6, 6.1] }, c: "2 * d * 2.45 / 10" },
          where: [...ayri(["c", "d * 2.45 / 10", "d * 2.45 / 20", "4 * d * 2.45 / 10", "d * 2.45 / 40"], 2)],
          answer: "c", unit: "×10⁸ m/s", decimals: 2,
          distractors: ["d * 2.45 / 10", "d * 2.45 / 20", "4 * d * 2.45 / 10", "d * 2.45 / 40"],
          figure: figs[1],
          text: X((w) => w("Bir öğrenci, döner tablasını çıkardığı bir mikrodalga fırına ince bir çikolata tableti koyup fırını birkaç saniye çalıştırıyor. Fırındaki duran dalganın karın noktalarında çikolata eriyor ve ardışık iki erimiş leke arasındaki uzaklık {d} cm ölçülüyor. Fırının etiketinde frekans 2,45 GHz yazdığına göre bu ölçümden ışık sürati kaç ×10⁸ m/s bulunur?",
            "A student removes the turntable from a microwave oven, puts a thin chocolate bar inside and runs the oven for a few seconds. The chocolate melts at the antinodes of the standing wave in the oven, and the distance between two neighbouring melted spots is measured as {d} cm. The label of the oven gives the frequency as 2.45 GHz. What value of the speed of light, in units of 10⁸ m/s, follows from this measurement?",
            "Eine Schülerin nimmt den Drehteller aus einem Mikrowellenherd, legt eine dünne Schokoladentafel hinein und lässt den Herd einige Sekunden laufen. An den Bäuchen der stehenden Welle schmilzt die Schokolade; der Abstand zweier benachbarter geschmolzener Stellen wird zu {d} cm gemessen. Auf dem Typenschild steht die Frequenz 2,45 GHz. Welchen Wert für die Lichtgeschwindigkeit in Einheiten von 10⁸ m/s liefert diese Messung?")),
          steps: X((w) => [
            w("Ardışık iki karın noktası arası λ/2'dir: λ = 2 · {d} cm = {=2*d} cm = {=2*d/100} m.", "Neighbouring antinodes are λ/2 apart: λ = 2 · {d} cm = {=2*d} cm = {=2*d/100} m.", "Benachbarte Bäuche haben den Abstand λ/2: λ = 2 · {d} cm = {=2*d} cm = {=2*d/100} m."),
            w("c = λ·f = {=2*d/100} · 2,45·10⁹ = {c:2}·10⁸ m/s.", "c = λ·f = {=2*d/100} · 2.45·10⁹ = {c:2}·10⁸ m/s.", "c = λ·f = {=2*d/100} · 2,45·10⁹ = {c:2}·10⁸ m/s."),
          ]),
        },
        { // k2: ters — rendelenmiş peynirde lekeler arası uzaklıktan frekans
          vars: { d: { values: [5, 6, 6.25, 7.5] }, f: "15 / d" },
          where: [...ayri(["f", "2 * f", "f / 2", "4 * f", "d / 15"], 2)],
          answer: "f", unit: "GHz", decimals: 2,
          distractors: ["2 * f", "f / 2", "4 * f", "d / 15"],
          figure: figs[2],
          text: X((w) => w("Bir mutfak deneyinde, döner tablası çıkarılmış bir mikrodalga fırına üzerine rendelenmiş peynir serpilmiş bir tepsi konuyor. Kısa süre sonra peynirin eridiği ardışık lekeler arasındaki uzaklık {d} cm ölçülüyor. Fırının ürettiği mikrodalgaların frekansı kaç GHz'dir? " + C[0],
            "In a kitchen experiment a tray sprinkled with grated cheese is put into a microwave oven whose turntable has been removed. Shortly afterwards the distance between neighbouring spots where the cheese has melted is measured as {d} cm. What is the frequency of the microwaves produced by the oven, in GHz? " + C[1],
            "Bei einem Küchenexperiment wird ein mit geriebenem Käse bestreutes Blech in einen Mikrowellenherd ohne Drehteller gestellt. Kurz darauf wird der Abstand benachbarter Stellen, an denen der Käse geschmolzen ist, zu {d} cm gemessen. Welche Frequenz in GHz haben die Mikrowellen des Herdes? " + C[2])),
          steps: X((w) => [
            w("Erimiş lekeler karın noktalarıdır; ardışık iki karın arası λ/2 ⇒ λ = 2 · {d} = {=2*d} cm.", "The melted spots are antinodes; neighbouring antinodes are λ/2 apart ⇒ λ = 2 · {d} = {=2*d} cm.", "Die geschmolzenen Stellen sind Bäuche; benachbarte Bäuche liegen λ/2 auseinander ⇒ λ = 2 · {d} = {=2*d} cm."),
            w("f = c / λ = 3·10⁸ / ({=2*d/100} m) = {f:2}·10⁹ Hz = {f:2} GHz.", "f = c / λ = 3·10⁸ / ({=2*d/100} m) = {f:2}·10⁹ Hz = {f:2} GHz.", "f = c / λ = 3·10⁸ / ({=2*d/100} m) = {f:2}·10⁹ Hz = {f:2} GHz."),
          ]),
        },
        { // k3: sıra hâlinde lokumlar — ilk ve son eriyen arası uzaklık, n eriyen → ışık sürati
          vars: { n: { values: [3, 4, 5] }, d: { values: [5.8, 5.9, 6, 6.1] }, D: "(n - 1) * d", c: "2 * d * 2.45 / 10" },
          where: [...ayri(["c", "c * (n - 1) / n", "c / 2", "c * (n - 1)", "c / 4"], 2)],
          answer: "c", unit: "×10⁸ m/s", decimals: 2,
          distractors: ["c * (n - 1) / n", "c / 2", "c * (n - 1)", "c / 4"],
          figure: figs[3],
          text: X((w) => w("Bir öğrenci, döner tablası çıkarılmış 2,45 GHz'lik bir mikrodalga fırına küçük lokumları (marshmallow) düz bir sıra hâlinde diziyor. Fırın kısa süre çalıştırılınca sıradaki {n} lokum erimeye başlıyor; ilk ve son eriyen lokum arasındaki uzaklık {D} cm'dir. Eriyen lokumların ardışık karın noktalarında olduğu kabul edilirse bu ölçümden ışık sürati kaç ×10⁸ m/s bulunur?",
            "A student places small marshmallows in a straight row in a 2.45 GHz microwave oven whose turntable has been removed. When the oven is run briefly, {n} marshmallows in the row start to melt; the distance between the first and the last melting marshmallow is {D} cm. Assuming the melting marshmallows sit at neighbouring antinodes, what value of the speed of light, in units of 10⁸ m/s, follows from this measurement?",
            "Ein Schüler legt kleine Marshmallows in einer geraden Reihe in einen 2,45-GHz-Mikrowellenherd ohne Drehteller. Läuft der Herd kurz, beginnen {n} Marshmallows der Reihe zu schmelzen; der Abstand zwischen dem ersten und dem letzten schmelzenden Marshmallow beträgt {D} cm. Wenn die schmelzenden Marshmallows an benachbarten Bäuchen liegen, welchen Wert für die Lichtgeschwindigkeit in Einheiten von 10⁸ m/s liefert die Messung?")),
          steps: X((w) => [
            w("{n} eriyen lokum arasında {=n-1} aralık vardır: λ/2 = {D} / {=n-1} = {d} cm ⇒ λ = {=2*d} cm.", "Between {n} melting marshmallows there are {=n-1} gaps: λ/2 = {D} / {=n-1} = {d} cm ⇒ λ = {=2*d} cm.", "Zwischen {n} schmelzenden Marshmallows liegen {=n-1} Abstände: λ/2 = {D} / {=n-1} = {d} cm ⇒ λ = {=2*d} cm."),
            w("c = λ·f = {=2*d/100} · 2,45·10⁹ = {c:2}·10⁸ m/s.", "c = λ·f = {=2*d/100} · 2.45·10⁹ = {c:2}·10⁸ m/s.", "c = λ·f = {=2*d/100} · 2,45·10⁹ = {c:2}·10⁸ m/s."),
          ]),
        },
        { // k4: endüstriyel kurutma tüneli — frekanstan en çok ısınan noktalar arası uzaklık
          vars: { f: { values: [0.896, 0.915, 2.45, 5.8] }, d: "15 / f" },
          where: [...ayri(["d", "2 * d", "d / 2", "15 * f", "d / 10"], 1)],
          answer: "d", unit: "cm", decimals: 1,
          distractors: ["2 * d", "d / 2", "15 * f", "d / 10"],
          figure: figs[4],
          text: X((w) => w("Bir gıda fabrikasındaki endüstriyel mikrodalga kurutma tünelinde {f} GHz frekanslı mikrodalgalar duran dalga oluşturuyor. Bant üzerindeki ürünlerin en çok ısınan ardışık iki noktası arasındaki uzaklık kaç cm'dir? " + C[0],
            "In an industrial microwave drying tunnel in a food factory, microwaves of frequency {f} GHz form a standing wave. What is the distance between two neighbouring points of strongest heating of the products on the belt, in cm? " + C[1],
            "In einem industriellen Mikrowellen-Trocknungstunnel einer Lebensmittelfabrik bilden Mikrowellen der Frequenz {f} GHz eine stehende Welle. Wie groß ist der Abstand zweier benachbarter Stellen stärkster Erwärmung der Produkte auf dem Band in cm? " + C[2])),
          steps: X((w) => [
            w("λ = c / f = 3·10⁸ / ({f}·10⁹) m = {=30/f:2} cm.", "λ = c / f = 3·10⁸ / ({f}·10⁹) m = {=30/f:2} cm.", "λ = c / f = 3·10⁸ / ({f}·10⁹) m = {=30/f:2} cm."),
            w("En çok ısınan noktalar karın noktalarıdır; ardışık iki karın arası λ/2 = {d:1} cm.", "The points of strongest heating are antinodes; neighbouring antinodes are λ/2 = {d:1} cm apart.", "Die Stellen stärkster Erwärmung sind Bäuche; benachbarte Bäuche liegen λ/2 = {d:1} cm auseinander."),
          ]),
        },
        { // k5: fırının iç genişliği ve karın sayısından frekans (duvarlar düğüm)
          vars: { j: { values: [1, 2, 3, 4, 5, 6] }, L: "pick(j, 30, 28, 32, 40, 34, 36)", n: "pick(j, 5, 5, 5, 6, 6, 6)", f: "n * 15 / L" },
          where: [...ayri(["f", "(n - 1) * 15 / L", "(n + 1) * 15 / L", "2 * f", "f / 2"], 2)],
          answer: "f", unit: "GHz", decimals: 2,
          distractors: ["(n - 1) * 15 / L", "(n + 1) * 15 / L", "2 * f", "f / 2"],
          figure: figs[5],
          text: X((w) => w("Bir mikrodalga fırının karşılıklı iki metal duvarı arasındaki iç genişlik L = {L} cm'dir. Bu doğrultuda oluşan duran dalgada metal duvarlar düğüm noktasıdır. Duvardan duvara uzanan ıslak bir kâğıt şerit üzerinde, fırın kısa süre çalıştırılınca {n} kuruyan bölge (karın noktası) gözleniyor. Mikrodalgaların frekansı kaç GHz'dir? " + C[0],
            "The inside width between two opposite metal walls of a microwave oven is L = {L} cm. In the standing wave along this direction the metal walls are nodes. On a wet paper strip stretching from wall to wall, {n} dried regions (antinodes) are seen after the oven runs briefly. What is the frequency of the microwaves, in GHz? " + C[1],
            "Die Innenbreite zwischen zwei gegenüberliegenden Metallwänden eines Mikrowellenherds beträgt L = {L} cm. In der stehenden Welle in dieser Richtung sind die Metallwände Knoten. Auf einem nassen Papierstreifen von Wand zu Wand sieht man nach kurzem Betrieb {n} getrocknete Stellen (Bäuche). Welche Frequenz in GHz haben die Mikrowellen? " + C[2])),
          steps: X((w) => [
            w("İki düğüm (duvar) arasında {n} karın varsa genişlik {n} yarım dalga boyudur: L = {n}·λ/2 ⇒ λ = 2 · {L} / {n} = {=2*L/n:2} cm.", "With {n} antinodes between two nodes (the walls) the width is {n} half-wavelengths: L = {n}·λ/2 ⇒ λ = 2 · {L} / {n} = {=2*L/n:2} cm.", "Liegen {n} Bäuche zwischen zwei Knoten (den Wänden), ist die Breite {n} halbe Wellenlängen: L = {n}·λ/2 ⇒ λ = 2 · {L} / {n} = {=2*L/n:2} cm."),
            w("f = c / λ = 3·10⁸ / ({=2*L/n/100:4} m) = {f:2}·10⁹ Hz = {f:2} GHz.", "f = c / λ = 3·10⁸ / ({=2*L/n/100:4} m) = {f:2}·10⁹ Hz = {f:2} GHz.", "f = c / λ = 3·10⁸ / ({=2*L/n/100:4} m) = {f:2}·10⁹ Hz = {f:2} GHz."),
          ]),
        },
      ],
    });
  }
})();
