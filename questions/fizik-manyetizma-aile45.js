// FİZİK · manyetizma (11. sınıf) — aile-45 (#91, K14 parti 42): orta kalıplar.
//   1) yüklü parçacığın düzgün manyetik alanda dairesel hareketi (AYT düzeyi, Maarif dışı), 2) iki paralel telde bileşke alanın sıfır olduğu nokta
//   (+ pusula / yer manyetik alanı), 3) akım makarasının ekseninde manyetik alan (B = μ₀·N·I / L; π = 3).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45.js) yeniden hesaplar.
(function () {
  "use strict";
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${x}) != round(${y})`));
  const FARKD = (k, ...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${k} * (${x})) != round(${k} * (${y}))`));
  const IKI = (e) => `abs((${e}) * 100 - round((${e}) * 100)) < 0.000001`;

  // alan simgeleri: etiket kutularına (box), yörünge yaylarına (arc) ve oklara binmeyen ızgara
  const box = (a, b, c, d) => (x, y) => x > a - 8 && x < c + 8 && y > b - 9 && y < d + 9;
  const arc = (cx, cy, r, tam) => (x, y) => (tam || y <= cy + 3) && Math.abs(Math.hypot(x - cx, y - cy) - r) < 8;
  const alanA = (f, x1, x2, y1, y2, adim, sym, ...skip) => {
    let g = "";
    for (let x = x1; x < x2; x += adim) for (let y = y1; y < y2; y += adim) if (!skip.some((p) => p(x, y))) g += f.text(x, y, sym, { cls: "mut" });
    return g;
  };

  // yarım çember yörünge: alt sınırdan (x0, yb) dikey girer, sağa (saat yönünde) döner; yarıçap r (px). yön "ust"
  const yay = (f, x0, yb, r, cls = "plot") => f.path(`M ${x0} ${yb} A ${r} ${r} 0 0 1 ${x0 + 2 * r} ${yb}`, cls);

  // ======================================================================================================
  // 1) fiz11-manyetizma-parcacik-yaricap-orta — yüklü parçacık, düzgün B içinde r = m·v / (q·B)
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-manyetizma-parcacik-yaricap-orta", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
      aile: "aile45-manyetizma-parcacik",
      celdiriciIsaret: true,
      unit: "mm", decimals: 1,
      scenarios: [
        { // k1 katot ışın tüpünde elektron: r = m·v / (e·B) (mm)
          vars: {
            v: { values: [4, 6, 8, 10] }, B: { values: [1.5, 2, 2.5, 4] },
            R: "9.1 / 1.6 * v / B",
            d1: "9.1 / 1.6 * v * B", d2: "9.1 / 1.6 * B / v", d3: "2 * 9.1 / 1.6 * v / B", d4: "9.1 / 1.6 * v / B / 10",
          },
          where: ["R >= 5", "R <= 40", "abs(R * 10 - floor(R * 10) - 0.5) > 0.02", ...FARKD(10, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 1, unit: "mm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 118;
            s.add(f.rect(24, 20, 292, yb - 20, "ghost"), alanA(f, 44, 312, 36, yb - 6, 30, "×", box(40, 90, 62, 110), arc(112, yb, 42)));
            s.add(yay(f, 70, yb, 42), f.arrow(70, 156, 70, yb + 2, "acc"), f.text(84, 146, "v", { halo: true }), f.text(60, 100, "e⁻", { halo: true, a: "end" }));
            s.add(f.text(316, yb + 16, "B = " + f.n(v.B) + " mT", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir katot ışın tüpünde hızlandırılan elektronlar, yüzeyi kâğıt düzlemine dik, büyüklüğü B = {B} mT olan düzgün manyetik alana alan çizgilerine dik olarak v = {v}·10⁶ m/s hızla giriyor. Elektronun yörüngesinin yarıçapı kaç mm'dir? (m<sub>e</sub> = 9,1·10⁻³¹ kg; e = 1,6·10⁻¹⁹ C)",
            "Electrons accelerated in a cathode-ray tube enter a uniform magnetic field of magnitude B = {B} mT, perpendicular to the page, moving perpendicular to the field lines at v = {v}·10⁶ m/s. What is the radius of the electron's path, in mm? (m<sub>e</sub> = 9.1·10⁻³¹ kg; e = 1.6·10⁻¹⁹ C)",
            "In einer Kathodenstrahlröhre beschleunigte Elektronen treten senkrecht zu den Feldlinien mit v = {v}·10⁶ m/s in ein homogenes Magnetfeld der Stärke B = {B} mT ein (senkrecht zur Zeichenebene). Wie groß ist der Radius der Elektronenbahn in mm? (m<sub>e</sub> = 9,1·10⁻³¹ kg; e = 1,6·10⁻¹⁹ C)")),
          steps: X((w) => [
            w("Manyetik kuvvet merkezcil kuvvettir: e·v·B = m·v²/r → r = m·v / (e·B).", "The magnetic force is the centripetal force: e·v·B = m·v²/r → r = m·v / (e·B).", "Die magnetische Kraft ist die Zentripetalkraft: e·v·B = m·v²/r → r = m·v / (e·B)."),
            w("r = (9,1·10⁻³¹ · {v}·10⁶) / (1,6·10⁻¹⁹ · {B}·10⁻³) = {R} mm.", "r = (9.1·10⁻³¹ · {v}·10⁶) / (1.6·10⁻¹⁹ · {B}·10⁻³) = {R} mm.", "r = (9,1·10⁻³¹ · {v}·10⁶) / (1,6·10⁻¹⁹ · {B}·10⁻³) = {R} mm."),
          ]),
        },
        { // k2 proton ışın hattı (ters): r ve B verilir → v
          vars: {
            r: { values: [3, 4, 5, 6] }, B: { values: [0.4, 0.5, 0.8, 1] },
            R: "1.6 / 1.67 * B * r",
            d1: "1.6 / 1.67 * r / B", d2: "2 * 1.6 / 1.67 * B * r", d3: "1.6 / 1.67 * B * r / 10", d4: "1.67 / 1.6 * B * r",
          },
          where: [...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "·10⁶ m/s",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 138, rp = 14 * v.r, x0 = 60;
            s.add(f.rect(24, yb - rp - 22, 292, rp + 22, "ghost"), alanA(f, 44, 312, yb - rp - 4, yb - 4, 30, "•", box(x0 + rp + 6, yb - rp / 2 - 8, x0 + rp + 72, yb - rp / 2 + 8), box(x0 - 32, yb - 28, x0 - 6, yb - 12), arc(x0 + rp, yb, rp), (x) => Math.abs(x - x0 - rp) < 8));
            s.add(yay(f, x0, yb, rp), f.dashed(x0 + rp, yb, x0 + rp, yb - rp), f.dot(x0 + rp, yb));
            s.add(f.text(x0 + rp + 6, yb - rp / 2, "r = " + f.n(v.r) + " cm", { a: "start", halo: true }), f.arrow(x0, 164, x0, yb + 2, "acc"), f.text(x0 + 12, 158, "v = ?", { halo: true, a: "start" }), f.text(x0 - 10, yb - 20, "p⁺", { halo: true, a: "end" }));
            s.add(f.text(316, yb - rp - 33, "B = " + f.n(v.B) + " T", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir parçacık hızlandırıcısında proton, kâğıt düzlemine dik, B = {B} T büyüklüğündeki düzgün manyetik alana alan çizgilerine dik olarak giriyor ve şekildeki gibi r = {r} cm yarıçaplı yarım çember çiziyor. Protonun hızı kaç·10⁶ m/s'dir? (m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C)",
            "In a particle accelerator a proton enters a uniform magnetic field of B = {B} T, perpendicular to the page, moving perpendicular to the field lines, and traces a semicircle of radius r = {r} cm as shown. What is the proton's speed, in 10⁶ m/s? (m<sub>p</sub> = 1.67·10⁻²⁷ kg; e = 1.6·10⁻¹⁹ C)",
            "In einem Teilchenbeschleuniger tritt ein Proton senkrecht zu den Feldlinien in ein homogenes Magnetfeld von B = {B} T (senkrecht zur Zeichenebene) ein und beschreibt wie gezeigt einen Halbkreis mit dem Radius r = {r} cm. Wie groß ist die Geschwindigkeit des Protons in 10⁶ m/s? (m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C)")),
          steps: X((w) => [
            w("e·v·B = m·v²/r → v = e·B·r / m.", "e·v·B = m·v²/r → v = e·B·r / m.", "e·v·B = m·v²/r → v = e·B·r / m."),
            w("v = (1,6·10⁻¹⁹ · {B} · {=r/100:2}) / (1,67·10⁻²⁷) = {R}·10⁶ m/s.", "v = (1.6·10⁻¹⁹ · {B} · {=r/100:2}) / (1.67·10⁻²⁷) = {R}·10⁶ m/s.", "v = (1,6·10⁻¹⁹ · {B} · {=r/100:2}) / (1,67·10⁻²⁷) = {R}·10⁶ m/s."),
          ]),
        },
        { // k3 hız seçici (ters): v ve B verilir → E (kV/m)
          vars: {
            vv: { values: [2, 3, 4, 5] }, B: { values: [0.1, 0.2, 0.4, 0.5] },
            R: "100 * vv * B",
            d1: "100 * vv / B", d2: "10 * vv * B", d3: "1000 * vv * B", d4: "2 * R",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "kV/m",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y1 = 30, y2 = 128;
            s.add(f.line(30, y1, 310, y1, "ln"), f.line(30, y2, 310, y2, "ln"), f.text(20, y1, "+", { a: "end", cls: "b" }), f.text(20, y2, "−", { a: "end", cls: "b" }));
            s.add(alanA(f, 60, 300, y1 + 18, y2 - 8, 30, "×", box(0, 56, 100, 72), box(14, 70, 76, 88), box(256, 30, 316, 84), box(235, 104, 302, 120)));
            s.add(f.arrow(20, 79, 70, 79, "acc"), f.text(46, 64, "v = " + f.n(v.vv) + "·10⁵ m/s", { halo: true, a: "middle" }));
            s.add(f.arrow(264, y1 + 8, 264, y1 + 48), f.text(272, y1 + 28, "E = ?", { a: "start", halo: true }), f.text(300, y2 - 16, "B = " + f.n(v.B) + " T", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir hız seçicide, aralarında düzgün elektrik alan bulunan iki paralel levhanın arasına, alana ve levhalara dik olacak biçimde B = {B} T büyüklüğünde bir manyetik alan uygulanmıştır. v = {vv}·10⁵ m/s hızla giren yüklü bir parçacığın sapmadan doğrusal gidebilmesi için elektrik alanın büyüklüğü kaç kV/m olmalıdır?",
            "In a velocity selector, a magnetic field of B = {B} T is applied between two parallel plates that carry a uniform electric field, perpendicular both to the field and to the plates. What must the electric field magnitude be, in kV/m, so that a charged particle entering at v = {vv}·10⁵ m/s moves in a straight line without deflection?",
            "In einem Geschwindigkeitsfilter wird zwischen zwei parallelen Platten mit homogenem elektrischem Feld ein Magnetfeld von B = {B} T angelegt, senkrecht zum E-Feld und zu den Platten. Wie groß muss das elektrische Feld in kV/m sein, damit ein geladenes Teilchen mit v = {vv}·10⁵ m/s ohne Ablenkung geradeaus fliegt?")),
          steps: X((w) => [
            w("Sapmadan gitmek için elektrik ve manyetik kuvvetler dengelenir: q·E = q·v·B → E = v·B.", "For undeflected motion the electric and magnetic forces balance: q·E = q·v·B → E = v·B.", "Ohne Ablenkung heben sich elektrische und magnetische Kraft auf: q·E = q·v·B → E = v·B."),
            w("E = {=vv*100000} · {B} = {=vv*100000*B} V/m = {R} kV/m.", "E = {=vv*100000} · {B} = {=vv*100000*B} V/m = {R} kV/m.", "E = {=vv*100000} · {B} = {=vv*100000*B} V/m = {R} kV/m."),
          ]),
        },
        { // k4 durum değişimi: hız kv katı, B kB katı → yeni yarıçap
          vars: {
            r: { values: [2, 3, 4, 6] }, kv: { values: [2, 3, 4] }, kB: { values: [2, 3] },
            R: "r * kv / kB",
            d1: "r * kv", d2: "r * kB / kv", d3: "r * kv * kB", d4: "r * kv * kv / kB",
          },
          where: [TAM("R"), "kv != kB", "R <= 9", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "cm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 146, k = 7, r1 = k * v.r, r2 = k * v.r * v.kv / v.kB, x0 = 50;
            s.add(f.rect(24, yb - 86, 292, 86, "ghost"), alanA(f, 40, 312, yb - 80, yb - 4, 28, "•", box(30, 16, 190, 60), arc(x0 + r1, yb, r1), arc(x0 + r2, yb, r2)));
            s.add(yay(f, x0, yb, r1), yay(f, x0, yb, r2, "ln"));
            s.add(f.arrow(x0, 168, x0, yb + 2, "acc"), f.text(x0 + 12, 160, "v", { halo: true, a: "start" }));
            s.add(f.line(34, 28, 62, 28, "plot"), f.text(68, 28, FC(f, "önce: r = ", "before: r = ", "vorher: r = ") + f.n(v.r) + " cm", { a: "start", size: 11, halo: true }));
            s.add(f.line(34, 48, 62, 48, "ln"), f.text(68, 48, FC(f, "sonra: r' = ?", "after: r' = ?", "nachher: r' = ?"), { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir proton demeti, bulut odasında düzgün bir manyetik alana dik olarak girerek r = {r} cm yarıçaplı bir yörünge çiziyor. Sonra protonların hızı {kv} katına, manyetik alanın büyüklüğü {kB} katına çıkarılıyor (alan yönü değişmiyor). Yeni yörüngenin yarıçapı kaç cm olur?",
            "A beam of protons enters a uniform magnetic field in a cloud chamber perpendicular to the field and traces a path of radius r = {r} cm. Then the protons' speed is multiplied by {kv} and the magnitude of the field by {kB} (the field direction is unchanged). What is the radius of the new path, in cm?",
            "Ein Protonenstrahl tritt in einer Nebelkammer senkrecht in ein homogenes Magnetfeld ein und beschreibt eine Bahn mit dem Radius r = {r} cm. Dann wird die Geschwindigkeit der Protonen mit {kv} und die Feldstärke mit {kB} multipliziert (die Feldrichtung bleibt). Wie groß ist der Radius der neuen Bahn in cm?")),
          steps: X((w) => [
            w("r = m·v / (q·B) olduğundan r, v ile doğru, B ile ters orantılıdır.", "Since r = m·v / (q·B), r is directly proportional to v and inversely proportional to B.", "Da r = m·v / (q·B) gilt, ist r proportional zu v und umgekehrt proportional zu B."),
            w("r' = r · {kv} / {kB} = {r} · {kv} / {kB} = {R} cm.", "r' = r · {kv} / {kB} = {r} · {kv} / {kB} = {R} cm.", "r' = r · {kv} / {kB} = {r} · {kv} / {kB} = {R} cm."),
          ]),
        },
        { // k5 siklotron periyodu: T = 2π·m / (e·B), π = 3,14
          vars: {
            B: { values: [0.5, 0.8, 1.5, 2] },
            R: "2 * 3.14 * 1.67 / 1.6 * 10 / B",
            d1: "R / 2", d2: "2 * R", d3: "2 * 3.14 * 1.67 / 1.6 * 10 * B", d4: "R / 10",
          },
          where: [...FARKD(10, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 1, unit: "ns",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170), cx = 170, cy = 84, r = 42;
            s.add(f.rect(30, 18, 280, 132, "ghost"), alanA(f, 46, 310, 32, 150, 34, "•", arc(cx, cy, r, true), box(140, 72, 200, 96), box(152, 34, 188, 50), box(214, 20, 312, 40), box(206, 108, 252, 128)));
            s.add(f.circle(cx, cy, r, "plot"), f.rect(cx - 30, cy - 12, 60, 24, "obj", 4), f.text(cx, cy, "T = ?", { cls: "b" }));
            s.add(f.arrow(cx - 8, cy - r, cx + 12, cy - r, "ln", 8), f.text(cx + r + 8, cy + r - 8, "p⁺", { halo: true, a: "start" }), f.text(300, 30, "B = " + f.n(v.B) + " T", { a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Bir siklotronda proton, B = {B} T büyüklüğündeki düzgün manyetik alana dik bir düzlemde dairesel hareket yapıyor. Protonun bir tam turu için geçen süre (periyot) kaç ns'dir? (m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C; π = 3,14)",
            "In a cyclotron a proton moves in a circle in a plane perpendicular to a uniform magnetic field of B = {B} T. How long does one complete revolution of the proton take (the period), in ns? (m<sub>p</sub> = 1.67·10⁻²⁷ kg; e = 1.6·10⁻¹⁹ C; π = 3.14)",
            "In einem Zyklotron bewegt sich ein Proton auf einer Kreisbahn in einer Ebene senkrecht zu einem homogenen Magnetfeld von B = {B} T. Wie lange dauert ein voller Umlauf des Protons (Periodendauer) in ns? (m<sub>p</sub> = 1,67·10⁻²⁷ kg; e = 1,6·10⁻¹⁹ C; π = 3,14)")),
          steps: X((w) => [
            w("T = 2π·r / v ve r = m·v / (e·B) olduğundan T = 2π·m / (e·B) (hıza ve yarıçapa bağlı değildir).", "T = 2π·r / v and r = m·v / (e·B), so T = 2π·m / (e·B) (independent of speed and radius).", "T = 2π·r / v und r = m·v / (e·B), also T = 2π·m / (e·B) (unabhängig von Geschwindigkeit und Radius)."),
            w("T = 2 · 3,14 · 1,67·10⁻²⁷ / (1,6·10⁻¹⁹ · {B}) = {R} ns.", "T = 2 · 3.14 · 1.67·10⁻²⁷ / (1.6·10⁻¹⁹ · {B}) = {R} ns.", "T = 2 · 3,14 · 1,67·10⁻²⁷ / (1,6·10⁻¹⁹ · {B}) = {R} ns."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 2) fiz11-manyetizma-sifir-alan-noktasi-orta — iki paralel uzun telin ve yer alanının bileşkesinin sıfır olduğu yer
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const PX = 3.6, X0 = 56, YT = 70;
    // iki dik tel: K (x0) ve L (x0 + d·PX); cikis: [bool, bool]; et: [ad, akım yazısı]
    const teller = (f, s, d, cikis, etK, etL, o = {}) => {
      const xK = X0, xL = X0 + d * PX;
      s.add(f.dikTel(xK, YT, cikis[0]), f.dikTel(xL, YT, cikis[1]));
      s.add(f.text(xK, YT - 26, "K", { cls: "b" }), f.text(xL, YT - 26, "L", { cls: "b" }), f.text(xK, YT + 26, etK, { size: 11 }), f.text(xL, YT + 26, etL, { size: 11 }));
      s.add(f.dimH(xK, xL, 118, "d = " + f.n(d) + " cm", true));
      return [xK, xL];
    };
    QB.add({
      id: "fiz11-manyetizma-sifir-alan-noktasi-orta", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
      aile: "aile45-manyetizma-sifir-alan",
      celdiriciIsaret: true,
      unit: "cm",
      scenarios: [
        { // k1 aynı yönlü akımlar: K'dan x = d·I_K / (I_K + I_L)
          vars: {
            IK: { values: [2, 3, 4] }, IL: { values: [1, 2, 6] }, d: { values: [20, 30, 40, 60] },
            R: "d * IK / (IK + IL)",
            d1: "d / 2", d2: "d * IL / (IK + IL)", d3: "d * IK / (IK - IL)", d4: "d * IK / IL",
          },
          where: [TAM("R"), "IK != IL", "IK - IL != 0", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.svg(340, 150); teller(f, s, v.d, [true, true], "I_K = " + f.n(v.IK) + " A", "I_L = " + f.n(v.IL) + " A"); return s; },
          text: X((w) => w("Kâğıt düzlemine dik, çok uzun K ve L telleri arasındaki uzaklık {d} cm'dir. Teller şekildeki gibi aynı yönde (kâğıttan dışarı) I<sub>K</sub> = {IK} A ve I<sub>L</sub> = {IL} A akım taşıyor. Bileşke manyetik alanın sıfır olduğu nokta, K telinden kaç cm uzaktadır?",
            "The very long wires K and L, perpendicular to the page, are {d} cm apart. As shown, they carry currents in the same direction (out of the page), I<sub>K</sub> = {IK} A and I<sub>L</sub> = {IL} A. How far from wire K is the point where the resultant magnetic field is zero, in cm?",
            "Die sehr langen Drähte K und L stehen senkrecht zur Zeichenebene und sind {d} cm voneinander entfernt. Wie gezeigt fließen in gleicher Richtung (aus der Ebene heraus) die Ströme I<sub>K</sub> = {IK} A und I<sub>L</sub> = {IL} A. Wie weit vom Draht K entfernt liegt der Punkt, an dem das resultierende Magnetfeld null ist, in cm?")),
          steps: X((w) => [
            w("Aynı yönlü akımlarda alanlar yalnız teller arasında zıt yönlüdür; sıfır noktası arada, K'dan x uzaklıktadır: I_K / x = I_L / (d − x).", "For currents in the same direction the fields oppose only between the wires; the zero lies between them at x from K: I_K / x = I_L / (d − x).", "Bei gleichgerichteten Strömen sind die Felder nur zwischen den Drähten entgegengesetzt; die Nullstelle liegt im Abstand x von K: I_K / x = I_L / (d − x)."),
            w("x = d · I_K / (I_K + I_L) = {d} · {IK} / {=IK+IL} = {R} cm.", "x = d · I_K / (I_K + I_L) = {d} · {IK} / {=IK+IL} = {R} cm.", "x = d · I_K / (I_K + I_L) = {d} · {IK} / {=IK+IL} = {R} cm."),
          ]),
        },
        { // k2 zıt yönlü akımlar: sıfır noktası küçük akımlı telin dışında, y = d·I_s / (I_b − I_s)
          vars: {
            Ib: { values: [6, 8, 9] }, Is: { values: [2, 3, 4] }, d: { values: [20, 30, 40, 60] },
            R: "d * Is / (Ib - Is)",
            d1: "d * Is / (Ib + Is)", d2: "d * Ib / (Ib - Is)", d3: "d / 2", d4: "d * Ib / (Ib + Is)",
          },
          where: [TAM("R"), "Ib > Is", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const s = f.svg(340, 150); teller(f, s, v.d, [true, false], "I_K = " + f.n(v.Ib) + " A", "I_L = " + f.n(v.Is) + " A"); return s; },
          text: X((w) => w("Kâğıt düzlemine dik, çok uzun K ve L telleri {d} cm aralıklıdır. K telinden I<sub>K</sub> = {Ib} A akım kâğıttan dışarı, L telinden I<sub>L</sub> = {Is} A akım kâğıttan içeri doğru geçiyor. K ve L'yi birleştiren doğru üzerinde bileşke manyetik alanın sıfır olduğu nokta, L telinden kaç cm uzaktadır?",
            "The very long wires K and L, perpendicular to the page, are {d} cm apart. A current I<sub>K</sub> = {Ib} A flows out of the page in K and a current I<sub>L</sub> = {Is} A flows into the page in L. On the line joining K and L, how far from wire L, in cm, is the point where the resultant magnetic field is zero?",
            "Die sehr langen Drähte K und L stehen senkrecht zur Zeichenebene, {d} cm voneinander entfernt. In K fließt I<sub>K</sub> = {Ib} A aus der Ebene heraus, in L fließt I<sub>L</sub> = {Is} A in die Ebene hinein. Wie weit vom Draht L entfernt liegt auf der Verbindungsgeraden von K und L der Punkt, an dem das resultierende Magnetfeld null ist, in cm?")),
          steps: X((w) => [
            w("Zıt yönlü akımlarda alanlar yalnız teller dışında zıt yönlüdür; küçük akımlı L'nin dışında (K'ya uzak yanda) L'den y uzaklıkta: I_K / (d + y) = I_L / y.", "For opposite currents the fields oppose only outside the wires; the zero is outside the smaller current (L), at y from L: I_K / (d + y) = I_L / y.", "Bei entgegengesetzten Strömen sind die Felder nur außerhalb der Drähte entgegengesetzt; die Nullstelle liegt außerhalb des kleineren Stroms (L) im Abstand y: I_K / (d + y) = I_L / y."),
            w("y = d · I_L / (I_K − I_L) = {d} · {Is} / {=Ib-Is} = {R} cm.", "y = d · I_L / (I_K − I_L) = {d} · {Is} / {=Ib-Is} = {R} cm.", "y = d · I_L / (I_K − I_L) = {d} · {Is} / {=Ib-Is} = {R} cm."),
          ]),
        },
        { // k3 ters: sıfır noktası bilinir → I_L
          vars: {
            IK: { values: [2, 3, 4] }, x: { values: [10, 12, 15, 20] }, d: { values: [30, 40, 60] },
            R: "IK * (d - x) / x",
            d1: "IK * x / (d - x)", d2: "IK * d / x", d3: "IK * (d + x) / x", d4: "IK",
          },
          where: [TAM("R"), "x < d / 2 + 5", "R != IK", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "A",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 160), xs = teller(f, s, v.d, [true, true], "I_K = " + f.n(v.IK) + " A", "I_L = ?");
            const xp = xs[0] + v.x * PX;
            s.add(f.dot(xp, YT, 4), f.text(xp, YT - 14, "P", { cls: "b", halo: true }), f.dimH(xs[0], xp, 24, "x = " + f.n(v.x) + " cm"));
            return s;
          },
          text: X((w) => w("Kâğıt düzlemine dik, çok uzun K ve L telleri arasındaki uzaklık {d} cm'dir. Teller şekildeki gibi aynı yönde (kâğıttan dışarı) akım taşıyor; K telinden I<sub>K</sub> = {IK} A geçiyor. Bileşke manyetik alanın sıfır olduğu P noktası, K telinden {x} cm uzaktadır. L telinden geçen akım kaç A'dir?",
            "The very long wires K and L, perpendicular to the page, are {d} cm apart. As shown, both carry current in the same direction (out of the page); K carries I<sub>K</sub> = {IK} A. The point P where the resultant magnetic field is zero is {x} cm from wire K. What current flows in wire L, in A?",
            "Die sehr langen Drähte K und L stehen senkrecht zur Zeichenebene, {d} cm voneinander entfernt. Wie gezeigt fließt in beiden Strom in gleicher Richtung (aus der Ebene heraus); in K fließt I<sub>K</sub> = {IK} A. Der Punkt P, an dem das resultierende Magnetfeld null ist, liegt {x} cm von K entfernt. Welcher Strom fließt in L, in A?")),
          steps: X((w) => [
            w("P'de iki telin alanı eşit büyüklüktedir: μ₀·I_K / (2π·x) = μ₀·I_L / (2π·(d − x)).", "At P the two wires' fields have equal magnitude: μ₀·I_K / (2π·x) = μ₀·I_L / (2π·(d − x)).", "In P sind die Beträge der beiden Drahtfelder gleich: μ₀·I_K / (2π·x) = μ₀·I_L / (2π·(d − x))."),
            w("I_L = I_K · (d − x) / x = {IK} · {=d-x} / {x} = {R} A.", "I_L = I_K · (d − x) / x = {IK} · {=d-x} / {x} = {R} A.", "I_L = I_K · (d − x) / x = {IK} · {=d-x} / {x} = {R} A."),
          ]),
        },
        { // k4 durum değişimi: eşit akımlarda orta nokta, I_L n katına çıkınca sıfır noktası d / (1 + n)
          vars: {
            I: { values: [2, 3, 4] }, n: { values: [2, 3] }, d: { values: [24, 36, 48, 60] },
            R: "d / (1 + n)",
            d1: "d / 2", d2: "d * n / (1 + n)", d3: "d / (n * (1 + n))", d4: "d * (n + 1) / (n + 2)",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 160), xs = teller(f, s, v.d, [true, true], "I_K = " + f.n(v.I) + " A", "I_L = " + f.n(v.I) + " A → " + f.n(v.n * v.I) + " A");
            s.add(f.dot((xs[0] + xs[1]) / 2, YT, 4), f.text((xs[0] + xs[1]) / 2, YT - 14, "P", { cls: "b", halo: true }), f.text((xs[0] + xs[1]) / 2, 152, FC(f, "başta B = 0", "initially B = 0", "anfangs B = 0"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Kâğıt düzlemine dik, çok uzun K ve L telleri {d} cm aralıklıdır. İkisinden de kâğıttan dışarı doğru eşit büyüklükte I = {I} A akım geçiyor; bu durumda bileşke manyetik alan, tellerin tam ortasındaki P noktasında sıfırdır. Sonra L telindeki akım {n} katına çıkarılıyor (yönü değişmiyor). Bileşke alanın sıfır olduğu yeni nokta, K telinden kaç cm uzaktadır?",
            "The very long wires K and L, perpendicular to the page, are {d} cm apart. Each carries the same current I = {I} A out of the page, so the resultant field is zero at the midpoint P between the wires. Then the current in L is multiplied by {n} (its direction is unchanged). How far from wire K, in cm, is the new point where the resultant field is zero?",
            "Die sehr langen Drähte K und L stehen senkrecht zur Zeichenebene, {d} cm voneinander entfernt. Beide führen den gleichen Strom I = {I} A aus der Ebene heraus; daher ist das resultierende Feld in der Mitte P zwischen den Drähten null. Dann wird der Strom in L mit {n} multipliziert (Richtung unverändert). Wie weit von K entfernt, in cm, liegt der neue Punkt, an dem das resultierende Feld null ist?")),
          steps: X((w) => [
            w("Yeni akımlar: I_K = {I} A, I_L = {=n*I} A. Sıfır noktası arada, K'dan x uzaklıkta: I_K / x = I_L / (d − x).", "New currents: I_K = {I} A, I_L = {=n*I} A. The zero lies between the wires at x from K: I_K / x = I_L / (d − x).", "Neue Ströme: I_K = {I} A, I_L = {=n*I} A. Die Nullstelle liegt zwischen den Drähten im Abstand x von K: I_K / x = I_L / (d − x)."),
            w("x = d · I_K / (I_K + I_L) = {d} · {I} / {=I+n*I} = {R} cm.", "x = d · I_K / (I_K + I_L) = {d} · {I} / {=I+n*I} = {R} cm.", "x = d · I_K / (I_K + I_L) = {d} · {I} / {=I+n*I} = {R} cm."),
          ]),
        },
        { // k5 pusula + yer alanı (ters): tel alanı = yer alanının yatay bileşeni → I
          vars: {
            Be: { values: [20, 30, 40, 50] }, dd: { values: [2, 4, 5, 6] },
            R: "Be * dd / 20",
            d1: "Be * dd / 200", d2: "Be * dd / 10", d3: "Be * dd * 2", d4: "Be / dd",
          },
          where: [TAM("R"), "R >= 2", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "A",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yw = 164, yp = yw - 20 * v.dd;
            s.add(f.dikTel(170, yw, true), f.text(190, yw + 2, FC(f, "tel (akım ·)", "wire (current •)", "Draht (Strom •)"), { a: "start", size: 11 }));
            s.add(f.pusula(170, yp, 15, { aci: 135 }), f.dimV(120, yp, yw, "d = " + f.n(v.dd) + " cm", true));
            s.add(f.arrow(216, 74, 216, 30), f.text(232, 34, FC(f, "kuzey", "north", "Norden"), { a: "start", size: 11, halo: true }), f.text(232, 58, FC(f, "B_{yer}", "B_{Earth}", "B_{Erde}") + " = " + f.n(v.Be) + " µT", { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Yer manyetik alanının yatay bileşeni (kuzeye doğru) {Be} µT'dir. Bir pusulanın {dd} cm altından, kâğıt düzlemine dik uzun düz bir telden akım geçirildiğinde pusula iğnesi başlangıç doğrultusundan tam 45° sapıyor. Telden geçen akım kaç A'dir? (μ₀ / 2π = 2·10⁻⁷ T·m/A)",
            "The horizontal component of the Earth's magnetic field (pointing north) is {Be} µT. When a current is passed through a long straight wire perpendicular to the page, {dd} cm below a compass, the needle deflects exactly 45° from its original direction. What current flows in the wire, in A? (μ₀ / 2π = 2·10⁻⁷ T·m/A)",
            "Die Horizontalkomponente des Erdmagnetfelds (nach Norden) beträgt {Be} µT. Wird durch einen langen geraden Draht senkrecht zur Zeichenebene, {dd} cm unter einem Kompass, ein Strom geleitet, weicht die Nadel genau 45° von ihrer Ausgangsrichtung ab. Welcher Strom fließt im Draht, in A? (μ₀ / 2π = 2·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Tel alanı yer alanına diktir; 45° sapmada B_tel = B_yer = {Be} µT.", "The wire's field is perpendicular to the Earth's; at 45° deflection B_wire = B_Earth = {Be} µT.", "Das Drahtfeld steht senkrecht zum Erdfeld; bei 45° Ausschlag gilt B_Draht = B_Erde = {Be} µT."),
            w("B = (μ₀/2π)·I / d → I = B·d / 2·10⁻⁷ = ({Be}·10⁻⁶ · {=dd/100:2}) / (2·10⁻⁷) = {R} A.", "B = (μ₀/2π)·I / d → I = B·d / 2·10⁻⁷ = ({Be}·10⁻⁶ · {=dd/100:2}) / (2·10⁻⁷) = {R} A.", "B = (μ₀/2π)·I / d → I = B·d / 2·10⁻⁷ = ({Be}·10⁻⁶ · {=dd/100:2}) / (2·10⁻⁷) = {R} A."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 3) fiz11-manyetizma-makara-alan-orta — akım makarasının ekseninde alan: B = μ₀·N·I / L (π = 3 → μ₀ = 1,2·10⁻⁶)
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const M0 = "(π = 3 alınız; μ₀ = 4π·10⁻⁷ T·m/A)", M0E = "(take π = 3; μ₀ = 4π·10⁻⁷ T·m/A)", M0D = "(π = 3 setzen; μ₀ = 4π·10⁻⁷ T·m/A)";
    QB.add({
      id: "fiz11-manyetizma-makara-alan-orta", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
      aile: "aile45-manyetizma-makara",
      celdiriciIsaret: true,
      unit: "mT", decimals: 2,
      scenarios: [
        { // k1 elektromıknatıs: B = 0,12·N·I / L(cm) mT
          vars: {
            N: { values: [400, 500, 600, 800] }, I: { values: [1, 2, 3] }, L: { values: [20, 25, 30, 40] },
            R: "0.12 * N * I / L",
            d1: "0.12 * N * I * L / 100", d2: "R / 10", d3: "R * 10", d4: "0.12 * N / L",
          },
          where: [IKI("R"), "R >= 1", "R <= 12", ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "mT",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.bobin(50, 36, 220, 56, 9, { akim: 1, uclar: 18 }), f.dimH(50, 270, 124, "L = " + f.n(v.L) + " cm", true));
            s.add(f.text(160, 18, "N = " + f.n(v.N) + FC(f, " sarım, I = ", " turns, I = ", " Windungen, I = ") + f.n(v.I) + " A", { size: 12 }), f.text(296, 64, "B = ?", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir elektromıknatısın çekirdeksiz, {N} sarımlı ve {L} cm uzunluklu makarasından {I} A akım geçiyor. Makaranın ekseninde, orta bölgedeki manyetik alanın büyüklüğü kaç mT'dir? " + M0,
            "A coreless electromagnet coil with {N} turns and a length of {L} cm carries a current of {I} A. What is the magnitude of the magnetic field in the middle region of the coil's axis, in mT? " + M0E,
            "Die kernlose Spule eines Elektromagneten mit {N} Windungen und {L} cm Länge führt einen Strom von {I} A. Wie groß ist die magnetische Flussdichte im mittleren Bereich der Spulenachse, in mT? " + M0D)),
          steps: X((w) => [
            w("Makara ekseninde B = μ₀·N·I / L; μ₀ = 4π·10⁻⁷ = 1,2·10⁻⁶ T·m/A.", "On the axis B = μ₀·N·I / L; μ₀ = 4π·10⁻⁷ = 1.2·10⁻⁶ T·m/A.", "Auf der Achse gilt B = μ₀·N·I / L; μ₀ = 4π·10⁻⁷ = 1,2·10⁻⁶ T·m/A."),
            w("B = 1,2·10⁻⁶ · {N} · {I} / {=L/100:2} = {R}·10⁻³ T = {R} mT.", "B = 1.2·10⁻⁶ · {N} · {I} / {=L/100:2} = {R}·10⁻³ T = {R} mT.", "B = 1,2·10⁻⁶ · {N} · {I} / {=L/100:2} = {R}·10⁻³ T = {R} mT."),
          ]),
        },
        { // k2 ters: B verilir → I
          vars: {
            N: { values: [400, 500, 800, 1000] }, I: { values: [2, 3, 4, 5] }, L: { values: [20, 25, 40, 50] },
            Bm: "0.12 * N * I / L", R: "I",
            d1: "2 * I", d2: "I / 2", d3: "I + 1", d4: "I * N",
          },
          where: [IKI("Bm"), "Bm >= 2", "Bm <= 30", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "A",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.bobin(30, 36, 200, 56, 9, { akim: 1, uclar: 18 }), f.dimH(30, 230, 124, "L = " + f.n(v.L) + " cm", true));
            s.add(f.text(130, 18, "N = " + f.n(v.N) + FC(f, " sarım", " turns", " Windungen") + ", I = ?", { size: 12 }), f.text(262, 64, "B = " + f.n(v.Bm) + " mT", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir valf mıknatısının {N} sarımlı, {L} cm uzunluğundaki çekirdeksiz makarasının ekseninde, orta bölgede ölçülen manyetik alanın büyüklüğü {Bm} mT'dir. Makaradan geçen akım kaç A'dir? " + M0,
            "On the axis, in the middle region, of a coreless valve-magnet coil with {N} turns and a length of {L} cm, the magnitude of the magnetic field is measured as {Bm} mT. What current flows in the coil, in A? " + M0E,
            "Auf der Achse, im mittleren Bereich, einer kernlosen Ventilmagnet-Spule mit {N} Windungen und {L} cm Länge wird eine magnetische Flussdichte von {Bm} mT gemessen. Welcher Strom fließt in der Spule, in A? " + M0D)),
          steps: X((w) => [
            w("B = μ₀·N·I / L → I = B·L / (μ₀·N).", "B = μ₀·N·I / L → I = B·L / (μ₀·N).", "B = μ₀·N·I / L → I = B·L / (μ₀·N)."),
            w("I = ({Bm}·10⁻³ · {=L/100:2}) / (1,2·10⁻⁶ · {N}) = {R} A.", "I = ({Bm}·10⁻³ · {=L/100:2}) / (1.2·10⁻⁶ · {N}) = {R} A.", "I = ({Bm}·10⁻³ · {=L/100:2}) / (1,2·10⁻⁶ · {N}) = {R} A."),
          ]),
        },
        { // k3 durum değişimi: makara gerilir (L₁ → L₂), N ve I sabit → B' = B·L₁ / L₂
          vars: {
            B1: { values: [2.4, 3.6, 4.8, 6] }, L1: { values: [20, 30, 40, 60] }, L2: { values: [30, 40, 50, 60, 80] },
            R: "B1 * L1 / L2",
            d1: "B1 * L2 / L1", d2: "B1", d3: "B1 * L1 * L1 / (L2 * L2)", d4: "B1 * (L2 - L1) / L1",
          },
          where: ["L2 > L1", IKI("R"), ...FARKD(100, "R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 2, unit: "mT",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 190), px = 2.8;
            s.add(f.bobin(30, 22, px * v.L1, 40, 8, { akim: 1, uclar: 0 }), f.dimH(30, 30 + px * v.L1, 78, "L = " + f.n(v.L1) + " cm", true), f.text(30 + px * v.L1 + 12, 42, "B = " + f.n(v.B1) + " mT", { a: "start", halo: true, size: 11 }));
            s.add(f.bobin(30, 112, px * v.L2, 40, 8, { akim: 1, uclar: 0 }), f.dimH(30, 30 + px * v.L2, 168, "L' = " + f.n(v.L2) + " cm", true), f.text(30 + px * v.L2 + 12, 132, "B' = ?", { a: "start", halo: true, size: 11 }));
            return s;
          },
          text: X((w) => w("Yayıldığında uzunluğu değiştirilebilen çekirdeksiz bir makaranın uzunluğu {L1} cm iken, eksenindeki manyetik alanın büyüklüğü {B1} mT'dir. Sarım sayısı ve akım değişmeden makara {L2} cm uzunluğa kadar geriliyor. Makaranın ekseninde, orta bölgedeki yeni manyetik alan kaç mT olur?",
            "For a coreless coil whose length can be changed by stretching, the magnetic field on its axis is {B1} mT when its length is {L1} cm. With the number of turns and the current unchanged, the coil is stretched to a length of {L2} cm. What is the new magnetic field in the middle region of the axis, in mT?",
            "Bei einer kernlosen Spule, deren Länge sich durch Dehnen ändern lässt, beträgt die magnetische Flussdichte auf der Achse {B1} mT, wenn die Länge {L1} cm ist. Bei unveränderter Windungszahl und unverändertem Strom wird die Spule auf {L2} cm gedehnt. Wie groß ist die neue Flussdichte im mittleren Bereich der Achse, in mT?")),
          steps: X((w) => [
            w("N ve I sabitken B, uzunlukla ters orantılıdır: B' / B = L / L'.", "With N and I constant, B is inversely proportional to the length: B' / B = L / L'.", "Bei konstantem N und I ist B umgekehrt proportional zur Länge: B' / B = L / L'."),
            w("B' = {B1} · {L1} / {L2} = {R} mT.", "B' = {B1} · {L1} / {L2} = {R} mT.", "B' = {B1} · {L1} / {L2} = {R} mT."),
          ]),
        },
        { // k4 iç içe iki makara, zıt yönlü akım: B₁ = B₂ → I₂ = I₁·N₁ / N₂ (aynı uzunluk)
          vars: {
            N1: { values: [600, 800, 1000, 1200] }, N2: { values: [150, 200, 300, 400] }, I1: { values: [2, 3, 4] },
            R: "I1 * N1 / N2",
            d1: "I1 * N2 / N1", d2: "I1", d3: "I1 * (N1 - N2) / N2", d4: "I1 * N1 / (N1 + N2)",
          },
          where: [TAM("R"), "R != I1", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "A",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 220);
            s.add(f.text(160, 14, FC(f, "dış: ", "outer: ", "außen: ") + "N_1 = " + f.n(v.N1) + FC(f, " sarım, I_1 = ", " turns, I_1 = ", " Wdg., I_1 = ") + f.n(v.I1) + " A", { size: 12 }), f.bobin(40, 28, 240, 60, 10, { akim: 1, uclar: 0 }));
            s.add(f.text(160, 112, FC(f, "iç: ", "inner: ", "innen: ") + "N_2 = " + f.n(v.N2) + FC(f, " sarım, I_2 = ?", " turns, I_2 = ?", " Wdg., I_2 = ?"), { size: 12 }), f.bobin(40, 128, 240, 36, 10, { akim: -1, uclar: 0 }));
            s.add(f.dimH(40, 280, 184, FC(f, "ikisinin de boyu L", "both of length L", "beide mit Länge L"), true));
            return s;
          },
          text: X((w) => w("Aynı eksenli ve aynı uzunluktaki iki makaradan biri diğerinin içine yerleştirilmiştir. Dıştaki makaranın {N1} sarımından I<sub>1</sub> = {I1} A, içteki makaranın {N2} sarımından ise ters yönde I<sub>2</sub> akımı geçiyor. Ortak eksendeki orta bölgede bileşke manyetik alan sıfır olduğuna göre I<sub>2</sub> kaç A'dir?",
            "Two coaxial coils of the same length are nested, one inside the other. The outer coil has {N1} turns and carries I<sub>1</sub> = {I1} A; the inner coil has {N2} turns and carries a current I<sub>2</sub> in the opposite direction. If the resultant magnetic field in the middle region of the common axis is zero, what is I<sub>2</sub>, in A?",
            "Zwei koaxiale Spulen gleicher Länge sind ineinander geschoben. Die äußere hat {N1} Windungen und führt I<sub>1</sub> = {I1} A; die innere hat {N2} Windungen und führt in entgegengesetzter Richtung den Strom I<sub>2</sub>. Ist die resultierende Flussdichte im mittleren Bereich der gemeinsamen Achse null, wie groß ist I<sub>2</sub> in A?")),
          steps: X((w) => [
            w("İki alan zıt yönlü ve eşit büyüklüktedir: μ₀·N₁·I₁ / L = μ₀·N₂·I₂ / L.", "The two fields are opposite and equal in magnitude: μ₀·N₁·I₁ / L = μ₀·N₂·I₂ / L.", "Die beiden Felder sind entgegengesetzt und gleich groß: μ₀·N₁·I₁ / L = μ₀·N₂·I₂ / L."),
            w("I₂ = N₁·I₁ / N₂ = {N1} · {I1} / {N2} = {R} A.", "I₂ = N₁·I₁ / N₂ = {N1} · {I1} / {N2} = {R} A.", "I₂ = N₁·I₁ / N₂ = {N1} · {I1} / {N2} = {R} A."),
          ]),
        },
        { // k5 ters: B, I, L verilir → N
          vars: {
            N: { values: [300, 400, 500, 600, 800] }, I: { values: [2, 3, 4] }, L: { values: [20, 25, 30, 40, 50] },
            Bm: "0.12 * N * I / L", R: "N",
            d1: "N / 2", d2: "2 * N", d3: "N * I", d4: "N / I",
          },
          where: [IKI("Bm"), "Bm >= 2", "Bm <= 30", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.bobin(30, 36, 200, 56, 9, { akim: 1, uclar: 18 }), f.dimH(30, 230, 124, "L = " + f.n(v.L) + " cm", true));
            s.add(f.text(130, 18, "N = ?, I = " + f.n(v.I) + " A", { size: 12 }), f.text(262, 64, "B = " + f.n(v.Bm) + " mT", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("{L} cm uzunluğundaki çekirdeksiz bir makaradan {I} A akım geçirildiğinde, makaranın ekseninde orta bölgedeki manyetik alanın büyüklüğü {Bm} mT ölçülüyor. Makara kaç sarımlıdır? " + M0,
            "When a current of {I} A flows through a coreless coil of length {L} cm, the magnetic field in the middle region of its axis is measured as {Bm} mT. How many turns does the coil have? " + M0E,
            "Fließt durch eine kernlose Spule der Länge {L} cm ein Strom von {I} A, wird im mittleren Bereich der Achse eine Flussdichte von {Bm} mT gemessen. Wie viele Windungen hat die Spule? " + M0D)),
          steps: X((w) => [
            w("B = μ₀·N·I / L → N = B·L / (μ₀·I).", "B = μ₀·N·I / L → N = B·L / (μ₀·I).", "B = μ₀·N·I / L → N = B·L / (μ₀·I)."),
            w("N = ({Bm}·10⁻³ · {=L/100:2}) / (1,2·10⁻⁶ · {I}) = {R}.", "N = ({Bm}·10⁻³ · {=L/100:2}) / (1.2·10⁻⁶ · {I}) = {R}.", "N = ({Bm}·10⁻³ · {=L/100:2}) / (1,2·10⁻⁶ · {I}) = {R}."),
          ]),
        },
      ],
    });
  }
})();
