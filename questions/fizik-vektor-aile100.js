// FİZİK · vektor (9. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz9-vektor-dik-denge-kolay: dik iki kuvveti dengeleyen üçüncü kuvvet |F₃| = √(F₁² + F₂²) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.6`); return out; };
    // Pisagor üçlüleri (a, b): t = 1…5
    const A = "pick(t, 3, 4, 6, 8, 5)", B = "pick(t, 4, 3, 8, 6, 12)";
    const yan = (a, b) => [`${a} + ${b}`, `abs(${a} - ${b})`, `sqrt(abs(${a} * ${a} - ${b} * ${b}))`, `max(${a}, ${b})`];
    const lbl = (f, x, y, s, a) => f.text(x, y, s, { halo: true, a: a || "middle" });
    const kus = (f, x, y) => f.text(x, y, FC(f, "kuşbakışı (yukarısı kuzey)", "top view (up is north)", "Draufsicht (oben ist Norden)"), { cls: "mut", halo: true });
    const steps = (F1, F2, A3, u) => X((w, d) => { const ad3 = typeof A3 === "string" ? A3 : A3[d]; return [
      w(`Cisim dengede olduğundan üç kuvvetin bileşkesi sıfırdır: ${ad3}, F<sub>1</sub> ile F<sub>2</sub>'nin bileşkesine eşit büyüklükte ve zıt yönlüdür.`,
        `The body is in equilibrium, so the resultant of the three forces is zero: ${ad3} is equal in size and opposite in direction to the resultant of F<sub>1</sub> and F<sub>2</sub>.`,
        `Der Körper ist im Gleichgewicht, also ist die Resultierende der drei Kräfte null: ${ad3} ist gleich groß wie die Resultierende von F<sub>1</sub> und F<sub>2</sub> und ihr entgegengerichtet.`),
      w(`F<sub>1</sub> ile F<sub>2</sub> birbirine dik olduğundan bileşke Pisagor bağıntısıyla bulunur: √({${F1}}² + {${F2}}²) = {c} ${u} (büyüklükler doğrudan toplanmaz).`,
        `Since F<sub>1</sub> and F<sub>2</sub> are perpendicular, the resultant follows from Pythagoras: √({${F1}}² + {${F2}}²) = {c} ${u} (magnitudes are not simply added).`,
        `Da F<sub>1</sub> und F<sub>2</sub> senkrecht zueinander stehen, folgt die Resultierende aus dem Satz des Pythagoras: √({${F1}}² + {${F2}}²) = {c} ${u} (Beträge werden nicht einfach addiert).`)]; });
    QB.add({
      id: "fiz9-vektor-dik-denge-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
      aile: "vektor-dik-denge", celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1 masadaki halka, üç ip (kuşbakışı): doğu ve kuzey ipleri bilinir
          vars: { t: { min: 1, max: 5 }, u: { values: [5, 10] }, F1: `u * ${A}`, F2: `u * ${B}`, c: "sqrt(F1 * F1 + F2 * F2)" },
          where: dist(["c", ...yan("F1", "F2")]),
          answer: "c", distractors: yan("F1", "F2"),
          figure: (v, f) => {
            const s = f.svg(340, 220), cx = 140, cy = 130, k = 90 / Math.max(v.F1, v.F2), L1 = v.F1 * k, L2 = v.F2 * k, R = Math.hypot(v.F1, v.F2), ex = -v.F1 / R, ey = v.F2 / R;
            s.add(f.line(cx, cy, cx + ex * 105, cy + ey * 105, "ln"), f.arrow(cx, cy, cx + L1, cy, "acc"), f.arrow(cx, cy, cx, cy - L2, "acc"), f.circle(cx, cy, 7, "obj"),
              lbl(f, cx + L1 / 2, cy + 16, "F_1 = " + f.$("F1") + " N"), lbl(f, cx + 10, cy - L2 + 8, "F_2 = " + f.$("F2") + " N", "start"),
              lbl(f, cx + ex * 105 + 8, cy + ey * 105 + 12, "F_3 = ?", "start"), kus(f, 170, 12));
            return s;
          },
          text: X((w) => w("Yatay ve sürtünmesiz bir masanın üzerindeki hafif bir halkaya bağlı üç ip, halkayı yatay doğrultularda çekiyor. Birinci ip doğuya doğru {F1} N, ikinci ip kuzeye doğru {F2} N büyüklüğünde kuvvet uyguluyor ve halka hareketsiz kalıyor. Üçüncü ipin uyguladığı kuvvetin büyüklüğü kaç N'dur?",
            "Three strings tied to a light ring on a horizontal, frictionless table pull the ring horizontally. The first string pulls east with {F1} N, the second pulls north with {F2} N, and the ring stays at rest. What is the magnitude of the force exerted by the third string, in N?",
            "Drei Schnüre, die an einem leichten Ring auf einem waagerechten, reibungsfreien Tisch befestigt sind, ziehen den Ring waagerecht. Die erste Schnur zieht mit {F1} N nach Osten, die zweite mit {F2} N nach Norden, und der Ring bleibt in Ruhe. Wie groß ist der Betrag der Kraft der dritten Schnur in N?")),
          steps: steps("F1", "F2", "F<sub>3</sub>", "N"),
        },
        { // k2 limanda gemi: iki römorkör dik çekiyor, çapa zinciri gemiyi tutuyor (kN)
          unit: "kN",
          vars: { t: { min: 1, max: 5 }, u: { values: [2, 3, 4] }, F1: `u * ${A}`, F2: `u * ${B}`, c: "sqrt(F1 * F1 + F2 * F2)" },
          where: dist(["c", ...yan("F1", "F2")]),
          answer: "c", distractors: yan("F1", "F2"),
          figure: (v, f) => {
            const s = f.svg(340, 230), cx = 120, cy = 140, k = 80 / Math.max(v.F1, v.F2), L1 = v.F1 * k, L2 = v.F2 * k, R = Math.hypot(v.F1, v.F2), ex = -v.F1 / R, ey = v.F2 / R;
            s.add(f.line(cx, cy, cx + ex * 90, cy + ey * 90, "ln thick"), f.rect(cx - 34, cy - 14, 68, 28, "obj", 12), f.text(cx, cy, FC(f, "gemi", "ship", "Schiff"), { size: 12 }),
              f.line(cx + 34, cy, cx + 40 + L1, cy, "thin"), f.rect(cx + 40 + L1, cy - 8, 30, 16, "obj", 6), f.arrow(cx + 34, cy, cx + 34 + L1, cy, "acc"),
              f.line(cx, cy - 14, cx, cy - 20 - L2, "thin"), f.rect(cx - 8, cy - 50 - L2, 16, 30, "obj", 6), f.arrow(cx, cy - 14, cx, cy - 14 - L2, "acc"),
              lbl(f, cx + 34 + L1 / 2, cy + 18, "F_1 = " + f.$("F1") + " kN"), lbl(f, cx + 16, cy - 14 - L2 / 2, "F_2 = " + f.$("F2") + " kN", "start"),
              lbl(f, cx + ex * 90 + 10, cy + ey * 90 + 6, FC(f, "zincir: ?", "chain: ?", "Kette: ?"), "start"), kus(f, 230, 12));
            return s;
          },
          text: X((w) => w("Limanda demirli bir gemiyi iki römorkör yatay halatlarla çekiyor: biri doğuya doğru {F1} kN, diğeri kuzeye doğru {F2} kN büyüklüğünde kuvvet uyguluyor. Gemi, deniz tabanına bağlı yatay kabul edilen çapa zinciri sayesinde hareketsiz kalıyor. Zincirin gemiye uyguladığı kuvvetin büyüklüğü kaç kN'dur? (Su ile ilgili diğer kuvvetler ihmal ediliyor.)",
            "Two tugboats pull an anchored ship in a harbour with horizontal ropes: one pulls east with {F1} kN, the other north with {F2} kN. The ship stays at rest thanks to its anchor chain, taken as horizontal and fixed to the seabed. What is the magnitude of the force of the chain on the ship, in kN? (Other forces from the water are neglected.)",
            "Zwei Schlepper ziehen ein vor Anker liegendes Schiff im Hafen mit waagerechten Seilen: der eine mit {F1} kN nach Osten, der andere mit {F2} kN nach Norden. Das Schiff bleibt dank seiner als waagerecht angenommenen, am Meeresgrund befestigten Ankerkette in Ruhe. Wie groß ist der Betrag der Kraft der Kette auf das Schiff in kN? (Weitere Kräfte des Wassers werden vernachlässigt.)")),
          steps: steps("F1", "F2", { tr: "Zincir kuvveti", en: "The chain force", de: "Die Kettenkraft" }, "kN"),
        },
        { // k3 düşey düzlem: avize, yatay ip duvara, eğik ip tavana; ağırlık ve yatay ip gerilmesi bilinir
          vars: { t: { min: 1, max: 5 }, u: { values: [5, 10] }, F1: `u * ${A}`, F2: `u * ${B}`, c: "sqrt(F1 * F1 + F2 * F2)" },
          where: dist(["c", ...yan("F1", "F2")]),
          answer: "c", distractors: yan("F1", "F2"),
          figure: (v, f) => {
            const s = f.svg(340, 230), px = 190, py = 110, k = 70 / Math.max(v.F1, v.F2), L1 = v.F1 * k, G = v.F2 * k, dy = py - 24, dx = dy * v.F1 / v.F2;
            s.add(f.duvar(30, 40, 200, -1), f.tavan(170, 330, 24), f.line(30, py, px, py), f.line(px, py, px + dx, 24),
              f.arrow(px, py, px - L1, py, "acc"), f.arrow(px, py + 14, px, py + 14 + G, "acc"), f.circle(px, py + 6, 12, "lamp"),
              lbl(f, px - L1 / 2, py - 14, "F_1 = " + f.$("F1") + " N"), lbl(f, px + 10, py + 14 + G * 0.6, "F_2 = G = " + f.$("F2") + " N", "start"),
              lbl(f, px + dx / 2 - 10, (py + 24) / 2 - 4, FC(f, "eğik ip: ?", "slanted rope: ?", "schräges Seil: ?"), "end"));
            return s;
          },
          text: X((w) => w("Ağırlığı {F2} N olan bir avize, biri duvara bağlı yatay bir ip, diğeri tavana bağlı eğik bir iple şekildeki gibi asılı ve dengededir. Yatay ipteki gerilme kuvveti {F1} N olduğuna göre eğik ipteki gerilme kuvvetinin büyüklüğü kaç N'dur? (İpler hafiftir.)",
            "A chandelier of weight {F2} N hangs in equilibrium as shown, from a horizontal rope tied to a wall and a slanted rope tied to the ceiling. The tension in the horizontal rope is {F1} N. What is the magnitude of the tension in the slanted rope, in N? (The ropes are light.)",
            "Ein Kronleuchter mit der Gewichtskraft {F2} N hängt wie abgebildet im Gleichgewicht an einem waagerechten, an der Wand befestigten Seil und einem schrägen, an der Decke befestigten Seil. Die Spannkraft im waagerechten Seil beträgt {F1} N. Wie groß ist der Betrag der Spannkraft im schrägen Seil in N? (Die Seile sind leicht.)")),
          steps: steps("F1", "F2", { tr: "Eğik ipteki gerilme", en: "The slanted-rope tension", de: "Die Spannkraft im schrägen Seil" }, "N"),
        },
        { // k4 kızak sabit hızla: iki çocuk dik çekiyor, sürtünme dengeliyor (kuşbakışı)
          vars: { t: { min: 1, max: 5 }, u: { values: [6, 8, 10] }, F1: `u * ${A}`, F2: `u * ${B}`, c: "sqrt(F1 * F1 + F2 * F2)" },
          where: dist(["c", ...yan("F1", "F2")]),
          answer: "c", distractors: yan("F1", "F2"),
          figure: (v, f) => {
            const s = f.svg(340, 220), cx = 120, cy = 140, k = 85 / Math.max(v.F1, v.F2), L1 = v.F1 * k, L2 = v.F2 * k, R = Math.hypot(v.F1, v.F2);
            s.add(f.rect(cx - 30, cy - 18, 60, 36, "obj", 5), f.text(cx, cy, FC(f, "kızak", "sled", "Schlitten"), { size: 12 }),
              f.arrow(cx + 30, cy, cx + 30 + L1, cy, "acc"), f.arrow(cx, cy - 18, cx, cy - 18 - L2, "acc"),
              f.arrow(cx - 80, cy + 62, cx - 80 + 40 * v.F1 / R, cy + 62 - 40 * v.F2 / R, "ln", 7),
              lbl(f, cx + 30 + L1 / 2, cy + 14, "F_1 = " + f.$("F1") + " N"), lbl(f, cx + 10, cy - 18 - L2 / 2, "F_2 = " + f.$("F2") + " N", "start"),
              lbl(f, cx - 80, cy + 74, FC(f, "v sabit", "v constant", "v konstant"), "start"), kus(f, 200, 12));
            return s;
          },
          text: X((w) => w("Karla kaplı yatay bir alanda iki çocuk bir kızağı yatay iplerle çekiyor: biri doğuya doğru {F1} N, diğeri kuzeye doğru {F2} N büyüklüğünde kuvvet uyguluyor. Kızak, bu kuvvetlerin bileşkesi doğrultusunda sabit hızla kayıyor. Kara sürtünme kuvvetinin büyüklüğü kaç N'dur?",
            "On a horizontal snowy field, two children pull a sled with horizontal ropes: one pulls east with {F1} N, the other north with {F2} N. The sled slides at constant velocity along the direction of the resultant of these forces. What is the magnitude of the friction force from the snow, in N?",
            "Auf einer waagerechten Schneefläche ziehen zwei Kinder einen Schlitten mit waagerechten Seilen: eines mit {F1} N nach Osten, das andere mit {F2} N nach Norden. Der Schlitten gleitet mit konstanter Geschwindigkeit in Richtung der Resultierenden dieser Kräfte. Wie groß ist der Betrag der Reibungskraft des Schnees in N?")),
          steps: X((w) => [
            w("Kızak sabit hızla gittiğinden net kuvvet sıfırdır; sürtünme kuvveti, çocukların kuvvetlerinin bileşkesine eşit büyüklükte ve hareketle zıt yönlüdür.", "The sled moves at constant velocity, so the net force is zero; friction is equal in size to the resultant of the children's forces and opposite to the motion.", "Der Schlitten bewegt sich mit konstanter Geschwindigkeit, also ist die Gesamtkraft null; die Reibung ist so groß wie die Resultierende der Kräfte der Kinder und der Bewegung entgegengerichtet."),
            w("Kuvvetler dik: f = √({F1}² + {F2}²) = {c} N.", "The forces are perpendicular: f = √({F1}² + {F2}²) = {c} N.", "Die Kräfte stehen senkrecht: f = √({F1}² + {F2}²) = {c} N.")]),
        },
        { // k5 kareli düzlemde iki eğik kuvvet; dengeleyen üçüncü kuvvetin büyüklüğü (bileşenlerle)
          vars: { t: { min: 1, max: 4 }, u: { values: [2, 5, 10] }, Kx: "pick(t, 4, 1, 5, 2)", Ky: "pick(t, 1, 3, -1, 4)", Lx: "pick(t, -1, 3, -2, 2)", Ly: "pick(t, 3, 0, 5, -1)",
            Rx: "Kx + Lx", Ry: "Ky + Ly", c: "u * sqrt(Rx * Rx + Ry * Ry)" },
          where: dist(["c", "u * (abs(Rx) + abs(Ry))", "u * (sqrt(Kx * Kx + Ky * Ky) + sqrt(Lx * Lx + Ly * Ly))", "u * abs(abs(Rx) - abs(Ry))", "u * (abs(Kx) + abs(Ky) + abs(Lx) + abs(Ly))"]),
          answer: "c", distractors: ["u * (abs(Rx) + abs(Ry))", "u * (sqrt(Kx * Kx + Ky * Ky) + sqrt(Lx * Lx + Ly * Ly))", "u * abs(abs(Rx) - abs(Ry))", "u * (abs(Kx) + abs(Ky) + abs(Lx) + abs(Ly))"],
          figure: (v, f) => {
            const s = f.svg(340, 200), i0 = 1 - Math.min(0, v.Kx, v.Lx), j0 = 1 + Math.max(0, v.Ky, v.Ly);
            s.add(f.vektorIzgara({ x: 70, y: 14, cols: 10, rows: 8, c: 20, vektorler: [["K", i0, j0, v.Kx, v.Ky], ["L", i0, j0, v.Lx, v.Ly]],
              olcek: FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.$("u") + " N" }), f.text(70 + i0 * 20 - 6, 14 + j0 * 20 + 10, "O", { cls: "b", a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz yatay bir düzlemde O noktasındaki küçük bir cisme, kareli düzlemde gösterilen K ve L kuvvetleri ile üçüncü bir M kuvveti etki ediyor ve cisim dengede kalıyor. Birim karenin kenarı {u} N'luk kuvveti gösterdiğine göre M kuvvetinin büyüklüğü kaç N'dur?",
            "A small body at point O on a frictionless horizontal plane is acted on by the forces K and L shown on the grid and by a third force M, and it stays in equilibrium. Each grid square side represents {u} N. What is the magnitude of M, in N?",
            "Auf einen kleinen Körper im Punkt O auf einer reibungsfreien waagerechten Ebene wirken die im Raster gezeigten Kräfte K und L sowie eine dritte Kraft M, und er bleibt im Gleichgewicht. Eine Kästchenseite entspricht {u} N. Wie groß ist der Betrag von M in N?")),
          steps: X((w) => [
            w("Bileşenleri kareden say: K = ({Kx}, {Ky}), L = ({Lx}, {Ly}) kare. K + L = ({Rx}, {Ry}) kare; denge için M = −(K + L).", "Count components on the grid: K = ({Kx}, {Ky}), L = ({Lx}, {Ly}) squares. K + L = ({Rx}, {Ry}) squares; for equilibrium M = −(K + L).", "Komponenten im Raster abzählen: K = ({Kx}, {Ky}), L = ({Lx}, {Ly}) Kästchen. K + L = ({Rx}, {Ry}) Kästchen; im Gleichgewicht gilt M = −(K + L)."),
            w("|M| = √({Rx}² + {Ry}²) kare = {=sqrt(Rx*Rx+Ry*Ry)} kare; {=sqrt(Rx*Rx+Ry*Ry)} · {u} = {c} N.", "|M| = √({Rx}² + {Ry}²) squares = {=sqrt(Rx*Rx+Ry*Ry)} squares; {=sqrt(Rx*Rx+Ry*Ry)} · {u} = {c} N.", "|M| = √({Rx}² + {Ry}²) Kästchen = {=sqrt(Rx*Rx+Ry*Ry)} Kästchen; {=sqrt(Rx*Rx+Ry*Ry)} · {u} = {c} N.")]),
        },
      ],
    });
  }
})();
