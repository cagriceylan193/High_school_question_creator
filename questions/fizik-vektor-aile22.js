// FİZİK · vektör (11. sınıf, Maarif 9) — aile-22 (#28): 3 orta kalıp.
//   kosinüs teoremiyle bileşke (60° / 120°), kareli zeminde üç vektörün bileşkesi, hız değişimi vektörü |Δv|
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile22.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  // açı yayı: merkez (cx, cy), yarıçap r, a0 → a1 derece (matematik yönü: saat yönünün tersi, y yukarı)
  const yay = (f, cx, cy, r, a0, a1) => {
    const p = [];
    for (let i = 0; i <= 16; i++) { const a = (a0 + (a1 - a0) * i / 16) * D2R; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
    return f.polyline(p, "thin");
  };
  const yayEt = (f, cx, cy, r, a0, a1, s) => { const a = ((a0 + a1) / 2) * D2R; return f.text(cx + r * Math.cos(a), cy - r * Math.sin(a), s, { cls: "mut", halo: true }); };

  // ---------- Aile "vektor-kosinus" (11 | vektör | orta): aralarında 60° ya da 120° olan iki vektörün bileşkesi ----------
  // ikiVek: ortak başlangıçlı iki vektör, aralarındaki açı yayı. a yatay, b θ açısıyla; uzunluklar ölçekli.
  function ikiVek(f, A, B, th, eA, eB, ust) {
    const ox = th > 90 ? 170 : 70, oy = 160, sn = Math.sin(th * D2R), cs = Math.abs(Math.cos(th * D2R));
    const k = th > 90 ? Math.min(140 / A, 140 / (B * cs), 130 / (B * sn)) : Math.min(240 / A, 240 / (B * cs), 130 / (B * sn));
    const s = f.svg(340, 190), B2 = [ox + B * k * Math.cos(th * D2R), oy - B * k * sn], A2 = ox + A * k;
    s.add(f.dot(ox, oy, 3), f.arrow(ox, oy, A2, oy, "acc", 8), f.arrow(ox, oy, B2[0], B2[1], "acc", 8), yay(f, ox, oy, 26, 0, th), yayEt(f, ox, oy, 42, 0, th, th + "°"),
      f.text((ox + A2) / 2, oy + 16, eA, { halo: true }), f.text(B2[0] + (th > 90 ? -8 : 8), B2[1] - 4, eB, { a: th > 90 ? "end" : "start", halo: true }));
    if (ust) s.add(f.text(330, 16, ust, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  const KOS60 = { a: "pick(i + 1, 3, 5, 7, 8, 5, 16)", b: "pick(i + 1, 5, 3, 8, 7, 16, 5)", r: "pick(i + 1, 7, 7, 13, 13, 19, 19)" };
  const KOS120 = { a: "pick(i + 1, 3, 8, 5, 8, 7, 15, 8, 5)", b: "pick(i + 1, 8, 3, 8, 5, 15, 8, 15, 21)", r: "pick(i + 1, 7, 7, 7, 7, 13, 13, 13, 19)" };
  const D60 = ["(a + b) * s", "sqrt(a * a + b * b) * s", "sqrt(a * a + b * b - a * b) * s", "abs(a - b) * s"];
  const D120 = ["(a + b) * s", "sqrt(a * a + b * b) * s", "sqrt(a * a + b * b + a * b) * s", "abs(a - b) * s"];
  const kosSteps = (th, u) => X((w) => [
    w("İki vektörün bileşkesi kosinüs teoremiyle bulunur: R² = A² + B² + 2·A·B·cos θ.", "The resultant of two vectors follows from the law of cosines: R² = A² + B² + 2·A·B·cos θ.", "Die Resultierende zweier Vektoren folgt aus dem Kosinussatz: R² = A² + B² + 2·A·B·cos θ."),
    th === 60
      ? w("θ = 60° → cos 60° = 1/2: R² = {=a*s}² + {=b*s}² + {=a*s}·{=b*s} = {=(r*s)^2}.", "θ = 60° → cos 60° = 1/2: R² = {=a*s}² + {=b*s}² + {=a*s}·{=b*s} = {=(r*s)^2}.", "θ = 60° → cos 60° = 1/2: R² = {=a*s}² + {=b*s}² + {=a*s}·{=b*s} = {=(r*s)^2}.")
      : w("θ = 120° → cos 120° = −1/2: R² = {=a*s}² + {=b*s}² − {=a*s}·{=b*s} = {=(r*s)^2}.", "θ = 120° → cos 120° = −1/2: R² = {=a*s}² + {=b*s}² − {=a*s}·{=b*s} = {=(r*s)^2}.", "θ = 120° → cos 120° = −1/2: R² = {=a*s}² + {=b*s}² − {=a*s}·{=b*s} = {=(r*s)^2}."),
    w("R = √{=(r*s)^2} = {=r*s} " + u + ".", "R = √{=(r*s)^2} = {=r*s} " + u + ".", "R = √{=(r*s)^2} = {=r*s} " + u + ".")]);
  QB.add({
    id: "fiz11-vektor-kosinus-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "vektor-kosinus",
    unit: "",
    scenarios: [
      { // k1 iki römorkör bir gemiyi 60° açıyla çeker
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, ...KOS60, s: { values: [2, 3, 4, 5] } },
        answer: "r * s", decimals: 1, unit: "kN",
        distractors: D60,
        figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 60, "F₁ = " + f.n(v.a * v.s) + " kN", "F₂ = " + f.n(v.b * v.s) + " kN", FC(f, "kuşbakışı", "top view", "Draufsicht")),
        text: X((w) => w("Limana yanaşan bir gemiyi iki römorkör çekiyor. Römorkörlerin halatlarla uyguladığı yatay kuvvetler F₁ = {=a*s} kN ve F₂ = {=b*s} kN, aralarındaki açı 60°'dir. Römorkörlerin gemiye uyguladığı bileşke kuvvetin büyüklüğü kaç kN'dur?",
          "Two tugboats pull a ship towards the harbour. The horizontal forces their ropes exert are F₁ = {=a*s} kN and F₂ = {=b*s} kN, with 60° between them. What is the magnitude of the resultant force of the tugs on the ship, in kN?",
          "Zwei Schlepper ziehen ein Schiff in den Hafen. Die waagerechten Seilkräfte sind F₁ = {=a*s} kN und F₂ = {=b*s} kN, der Winkel zwischen ihnen beträgt 60°. Wie groß ist die resultierende Kraft der Schlepper auf das Schiff, in kN?")),
        steps: kosSteps(60, "kN"),
      },
      { // k2 iki kişi bir sandığı 120° açıyla çeker
        vars: { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, ...KOS120, s: { values: [10, 20] } },
        answer: "r * s", decimals: 1, unit: "N",
        distractors: D120,
        figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 120, "F₁ = " + f.n(v.a * v.s) + " N", "F₂ = " + f.n(v.b * v.s) + " N", FC(f, "kuşbakışı", "top view", "Draufsicht")),
        text: X((w) => w("İki arkadaş yerdeki ağır bir sandığı iplerle yatay olarak çekiyor. Uyguladıkları kuvvetler F₁ = {=a*s} N ve F₂ = {=b*s} N, ipler arasındaki açı 120°'dir. İki kuvvetin bileşkesinin büyüklüğü kaç N'dur?",
          "Two friends pull a heavy crate on the floor horizontally with ropes. Their forces are F₁ = {=a*s} N and F₂ = {=b*s} N, and the angle between the ropes is 120°. What is the magnitude of the resultant of the two forces, in N?",
          "Zwei Freunde ziehen eine schwere Kiste mit Seilen waagerecht über den Boden. Ihre Kräfte betragen F₁ = {=a*s} N und F₂ = {=b*s} N, der Winkel zwischen den Seilen ist 120°. Wie groß ist die Resultierende der beiden Kräfte, in N?")),
        steps: kosSteps(120, "N"),
      },
      { // k3 uçağın havaya göre hızı ve rüzgâr arasında 120°: yere göre sürat
        vars: { i: { values: [0, 1, 2, 3, 4] }, a: "pick(i + 1, 8, 8, 15, 15, 21)", b: "pick(i + 1, 3, 5, 7, 8, 5)", r: "pick(i + 1, 7, 7, 13, 13, 19)", s: { values: [10, 20, 30] } },
        where: ["b * s <= 100", "a * s >= 150"],
        answer: "r * s", decimals: 1, unit: "km/h",
        distractors: D120,
        figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 120, FC(f, "uçak: ", "plane: ", "Flugzeug: ") + f.n(v.a * v.s) + " km/h", FC(f, "rüzgâr: ", "wind: ", "Wind: ") + f.n(v.b * v.s) + " km/h", FC(f, "kuşbakışı", "top view", "Draufsicht")),
        text: X((w) => w("Bir uçağın havaya göre hızı {=a*s} km/h'tir. Rüzgâr yere göre {=b*s} km/h hızla esiyor ve rüzgârın yönü ile uçağın havaya göre hızının yönü arasındaki açı 120°'dir. Uçağın yere göre süratı kaç km/h'tir?",
          "An aeroplane flies at {=a*s} km/h relative to the air. The wind blows at {=b*s} km/h relative to the ground, and the angle between the wind direction and the plane's velocity relative to the air is 120°. What is the plane's speed relative to the ground, in km/h?",
          "Ein Flugzeug fliegt mit {=a*s} km/h relativ zur Luft. Der Wind weht mit {=b*s} km/h relativ zum Boden; der Winkel zwischen Windrichtung und der Geschwindigkeit des Flugzeugs relativ zur Luft beträgt 120°. Wie groß ist die Geschwindigkeit des Flugzeugs relativ zum Boden, in km/h?")),
        steps: kosSteps(120, "km/h"),
      },
      { // k4 yürüyüşçü bir yol boyunca gider, 60° döner, ikinci yolu yürür: başlangıca uzaklık
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, ...KOS60, s: { values: [1, 2, 3] } },
        answer: "r * s", decimals: 1, unit: "km",
        distractors: D60,
        figure: (v, f) => {
          const A = v.a * v.s, B = v.b * v.s, ex = A + B * 0.5, ey = B * Math.sin(60 * D2R), k = Math.min(220 / ex, 120 / ey);
          const ox = 84, oy = 160, px = ox + A * k, qx = px + B * k * 0.5, qy = oy - B * k * Math.sin(60 * D2R), s = f.svg(340, 190);
          s.add(f.dot(ox, oy, 3), f.arrow(ox, oy, px, oy, "acc", 8), f.arrow(px, oy, qx, qy, "acc", 8), f.dashed(px, oy, Math.min(px + 60, 330), oy), yay(f, px, oy, 24, 0, 60), yayEt(f, px, oy, 40, 0, 60, "60°"),
            f.dashed(ox, oy, qx, qy), f.text(ox - 8, oy, FC(f, "başlangıç", "start", "Start"), { a: "end", cls: "mut", halo: true }), f.text((ox + px) / 2, oy + 16, f.n(A) + " km", { halo: true }),
            f.text((px + qx) / 2 - 10, (oy + qy) / 2, f.n(B) + " km", { a: "end", halo: true }), f.dot(qx, qy, 3));
          return s;
        },
        text: X((w) => w("Bir yürüyüşçü düz bir patikada {=a*s} km yürüyor, sonra yönünü sola doğru 60° değiştirip ikinci bir düz patikada {=b*s} km daha yürüyor. Yürüyüşçünün başlangıç noktasına olan uzaklığı (yer değiştirmesinin büyüklüğü) kaç km'dir?",
          "A hiker walks {=a*s} km along a straight path, then turns 60° to the left and walks another {=b*s} km along a second straight path. How far is the hiker from the starting point (magnitude of the displacement), in km?",
          "Eine Wanderin geht {=a*s} km auf einem geraden Weg, wendet sich dann um 60° nach links und geht weitere {=b*s} km auf einem zweiten geraden Weg. Wie weit ist sie vom Startpunkt entfernt (Betrag der Verschiebung), in km?")),
        steps: X((w) => [
          w("Yer değiştirmeler uç uca eklenir. 60° dönüş, iki yer değiştirme vektörünün doğrultuları arasındaki açının 60° olduğunu gösterir.", "The displacements are added tip to tail. A 60° turn means the angle between the two displacement vectors is 60°.", "Die Verschiebungen werden aneinandergehängt. Eine Drehung um 60° bedeutet: Der Winkel zwischen den beiden Verschiebungsvektoren beträgt 60°."),
          w("R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2}.", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2}.", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2}."),
          w("R = {=r*s} km. (Üçgende 60° dönüşe karşılık gelen iç açı 120°'dir; kosinüs teoremi bu açıyla da aynı sonucu verir.)", "R = {=r*s} km. (The interior angle of the triangle at the turn is 120°; the law of cosines with that angle gives the same result.)", "R = {=r*s} km. (Der Innenwinkel des Dreiecks an der Drehung beträgt 120°; der Kosinussatz mit diesem Winkel liefert dasselbe Ergebnis.)")]),
      },
      { // k5 aynı büyüklükte iki kuvvet arasında 120°: bileşke her birine eşittir
        vars: { F: { values: [10, 20, 30, 40, 50, 60] }, i: { values: [0] }, a: "1", b: "1", r: "1", s: "F" },
        answer: "F", decimals: 1, unit: "N",
        distractors: ["2 * F", "F * sqrt(3)", "F / 2", "F * sqrt(2)"],
        figure: (v, f) => { const s = ikiVek(f, v.F, v.F, 120, "F₁ = " + f.n(v.F) + " N", "F₂ = " + f.n(v.F) + " N", FC(f, "kuşbakışı", "top view", "Draufsicht")); s.add(f.circle(170, 160, 7, "obj"), f.text(152, 160, FC(f, "halka", "ring", "Ring"), { a: "end", cls: "mut", halo: true })); return s; },
        text: X((w) => w("Yatay bir masada duran halkaya iki dinamometreyle yatay kuvvet uygulanıyor. Dinamometrelerin her ikisi de {F} N gösteriyor ve aralarındaki açı 120°'dir. Halkaya etki eden bileşke kuvvetin büyüklüğü kaç N'dur?",
          "Two spring balances pull horizontally on a ring lying on a horizontal table. Both read {F} N, and the angle between them is 120°. What is the magnitude of the resultant force on the ring, in N?",
          "Zwei Federkraftmesser ziehen waagerecht an einem Ring auf einem waagerechten Tisch. Beide zeigen {F} N an, der Winkel zwischen ihnen beträgt 120°. Wie groß ist die resultierende Kraft auf den Ring, in N?")),
        steps: X((w) => [
          w("R² = F² + F² + 2·F·F·cos 120° = 2F² − F² = F².", "R² = F² + F² + 2·F·F·cos 120° = 2F² − F² = F².", "R² = F² + F² + 2·F·F·cos 120° = 2F² − F² = F²."),
          w("R = F = {F} N. Eşit büyüklükteki iki vektör arasında 120° varsa bileşke, her birine eşittir (eşkenar üçgen).", "R = F = {F} N. When two equal vectors are 120° apart, the resultant equals each of them (equilateral triangle).", "R = F = {F} N. Schließen zwei gleich große Vektoren 120° ein, ist die Resultierende genauso groß wie jeder von ihnen (gleichseitiges Dreieck).")]),
      },
    ],
  });

  // ---------- Aile "vektor-izgara-bileske" (11 | vektör | orta): kareli zeminde üç vektörün bileşkesinin büyüklüğü ----------
  // izgaraFig: vektörler [{ad, x, y (başlangıç, kare), dx, dy}] → sınırlayıcı kutu + 1 kare kenar boşluğu, kareler ölçekli
  function izgaraFig(f, vek, olcek) {
    const pts = [];
    vek.forEach((q) => { pts.push([q.x, q.y], [q.x + q.dx, q.y + q.dy]); });
    const x0 = Math.min(...pts.map((p) => p[0])) - 1, x1 = Math.max(...pts.map((p) => p[0])) + 1, y0 = Math.min(...pts.map((p) => p[1])) - 1, y1 = Math.max(...pts.map((p) => p[1])) + 1;
    const cols = x1 - x0, rows = y1 - y0, c = Math.min(22, 300 / cols, 180 / rows), W = cols * c, ox = (340 - W) / 2;
    const s = f.svg(340, rows * c + 40);
    s.add(f.vektorIzgara({ x: ox, y: 10, cols, rows, c, vektorler: vek.map((q) => [q.ad, q.x - x0, y1 - q.y, q.dx, q.dy]).map((r) => ["", ...r.slice(1)]), olcek }));
    // vektör adları: önce vektorOk'un yeri (orta nokta, solda 11 px); başka bir ada ya da başka bir vektöre çok yakınsa
    // öteki yan ve kolun 0,3/0,7 noktaları denenir, en açıkta kalan seçilir
    const seg = vek.map((q) => { const X1 = ox + (q.x - x0) * c, Y1 = 10 + (y1 - q.y) * c; return [X1, Y1, X1 + q.dx * c, Y1 - q.dy * c]; });
    const uzak = (px, py, [ax, ay, bx, by]) => { const L2 = (bx - ax) ** 2 + (by - ay) ** 2, t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / L2)); return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)); };
    const konan = [];
    seg.forEach(([ax, ay, bx, by], i) => {
      const L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L, ny = (bx - ax) / L;
      let en = null;
      for (const [t, yan] of [[0.5, 1], [0.5, -1], [0.3, 1], [0.7, 1], [0.3, -1], [0.7, -1]]) {
        const px = ax + t * (bx - ax) + 11 * yan * nx, py = ay + t * (by - ay) + 11 * yan * ny;
        const d = Math.min(99, ...seg.filter((_, j) => j !== i).map((g) => uzak(px, py, g)), ...konan.map(([qx, qy]) => Math.hypot((px - qx) / 1.6, py - qy)));
        if (!en || d > en[2] + 0.01) en = [px, py, d];
        if (d >= 12) break;
      }
      konan.push(en); s.add(f.text(en[0], en[1], vek[i].ad, { cls: "b" }));
    });
    return s;
  }
  const IZ = {
    i: { values: [0, 1, 2, 3, 4, 5, 6, 7] },
    Rx: "pick(i + 1, 3, 4, -3, 0, 5, -4, 6, -8)", Ry: "pick(i + 1, 4, -3, 4, 5, 0, -3, 8, 6)",
    ax: { values: [-3, -2, -1, 1, 2, 3, 4] }, ay: { values: [-3, -2, 0, 1, 2, 3] }, bx: { values: [-2, 0, 1, 2, 3] }, by: { values: [-3, -1, 1, 2, 3, 4] },
  };
  const izWhere = (cx, cy) => [`abs(${cx}) <= 4`, `abs(${cy}) <= 4`, `${cx} * ${cx} + ${cy} * ${cy} >= 4`, "ax * ax + ay * ay >= 4", "bx * bx + by * by >= 4", "ax * by != ay * bx", `ax * ${cy} != ay * ${cx}`, `bx * ${cy} != by * ${cx}`,
    // şekilde vektörler birbirine yakın düşmesin: her çift arasında |cos| < 0,85
    "abs(ax * bx + ay * by) < 0.85 * sqrt((ax * ax + ay * ay) * (bx * bx + by * by))",
    `abs(ax * ${cx} + ay * ${cy}) < 0.85 * sqrt((ax * ax + ay * ay) * (${cx} * ${cx} + ${cy} * ${cy}))`,
    `abs(bx * ${cx} + by * ${cy}) < 0.85 * sqrt((bx * bx + by * by) * (${cx} * ${cx} + ${cy} * ${cy}))`];
  const izSteps = (u, eks) => X((w) => [
    w("Bileşenleri kare sayarak oku ve topla" + (eks ? " (" + eks + ")" : "") + ": Rₓ = {=Rx} kare, Rᵧ = {=Ry} kare.", "Read the components by counting squares and add them" + (eks ? " (" + eks + ")" : "") + ": Rₓ = {=Rx} squares, Rᵧ = {=Ry} squares.", "Komponenten durch Kästchenzählen ablesen und addieren" + (eks ? " (" + eks + ")" : "") + ": Rₓ = {=Rx} Kästchen, Rᵧ = {=Ry} Kästchen."),
    w("|R| = √(Rₓ² + Rᵧ²) = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} kare.", "|R| = √(Rₓ² + Rᵧ²) = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} squares.", "|R| = √(Rₓ² + Rᵧ²) = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} Kästchen."),
    w("1 kare = {s} " + u + " → |R| = {=s*sqrt(Rx*Rx+Ry*Ry)} " + u + ".", "1 square = {s} " + u + " → |R| = {=s*sqrt(Rx*Rx+Ry*Ry)} " + u + ".", "1 Kästchen = {s} " + u + " → |R| = {=s*sqrt(Rx*Rx+Ry*Ry)} " + u + ".")]);
  const IZ_D = ["s * (abs(Rx) + abs(Ry))", "s * sqrt((ax + bx - cx) ^ 2 + (ay + by - cy) ^ 2)", "2 * s * sqrt(Rx * Rx + Ry * Ry)", "s * (sqrt(ax * ax + ay * ay) + sqrt(bx * bx + by * by) + sqrt(cx * cx + cy * cy))"];
  const ortak = (v, ad) => [{ ad: ad[0], x: 0, y: 0, dx: v.ax, dy: v.ay }, { ad: ad[1], x: 0, y: 0, dx: v.bx, dy: v.by }, { ad: ad[2], x: 0, y: 0, dx: v.cx, dy: v.cy }];
  const ucuca = (v, ad) => [{ ad: ad[0], x: 0, y: 0, dx: v.ax, dy: v.ay }, { ad: ad[1], x: v.ax, y: v.ay, dx: v.bx, dy: v.by }, { ad: ad[2], x: v.ax + v.bx, y: v.ay + v.by, dx: v.cx, dy: v.cy }];
  QB.add({
    id: "fiz11-vektor-izgara-bileske-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "vektor-izgara-bileske",
    unit: "",
    scenarios: [
      { // k1 bir halkaya etki eden üç kuvvet (ortak başlangıç)
        vars: { ...IZ, cx: "Rx - ax - bx", cy: "Ry - ay - by", s: { values: [2, 5, 10] } },
        where: izWhere("cx", "cy"),
        answer: "s * sqrt(Rx * Rx + Ry * Ry)", decimals: 1, unit: "N",
        distractors: IZ_D,
        figure: (v, f) => izgaraFig(f, ortak(v, ["F₁", "F₂", "F₃"]), FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " N"),
        text: X((w) => w("Yatay bir masadaki halkaya iplerle F₁, F₂ ve F₃ yatay kuvvetleri uygulanıyor. Kuvvetler kareli zeminde şekildeki gibi çizilmiştir (1 kare = {s} N). Halkaya etki eden bileşke kuvvetin büyüklüğü kaç N'dur?",
          "Horizontal forces F₁, F₂ and F₃ act on a ring on a horizontal table through strings. They are drawn on the grid as shown (1 square = {s} N). What is the magnitude of the resultant force on the ring, in N?",
          "Über Schnüre wirken die waagerechten Kräfte F₁, F₂ und F₃ auf einen Ring auf einem waagerechten Tisch. Sie sind wie abgebildet auf Karopapier gezeichnet (1 Kästchen = {s} N). Wie groß ist die resultierende Kraft auf den Ring, in N?")),
        steps: izSteps("N", ""),
      },
      { // k2 yürüyüş rotası: üç yer değiştirme uç uca
        vars: { ...IZ, cx: "Rx - ax - bx", cy: "Ry - ay - by", s: { values: [0.5, 1, 2] } },
        where: izWhere("cx", "cy"),
        answer: "s * sqrt(Rx * Rx + Ry * Ry)", decimals: 1, unit: "km",
        distractors: IZ_D,
        figure: (v, f) => izgaraFig(f, ucuca(v, ["d₁", "d₂", "d₃"]), FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " km"),
        text: X((w) => w("Bir doğa yürüyüşündeki grup, haritada şekildeki d₁, d₂ ve d₃ yer değiştirmelerini sırayla yapıyor (1 kare = {s} km). Grubun başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç km'dir?",
          "A hiking group makes the displacements d₁, d₂ and d₃ shown on the map, one after another (1 square = {s} km). What is the magnitude of the group's displacement from the starting point, in km?",
          "Eine Wandergruppe legt nacheinander die auf der Karte gezeigten Verschiebungen d₁, d₂ und d₃ zurück (1 Kästchen = {s} km). Wie groß ist der Betrag ihrer Verschiebung gegenüber dem Startpunkt, in km?")),
        steps: izSteps("km", ""),
      },
      { // k3 bir dronun üç hareketi uç uca (1 kare = 10 / 20 / 50 m)
        vars: { ...IZ, cx: "Rx - ax - bx", cy: "Ry - ay - by", s: { values: [10, 20, 50] } },
        where: izWhere("cx", "cy"),
        answer: "s * sqrt(Rx * Rx + Ry * Ry)", decimals: 1, unit: "m",
        distractors: IZ_D,
        figure: (v, f) => izgaraFig(f, ucuca(v, ["K", "L", "M"]), FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " m"),
        text: X((w) => w("Bir dron, aynı yükseklikte kalarak şekilde kuşbakışı gösterilen K, L ve M yer değiştirmelerini sırayla yapıyor (1 kare = {s} m). Dronun kalkış noktasına göre yatay yer değiştirmesinin büyüklüğü kaç m'dir?",
          "Staying at the same height, a drone makes the displacements K, L and M shown in the top view, one after another (1 square = {s} m). What is the magnitude of the drone's horizontal displacement from its take-off point, in m?",
          "Eine Drohne fliegt in gleichbleibender Höhe nacheinander die in der Draufsicht gezeigten Verschiebungen K, L und M (1 Kästchen = {s} m). Wie groß ist der Betrag ihrer waagerechten Verschiebung gegenüber dem Startpunkt, in m?")),
        steps: izSteps("m", ""),
      },
      { // k4 bir teknenin hızına katkılar (motor, akıntı, rüzgâr) ortak başlangıç
        vars: { ...IZ, cx: "Rx - ax - bx", cy: "Ry - ay - by", s: { values: [0.5, 1, 2] } },
        where: izWhere("cx", "cy"),
        answer: "s * sqrt(Rx * Rx + Ry * Ry)", decimals: 1, unit: "m/s",
        distractors: IZ_D,
        figure: (v, f) => izgaraFig(f, ortak(v, ["v₁", "v₂", "v₃"]), FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " m/s"),
        text: X((w) => w("Bir teknenin yere göre hızı üç katkının toplamıdır: motorun suya göre verdiği v₁, akıntının hızı v₂ ve rüzgârın sürüklemesinden gelen v₃. Bu hızlar kareli zeminde şekildeki gibidir (1 kare = {s} m/s). Teknenin yere göre süratı kaç m/s'dir?",
          "A boat's velocity relative to the ground is the sum of three contributions: v₁ from the engine relative to the water, the current's velocity v₂, and v₃ from wind drift. They are drawn on the grid as shown (1 square = {s} m/s). What is the boat's speed relative to the ground, in m/s?",
          "Die Geschwindigkeit eines Boots relativ zum Ufer ist die Summe dreier Beiträge: v₁ vom Motor relativ zum Wasser, die Strömungsgeschwindigkeit v₂ und v₃ durch Winddrift. Sie sind wie abgebildet auf Karopapier gezeichnet (1 Kästchen = {s} m/s). Wie groß ist der Geschwindigkeitsbetrag des Boots relativ zum Ufer, in m/s?")),
        steps: izSteps("m/s", ""),
      },
      { // k5 K + L − M: bir vektör çıkarılır
        vars: { ...IZ, cx: "ax + bx - Rx", cy: "ay + by - Ry", s: { values: [1, 2, 3] } },
        where: izWhere("cx", "cy"),
        answer: "s * sqrt(Rx * Rx + Ry * Ry)", decimals: 1, unit: "N",
        distractors: ["s * sqrt((ax + bx + cx) ^ 2 + (ay + by + cy) ^ 2)", "s * (abs(Rx) + abs(Ry))", "2 * s * sqrt(Rx * Rx + Ry * Ry)", "s * sqrt((ax - bx - cx) ^ 2 + (ay - by - cy) ^ 2)"],
        figure: (v, f) => izgaraFig(f, ortak(v, ["K", "L", "M"]), FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.n(v.s) + " N"),
        text: X((w) => w("Kareli zeminde K, L ve M kuvvet vektörleri şekildeki gibi çizilmiştir (1 kare = {s} N). K + L − M vektörünün büyüklüğü kaç N'dur?",
          "Force vectors K, L and M are drawn on the grid as shown (1 square = {s} N). What is the magnitude of the vector K + L − M, in N?",
          "Die Kraftvektoren K, L und M sind wie abgebildet auf Karopapier gezeichnet (1 Kästchen = {s} N). Wie groß ist der Betrag des Vektors K + L − M, in N?")),
        steps: X((w) => [
          w("−M, M ile aynı büyüklükte ve zıt yönlüdür; bileşenlerinin işaretleri değişir.", "−M has the same size as M but the opposite direction; its components change sign.", "−M ist so groß wie M, aber entgegengesetzt; die Vorzeichen seiner Komponenten kehren sich um."),
          w("Kareleri say: K = ({ax}; {ay}), L = ({bx}; {by}), M = ({cx}; {cy}). Rₓ = Kₓ + Lₓ − Mₓ = {Rx} kare; Rᵧ = Kᵧ + Lᵧ − Mᵧ = {Ry} kare.", "Count squares: K = ({ax}; {ay}), L = ({bx}; {by}), M = ({cx}; {cy}). Rₓ = Kₓ + Lₓ − Mₓ = {Rx} squares; Rᵧ = Kᵧ + Lᵧ − Mᵧ = {Ry} squares.", "Kästchen zählen: K = ({ax}; {ay}), L = ({bx}; {by}), M = ({cx}; {cy}). Rₓ = Kₓ + Lₓ − Mₓ = {Rx} Kästchen; Rᵧ = Kᵧ + Lᵧ − Mᵧ = {Ry} Kästchen."),
          w("|R| = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} kare = {=s*sqrt(Rx*Rx+Ry*Ry)} N.", "|R| = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} squares = {=s*sqrt(Rx*Rx+Ry*Ry)} N.", "|R| = √({=Rx*Rx} + {=Ry*Ry}) = {=sqrt(Rx*Rx+Ry*Ry)} Kästchen = {=s*sqrt(Rx*Rx+Ry*Ry)} N.")]),
      },
    ],
  });

  // ---------- Aile "vektor-hiz-degisim" (11 | vektör | orta): hız değişimi vektörünün büyüklüğü |Δv| = |v₂ − v₁| ----------
  const hdSon = X((w) => [w("Hız vektördür: Δv = v₂ − v₁ = v₂ + (−v₁). Sürat aynı kalsa bile yön değişirse hız değişir.", "Velocity is a vector: Δv = v₂ − v₁ = v₂ + (−v₁). Even if the speed stays the same, a change of direction changes the velocity.", "Die Geschwindigkeit ist ein Vektor: Δv = v₂ − v₁ = v₂ + (−v₁). Auch bei gleichem Betrag ändert eine Richtungsänderung die Geschwindigkeit.")]);
  QB.add({
    id: "fiz11-vektor-hiz-degisim-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "vektor-hiz-degisim",
    unit: "m/s",
    scenarios: [
      { // k1 araba kavşakta doğudan kuzeye döner
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, v1: "pick(i + 1, 12, 16, 15, 20, 9, 24)", v2: "pick(i + 1, 16, 12, 20, 15, 12, 18)" },
        answer: "sqrt(v1 * v1 + v2 * v2)", decimals: 1,
        distractors: ["v1 + v2", "abs(v2 - v1)", "(v1 + v2) / 2", "sqrt(v1 * v1 + v2 * v2) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.rect(150, 10, 50, 180, "liq3"), f.rect(10, 120, 320, 50, "liq3"), f.dashed(175, 12, 175, 118), f.dashed(12, 145, 148, 145),
            f.polyline([[30, 154], [150, 154], [166, 150], [176, 138], [180, 120], [180, 40]], "thin"), f.car(40, 162, 36, ""),
            f.arrow(60, 136, 120, 136, "acc", 8), f.text(90, 116, "v₁ = " + f.n(v.v1) + " m/s", { cls: "b", halo: true }),
            f.arrow(214, 90, 214, 30, "acc", 8), f.text(222, 58, "v₂ = " + f.n(v.v2) + " m/s", { a: "start", cls: "b", halo: true }),
            f.arrow(300, 190, 300, 170, "ln", 6), f.text(300, 162, FC(f, "K", "N", "N"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Doğuya doğru {v1} m/s süratle giden bir araba, kavşakta sola dönerek kuzeye doğru {v2} m/s süratle gitmeye başlıyor. Arabanın hız değişiminin büyüklüğü |Δv| kaç m/s'dir?",
          "A car travelling east at {v1} m/s turns left at a junction and continues north at {v2} m/s. What is the magnitude of the car's change in velocity |Δv|, in m/s?",
          "Ein Auto fährt mit {v1} m/s nach Osten, biegt an einer Kreuzung links ab und fährt mit {v2} m/s nach Norden weiter. Wie groß ist der Betrag der Geschwindigkeitsänderung |Δv|, in m/s?")),
        steps: X((w) => [w(hdSon.tr[0], hdSon.en[0], hdSon.de[0]),
          w("v₁ doğuya, −v₁ batıya; v₂ kuzeye. −v₁ ile v₂ birbirine diktir.", "v₁ points east, so −v₁ points west; v₂ points north. −v₁ and v₂ are perpendicular.", "v₁ zeigt nach Osten, −v₁ also nach Westen; v₂ zeigt nach Norden. −v₁ und v₂ stehen senkrecht aufeinander."),
          w("|Δv| = √({v1}² + {v2}²) = {=sqrt(v1*v1+v2*v2):1} m/s.", "|Δv| = √({v1}² + {v2}²) = {=sqrt(v1*v1+v2*v2):1} m/s.", "|Δv| = √({v1}² + {v2}²) = {=sqrt(v1*v1+v2*v2):1} m/s.")]),
      },
      { // k2 top duvara dik çarpıp geri döner
        vars: { v1: { values: [10, 12, 15, 20] }, v2: { values: [6, 8, 10, 12] } },
        where: ["v2 < v1"],
        answer: "v1 + v2", decimals: 1,
        distractors: ["v1 - v2", "sqrt(v1 * v1 + v2 * v2)", "2 * v1", "(v1 + v2) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.duvar(280, 20, 130, 1), f.circle(250, 75, 12, "obj"), f.arrow(90, 52, 220, 52, "acc", 8), f.text(155, 34, FC(f, "çarpmadan önce: ", "before: ", "vorher: ") + f.n(v.v1) + " m/s", { halo: true }),
            f.arrow(220, 100, 120, 100, "acc", 8), f.text(170, 120, FC(f, "sonra: ", "after: ", "nachher: ") + f.n(v.v2) + " m/s", { halo: true }));
          return s;
        },
        text: X((w) => w("Yatay olarak {v1} m/s süratle giden bir top, düşey bir duvara dik çarpıyor ve aynı doğrultuda {v2} m/s süratle geri dönüyor. Topun hız değişiminin büyüklüğü |Δv| kaç m/s'dir?",
          "A ball moving horizontally at {v1} m/s hits a vertical wall head-on and bounces straight back at {v2} m/s. What is the magnitude of the ball's change in velocity |Δv|, in m/s?",
          "Ein Ball fliegt waagerecht mit {v1} m/s senkrecht gegen eine Wand und prallt auf derselben Linie mit {v2} m/s zurück. Wie groß ist der Betrag der Geschwindigkeitsänderung |Δv|, in m/s?")),
        steps: X((w) => [w(hdSon.tr[0], hdSon.en[0], hdSon.de[0]),
          w("Duvara doğru yönü pozitif al: v₁ = +{v1} m/s, v₂ = −{v2} m/s.", "Take the direction towards the wall as positive: v₁ = +{v1} m/s, v₂ = −{v2} m/s.", "Die Richtung zur Wand sei positiv: v₁ = +{v1} m/s, v₂ = −{v2} m/s."),
          w("Δv = −{v2} − {v1} = −{=v1+v2} m/s → |Δv| = {=v1+v2} m/s (süratlerin farkı değil, toplamı).", "Δv = −{v2} − {v1} = −{=v1+v2} m/s → |Δv| = {=v1+v2} m/s (the sum of the speeds, not their difference).", "Δv = −{v2} − {v1} = −{=v1+v2} m/s → |Δv| = {=v1+v2} m/s (die Summe der Beträge, nicht die Differenz).")]),
      },
      { // k3 dairesel pistte sabit süratle çeyrek tur
        vars: { v: { values: [5, 6, 7, 8, 10, 12] } },
        answer: "v * sqrt(2)", decimals: 1,
        distractors: ["2 * v", "v", "v * sqrt(3)", "v / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 200), cx = 140, cy = 100, R = 70;
          s.add(f.circle(cx, cy, R, "ln"), f.dot(cx, cy + R, 3.5), f.dot(cx + R, cy, 3.5), f.text(cx - 8, cy + R + 14, "A", { cls: "b", halo: true }), f.text(cx + R + 12, cy + 14, "B", { cls: "b", halo: true }),
            f.arrow(cx, cy + R, cx + 56, cy + R, "acc", 8), f.text(cx + 32, cy + R + 14, "v", { cls: "b", halo: true }),
            f.arrow(cx + R, cy, cx + R, cy - 56, "acc", 8), f.text(cx + R + 12, cy - 30, "v", { a: "start", cls: "b", halo: true }),
            yay(f, cx, cy, R + 12, -80, -10), f.text(cx + 66, cy + 66, FC(f, "çeyrek tur", "quarter lap", "Viertelrunde"), { a: "start", cls: "mut", halo: true }),
            f.text(320, 20, "v = " + f.n(v.v) + " m/s", { a: "end", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir koşucu dairesel bir pistte sabit {v} m/s süratle koşuyor. A noktasından B noktasına kadar çeyrek tur atıyor. Koşucunun A'dan B'ye hız değişiminin büyüklüğü |Δv| kaç m/s'dir? (√2 ≈ 1,41)",
          "A runner runs around a circular track at a constant speed of {v} m/s, covering a quarter lap from point A to point B. What is the magnitude of the runner's change in velocity |Δv| from A to B, in m/s? (√2 ≈ 1.41)",
          "Eine Läuferin läuft mit konstant {v} m/s auf einer Kreisbahn eine Viertelrunde von Punkt A nach Punkt B. Wie groß ist der Betrag der Geschwindigkeitsänderung |Δv| von A nach B, in m/s? (√2 ≈ 1,41)")),
        steps: X((w) => [w(hdSon.tr[0], hdSon.en[0], hdSon.de[0]),
          w("Çeyrek turda hız vektörü 90° döner; v₂ ile −v₁ birbirine diktir ve ikisinin büyüklüğü de {v} m/s'dir.", "In a quarter lap the velocity vector turns through 90°; v₂ and −v₁ are perpendicular and both have magnitude {v} m/s.", "In einer Viertelrunde dreht sich der Geschwindigkeitsvektor um 90°; v₂ und −v₁ stehen senkrecht aufeinander und haben beide den Betrag {v} m/s."),
          w("|Δv| = √({v}² + {v}²) = {v}·√2 ≈ {=v*sqrt(2):1} m/s.", "|Δv| = √({v}² + {v}²) = {v}·√2 ≈ {=v*sqrt(2):1} m/s.", "|Δv| = √({v}² + {v}²) = {v}·√2 ≈ {=v*sqrt(2):1} m/s.")]),
      },
      { // k4 uçak sabit süratle 60° dönüş yapar
        vars: { v: { values: [120, 150, 180, 200, 240, 250] } },
        answer: "v", decimals: 1,
        distractors: ["2 * v", "v * sqrt(2)", "v * sqrt(3)", "v / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 190), px = 150, py = 150, L = 110, qx = px + L * Math.cos(60 * D2R), qy = py - L * Math.sin(60 * D2R);
          s.add(f.dashed(20, py, px, py), f.dashed(px, py, qx, qy), f.dashed(px, py, px + 80, py), yay(f, px, py, 30, 0, 60), yayEt(f, px, py, 46, 0, 60, "60°"),
            f.arrow(40, py - 16, 110, py - 16, "acc", 8), f.text(75, py - 30, "v₁ = " + f.n(v.v) + " m/s", { cls: "b", halo: true }),
            f.arrow(qx - 6, qy - 4, qx - 6 + 46 * Math.cos(60 * D2R), qy - 4 - 46 * Math.sin(60 * D2R), "acc", 8), f.text(qx + 22, qy + 6, "v₂ = " + f.n(v.v) + " m/s", { a: "start", cls: "b", halo: true }),
            f.text(320, 20, FC(f, "kuşbakışı", "top view", "Draufsicht"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Yatay düzlemde {v} m/s süratle uçan bir uçak, süratini değiştirmeden rotasını 60° çeviriyor. Uçağın hız değişiminin büyüklüğü |Δv| kaç m/s'dir?",
          "An aeroplane flying horizontally at {v} m/s changes its heading by 60° without changing its speed. What is the magnitude of its change in velocity |Δv|, in m/s?",
          "Ein Flugzeug fliegt waagerecht mit {v} m/s und ändert seinen Kurs um 60°, ohne den Geschwindigkeitsbetrag zu ändern. Wie groß ist der Betrag der Geschwindigkeitsänderung |Δv|, in m/s?")),
        steps: X((w) => [w(hdSon.tr[0], hdSon.en[0], hdSon.de[0]),
          w("v₁ ve v₂ eşit büyüklükte, aralarında 60° var. v₁, v₂ ve Δv bir eşkenar üçgen oluşturur.", "v₁ and v₂ have equal magnitude and are 60° apart, so v₁, v₂ and Δv form an equilateral triangle.", "v₁ und v₂ sind gleich groß und schließen 60° ein; v₁, v₂ und Δv bilden ein gleichseitiges Dreieck."),
          w("|Δv|² = v² + v² − 2·v·v·cos 60° = v² → |Δv| = {v} m/s.", "|Δv|² = v² + v² − 2·v·v·cos 60° = v² → |Δv| = {v} m/s.", "|Δv|² = v² + v² − 2·v·v·cos 60° = v² → |Δv| = {v} m/s.")]),
      },
      { // k5 bilardo topu banda açıyla çarpıp aynı süratle yansır
        vars: { v: { values: [2, 2.5, 3, 4, 5] }, j: { values: [1, 2] }, al: "pick(j, 37, 53)", sn: "pick(j, 0.6, 0.8)", cs: "pick(j, 0.8, 0.6)" },
        answer: "2 * v * sn", decimals: 1,
        distractors: ["2 * v", "2 * v * cs", "v", "v * sn"],
        figure: (v, f) => {
          const s = f.svg(340, 170), x0 = 170, y0 = 140, a = v.al * D2R, L = 120;
          const ax = x0 - L * Math.cos(a), ay = y0 - L * Math.sin(a), bx = x0 + L * Math.cos(a), by = ay;
          s.add(f.rect(20, y0, 300, 12, "obj", 2), f.line(ax, ay, x0, y0, "thin"), f.line(x0, y0, bx, by, "thin"),
            f.arrow(ax + 8 * Math.cos(a), ay + 8 * Math.sin(a), ax + 70 * Math.cos(a), ay + 70 * Math.sin(a), "acc", 8),
            f.arrow(x0 + 40 * Math.cos(a), y0 - 40 * Math.sin(a), x0 + 104 * Math.cos(a), y0 - 104 * Math.sin(a), "acc", 8),
            f.circle(ax, ay, 7, "obj"), f.text(ax + 38 * Math.cos(a) - 14, ay + 38 * Math.sin(a), "v₁", { a: "end", cls: "b", halo: true }),
            f.text(x0 + 76 * Math.cos(a) + 14, y0 - 76 * Math.sin(a), "v₂", { a: "start", cls: "b", halo: true }),
            yay(f, x0, y0, 28, 180 - v.al, 180), yayEt(f, x0, y0, 44, 180 - v.al, 180, v.al + "°"), yay(f, x0, y0, 28, 0, v.al), yayEt(f, x0, y0, 44, 0, v.al, v.al + "°"),
            f.text(320, 18, "v₁ = v₂ = " + f.n(v.v) + " m/s", { a: "end", cls: "b", halo: true }), f.text(40, y0 + 6, FC(f, "bant", "cushion", "Bande"), { a: "start", cls: "mut", size: 11 }));
          return s;
        },
        text: X((w) => w("Bilardo masasında {v} m/s süratle giden bir top, banda {al}° açıyla (bant ile yolu arasındaki açı) çarpıyor ve aynı süratle, banda yine {al}° açı yapacak biçimde yansıyor. Topun hız değişiminin büyüklüğü |Δv| kaç m/s'dir? (sin 37° = 0,6; sin 53° = 0,8)",
          "On a billiard table a ball moving at {v} m/s strikes the cushion at {al}° (the angle between its path and the cushion) and rebounds with the same speed, again at {al}° to the cushion. What is the magnitude of the ball's change in velocity |Δv|, in m/s? (sin 37° = 0.6; sin 53° = 0.8)",
          "Auf einem Billardtisch trifft eine Kugel mit {v} m/s unter {al}° (Winkel zwischen Bahn und Bande) auf die Bande und prallt mit gleichem Geschwindigkeitsbetrag wieder unter {al}° zur Bande ab. Wie groß ist der Betrag der Geschwindigkeitsänderung |Δv|, in m/s? (sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [w(hdSon.tr[0], hdSon.en[0], hdSon.de[0]),
          w("Banda paralel bileşen değişmez: v·cos {al}°. Banda dik bileşen yön değiştirir: v·sin {al}° = {=v*sn:2} m/s önce banda doğru, sonra banttan dışarı.", "The component parallel to the cushion does not change: v·cos {al}°. The perpendicular component reverses: v·sin {al}° = {=v*sn:2} m/s, first towards the cushion, then away from it.", "Die Komponente parallel zur Bande bleibt: v·cos {al}°. Die senkrechte Komponente kehrt sich um: v·sin {al}° = {=v*sn:2} m/s, erst zur Bande hin, dann von ihr weg."),
          w("|Δv| = 2·v·sin {al}° = 2·{v}·{sn} = {=2*v*sn:1} m/s (bant düzlemine dik yönde).", "|Δv| = 2·v·sin {al}° = 2·{v}·{sn} = {=2*v*sn:1} m/s (perpendicular to the cushion).", "|Δv| = 2·v·sin {al}° = 2·{v}·{sn} = {=2*v*sn:1} m/s (senkrecht zur Bande).")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
