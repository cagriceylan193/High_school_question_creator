// FİZİK · vektör (11. sınıf, Maarif 9) — #403: 10'un altındaki hücreleri tamamlama.
//   fiz11-vektor-izgara-bileske-kolay (aile "vektor-izgara-bileske"): kareli zeminde iki vektörün bileşkesi / farkı
//   fiz11-vektor-hiz-degisim-zor      (aile "vektor-hiz-degisim"): hız değişimi vektörü, sonra ortalama ivme
//   fiz11-vektor-kosinus-zor          (aile "vektor-kosinus"): 60°/120° kosinüs bileşkesi, sonra ikinci adım (ivme, süre, denge)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const D2R = Math.PI / 180;
  const r1 = (e) => `abs((${e}) * 10 - round((${e}) * 10)) < 0.000001`;
  const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };
  const yay = (f, cx, cy, r, a0, a1) => { const p = []; for (let i = 0; i <= 16; i++) { const a = (a0 + (a1 - a0) * i / 16) * D2R; p.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); } return f.polyline(p, "thin"); };
  const yayEt = (f, cx, cy, r, a0, a1, s) => { const a = ((a0 + a1) / 2) * D2R; return f.text(cx + r * Math.cos(a), cy - r * Math.sin(a), s, { cls: "mut", halo: true }); };

  // ---------- fiz11-vektor-izgara-bileske-kolay ----------
  {
    // iki vektör: a = (ax, ay), b = (bx, by); bileşke tam sayı uzunluklu
    const V = { i: { min: 1, max: 5 }, ax: "pick(i, 1, 4, 5, -1, 5)", ay: "pick(i, 3, 1, 2, 4, -1)", bx: "pick(i, 2, 0, 1, 4, 3)", by: "pick(i, 1, 2, 6, 0, 7)",
      Rx: "ax + bx", Ry: "ay + by", R: "sqrt(Rx * Rx + Ry * Ry)" };
    const DIST = ["s * (abs(Rx) + abs(Ry))", "s * (sqrt(ax * ax + ay * ay) + sqrt(bx * bx + by * by))", "s * sqrt((ax - bx) * (ax - bx) + (ay - by) * (ay - by))", "s * max(abs(Rx), abs(Ry))"];
    // kareli zemin; uc: true → b, a'nın ucundan başlar; fark: true → a ve b aynı noktadan (K, L)
    const izg = (f, v, o) => {
      const pts = o.uc ? [[0, 0], [v.ax, v.ay], [v.ax + v.bx, v.ay + v.by]] : [[0, 0], [v.ax, v.ay], [v.bx, v.by]];
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), c = 18;
      const i0 = 1 - Math.min(...xs), j0 = 1 + Math.max(...ys), cols = Math.max(...xs) - Math.min(...xs) + 2, rows = Math.max(...ys) - Math.min(...ys) + 2;
      const x = Math.round(170 - cols * c / 2), s = f.svg(340, rows * c + 52);
      const b0 = o.uc ? [i0 + v.ax, j0 - v.ay] : [i0, j0];
      s.add(f.vektorIzgara({ x, y: 10, cols, rows, c, vektorler: [[o.ad[0], i0, j0, v.ax, v.ay], [o.ad[1], b0[0], b0[1], v.bx, v.by]], olcek: o.olcek }));
      if (o.bas) s.add(f.text(x + i0 * c - 6, 10 + j0 * c + 14, o.bas, { a: "end", cls: "mut", size: 11, halo: true }));
      if (o.ust) s.add(f.text(x, rows * c + 44, o.ust, { a: "start", cls: "mut", size: 11, halo: true }));
      return s;
    };
    const ad = (f, t, e, d) => FC(f, t, e, d);

    QB.add({
      id: "fiz11-vektor-izgara-bileske-kolay", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-izgara-bileske", unit: "", decimals: 1,
      scenarios: [
        { // k1 halkaya aynı noktadan iki ip: kuvvetlerin bileşkesi
          unit: "N", vars: { ...V, s: { values: [2, 5, 10] } },
          where: dist(["s * R", ...DIST]).concat(["abs(R - round(R)) < 0.000001"]),
          answer: "s * R", distractors: DIST,
          figure: (v, f) => izg(f, v, { ad: ["F₁", "F₂"], olcek: "1 " + ad(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " N", bas: ad(f, "halka", "ring", "Ring") }),
          text: X((w) => w("Yatay bir masadaki halkaya iki iple F₁ ve F₂ yatay kuvvetleri uygulanıyor. Kuvvetler şekildeki kareli zeminde çizilmiştir (1 kare = {s} N). Halkaya etki eden bileşke kuvvetin büyüklüğü kaç N'dur?",
            "Two strings apply the horizontal forces F₁ and F₂ to a ring on a horizontal table. The forces are drawn on the grid in the figure (1 square = {s} N). What is the magnitude of the resultant force on the ring, in N?",
            "Zwei Fäden üben die waagerechten Kräfte F₁ und F₂ auf einen Ring auf einem waagerechten Tisch aus. Die Kräfte sind im Kästchenraster gezeichnet (1 Kästchen = {s} N). Wie groß ist die resultierende Kraft auf den Ring, in N?")),
          steps: X((w) => [
            w("Bileşenleri kareden okuyup toplayalım: R<sub>x</sub> = {ax} + {bx} = {Rx} kare, R<sub>y</sub> = {ay} + {by} = {Ry} kare.", "Read the components from the grid and add them: R<sub>x</sub> = {ax} + {bx} = {Rx} squares, R<sub>y</sub> = {ay} + {by} = {Ry} squares.", "Komponenten ablesen und addieren: R<sub>x</sub> = {ax} + {bx} = {Rx} Kästchen, R<sub>y</sub> = {ay} + {by} = {Ry} Kästchen."),
            w("R = √({Rx}² + {Ry}²) = {=R:0} kare = {=R:0} · {s} = {=s*R:1} N.", "R = √({Rx}² + {Ry}²) = {=R:0} squares = {=R:0} · {s} = {=s*R:1} N.", "R = √({Rx}² + {Ry}²) = {=R:0} Kästchen = {=R:0} · {s} = {=s*R:1} N.")]),
        },
        { // k2 doğa yürüyüşü: iki yer değiştirme uç uca
          unit: "km", vars: { ...V, s: { values: [1, 2, 3] } },
          where: dist(["s * R", ...DIST]).concat(["abs(R - round(R)) < 0.000001"]),
          answer: "s * R", distractors: DIST,
          figure: (v, f) => izg(f, v, { uc: true, ad: ["d₁", "d₂"], olcek: "1 " + ad(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " km", bas: ad(f, "kamp", "camp", "Lager"), ust: ad(f, "harita, kuzey yukarı", "map, north up", "Karte, Norden oben") }),
          text: X((w) => w("Bir doğa yürüyüşündeki grup kamptan çıkıp haritada gösterilen d₁ ve d₂ yer değiştirmelerini sırayla yapıyor (1 kare = {s} km). Grubun kampa olan uzaklığı (toplam yer değiştirmenin büyüklüğü) kaç km'dir?",
            "A hiking group leaves the camp and makes the displacements d₁ and d₂ shown on the map, one after the other (1 square = {s} km). How far is the group from the camp (magnitude of the total displacement), in km?",
            "Eine Wandergruppe verlässt das Lager und legt nacheinander die auf der Karte gezeigten Verschiebungen d₁ und d₂ zurück (1 Kästchen = {s} km). Wie weit ist die Gruppe vom Lager entfernt (Betrag der Gesamtverschiebung), in km?")),
          steps: X((w) => [
            w("Uç uca eklenen yer değiştirmelerin bileşenleri toplanır: Δx = {ax} + {bx} = {Rx} kare, Δy = {ay} + {by} = {Ry} kare.", "For displacements added tip to tail, add the components: Δx = {ax} + {bx} = {Rx} squares, Δy = {ay} + {by} = {Ry} squares.", "Bei aneinandergehängten Verschiebungen addiert man die Komponenten: Δx = {ax} + {bx} = {Rx}, Δy = {ay} + {by} = {Ry} Kästchen."),
            w("|d| = √({Rx}² + {Ry}²) = {=R:0} kare = {=s*R:1} km (yürünen yol değil, yer değiştirme).", "|d| = √({Rx}² + {Ry}²) = {=R:0} squares = {=s*R:1} km (the displacement, not the distance walked).", "|d| = √({Rx}² + {Ry}²) = {=R:0} Kästchen = {=s*R:1} km (Verschiebung, nicht der Weg).")]),
        },
        { // k3 yüzücü: suya göre hız + akıntı hızı (aynı başlangıç noktası)
          unit: "m/s", vars: { ...V, s: { values: [0.1, 0.2, 0.5] } },
          where: dist(["s * R", ...DIST]).concat(["abs(R - round(R)) < 0.000001"]),
          answer: "s * R", distractors: DIST,
          figure: (v, f) => izg(f, v, { ad: ["v₁", "v₂"], olcek: "1 " + ad(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " m/s", ust: ad(f, "v₁: yüzücünün suya göre hızı, v₂: akıntı", "v₁: swimmer relative to water, v₂: current", "v₁: Schwimmer relativ zum Wasser, v₂: Strömung") }),
          text: X((w) => w("Bir gölette yüzen bir çocuğun suya göre hızı v₁, rüzgârın oluşturduğu akıntının yere göre hızı v₂'dir; iki hız şekildeki kareli zeminde çizilmiştir (1 kare = {s} m/s). Çocuğun yere göre süratı kaç m/s'dir?",
            "A child swims in a pond with velocity v₁ relative to the water; the wind-driven current has velocity v₂ relative to the ground. Both are drawn on the grid in the figure (1 square = {s} m/s). What is the child's speed relative to the ground, in m/s?",
            "Ein Kind schwimmt in einem Teich mit der Geschwindigkeit v₁ relativ zum Wasser; die vom Wind erzeugte Strömung hat die Geschwindigkeit v₂ relativ zum Boden. Beide sind im Raster gezeichnet (1 Kästchen = {s} m/s). Wie groß ist die Geschwindigkeit des Kindes relativ zum Boden, in m/s?")),
          steps: X((w) => [
            w("Yere göre hız = suya göre hız + akıntının hızı: bileşenler {Rx} ve {Ry} kare.", "Velocity relative to ground = velocity relative to water + current: components {Rx} and {Ry} squares.", "Geschwindigkeit relativ zum Boden = relativ zum Wasser + Strömung: Komponenten {Rx} und {Ry} Kästchen."),
            w("|v| = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m/s.", "|v| = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m/s.", "|v| = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m/s.")]),
        },
        { // k4 dron iki hareketi uç uca, yükseklik değişmiyor
          unit: "m", vars: { ...V, s: { values: [5, 10, 20] } },
          where: dist(["s * R", ...DIST]).concat(["abs(R - round(R)) < 0.000001"]),
          answer: "s * R", distractors: DIST,
          figure: (v, f) => izg(f, v, { uc: true, ad: ["K", "L"], olcek: "1 " + ad(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " m", bas: ad(f, "kalkış", "take-off", "Start"), ust: ad(f, "kuşbakışı", "top view", "Draufsicht") }),
          text: X((w) => w("Bir dron aynı yükseklikte kalarak kalkış noktasının üstünden önce K, sonra L yer değiştirmesini yapıyor; hareketler şekilde kuşbakışı çizilmiştir (1 kare = {s} m). Dronun son konumu kalkış noktasının üstünden yatayda kaç m uzaktadır?",
            "A drone stays at the same height and, starting above its take-off point, makes displacement K and then L; the motions are drawn from above in the figure (1 square = {s} m). How far horizontally is the drone's final position from the point above the take-off point, in m?",
            "Eine Drohne bleibt auf gleicher Höhe und legt, von oberhalb des Startpunkts aus, erst die Verschiebung K und dann L zurück; die Bewegungen sind von oben gezeichnet (1 Kästchen = {s} m). Wie weit ist die Endposition waagerecht vom Punkt über dem Startpunkt entfernt, in m?")),
          steps: X((w) => [
            w("K'nin ucundan başlayan L ile toplam: Δx = {ax} + {bx} = {Rx}, Δy = {ay} + {by} = {Ry} kare.", "L starts at the tip of K; the total: Δx = {ax} + {bx} = {Rx}, Δy = {ay} + {by} = {Ry} squares.", "L beginnt an der Spitze von K; insgesamt: Δx = {ax} + {bx} = {Rx}, Δy = {ay} + {by} = {Ry} Kästchen."),
            w("Uzaklık = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m.", "Distance = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m.", "Abstand = √({Rx}² + {Ry}²) · {s} = {=R:0} · {s} = {=s*R:1} m.")]),
        },
        { // k5 fark: K − L (aynı noktadan çizilmiş iki kuvvet)
          unit: "N", vars: { j: { min: 1, max: 4 }, ax: "pick(j, 4, 5, 1, 6)", ay: "pick(j, 4, 1, 5, 2)", bx: "pick(j, 1, 1, 4, -2)", by: "pick(j, 0, -2, 1, -4)", s: { values: [2, 4, 10] },
            Dx: "ax - bx", Dy: "ay - by", D: "sqrt(Dx * Dx + Dy * Dy)" },
          where: dist(["s * D", "s * sqrt((ax + bx) * (ax + bx) + (ay + by) * (ay + by))", "s * (abs(Dx) + abs(Dy))", "s * abs(sqrt(ax * ax + ay * ay) - sqrt(bx * bx + by * by))", "s * max(abs(Dx), abs(Dy))"]).concat(["abs(D - round(D)) < 0.000001"]),
          answer: "s * D", distractors: ["s * sqrt((ax + bx) * (ax + bx) + (ay + by) * (ay + by))", "s * (abs(Dx) + abs(Dy))", "s * abs(sqrt(ax * ax + ay * ay) - sqrt(bx * bx + by * by))", "s * max(abs(Dx), abs(Dy))"],
          figure: (v, f) => izg(f, v, { ad: ["K", "L"], olcek: "1 " + ad(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " N" }),
          text: X((w) => w("Kareli zeminde aynı noktadan çıkan K ve L kuvvet vektörleri şekildeki gibi çizilmiştir (1 kare = {s} N). K − L vektörünün büyüklüğü kaç N'dur?",
            "The force vectors K and L, starting from the same point, are drawn on the grid as shown (1 square = {s} N). What is the magnitude of the vector K − L, in N?",
            "Die Kraftvektoren K und L gehen vom selben Punkt aus und sind wie abgebildet im Raster gezeichnet (1 Kästchen = {s} N). Wie groß ist der Betrag des Vektors K − L, in N?")),
          steps: X((w) => [
            w("K − L = K + (−L): bileşenler çıkarılır. (K − L)<sub>x</sub> = {ax} − ({bx}) = {Dx}, (K − L)<sub>y</sub> = {ay} − ({by}) = {Dy} kare.", "K − L = K + (−L): subtract the components. (K − L)<sub>x</sub> = {ax} − ({bx}) = {Dx}, (K − L)<sub>y</sub> = {ay} − ({by}) = {Dy} squares.", "K − L = K + (−L): Komponenten subtrahieren. (K − L)<sub>x</sub> = {ax} − ({bx}) = {Dx}, (K − L)<sub>y</sub> = {ay} − ({by}) = {Dy} Kästchen."),
            w("|K − L| = √({Dx}² + {Dy}²) · {s} = {=D:0} · {s} = {=s*D:1} N.", "|K − L| = √({Dx}² + {Dy}²) · {s} = {=D:0} · {s} = {=s*D:1} N.", "|K − L| = √({Dx}² + {Dy}²) · {s} = {=D:0} · {s} = {=s*D:1} N.")]),
        },
      ],
    });
  }

  // ---------- fiz11-vektor-hiz-degisim-zor ----------
  {
    const okEt = (f, x, y, s, o = {}) => f.text(x, y, s, { cls: "b", halo: true, ...o });
    QB.add({
      id: "fiz11-vektor-hiz-degisim-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-hiz-degisim", unit: "m/s²", decimals: 1,
      scenarios: [
        { // k1 araba doğudan kuzeye dönüyor, dönüş t s sürüyor
          vars: { i: { min: 1, max: 4 }, v1: "pick(i, 12, 16, 15, 20)", v2: "pick(i, 16, 12, 20, 15)", t: { values: [4, 5, 8, 10] }, dv: "sqrt(v1 * v1 + v2 * v2)", a: "dv / t" },
          where: [r1("a"), ...dist(["a", "(v1 + v2) / t", "abs(v2 - v1) / t", "dv", "dv / (2 * t)"])],
          answer: "a", distractors: ["(v1 + v2) / t", "abs(v2 - v1) / t", "dv", "dv / (2 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 200);
            s.add(f.rect(150, 10, 50, 180, "liq3"), f.rect(10, 120, 320, 50, "liq3"), f.dashed(175, 12, 175, 118), f.dashed(12, 145, 148, 145),
              f.polyline([[30, 154], [150, 154], [166, 150], [176, 138], [180, 120], [180, 40]], "thin"), f.car(40, 162, 36, ""),
              f.arrow(60, 136, 120, 136, "acc", 8), okEt(f, 90, 112, "v₁ = " + f.$("v1") + " m/s"),
              f.arrow(214, 90, 214, 30, "acc", 8), okEt(f, 222, 58, "v₂ = " + f.$("v2") + " m/s", { a: "start" }),
              f.text(258, 150, "Δt = " + f.$("t") + " s", { a: "start", halo: true }),
              f.arrow(300, 110, 300, 90, "ln", 6), f.text(300, 82, FC(f, "K", "N", "N"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Doğuya doğru {v1} m/s süratle giden bir araba, kavşakta sola dönerek kuzeye doğru {v2} m/s süratle gitmeye başlıyor. Dönüş {t} s sürüyor. Arabanın bu sürede ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
            "A car travelling east at {v1} m/s turns left at a junction and continues north at {v2} m/s. The turn takes {t} s. What is the magnitude of the car's average acceleration during this time, in m/s²?",
            "Ein Auto fährt mit {v1} m/s nach Osten, biegt an einer Kreuzung links ab und fährt mit {v2} m/s nach Norden weiter. Das Abbiegen dauert {t} s. Wie groß ist der Betrag der mittleren Beschleunigung in dieser Zeit, in m/s²?")),
          steps: X((w) => [
            w("Δv = v₂ − v₁ = v₂ + (−v₁); −v₁ batıya, v₂ kuzeye, birbirine dik: |Δv| = √({v1}² + {v2}²) = {=dv:0} m/s.", "Δv = v₂ − v₁ = v₂ + (−v₁); −v₁ points west and v₂ north, perpendicular: |Δv| = √({v1}² + {v2}²) = {=dv:0} m/s.", "Δv = v₂ − v₁ = v₂ + (−v₁); −v₁ zeigt nach Westen, v₂ nach Norden, senkrecht: |Δv| = √({v1}² + {v2}²) = {=dv:0} m/s."),
            w("Ortalama ivme a = |Δv| / Δt = {=dv:0} / {t} = {a} m/s².", "Average acceleration a = |Δv| / Δt = {=dv:0} / {t} = {a} m/s².", "Mittlere Beschleunigung a = |Δv| / Δt = {=dv:0} / {t} = {a} m/s².")]),
        },
        { // k2 top duvara dik çarpıp geri dönüyor; temas süresi ms
          vars: { v1: { values: [10, 12, 15, 20] }, v2: { values: [6, 8, 10, 12] }, tm: { values: [20, 25, 40, 50] }, a: "(v1 + v2) / (tm / 1000)" },
          where: ["v2 < v1", r1("a"), ...dist(["a", "(v1 - v2) / (tm / 1000)", "(v1 + v2) / tm", "v1 / (tm / 1000)", "(v1 + v2) / (2 * tm / 1000)"])],
          answer: "a", distractors: ["(v1 - v2) / (tm / 1000)", "(v1 + v2) / tm", "v1 / (tm / 1000)", "(v1 + v2) / (2 * tm / 1000)"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(286, 14, 16, 140, "liq3"), f.line(286, 14, 286, 154, "ln thick"), f.ground(20, 330, 154),
              f.circle(250, 80, 14, "obj"), f.arrow(90, 66, 220, 66, "acc", 8), okEt(f, 150, 48, FC(f, "önce", "before", "vorher") + ": " + f.$("v1") + " m/s"),
              f.arrow(220, 100, 130, 100, "acc", 8), okEt(f, 160, 122, FC(f, "sonra", "after", "nachher") + ": " + f.$("v2") + " m/s"),
              f.text(280, 24, FC(f, "duvar", "wall", "Wand"), { a: "end", cls: "mut", halo: true }), f.text(40, 140, FC(f, "temas ", "contact ", "Kontakt ") + "Δt = " + f.$("tm") + " ms", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay olarak {v1} m/s süratle giden bir top, düşey bir duvara dik çarpıyor ve aynı doğrultuda {v2} m/s süratle geri dönüyor. Top duvara {tm} ms değiyor. Bu sürede topun ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
            "A ball moving horizontally at {v1} m/s hits a vertical wall head-on and bounces straight back at {v2} m/s. The ball touches the wall for {tm} ms. What is the magnitude of the ball's average acceleration during this time, in m/s²?",
            "Ein Ball bewegt sich waagerecht mit {v1} m/s, trifft senkrecht auf eine Wand und prallt mit {v2} m/s auf derselben Linie zurück. Der Ball berührt die Wand {tm} ms lang. Wie groß ist der Betrag seiner mittleren Beschleunigung in dieser Zeit, in m/s²?")),
          steps: X((w) => [
            w("Duvara doğru yönü + alalım: v₁ = +{v1} m/s, v₂ = −{v2} m/s. Δv = −{v2} − {v1} = −{=v1+v2} m/s; büyüklük {=v1+v2} m/s (süratlerin farkı değil, toplamı).", "Take towards the wall as +: v₁ = +{v1} m/s, v₂ = −{v2} m/s. Δv = −{v2} − {v1} = −{=v1+v2} m/s; magnitude {=v1+v2} m/s (the sum of the speeds, not the difference).", "Richtung zur Wand als +: v₁ = +{v1} m/s, v₂ = −{v2} m/s. Δv = −{v2} − {v1} = −{=v1+v2} m/s; Betrag {=v1+v2} m/s (Summe der Beträge, nicht Differenz)."),
            w("a = |Δv| / Δt = {=v1+v2} / {=tm/1000:3} s = {a} m/s².", "a = |Δv| / Δt = {=v1+v2} / {=tm/1000:3} s = {a} m/s².", "a = |Δv| / Δt = {=v1+v2} / {=tm/1000:3} s = {a} m/s².")]),
        },
        { // k3 koşucu dairesel pistte yarım tur: Δv = 2v, Δt = πr / v
          decimals: 2, vars: { v: { values: [4, 5, 6, 8] }, r: { values: [20, 25, 32, 40] }, t: "3.14 * r / v", a: "2 * v / t" },
          where: dist(["a", "v / t", "v * v / r", "2 * v * v / r", "4 * v / t"]),
          answer: "a", distractors: ["v / t", "v * v / r", "2 * v * v / r", "4 * v / t"],
          figure: (v, f) => {
            const s = f.svg(340, 200), cx = 150, cy = 100, R = 72;
            s.add(f.circle(cx, cy, R + 10, "thin"), f.circle(cx, cy, R - 10, "thin"), f.circle(cx, cy, R, "dash"), f.dot(cx, cy, 2.5),
              f.line(cx, cy, cx, cy - R, "thin"), f.text(cx + 6, cy - R / 2, "r", { a: "start", cls: "mut", halo: true }),
              f.dot(cx, cy - R, 4), f.arrow(cx, cy - R, cx + 56, cy - R, "acc", 8), okEt(f, cx - 10, cy - R - 14, "A", { a: "end" }),
              f.dot(cx, cy + R, 4), f.arrow(cx, cy + R, cx - 56, cy + R, "acc", 8), okEt(f, cx + 10, cy + R + 16, "B", { a: "start" }),
              f.text(246, 60, "v = " + f.$("v") + " m/s", { a: "start", halo: true }), f.text(246, 84, "r = " + f.$("r") + " m", { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir koşucu yarıçapı {r} m olan dairesel bir pistte sabit {v} m/s süratle koşuyor ve pistin A noktasından tam karşısındaki B noktasına kadar yarım tur atıyor. Koşucunun bu hareketteki ortalama ivmesinin büyüklüğü kaç m/s²'dir? (π = 3,14 alınabilir.)",
            "A runner runs at a constant {v} m/s on a circular track of radius {r} m and completes half a lap from point A to point B directly opposite. What is the magnitude of the runner's average acceleration for this motion, in m/s²? (Take π = 3.14.)",
            "Ein Läufer läuft mit konstant {v} m/s auf einer kreisförmigen Bahn mit dem Radius {r} m und legt eine halbe Runde von Punkt A bis zum gegenüberliegenden Punkt B zurück. Wie groß ist der Betrag seiner mittleren Beschleunigung für diese Bewegung, in m/s²? (π = 3,14)")),
          steps: X((w) => [
            w("A ve B'de hızlar zıt yönlü: |Δv| = {v} + {v} = {=2*v} m/s (sürat değişmese de hız değişir).", "At A and B the velocities point in opposite directions: |Δv| = {v} + {v} = {=2*v} m/s (the velocity changes even though the speed does not).", "In A und B sind die Geschwindigkeiten entgegengesetzt: |Δv| = {v} + {v} = {=2*v} m/s (die Geschwindigkeit ändert sich, obwohl der Betrag gleich bleibt)."),
            w("Yarım tur yolu πr = {=3.14*r:1} m; süre Δt = πr / v = {=t:2} s. a = |Δv| / Δt = {=2*v} / {=t:2} = {a} m/s².", "Half a lap is πr = {=3.14*r:1} m; time Δt = πr / v = {=t:2} s. a = |Δv| / Δt = {=2*v} / {=t:2} = {a} m/s².", "Eine halbe Runde ist πr = {=3.14*r:1} m; Zeit Δt = πr / v = {=t:2} s. a = |Δv| / Δt = {=2*v} / {=t:2} = {a} m/s².")]),
        },
        { // k4 uçak süratini değiştirmeden rotayı 60° çeviriyor: |Δv| = v (eşkenar üçgen)
          vars: { v: { values: [120, 150, 180, 200, 240] }, t: { values: [10, 12, 15, 20, 30] }, a: "v / t" },
          where: [r1("a"), ...dist(["a", "2 * v / t", "v * sqrt(3) / t", "v", "v / (2 * t)"])],
          answer: "a", distractors: ["2 * v / t", "v * sqrt(3) / t", "v", "v / (2 * t)"],
          figure: (v, f) => {
            const s = f.svg(340, 190), ox = 110, oy = 150, L = 130, bx = ox + L * Math.cos(60 * D2R), by = oy - L * Math.sin(60 * D2R);
            s.add(f.dot(ox, oy, 3), f.arrow(ox, oy, ox + L, oy, "acc", 8), f.arrow(ox, oy, bx, by, "acc", 8), yay(f, ox, oy, 28, 0, 60), yayEt(f, ox, oy, 44, 0, 60, "60°"),
              okEt(f, ox + L / 2, oy + 18, FC(f, "önce", "before", "vorher") + ": " + f.$("v") + " m/s"), okEt(f, bx + 8, by - 4, FC(f, "sonra", "after", "nachher") + ": " + f.$("v") + " m/s", { a: "start" }),
              f.text(10, 20, FC(f, "kuşbakışı, dönüş ", "top view, turn ", "Draufsicht, Kurve ") + "Δt = " + f.$("t") + " s", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay düzlemde {v} m/s süratle uçan bir uçak, süratini değiştirmeden rotasını {t} s içinde 60° çeviriyor. Uçağın bu sürede ortalama ivmesinin büyüklüğü kaç m/s²'dir?",
            "An aeroplane flying horizontally at {v} m/s changes its heading by 60° in {t} s without changing its speed. What is the magnitude of the plane's average acceleration during this time, in m/s²?",
            "Ein Flugzeug fliegt waagerecht mit {v} m/s und ändert in {t} s seinen Kurs um 60°, ohne die Geschwindigkeit zu ändern. Wie groß ist der Betrag seiner mittleren Beschleunigung in dieser Zeit, in m/s²?")),
          steps: X((w) => [
            w("v₁ ve v₂ eşit büyüklükte ve aralarında 60° var; v₁, v₂ ve Δv eşkenar üçgen oluşturur: |Δv| = {v} m/s.", "v₁ and v₂ are equal in size with 60° between them; v₁, v₂ and Δv form an equilateral triangle: |Δv| = {v} m/s.", "v₁ und v₂ sind gleich groß und schließen 60° ein; v₁, v₂ und Δv bilden ein gleichseitiges Dreieck: |Δv| = {v} m/s."),
            w("a = |Δv| / Δt = {v} / {t} = {a} m/s².", "a = |Δv| / Δt = {v} / {t} = {a} m/s².", "a = |Δv| / Δt = {v} / {t} = {a} m/s².")]),
        },
        { // k5 bilardo topu banda açıyla çarpıp aynı süratle sekiyor: |Δv| = 2v·sin α
          vars: { v: { values: [2, 2.5, 3, 4, 5] }, j: { min: 1, max: 2 }, al: "pick(j, 37, 53)", sn: "pick(j, 0.6, 0.8)", tm: { values: [10, 20, 25, 40] }, dv: "2 * v * sn", a: "dv / (tm / 1000)" },
          where: [r1("a"), ...dist(["a", "2 * v / (tm / 1000)", "2 * v * (1 - sn) / (tm / 1000)", "dv / tm", "v * sn / (tm / 1000)"])],
          answer: "a", distractors: ["2 * v / (tm / 1000)", "2 * v * (1 - sn) / (tm / 1000)", "dv / tm", "v * sn / (tm / 1000)"],
          figure: (v, f) => {
            const s = f.svg(340, 180), px = 170, py = 40, L = 110, aR = v.al * D2R;
            s.add(f.rect(20, 20, 300, 14, "liq2"), f.line(20, 34, 320, 34, "ln thick"), f.dashed(px, py, px, py + 110),
              f.arrow(px - L * Math.cos(aR), py + L * Math.sin(aR), px - 6 * Math.cos(aR), py + 6 * Math.sin(aR), "acc", 8),
              f.arrow(px, py, px + (L - 6) * Math.cos(aR), py + (L - 6) * Math.sin(aR), "acc", 8), f.circle(px, py + 0.5, 6, "obj"),
              yay(f, px, py, 30, 180, 180 + v.al), yayEt(f, px, py, 46, 180, 180 + v.al, f.$("al") + "°"), yay(f, px, py, 30, -v.al, 0), yayEt(f, px, py, 46, -v.al, 0, f.$("al") + "°"),
              okEt(f, px - L * Math.cos(aR) - 4, py + L * Math.sin(aR) + 14, f.$("v") + " m/s", { a: "start" }), okEt(f, px + L * Math.cos(aR) + 4, py + L * Math.sin(aR) + 14, f.$("v") + " m/s", { a: "end" }),
              f.text(170, 172, FC(f, "bant (kuşbakışı), temas ", "cushion (top view), contact ", "Bande (Draufsicht), Kontakt ") + "Δt = " + f.$("tm") + " ms", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bilardo masasında {v} m/s süratle giden bir top, banda {al}° açıyla (bant ile yolu arasındaki açı) çarpıyor ve aynı süratle, banda yine {al}° açı yaparak sekiyor. Top banda {tm} ms değiyor. Bu sürede topun ortalama ivmesinin büyüklüğü kaç m/s²'dir? (sin 37° = 0,6; sin 53° = 0,8)",
            "On a billiard table a ball moving at {v} m/s hits the cushion at {al}° (the angle between the cushion and its path) and bounces off at the same speed, again at {al}° to the cushion. The ball touches the cushion for {tm} ms. What is the magnitude of its average acceleration during this time, in m/s²? (sin 37° = 0.6; sin 53° = 0.8)",
            "Auf einem Billardtisch trifft eine Kugel mit {v} m/s unter {al}° (Winkel zwischen Bande und Bahn) auf die Bande und prallt mit derselben Geschwindigkeit wieder unter {al}° ab. Die Kugel berührt die Bande {tm} ms lang. Wie groß ist der Betrag ihrer mittleren Beschleunigung in dieser Zeit, in m/s²? (sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("Banda paralel bileşen değişmez; banda dik bileşen ters döner: |Δv| = 2 · v · sin {al}° = 2 · {v} · {sn} = {=dv:2} m/s.", "The component along the cushion does not change; the component perpendicular to it reverses: |Δv| = 2 · v · sin {al}° = 2 · {v} · {sn} = {=dv:2} m/s.", "Die Komponente parallel zur Bande bleibt; die senkrechte Komponente kehrt sich um: |Δv| = 2 · v · sin {al}° = 2 · {v} · {sn} = {=dv:2} m/s."),
            w("a = |Δv| / Δt = {=dv:2} / {=tm/1000:3} s = {a} m/s².", "a = |Δv| / Δt = {=dv:2} / {=tm/1000:3} s = {a} m/s².", "a = |Δv| / Δt = {=dv:2} / {=tm/1000:3} s = {a} m/s².")]),
        },
      ],
    });
  }

  // ---------- fiz11-vektor-kosinus-zor ----------
  {
    // ortak başlangıçlı iki vektör (a yatay, b θ açıyla), ölçekli; ek: fn(s, ox, oy)
    const ikiVek = (f, A, B, th, eA, eB, ust, ek) => {
      const ox = th > 90 ? 180 : 70, oy = 150, sn = Math.sin(th * D2R), cs = Math.abs(Math.cos(th * D2R));
      const k = th > 90 ? Math.min(130 / A, 140 / (B * cs), 120 / (B * sn)) : Math.min(230 / A, 230 / (B * cs), 120 / (B * sn));
      const s = f.svg(340, 190), B2 = [ox + B * k * Math.cos(th * D2R), oy - B * k * sn], A2 = ox + A * k;
      s.add(f.dot(ox, oy, 3), f.arrow(ox, oy, A2, oy, "acc", 8), f.arrow(ox, oy, B2[0], B2[1], "acc", 8), yay(f, ox, oy, 24, 0, th), yayEt(f, ox, oy, 40, 0, th, th + "°"),
        f.text((ox + A2) / 2, oy + 16, eA, { halo: true }), f.text(B2[0] + (th > 90 ? -8 : 8), B2[1] - 4, eB, { a: th > 90 ? "end" : "start", halo: true }));
      if (ust) s.add(f.text(330, 14, ust, { a: "end", cls: "mut", halo: true }));
      if (ek) ek(s, ox, oy);
      return s;
    };
    const K60 = { i: { min: 1, max: 6 }, a: "pick(i, 3, 5, 7, 8, 5, 16)", b: "pick(i, 5, 3, 8, 7, 16, 5)", r: "pick(i, 7, 7, 13, 13, 19, 19)" };
    const K120 = { i: { min: 1, max: 8 }, a: "pick(i, 3, 8, 5, 8, 7, 15, 8, 5)", b: "pick(i, 8, 3, 8, 5, 15, 7, 15, 21)", r: "pick(i, 7, 7, 7, 7, 13, 13, 13, 19)" };
    const kosAdim = (w, th, u) => th === 60
      ? w("R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2} → R = {=r*s} " + u + ".", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2} → R = {=r*s} " + u + ".", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 60° = {=(r*s)^2} → R = {=r*s} " + u + ".")
      : w("R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 120° = {=(r*s)^2} → R = {=r*s} " + u + ".", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 120° = {=(r*s)^2} → R = {=r*s} " + u + ".", "R² = {=a*s}² + {=b*s}² + 2·{=a*s}·{=b*s}·cos 120° = {=(r*s)^2} → R = {=r*s} " + u + ".");

    QB.add({
      id: "fiz11-vektor-kosinus-zor", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-kosinus", unit: "", decimals: 2,
      scenarios: [
        { // k1 iki römorkör 60° ile çekiyor, su direnci var: geminin ivmesi
          unit: "m/s²", vars: { ...K60, s: { values: [2, 3, 4] }, Dk: { values: [4, 6, 8, 10] }, m: { values: [4, 5, 8, 10] }, ac: "(r * s - Dk) / m" },
          where: ["r * s > Dk + 2", "abs(ac * 100 - round(ac * 100)) < 0.000001", ...dist(["ac", "((a + b) * s - Dk) / m", "r * s / m", "(r * s + Dk) / m", "(sqrt(a * a + b * b) * s - Dk) / m"])],
          answer: "ac", distractors: ["((a + b) * s - Dk) / m", "r * s / m", "(r * s + Dk) / m", "(sqrt(a * a + b * b) * s - Dk) / m"],
          figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 60, "F₁ = " + f.n(v.a * v.s) + " kN", "F₂ = " + f.n(v.b * v.s) + " kN", FC(f, "kuşbakışı", "top view", "Draufsicht"),
            (s, ox, oy) => s.add(f.line(ox - 20, oy, ox, oy, "ln"), f.rect(ox - 66, oy - 11, 46, 22, "obj"), f.text(ox - 43, oy, FC(f, "gemi", "ship", "Schiff"), { size: 11 }), f.text(ox - 43, oy + 26, "m = " + f.$("m") + " t", { size: 11, halo: true }))),
          text: X((w) => w("Kütlesi {m} ton olan bir gemiyi iki römorkör yatay halatlarla çekiyor. Halat kuvvetleri F₁ = {=a*s} kN ve F₂ = {=b*s} kN, aralarındaki açı 60°'dir. Gemi bileşke kuvvet doğrultusunda hareket ederken suyun gemiye uyguladığı direnç kuvveti {Dk} kN'dur. Geminin ivmesi kaç m/s²'dir?",
            "Two tugboats pull a ship of mass {m} tonnes with horizontal ropes. The rope forces are F₁ = {=a*s} kN and F₂ = {=b*s} kN, with 60° between them. As the ship moves along the resultant, the water exerts a drag force of {Dk} kN on it. What is the ship's acceleration, in m/s²?",
            "Zwei Schlepper ziehen ein Schiff der Masse {m} t mit waagerechten Seilen. Die Seilkräfte betragen F₁ = {=a*s} kN und F₂ = {=b*s} kN, der Winkel zwischen ihnen ist 60°. Während sich das Schiff in Richtung der Resultierenden bewegt, übt das Wasser eine Widerstandskraft von {Dk} kN aus. Wie groß ist die Beschleunigung des Schiffs, in m/s²?")),
          steps: X((w) => [kosAdim(w, 60, "kN"),
            w("Net kuvvet = {=r*s} − {Dk} = {=r*s-Dk} kN; a = F<sub>net</sub> / m = {=(r*s-Dk)*1000} N / {=m*1000} kg = {ac} m/s².", "Net force = {=r*s} − {Dk} = {=r*s-Dk} kN; a = F<sub>net</sub> / m = {=(r*s-Dk)*1000} N / {=m*1000} kg = {ac} m/s².", "Nettokraft = {=r*s} − {Dk} = {=r*s-Dk} kN; a = F<sub>net</sub> / m = {=(r*s-Dk)*1000} N / {=m*1000} kg = {ac} m/s².")]),
        },
        { // k2 yürüyüşçü iki patika (60° dönüş), sonra düz çizgide geri dönüyor: süre (dk)
          unit: "dk", decimals: 1, vars: { ...K60, s: { values: [1, 2] }, vy: { values: [3, 4, 5, 6] }, tt: "60 * r * s / vy" },
          where: [r1("tt"), "tt <= 180", ...dist(["tt", "60 * (a + b) * s / vy", "60 * sqrt(a * a + b * b) * s / vy", "r * s / vy", "60 * sqrt(a * a + b * b - a * b) * s / vy"])],
          answer: "tt", distractors: ["60 * (a + b) * s / vy", "60 * sqrt(a * a + b * b) * s / vy", "r * s / vy", "60 * sqrt(a * a + b * b - a * b) * s / vy"],
          figure: (v, f) => {
            const A = v.a * v.s, B = v.b * v.s, ex = A + B * 0.5, ey = B * Math.sin(60 * D2R), k = Math.min(220 / ex, 120 / ey);
            const ox = 84, oy = 160, px = ox + A * k, qx = px + B * k * 0.5, qy = oy - B * k * Math.sin(60 * D2R), s = f.svg(340, 190);
            s.add(f.dot(ox, oy, 3), f.arrow(ox, oy, px, oy, "acc", 8), f.arrow(px, oy, qx, qy, "acc", 8), f.dashed(px, oy, Math.min(px + 60, 330), oy), yay(f, px, oy, 22, 0, 60), yayEt(f, px, oy, 38, 0, 60, "60°"),
              f.arrow(qx, qy, ox + 8, oy - 5, "ghost", 7), f.text(ox - 8, oy, FC(f, "araba", "car", "Auto"), { a: "end", cls: "mut", halo: true }), f.text((ox + px) / 2, oy + 16, f.n(A) + " km", { halo: true }),
              f.text((px + qx) / 2 - 10, (oy + qy) / 2, f.n(B) + " km", { a: "end", halo: true }), f.text((ox + qx) / 2 - 14, (oy + qy) / 2 - 14, FC(f, "dönüş: ?", "return: ?", "Rückweg: ?"), { a: "end", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Bir yürüyüşçü arabasını bırakıp düz bir patikada {=a*s} km yürüyor, sonra yönünü sola doğru 60° değiştirip ikinci bir düz patikada {=b*s} km daha yürüyor. Oradan arabasına düz bir çizgi boyunca, {vy} km/h sabit süratle dönüyor. Dönüş yolu kaç dakika sürer?",
            "A hiker leaves the car and walks {=a*s} km along a straight path, then turns 60° to the left and walks another {=b*s} km along a second straight path. From there the hiker returns to the car along a straight line at a constant {vy} km/h. How many minutes does the return take?",
            "Eine Wanderin lässt ihr Auto stehen, geht {=a*s} km auf einem geraden Weg, wendet sich um 60° nach links und geht weitere {=b*s} km auf einem zweiten geraden Weg. Von dort kehrt sie auf gerader Linie mit konstant {vy} km/h zum Auto zurück. Wie viele Minuten dauert der Rückweg?")),
          steps: X((w) => [kosAdim(w, 60, "km"),
            w("Dönüş yolu bu yer değiştirmenin büyüklüğüdür: t = {=r*s} km / {vy} km/h = {=r*s/vy:3} h = {tt} dk.", "The return path is the magnitude of this displacement: t = {=r*s} km / {vy} km/h = {=r*s/vy:3} h = {tt} min.", "Der Rückweg ist der Betrag dieser Verschiebung: t = {=r*s} km / {vy} km/h = {=r*s/vy:3} h = {tt} min.")]),
        },
        { // k3 uçak: havaya göre hız ile rüzgâr arasında 120°; yere göre sürat, sonra L km'lik uçuş süresi (dk)
          unit: "dk", decimals: 1, vars: { ...K120, s: { values: [10, 20] }, L: { values: [70, 130, 190, 260, 390] }, tt: "60 * L / (r * s)" },
          where: ["b * s <= 100", "a * s >= 150", r1("tt"), ...dist(["tt", "60 * L / ((a + b) * s)", "60 * L / (a * s)", "60 * L / (sqrt(a * a + b * b + a * b) * s)", "L / (r * s)"])],
          answer: "tt", distractors: ["60 * L / ((a + b) * s)", "60 * L / (a * s)", "60 * L / (sqrt(a * a + b * b + a * b) * s)", "L / (r * s)"],
          figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 120, FC(f, "uçak: ", "plane: ", "Flugzeug: ") + f.n(v.a * v.s) + " km/h", FC(f, "rüzgâr: ", "wind: ", "Wind: ") + f.n(v.b * v.s) + " km/h", FC(f, "kuşbakışı", "top view", "Draufsicht"),
            (s) => s.add(f.text(10, 180, FC(f, "yere göre yol: ", "distance over ground: ", "Strecke über Grund: ") + f.$("L") + " km", { a: "start", halo: true }))),
          text: X((w) => w("Bir uçağın havaya göre hızı {=a*s} km/h'tir. Rüzgâr yere göre {=b*s} km/h hızla esiyor ve rüzgârın yönü ile uçağın havaya göre hızının yönü arasındaki açı 120°'dir. Uçak, yere göre hızının doğrultusunda {L} km'lik bir yolu bu koşullarda kaç dakikada alır?",
            "An aeroplane flies at {=a*s} km/h relative to the air. The wind blows at {=b*s} km/h relative to the ground, at 120° to the plane's velocity relative to the air. Under these conditions, how many minutes does the plane take to cover {L} km along the direction of its velocity relative to the ground?",
            "Ein Flugzeug fliegt mit {=a*s} km/h relativ zur Luft. Der Wind weht mit {=b*s} km/h relativ zum Boden, unter 120° zur Geschwindigkeit des Flugzeugs relativ zur Luft. Wie viele Minuten braucht das Flugzeug unter diesen Bedingungen für {L} km in Richtung seiner Geschwindigkeit relativ zum Boden?")),
          steps: X((w) => [kosAdim(w, 120, "km/h"),
            w("t = {L} km / {=r*s} km/h = {=L/(r*s):3} h = {tt} dk.", "t = {L} km / {=r*s} km/h = {=L/(r*s):3} h = {tt} min.", "t = {L} km / {=r*s} km/h = {=L/(r*s):3} h = {tt} min.")]),
        },
        { // k4 iki kişi sandığı 120° ile çekiyor, sürtünme var: ivme
          unit: "m/s²", vars: { ...K120, s: { values: [10, 20] }, fs: { values: [20, 30, 40, 50] }, m: { values: [20, 25, 40, 50] }, ac: "(r * s - fs) / m" },
          where: ["r * s > fs + 10", r1("ac * 10"), ...dist(["ac", "((a + b) * s - fs) / m", "r * s / m", "(r * s + fs) / m", "(sqrt(a * a + b * b) * s - fs) / m"])],
          answer: "ac", distractors: ["((a + b) * s - fs) / m", "r * s / m", "(r * s + fs) / m", "(sqrt(a * a + b * b) * s - fs) / m"],
          figure: (v, f) => ikiVek(f, v.a * v.s, v.b * v.s, 120, "F₁ = " + f.n(v.a * v.s) + " N", "F₂ = " + f.n(v.b * v.s) + " N", FC(f, "kuşbakışı", "top view", "Draufsicht"),
            (s, ox, oy) => s.add(f.rect(ox - 14, oy - 14, 28, 28, "obj"), f.text(ox, oy + 28, "m = " + f.$("m") + " kg", { size: 11, halo: true }), f.text(10, 180, FC(f, "sürtünme: ", "friction: ", "Reibung: ") + f.$("fs") + " N", { a: "start", halo: true }))),
          text: X((w) => w("İki arkadaş yerdeki {m} kg kütleli bir sandığı iplerle yatay olarak çekiyor. Uyguladıkları kuvvetler F₁ = {=a*s} N ve F₂ = {=b*s} N, ipler arasındaki açı 120°'dir. Sandık bileşke kuvvet doğrultusunda kayarken ona {fs} N'luk sürtünme kuvveti etki ediyor. Sandığın ivmesi kaç m/s²'dir?",
            "Two friends pull a crate of mass {m} kg on the floor horizontally with ropes. Their forces are F₁ = {=a*s} N and F₂ = {=b*s} N, with 120° between the ropes. As the crate slides along the resultant, a friction force of {fs} N acts on it. What is the crate's acceleration, in m/s²?",
            "Zwei Freunde ziehen eine Kiste der Masse {m} kg mit Seilen waagerecht über den Boden. Ihre Kräfte betragen F₁ = {=a*s} N und F₂ = {=b*s} N, der Winkel zwischen den Seilen ist 120°. Während die Kiste in Richtung der Resultierenden gleitet, wirkt eine Reibungskraft von {fs} N. Wie groß ist die Beschleunigung der Kiste, in m/s²?")),
          steps: X((w) => [kosAdim(w, 120, "N"),
            w("F<sub>net</sub> = {=r*s} − {fs} = {=r*s-fs} N; a = {=r*s-fs} / {m} = {ac} m/s².", "F<sub>net</sub> = {=r*s} − {fs} = {=r*s-fs} N; a = {=r*s-fs} / {m} = {ac} m/s².", "F<sub>net</sub> = {=r*s} − {fs} = {=r*s-fs} N; a = {=r*s-fs} / {m} = {ac} m/s².")]),
        },
        { // k5 ters soru: halka üç dinamometreyle dengede; F₁ ve F₃ bilinir, F₁ ile F₂ arası 60° → F₂
          unit: "N", decimals: 1, vars: { ...K60, s: { values: [2, 4, 5] }, F2: "b * s" },
          where: dist(["F2", "r * s - a * s", "sqrt(r * r - a * a) * s", "(r - a) * s / 2", "sqrt(r * r + a * a) * s"]),
          answer: "F2", distractors: ["r * s - a * s", "sqrt(r * r - a * a) * s", "(r - a) * s / 2", "sqrt(r * r + a * a) * s"],
          figure: (v, f) => {
            const F1 = v.a * v.s, F2 = v.b * v.s, F3 = v.r * v.s, ox = 170, oy = 100, k = 86 / Math.max(F1, F2, F3), s = f.svg(340, 200);
            const e2 = [ox + F2 * k * Math.cos(60 * D2R), oy - F2 * k * Math.sin(60 * D2R)], ang = Math.atan2(F2 * Math.sin(60 * D2R), F1 + F2 * 0.5) + Math.PI, e3 = [ox + F3 * k * Math.cos(ang), oy - F3 * k * Math.sin(ang)];
            s.add(f.arrow(ox, oy, ox + F1 * k, oy, "acc", 8), f.arrow(ox, oy, e2[0], e2[1], "acc", 8), f.arrow(ox, oy, e3[0], e3[1], "acc", 8), f.circle(ox, oy, 6, "obj"),
              yay(f, ox, oy, 24, 0, 60), yayEt(f, ox, oy, 40, 0, 60, "60°"),
              f.text(ox + F1 * k + 8, oy + 4, "F₁ = " + f.n(F1) + " N", { a: "start", halo: true }), f.text(e2[0] + 8, e2[1] - 2, "F₂ = ?", { a: "start", halo: true }),
              f.text(e3[0] - 4, e3[1] + 14, "F₃ = " + f.n(F3) + " N", { a: "start", halo: true }),
              f.text(330, 14, FC(f, "kuşbakışı, halka dengede", "top view, ring at rest", "Draufsicht, Ring in Ruhe"), { a: "end", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yatay bir masadaki halkaya üç dinamometre yatay olarak bağlanmış ve halka dengededir. Birinci dinamometre F₁ = {=a*s} N, üçüncüsü F₃ = {=r*s} N gösteriyor; birinci ve ikinci dinamometrenin ipleri arasındaki açı 60°'dir. İkinci dinamometre kaç N gösterir?",
            "Three spring balances are attached horizontally to a ring on a horizontal table, and the ring is at rest. The first reads F₁ = {=a*s} N and the third F₃ = {=r*s} N; the angle between the strings of the first and second balances is 60°. What does the second balance read, in N?",
            "Drei Federkraftmesser ziehen waagerecht an einem Ring auf einem waagerechten Tisch; der Ring ist in Ruhe. Der erste zeigt F₁ = {=a*s} N, der dritte F₃ = {=r*s} N; der Winkel zwischen den Fäden des ersten und zweiten beträgt 60°. Was zeigt der zweite Kraftmesser an, in N?")),
          steps: X((w) => [
            w("Denge: F₁ ile F₂'nin bileşkesi F₃'e eşit büyüklükte ve zıt yönlüdür: |F₁ + F₂| = {=r*s} N.", "Equilibrium: the resultant of F₁ and F₂ is equal in size and opposite to F₃: |F₁ + F₂| = {=r*s} N.", "Gleichgewicht: Die Resultierende von F₁ und F₂ ist gleich groß wie F₃ und entgegengesetzt: |F₁ + F₂| = {=r*s} N."),
            w("{=r*s}² = {=a*s}² + F₂² + {=a*s}·F₂ → F₂² + {=a*s}·F₂ − {=(r*s)^2-(a*s)^2} = 0 → F₂ = {F2} N (pozitif kök).", "{=r*s}² = {=a*s}² + F₂² + {=a*s}·F₂ → F₂² + {=a*s}·F₂ − {=(r*s)^2-(a*s)^2} = 0 → F₂ = {F2} N (positive root).", "{=r*s}² = {=a*s}² + F₂² + {=a*s}·F₂ → F₂² + {=a*s}·F₂ − {=(r*s)^2-(a*s)^2} = 0 → F₂ = {F2} N (positive Lösung).")]),
        },
      ],
    });
  }
})();
