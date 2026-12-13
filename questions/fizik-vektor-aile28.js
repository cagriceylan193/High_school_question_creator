// FİZİK · vektör (11. sınıf, açık uçlu) — aile-28 (#40): hareket eden gözlemciye göre yağmurun
// (karın) bağıl hızı (vektör farkı) ve iki halatla çekilen cismin bileşke kuvveti (vektör toplamı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- ortak şekil: solda yere göre düşen damlalar ve hareketli gözlemci, sağda vektör üçgeni ----------
  // o: {cisim (xc, yb) → svg parçaları, zemin, H, kar}
  const yagmurFig = (f, v, o) => {
    const H = o.H || 200, yb = H - 34, s = f.svg(340, H);
    const damla = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
      const x = 22 + i * 30 + (j % 2) * 15, y = 18 + j * 34;
      damla.push(o.kar ? f.circle(x, y + 6, 2.2, "obj") : f.line(x, y, x, y + 13, "thin"));
    }
    s.add(...damla, f.arrow(182, 16, 182, 44, "ln", 7), f.text(188, 30, "v_D", { a: "start", cls: "b", halo: true }));
    s.add(...o.cisim(o.xc || 104, yb), f.zemin(o.zemin || "plain", 8, 196, yb));
    const ox = (o.xc || 104) + (o.okDx || 44), oy = yb - (o.okY || 40);
    s.add(f.arrow(ox, oy, ox + 40, oy, "ln", 8), f.text(ox + 44, oy, "v_G", { a: "start", cls: "b", halo: true }));
    // vektör üçgeni: P'den aşağı v_D, oradan sola −v_G, P'den sol-aşağı v_DG
    const r = v.vx / v.vy, Ly = r > 1 ? 100 / r : 100, Lx = r > 1 ? 100 : 100 * r, px = 302, py = 34, qy = py + Ly, rx = px - Lx;
    const yon = Math.atan2(Ly, -Lx), al = Math.atan(r), b = al / 2, rho = Math.min(Math.max(34, 9 / Math.sin(b)), (Ly - 9) / Math.cos(b)), R0 = Math.max(5, Math.min(24, rho - 12));
    s.add(f.arrow(px, py, px, qy, "ln", 8), f.text(px + 6, (py + qy) / 2, "v_D", { a: "start", cls: "b", halo: true }),
      f.arrow(px, qy, rx, qy, "ln", 8), f.text((px + rx) / 2, qy + 14, "−v_G", { cls: "b", halo: true }),
      f.arrow(px, py, rx, qy, "ln thick", 9), f.text((px + rx) / 2 - 10, (py + qy) / 2 - 8, "v_{DG}", { a: "end", cls: "b", halo: true }),
      f.path(`M${px},${py + R0} A${R0},${R0} 0 0 1 ${(px + R0 * Math.cos(yon)).toFixed(1)},${(py + R0 * Math.sin(yon)).toFixed(1)}`, "thin"),
      f.text(px - rho * Math.sin(b), py + rho * Math.cos(b), "α", { cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "fiz11-vektor-yagmur-bagil-acik", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "vektor-yagmur-bagil-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: "sqrt(vx * vx + vy * vy)", decimals: 1,
        text: L3("Damlaların gözlemciye göre hızının (v<sub>DG</sub>) büyüklüğü kaç m/s'dir?", "What is the magnitude of the drops' velocity relative to the observer (v<sub>DG</sub>), in m/s?", "Wie groß ist der Betrag der Geschwindigkeit der Tropfen relativ zum Beobachter (v<sub>DG</sub>), in m/s?"),
        partial: [{ points: 1, text: L3("Bağıl hızı v<sub>DG</sub> = v<sub>D</sub> − v<sub>G</sub> olarak yazar ve iki bileşenin dik olduğunu belirtir.", "Writes the relative velocity as v<sub>DG</sub> = v<sub>D</sub> − v<sub>G</sub> and notes that the two components are perpendicular.", "Schreibt die Relativgeschwindigkeit als v<sub>DG</sub> = v<sub>D</sub> − v<sub>G</sub> und stellt fest, dass die beiden Komponenten senkrecht stehen.") }],
        solution: L3("v<sub>DG</sub> = v<sub>D</sub> + (−v<sub>G</sub>); bileşenler dik olduğundan |v<sub>DG</sub>| = √({vx}² + {vy}²) = {=sqrt(vx*vx+vy*vy):1} m/s.", "v<sub>DG</sub> = v<sub>D</sub> + (−v<sub>G</sub>); the components are perpendicular, so |v<sub>DG</sub>| = √({vx}² + {vy}²) = {=sqrt(vx*vx+vy*vy):1} m/s.", "v<sub>DG</sub> = v<sub>D</sub> + (−v<sub>G</sub>); die Komponenten stehen senkrecht, also |v<sub>DG</sub>| = √({vx}² + {vy}²) = {=sqrt(vx*vx+vy*vy):1} m/s.") },
      { kind: "number", points: 2, unit: "", answer: "vx / vy", decimals: 2,
        text: L3("Gözlemciye göre damlaların düşey doğrultuyla yaptığı α açısının tanjantı (tan α) kaçtır?", "What is the tangent of the angle α that the drops make with the vertical as seen by the observer (tan α)?", "Wie groß ist der Tangens des Winkels α, den die Tropfen für den Beobachter mit der Senkrechten bilden (tan α)?"),
        solution: L3("tan α = v<sub>G</sub> / v<sub>D</sub> = {vx} / {vy} = {=vx/vy:2}.", "tan α = v<sub>G</sub> / v<sub>D</sub> = {vx} / {vy} = {=vx/vy:2}.", "tan α = v<sub>G</sub> / v<sub>D</sub> = {vx} / {vy} = {=vx/vy:2}.") },
      { kind: "number", points: 2, unit: "cm", answer: "h * vx / vy", decimals: 0,
        text: L3("Bir damla gözlemciye göre {h} cm aşağı inerken gözlemciye göre yatayda kaç cm yer değiştirir?", "While a drop moves {h} cm down relative to the observer, how many cm does it move horizontally relative to the observer?", "Um wie viele cm verschiebt sich ein Tropfen relativ zum Beobachter waagerecht, während er relativ zum Beobachter {h} cm nach unten wandert?"),
        solution: L3("Düşey yol h = v<sub>D</sub>·t, yatay yol x = v<sub>G</sub>·t ⇒ x = h · v<sub>G</sub> / v<sub>D</sub> = {h} · {vx} / {vy} = {=h*vx/vy:0} cm.", "Vertical path h = v<sub>D</sub>·t, horizontal path x = v<sub>G</sub>·t ⇒ x = h · v<sub>G</sub> / v<sub>D</sub> = {h} · {vx} / {vy} = {=h*vx/vy:0} cm.", "Senkrechter Weg h = v<sub>D</sub>·t, waagerechter Weg x = v<sub>G</sub>·t ⇒ x = h · v<sub>G</sub> / v<sub>D</sub> = {h} · {vx} / {vy} = {=h*vx/vy:0} cm.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("α büyür, damlalar daha yatık görünür", "α grows; the drops look more slanted", "α wird größer; die Tropfen wirken schräger"), L3("α değişmez", "α stays the same", "α bleibt gleich"), L3("α küçülür, damlalar daha dik görünür", "α shrinks; the drops look more upright", "α wird kleiner; die Tropfen wirken steiler")),
        text: L3("Damlaların yere göre hızı aynı kalırken gözlemci daha hızlı giderse α açısı nasıl değişir?", "If the drops' velocity relative to the ground stays the same but the observer moves faster, how does the angle α change?", "Wie ändert sich der Winkel α, wenn die Tropfen relativ zum Boden gleich schnell bleiben, der Beobachter aber schneller wird?"),
        solution: L3("tan α = v<sub>G</sub> / v<sub>D</sub>; v<sub>G</sub> büyüdükçe tan α ve dolayısıyla α büyür.", "tan α = v<sub>G</sub> / v<sub>D</sub>; as v<sub>G</sub> grows, tan α and hence α grow.", "tan α = v<sub>G</sub> / v<sub>D</sub>; wächst v<sub>G</sub>, so wachsen tan α und damit α.") },
    ],
    scenarios: [
      { // k1 şemsiyeli yaya
        vars: { rot: "0", ans: "1", vy: { values: [6, 8] }, vx: { values: [1.5, 2] }, h: { values: [180, 200] } },
        figure: (v, f) => yagmurFig(f, v, { zemin: "beton", okY: 58, cisim: (xc, yb) => [f.kisi(xc, yb, 70, 1), f.path(`M${xc - 22},${yb - 78} A28,20 0 0 1 ${xc + 34},${yb - 78} Z`, "obj"), f.line(xc + 6, yb - 78, xc + 24, yb - 48)] }),
        text: X((w) => w("Rüzgârsız bir günde yağmur damlaları yere göre {vy} m/s hızla düşey olarak düşüyor (v<sub>D</sub>). Şemsiyeli bir yaya kaldırımda yere göre {vx} m/s hızla doğuya yürüyor (v<sub>G</sub>). Aşağıdaki soruları cevaplayınız; üçüncü soruda damlanın şemsiyenin ön kenarından yere kadar indiği {h} cm'lik düşey yolu kullanınız.",
          "On a windless day raindrops fall vertically at {vy} m/s relative to the ground (v<sub>D</sub>). A pedestrian with an umbrella walks east along the pavement at {vx} m/s relative to the ground (v<sub>G</sub>). Answer the questions below; for the third one, use the {h} cm vertical path of a drop from the front edge of the umbrella down to the ground.",
          "An einem windstillen Tag fallen Regentropfen relativ zum Boden senkrecht mit {vy} m/s (v<sub>D</sub>). Eine Fußgängerin mit Schirm geht auf dem Gehweg relativ zum Boden mit {vx} m/s nach Osten (v<sub>G</sub>). Beantworte die folgenden Fragen; nutze bei der dritten den senkrechten Weg von {h} cm eines Tropfens vom vorderen Schirmrand bis zum Boden.")),
      },
      { // k2 otomobilin yan camında yağmur izleri
        vars: { rot: "1", ans: "3", vy: { values: [6, 8] }, vx: { values: [9, 12] }, h: { values: [30, 40] } },
        figure: (v, f) => yagmurFig(f, v, { okY: 46, okDx: 34, cisim: (xc, yb) => [f.car(xc - 60, yb, 120)] }),
        text: X((w) => w("Rüzgârsız havada yağmur damlaları yere göre {vy} m/s hızla düşey olarak düşüyor (v<sub>D</sub>). Düz bir yolda yere göre {vx} m/s hızla giden bir otomobilin (v<sub>G</sub>) yolcusu, yan camda damlaların eğik izler bıraktığını görüyor. Aşağıdaki soruları cevaplayınız; üçüncü soruda damlanın yan camın üst kenarından alt kenarına indiği {h} cm'lik düşey yolu kullanınız.",
          "In windless weather raindrops fall vertically at {vy} m/s relative to the ground (v<sub>D</sub>). A passenger in a car moving along a straight road at {vx} m/s relative to the ground (v<sub>G</sub>) sees the drops leaving slanted streaks on the side window. Answer the questions below; for the third one, use the {h} cm vertical path of a drop from the top edge of the side window to its bottom edge.",
          "Bei Windstille fallen Regentropfen relativ zum Boden senkrecht mit {vy} m/s (v<sub>D</sub>). Eine Mitfahrerin in einem Auto, das auf gerader Straße relativ zum Boden mit {vx} m/s fährt (v<sub>G</sub>), sieht schräge Spuren der Tropfen auf dem Seitenfenster. Beantworte die folgenden Fragen; nutze bei der dritten den senkrechten Weg von {h} cm eines Tropfens von der Oberkante des Seitenfensters bis zur Unterkante.")),
      },
      { // k3 bisikletli
        vars: { rot: "2", ans: "2", vy: { values: [5, 6, 8] }, vx: { values: [4, 5] }, h: { values: [80, 90] } },
        figure: (v, f) => yagmurFig(f, v, { zemin: "beton", okY: 62, okDx: 40, cisim: (xc, yb) => [f.circle(xc - 26, yb - 14, 14, "thin"), f.circle(xc + 26, yb - 14, 14, "thin"),
          f.polyline([[xc - 26, yb - 14], [xc, yb - 14], [xc - 6, yb - 40], [xc - 26, yb - 14]]), f.polyline([[xc - 6, yb - 40], [xc + 20, yb - 40], [xc + 26, yb - 14]]), f.polyline([[xc + 20, yb - 40], [xc + 18, yb - 48], [xc + 24, yb - 48]]),
          f.line(xc - 12, yb - 42, xc - 1, yb - 42, "ln thick"), f.line(xc - 6, yb - 44, xc + 8, yb - 70), f.circle(xc + 13, yb - 80, 8, "obj"), f.polyline([[xc + 8, yb - 68], [xc + 22, yb - 48]]), f.polyline([[xc - 6, yb - 44], [xc + 8, yb - 30], [xc, yb - 14]])] }),
        text: X((w) => w("Rüzgârsız havada yağmur damlaları yere göre {vy} m/s hızla düşey olarak düşüyor (v<sub>D</sub>). Bir bisikletli bisiklet yolunda yere göre {vx} m/s hızla ilerliyor (v<sub>G</sub>). Aşağıdaki soruları cevaplayınız; üçüncü soruda damlanın gidonun hizasından yere kadar indiği {h} cm'lik düşey yolu kullanınız.",
          "In windless weather raindrops fall vertically at {vy} m/s relative to the ground (v<sub>D</sub>). A cyclist rides along a cycle lane at {vx} m/s relative to the ground (v<sub>G</sub>). Answer the questions below; for the third one, use the {h} cm vertical path of a drop from handlebar height down to the ground.",
          "Bei Windstille fallen Regentropfen relativ zum Boden senkrecht mit {vy} m/s (v<sub>D</sub>). Ein Radfahrer fährt auf dem Radweg relativ zum Boden mit {vx} m/s (v<sub>G</sub>). Beantworte die folgenden Fragen; nutze bei der dritten den senkrechten Weg von {h} cm eines Tropfens von Lenkerhöhe bis zum Boden.")),
      },
      { // k4 hızlı trenin penceresi
        vars: { rot: "0", ans: "1", vy: { values: [6, 8] }, vx: { values: [18, 20, 25] }, h: { values: [15, 20] } },
        figure: (v, f) => yagmurFig(f, v, { zemin: "ray", okY: 64, okDx: 26, cisim: (xc, yb) => [f.rect(xc - 90, yb - 52, 160, 44, "obj", 6), f.rect(xc - 78, yb - 44, 26, 16, "thin", 2), f.rect(xc - 44, yb - 44, 26, 16, "thin", 2),
          f.rect(xc - 10, yb - 44, 26, 16, "thin", 2), f.rect(xc + 24, yb - 44, 26, 16, "thin", 2), f.circle(xc - 60, yb - 4, 5), f.circle(xc + 40, yb - 4, 5)] }),
        text: X((w) => w("Rüzgârsız havada yağmur damlaları yere göre {vy} m/s hızla düşey olarak düşüyor (v<sub>D</sub>). Yere göre {vx} m/s hızla giden bir trenin (v<sub>G</sub>) penceresinde damlalar neredeyse yatay izler bırakıyor. Aşağıdaki soruları cevaplayınız; üçüncü soruda damlanın pencere camında {h} cm aşağı indiğini düşününüz.",
          "In windless weather raindrops fall vertically at {vy} m/s relative to the ground (v<sub>D</sub>). On the window of a train moving at {vx} m/s relative to the ground (v<sub>G</sub>), the drops leave almost horizontal streaks. Answer the questions below; for the third one, imagine a drop moving {h} cm down the window pane.",
          "Bei Windstille fallen Regentropfen relativ zum Boden senkrecht mit {vy} m/s (v<sub>D</sub>). Am Fenster eines Zuges, der relativ zum Boden mit {vx} m/s fährt (v<sub>G</sub>), ziehen die Tropfen fast waagerechte Spuren. Beantworte die folgenden Fragen; stelle dir bei der dritten einen Tropfen vor, der auf der Scheibe {h} cm nach unten wandert.")),
      },
      { // k5 karda koşan sporcu (kar taneleri yavaş düşer)
        vars: { rot: "1", ans: "3", vy: { values: [1, 1.2, 1.5] }, vx: { values: [2.5, 3] }, h: { values: [150, 170] } },
        figure: (v, f) => yagmurFig(f, v, { kar: true, zemin: "kar", okY: 58, cisim: (xc, yb) => [f.kisi(xc, yb, 70, 1)] }),
        text: X((w) => w("Rüzgârsız bir kış gününde kar taneleri yere göre {vy} m/s hızla düşey olarak iniyor (v<sub>D</sub>). Bir sporcu parkta yere göre {vx} m/s hızla koşuyor (v<sub>G</sub>) ve kar tanelerinin yüzüne önden geldiğini hissediyor. Aşağıdaki soruları cevaplayınız; üçüncü soruda bir kar tanesinin baş hizasından yere kadar indiği {h} cm'lik düşey yolu kullanınız.",
          "On a windless winter day snowflakes come down vertically at {vy} m/s relative to the ground (v<sub>D</sub>). An athlete jogs in a park at {vx} m/s relative to the ground (v<sub>G</sub>) and feels the flakes coming at the face from the front. Answer the questions below; for the third one, use the {h} cm vertical path of a snowflake from head height down to the ground.",
          "An einem windstillen Wintertag sinken Schneeflocken relativ zum Boden senkrecht mit {vy} m/s (v<sub>D</sub>). Eine Sportlerin läuft im Park relativ zum Boden mit {vx} m/s (v<sub>G</sub>) und spürt die Flocken von vorn ins Gesicht kommen. Beantworte die folgenden Fragen; nutze bei der dritten den senkrechten Weg von {h} cm einer Schneeflocke von Kopfhöhe bis zum Boden.")),
      },
    ],
  });

  // ---------- ortak şekil: bir noktaya bağlı iki halat, aralarında θ açısı ----------
  // o: {cisim (x, y) → svg parçaları, b1, b2 (etiket birimi), zemin}
  const ikiHalat = (f, v, o) => {
    const s = f.svg(340, o.H || 200), cx = o.cx || 96, cy = o.cy || 110, L1 = 150, L2 = 120, a1 = 28 * Math.PI / 180, a2 = -32 * Math.PI / 180;
    const p1 = [cx + L1 * Math.cos(a1), cy - L1 * Math.sin(a1)], p2 = [cx + L2 * Math.cos(a2), cy - L2 * Math.sin(a2)];
    s.add(...(o.arka ? o.arka(cx, cy) : []), ...o.cisim(cx, cy));
    s.add(f.line(cx, cy, p1[0], p1[1], "ln"), f.line(cx, cy, p2[0], p2[1], "ln"),
      f.arrow(cx + 40 * Math.cos(a1), cy - 40 * Math.sin(a1), cx + 100 * Math.cos(a1), cy - 100 * Math.sin(a1), "acc", 10), f.text(cx + 104 * Math.cos(a1) - 4, cy - 104 * Math.sin(a1) - 14, "F_1", { cls: "b", halo: true }),
      f.arrow(cx + 40 * Math.cos(a2), cy - 40 * Math.sin(a2), cx + 90 * Math.cos(a2), cy - 90 * Math.sin(a2), "acc", 10), f.text(cx + 94 * Math.cos(a2) - 2, cy - 94 * Math.sin(a2) + 16, "F_2", { cls: "b", halo: true }),
      f.path(`M${(cx + 30 * Math.cos(a1)).toFixed(1)},${(cy - 30 * Math.sin(a1)).toFixed(1)} A30,30 0 0 1 ${(cx + 30 * Math.cos(a2)).toFixed(1)},${(cy - 30 * Math.sin(a2)).toFixed(1)}`, "thin"),
      f.text(cx + 30, cy - 1, "θ", { a: "start", cls: "mut", halo: true }),
      ...(o.uc ? o.uc(p1, p2) : []));
    return s;
  };

  QB.add({
    id: "fiz11-vektor-iki-halat-bileske-acik", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "vektor-iki-halat-acik", outcome: "FİZ.9.2.4",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "sqrt(F1 * F1 + F2 * F2)", decimals: 1,
        text: L3("Halatlar arasındaki açı θ = 90° iken bileşke kuvvetin büyüklüğü kaç {if:k == 1|N|kN} olur?", "With the angle between the ropes θ = 90°, what is the magnitude of the resultant force, in {if:k == 1|N|kN}?", "Wie groß ist die resultierende Kraft bei einem Winkel θ = 90° zwischen den Seilen, in {if:k == 1|N|kN}?"),
        partial: [{ points: 1, text: L3("Dik vektörlerin bileşkesi için R² = F₁² + F₂² yazar.", "Writes R² = F₁² + F₂² for perpendicular vectors.", "Schreibt R² = F₁² + F₂² für senkrechte Vektoren.") }],
        solution: L3("R = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2):1}.", "R = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2):1}.", "R = √({F1}² + {F2}²) = {=sqrt(F1*F1+F2*F2):1}.") },
      { kind: "number", points: 3, unit: "N", answer: "sqrt(F1 * F1 + F2 * F2 + F1 * F2)", decimals: 1,
        text: L3("Açı θ = 60° yapılırsa bileşke kuvvet kaç {if:k == 1|N|kN} olur? (cos 60° = 0,5)", "If the angle is made θ = 60°, what is the resultant force, in {if:k == 1|N|kN}? (cos 60° = 0.5)", "Wie groß ist die resultierende Kraft bei θ = 60°, in {if:k == 1|N|kN}? (cos 60° = 0,5)"),
        partial: [{ points: 1, text: L3("Kosinüs bağıntısını R² = F₁² + F₂² + 2F₁F₂·cos θ biçiminde yazar.", "Writes the cosine relation as R² = F₁² + F₂² + 2F₁F₂·cos θ.", "Schreibt den Kosinussatz als R² = F₁² + F₂² + 2F₁F₂·cos θ.") }],
        solution: L3("R² = {F1}² + {F2}² + 2·{F1}·{F2}·0,5 ⇒ R = {=sqrt(F1*F1+F2*F2+F1*F2):1}.", "R² = {F1}² + {F2}² + 2·{F1}·{F2}·0.5 ⇒ R = {=sqrt(F1*F1+F2*F2+F1*F2):1}.", "R² = {F1}² + {F2}² + 2·{F1}·{F2}·0,5 ⇒ R = {=sqrt(F1*F1+F2*F2+F1*F2):1}.") },
      { kind: "number", points: 2, unit: "N", answer: "F1 - F2", decimals: 1,
        text: L3("Bu iki kuvvetin bileşkesi, açı nasıl ayarlanırsa ayarlansın en az kaç {if:k == 1|N|kN} olabilir?", "Whatever the angle, what is the smallest possible resultant of these two forces, in {if:k == 1|N|kN}?", "Wie klein kann die Resultierende dieser beiden Kräfte bei beliebigem Winkel höchstens werden, in {if:k == 1|N|kN}?"),
        solution: L3("En küçük bileşke, kuvvetler zıt yönlü (θ = 180°) iken olur: R = {F1} − {F2} = {=F1-F2:1}.", "The smallest resultant occurs when the forces are opposite (θ = 180°): R = {F1} − {F2} = {=F1-F2:1}.", "Die kleinste Resultierende ergibt sich bei entgegengesetzten Kräften (θ = 180°): R = {F1} − {F2} = {=F1-F2:1}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Azalır", "It decreases", "Sie nimmt ab"), L3("Artar", "It increases", "Sie nimmt zu"), L3("Değişmez", "It stays the same", "Sie bleibt gleich")),
        text: L3("Kuvvetlerin büyüklükleri aynı kalırken halatlar arasındaki açı 0°'tan 180°'ye doğru büyütülürse bileşke kuvvet nasıl değişir?", "If the angle between the ropes is increased from 0° towards 180° while the force magnitudes stay the same, how does the resultant change?", "Wie ändert sich die Resultierende, wenn der Winkel zwischen den Seilen von 0° in Richtung 180° wächst und die Beträge der Kräfte gleich bleiben?"),
        solution: L3("R² = F₁² + F₂² + 2F₁F₂·cos θ; θ büyüdükçe cos θ azalır, bileşke de azalır.", "R² = F₁² + F₂² + 2F₁F₂·cos θ; as θ grows, cos θ falls and so does the resultant.", "R² = F₁² + F₂² + 2F₁F₂·cos θ; mit wachsendem θ wird cos θ kleiner, also auch die Resultierende.") },
    ],
    scenarios: [
      { // k1 iki römorkör bir yük gemisini çekiyor (kN)
        vars: { rot: "1", ans: "3", k: "1000", F1: { values: [40, 50, 60] }, F2: { values: [24, 30, 35] } },
        parts: [{ unit: "kN" }, { unit: "kN" }, { unit: "kN" }, {}],
        figure: (v, f) => ikiHalat(f, v, { cx: 92, cisim: (cx, cy) => [f.poly([[cx - 84, cy - 14], [cx - 4, cy - 14], [cx + 6, cy], [cx - 4, cy + 14], [cx - 84, cy + 14]], "obj"), f.text(cx - 44, cy, f.t({ tr: "gemi", en: "ship", de: "Schiff" }), { halo: true })],
          uc: (p1, p2) => [f.rect(p1[0] - 4, p1[1] - 9, 30, 18, "obj", 6), f.rect(p2[0] - 4, p2[1] - 9, 30, 18, "obj", 6)] }),
        text: X((w) => w("Limana yanaşan bir yük gemisi, aynı noktaya bağlı iki halatla iki römorkör tarafından çekiliyor. Halatlardaki kuvvetler F₁ = {F1} kN ve F₂ = {F2} kN'dir; şekil üstten görünüştür ve halatlar arasındaki açı θ'dır. Aşağıdaki soruları cevaplayınız.",
          "A cargo ship coming into port is pulled by two tugboats with two ropes tied to the same point. The rope forces are F₁ = {F1} kN and F₂ = {F2} kN; the figure is a top view and the angle between the ropes is θ. Answer the questions below.",
          "Ein Frachtschiff, das in den Hafen einläuft, wird von zwei Schleppern mit zwei Seilen gezogen, die am selben Punkt befestigt sind. Die Seilkräfte sind F₁ = {F1} kN und F₂ = {F2} kN; die Abbildung ist eine Draufsicht, der Winkel zwischen den Seilen ist θ. Beantworte die folgenden Fragen.")),
      },
      { // k2 karda iki kişi bir kızağı çekiyor (N)
        vars: { rot: "0", ans: "1", k: "1", F1: { values: [80, 100, 120] }, F2: { values: [45, 60, 75] } },
        figure: (v, f) => ikiHalat(f, v, { cx: 92, cisim: (cx, cy) => [f.rect(cx - 72, cy - 17, 64, 34, "obj", 5), f.line(cx - 66, cy - 11, cx - 14, cy - 11, "thin"), f.line(cx - 66, cy + 11, cx - 14, cy + 11, "thin"), f.line(cx - 8, cy, cx, cy)],
          uc: (p1, p2) => [f.dot(p1[0], p1[1], 3), f.dot(p2[0], p2[1], 3)] }),
        text: X((w) => w("Karla kaplı bir bahçede iki arkadaş, kızağın önündeki aynı halkaya bağlı iki iple kızağı yatay düzlemde çekiyor. İplerdeki kuvvetler F₁ = {F1} N ve F₂ = {F2} N'dir; şekil üstten görünüştür ve ipler arasındaki açı θ'dır. Aşağıdaki soruları cevaplayınız.",
          "In a snowy garden two friends pull a sled in the horizontal plane with two cords tied to the same ring at its front. The cord forces are F₁ = {F1} N and F₂ = {F2} N; the figure is a top view and the angle between the cords is θ. Answer the questions below.",
          "In einem verschneiten Garten ziehen zwei Freunde einen Schlitten in der Waagerechten mit zwei Schnüren, die am selben Ring vorn befestigt sind. Die Schnurkräfte sind F₁ = {F1} N und F₂ = {F2} N; die Abbildung ist eine Draufsicht, der Winkel zwischen den Schnüren ist θ. Beantworte die folgenden Fragen.")),
      },
      { // k3 kanalda iki atın çektiği mavna (N)
        vars: { rot: "2", ans: "2", k: "1", F1: { values: [600, 700, 800] }, F2: { values: [350, 450, 500] } },
        figure: (v, f) => ikiHalat(f, v, { cx: 96, arka: () => [f.line(8, 26, 332, 26, "ln thick"), f.line(8, 188, 332, 188, "ln thick")], cisim: (cx, cy) => [f.rect(cx - 86, cy - 12, 84, 24, "obj", 10), f.text(cx - 44, cy, f.t({ tr: "mavna", en: "barge", de: "Lastkahn" }), { halo: true })],
          uc: (p1, p2) => [f.dot(p1[0], p1[1], 3), f.dot(p2[0], p2[1], 3)] }),
        text: X((w) => w("Eski bir kanalda yük taşıyan bir mavna, iki kıyıdaki iki at tarafından aynı noktaya bağlı iki halatla çekiliyor. Halatlardaki kuvvetler F₁ = {F1} N ve F₂ = {F2} N'dir; şekil üstten görünüştür ve halatlar arasındaki açı θ'dır. Aşağıdaki soruları cevaplayınız.",
          "On an old canal a barge carrying cargo is towed by two horses, one on each bank, with two ropes tied to the same point. The rope forces are F₁ = {F1} N and F₂ = {F2} N; the figure is a top view and the angle between the ropes is θ. Answer the questions below.",
          "Auf einem alten Kanal wird ein beladener Lastkahn von zwei Pferden an beiden Ufern mit zwei Seilen gezogen, die am selben Punkt befestigt sind. Die Seilkräfte sind F₁ = {F1} N und F₂ = {F2} N; die Abbildung ist eine Draufsicht, der Winkel zwischen den Seilen ist θ. Beantworte die folgenden Fragen.")),
      },
      { // k4 iki traktörle ağaç kütüğü sökme (kN)
        vars: { rot: "1", ans: "3", k: "1000", F1: { values: [12, 15, 18] }, F2: { values: [5, 8, 9] } },
        parts: [{ unit: "kN" }, { unit: "kN" }, { unit: "kN" }, {}],
        figure: (v, f) => ikiHalat(f, v, { cx: 96, cisim: (cx, cy) => [f.circle(cx - 12, cy, 20, "obj"), f.circle(cx - 12, cy, 12, "thin"), f.circle(cx - 12, cy, 5, "thin")],
          uc: (p1, p2) => [f.rect(p1[0] - 2, p1[1] - 12, 34, 24, "obj", 3), f.rect(p2[0] - 2, p2[1] - 12, 34, 24, "obj", 3)] }),
        text: X((w) => w("Bir tarlada eski bir ağaç kütüğü, kütüğe sarılı tek bir zincire bağlı iki halatla iki traktör tarafından çekilerek sökülmeye çalışılıyor. Halatlardaki kuvvetler F₁ = {F1} kN ve F₂ = {F2} kN'dir; şekil üstten görünüştür ve halatlar arasındaki açı θ'dır. Aşağıdaki soruları cevaplayınız.",
          "In a field, two tractors try to pull out an old tree stump with two ropes attached to a single chain wrapped around it. The rope forces are F₁ = {F1} kN and F₂ = {F2} kN; the figure is a top view and the angle between the ropes is θ. Answer the questions below.",
          "Auf einem Feld versuchen zwei Traktoren, einen alten Baumstumpf mit zwei Seilen herauszuziehen, die an einer einzigen um den Stumpf gelegten Kette befestigt sind. Die Seilkräfte sind F₁ = {F1} kN und F₂ = {F2} kN; die Abbildung ist eine Draufsicht, der Winkel zwischen den Seilen ist θ. Beantworte die folgenden Fragen.")),
      },
      { // k5 iki kızak köpeği (N)
        vars: { rot: "2", ans: "2", k: "1", F1: { values: [150, 180, 200] }, F2: { values: [90, 110, 120] } },
        figure: (v, f) => ikiHalat(f, v, { cx: 96, cisim: (cx, cy) => [f.rect(cx - 72, cy - 17, 64, 34, "obj", 5), f.line(cx - 66, cy - 11, cx - 14, cy - 11, "thin"), f.line(cx - 66, cy + 11, cx - 14, cy + 11, "thin"), f.line(cx - 8, cy, cx, cy)],
          uc: (p1, p2) => [p1, p2].flatMap((p) => [f.rect(p[0] - 2, p[1] - 6, 28, 12, "obj", 6), f.circle(p[0] + 29, p[1], 6, "obj"), f.poly([[p[0] + 30, p[1] - 5], [p[0] + 34, p[1] - 11], [p[0] + 35, p[1] - 3]], "obj")]) }),
        text: X((w) => w("Bir kızak yarışında, kızağın önündeki tek bir halkaya bağlı iki tasmayla iki köpek kızağı karda çekiyor. Tasmalardaki kuvvetler F₁ = {F1} N ve F₂ = {F2} N'dir; şekil üstten görünüştür ve tasmalar arasındaki açı θ'dır. Aşağıdaki soruları cevaplayınız.",
          "In a sled race two dogs pull a sled across the snow with two harness lines tied to a single ring at its front. The line forces are F₁ = {F1} N and F₂ = {F2} N; the figure is a top view and the angle between the lines is θ. Answer the questions below.",
          "Bei einem Schlittenrennen ziehen zwei Hunde einen Schlitten über den Schnee mit zwei Zugleinen, die an einem einzigen Ring vorn befestigt sind. Die Leinenkräfte sind F₁ = {F1} N und F₂ = {F2} N; die Abbildung ist eine Draufsicht, der Winkel zwischen den Leinen ist θ. Beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
