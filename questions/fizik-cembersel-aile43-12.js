// FİZİK · cembersel (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile43-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---- ortak yardımcılar (aile43-12 çembersel) ----
  const { X, FC } = QB.ORTAK;
  // ayri: ifadeler k ondalıkla yuvarlanınca birbirinden farklı; tam: x k ondalıkta tam; yd: x yuvarlama sınırında (…5) değil
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  const tam = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const RAD = Math.PI / 180;
  const q1 = (x) => Math.round(x * 10) / 10;
  // donOk: (cx, cy) merkezli r yarıçaplı yay + ok başı; a0 → a1 (derece, ekranda saat yönü artar)
  const donOk = (f, cx, cy, r, a0, a1, cls = "ln") => {
    const p = (a) => [cx + r * Math.cos(a * RAD), cy + r * Math.sin(a * RAD)], [x0, y0] = p(a0), [x1, y1] = p(a1), s = a1 > a0 ? 1 : -1;
    const tx = -Math.sin(a1 * RAD) * s, ty = Math.cos(a1 * RAD) * s, nx = -ty, ny = tx, buyuk = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return f.path(`M ${q1(x0)} ${q1(y0)} A ${r} ${r} 0 ${buyuk} ${s > 0 ? 1 : 0} ${q1(x1)} ${q1(y1)}`, cls) +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], cls === "acc" ? "acc-head" : "head");
  };
  // ustNokta: üstten görünüşte merkez (cx, cy), yarıçap R px, açı a (derece; 0 sağ, 90 üst) → [x, y]; teğet (saat yönü tersi) → [tx, ty]
  const ustNokta = (cx, cy, R, a) => [cx + R * Math.cos(a * RAD), cy - R * Math.sin(a * RAD)];
  const teget = (a) => [-Math.sin(a * RAD), -Math.cos(a * RAD)];
  // elips yay (yandan görünen yatay çember): (cx, cy) merkez, rx, ry; a0 → a1 derece (0 sağ, 90 ön/alt)
  const elipsYay = (f, cx, cy, rx, ry, a0, a1, cls = "ln") => {
    const pts = []; for (let i = 0; i <= 40; i++) { const a = (a0 + ((a1 - a0) * i) / 40) * RAD; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return f.polyline(pts, cls);
  };
  const PI3 = (f) => FC(f, "π = 3", "π = 3", "π = 3");
  const devDk = (f, n) => "n = " + f.n(n) + FC(f, " dev/dk", " rpm", " U/min");

  // ---------- fiz12-cembersel-yatay-ip-gerilme-kolay: yatay düzlemde ipe bağlı cisim — T = m·v²/r = m·ω²·r; ters: T_max → v_max ----------
  { // aile cembersel-yatay-ip
    const figs = {
      1: (v, f) => { // hava hokeyi masası (üstten): pime bağlı pak
        const s = f.svg(340, 260), cx = 140, cy = 132, R = v.r * 290, a = 20, [px, py] = ustNokta(cx, cy, R, a), [tx, ty] = teget(a);
        const ux = Math.cos(a * RAD), uy = -Math.sin(a * RAD);
        s.add(f.rect(6, 6, 328, 248, "thin", 14), f.text(18, 22, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", size: 11 }),
          f.circle(cx, cy, R, "ghost"), f.line(cx, cy, px - ux * 10, py - uy * 10), f.circle(cx, cy, 5, "obj"), f.dot(cx, cy, 2),
          f.circle(px, py, 10, "obj"), f.circle(px, py, 5, "thin"),
          f.arrow(px + tx * 13, py + ty * 13, px + tx * 52, py + ty * 52, "acc", 8), f.text(px + tx * 52 + 8, py + ty * 52 - 2, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true }),
          f.text((cx + px) / 2 - tx * 14, (cy + py) / 2 - ty * 14, "r = " + f.n(v.r) + " m", { a: "start", halo: true }),
          f.text(px + 16, py + 8, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // buz pisti (üstten): kazığa bağlı kızak
        const s = f.svg(340, 230), cx = 170, cy = 130, R = v.r * 15, y = cy - R;
        s.add(f.rect(10, 8, 320, 214, "thin", 4),
          f.text(20, 22, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", size: 11 }),
          f.circle(cx, cy, R, "ghost"), f.line(cx, cy, cx, y + 10), f.circle(cx, cy, 6, "obj"), f.line(cx - 4, cy - 4, cx + 4, cy + 4, "thin"), f.line(cx - 4, cy + 4, cx + 4, cy - 4, "thin"),
          f.line(cx - 22, y - 12, cx + 18, y - 12), f.line(cx - 22, y + 12, cx + 18, y + 12), f.path(`M ${cx - 22} ${y - 12} Q ${cx - 30} ${y} ${cx - 22} ${y + 12}`),
          f.rect(cx - 18, y - 9, 34, 18, "obj", 3), f.circle(cx - 2, y, 5, "thin"),
          f.arrow(cx - 34, y, cx - 70, y, "acc", 8),
          f.text(cx + 8, cy - R / 2 + 4, "r = " + f.n(v.r) + " m", { a: "start", halo: true }),
          f.text(cx + 28, y, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          donOk(f, cx, cy, 24, 150, 30, "thin"),
          f.text(320, 210, FC(f, "1 tur: ", "1 turn: ", "1 Runde: ") + f.n(v.P) + " s", { a: "end", halo: true }));
        return s;
      },
      3: (v, f) => { // sürtünmesiz masa (üstten): lastik banda bağlı top
        const s = f.svg(340, 236), cx = 196, cy = 118, R = v.r * 2.6, bx = cx - R, by = cy;
        const zz = [[cx - 6, cy]]; for (let x = cx - 12, k = 0; x > bx + 12; x -= 6, k++) zz.push([x, cy + (k % 2 ? 3.5 : -3.5)]); zz.push([bx + 9, cy]);
        s.add(f.rect(14, 6, 312, 224, "thin", 6), f.text(24, 20, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", size: 11 }),
          f.circle(cx, cy, R, "ghost"), f.polyline(zz), f.circle(cx, cy, 5, "obj"), f.dot(cx, cy, 2),
          f.circle(bx, by, 9, "obj"), f.arrow(bx, by + 12, bx, by + 46, "acc", 8),
          f.dimH(bx, cx, cy - 30, "r = " + f.n(v.r) + " cm", false, true), f.dashed(bx, by - 12, bx, cy - 34), f.dashed(cx, cy - 8, cx, cy - 34),
          f.text(bx - 14, by - 2, "m = " + f.n(v.m) + " g", { a: "end", halo: true }),
          donOk(f, cx, cy, 20, 60, 330, "thin"),
          f.text(cx + 8, 214, devDk(f, v.n), { halo: true }));
        return s;
      },
      4: (v, f) => { // dönme tablası (yandan): direk – yay dinamometresi – araba
        const s = f.svg(340, 200), ax = 170, yt = 120, xc = ax + v.r * 300;
        s.add(f.ground(20, 320, 186), f.rect(130, 170, 80, 16, "obj", 2), f.rect(165, 128, 10, 42, "obj"), f.rect(28, yt, 284, 8, "obj"),
          f.rect(166, 84, 8, 36, "obj"), f.line(174, 103, 177, 103), f.rect(177, 97, 30, 12, "obj", 2), f.line(185, 99, 185, 107, "thin"), f.line(192, 99, 192, 107, "thin"), f.line(199, 99, 199, 107, "thin"),
          f.line(207, 103, xc - 20, 103), f.nesne("cart", xc - 20, yt - 26, 40, 26, ""),
          f.dashed(ax, 82, ax, 52), f.dashed(xc, 92, xc, 52), f.dimH(ax, xc, 56, "r = " + f.n(v.r) + " m", false, true),
          f.text(160, 100, "F = " + f.n(v.F) + " N", { a: "end", halo: true }), f.text(xc, 80, "m = " + f.n(v.m) + " kg", { halo: true }),
          elipsYay(f, ax, 150, 30, 6, 20, 160, "thin"), f.arrow(ax - 26, 153.5, ax - 31, 151, "ln", 6));
        return s;
      },
      5: (v, f) => { // kontrol hatlı model uçak (üstten): ortada kişi, iki tel
        const s = f.svg(340, 250), cx = 150, cy = 130, R = v.r * 5.5, a = 35, [px, py] = ustNokta(cx, cy, R, a), [tx, ty] = teget(a);
        const ux = Math.cos(a * RAD), uy = -Math.sin(a * RAD), nx = -uy * 2, ny = ux * 2;
        s.add(f.text(14, 16, FC(f, "üstten görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut", size: 11 }),
          f.circle(cx, cy, R, "ghost"), f.circle(cx, cy, 12, "obj"), f.circle(cx, cy, 6, "thin"),
          f.line(cx + nx, cy + ny, px + nx, py + ny, "thin"), f.line(cx - nx, cy - ny, px - nx, py - ny, "thin"),
          f.line(px - tx * 12, py - ty * 12, px + tx * 15, py + ty * 15, "ln thick"), f.line(px + tx * 3 - ux * 16, py + ty * 3 - uy * 16, px + tx * 3 + ux * 16, py + ty * 3 + uy * 16, "ln thick"),
          f.line(px - tx * 11 - ux * 6, py - ty * 11 - uy * 6, px - tx * 11 + ux * 6, py - ty * 11 + uy * 6),
          f.arrow(px + tx * 20, py + ty * 20, px + tx * 54, py + ty * 54, "acc", 8), f.text(px + tx * 54 + 8, py + ty * 54, "v = ?", { a: "start", halo: true }),
          f.text((cx + px) / 2 - tx * 26, (cy + py) / 2 - ty * 26, "r = " + f.n(v.r) + " m", { halo: true }),
          f.text(px + ux * 24, py + uy * 24 + 14, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.text(14, 236, "T_{max} = " + f.n(v.Tm) + " N", { a: "start", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-yatay-ip-gerilme-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-yatay-ip", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "N", decimals: 2,
      scenarios: [
        { // k1: hava hokeyi masasında pime bağlı pak — sürat verilir, gerilme
          vars: { m: { values: [0.03, 0.04, 0.05] }, r: { values: [0.2, 0.25, 0.3, 0.4] }, v: { values: [1, 1.5, 2, 2.5] },
            T: "m * v * v / r", d1: "m * v / r", d2: "m * v * v", d3: "m * v * v / r + m * 10", d4: "m * v * v / (2 * r)" },
          where: [...ayri(["T", "d1", "d2", "d3", "d4"], 2), yd("T", 2), "T >= 0.1"],
          answer: "T", unit: "N", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir hava hokeyi masasında, kütlesi {m} kg olan bir pak, masanın ortasındaki pime bağlı {r} m uzunluğundaki hafif bir iple yatay çember üzerinde {v} m/s sabit süratle dönüyor. İpteki gerilme kuvveti kaç N'dur?",
            "On a frictionless horizontal air hockey table, a puck of mass {m} kg is tied to a pin at the centre of the table by a light string {r} m long and moves on a horizontal circle at a constant speed of {v} m/s. What is the tension in the string, in N?",
            "Auf einem reibungsfreien waagerechten Airhockeytisch ist ein Puck der Masse {m} kg mit einem leichten, {r} m langen Faden an einem Stift in der Tischmitte befestigt und bewegt sich mit der konstanten Geschwindigkeit {v} m/s auf einer waagerechten Kreisbahn. Wie groß ist die Fadenkraft in N?")),
          steps: X((w) => [
            w("Ağırlık ile masanın tepkisi düşeyde dengelenir; merkeze yönelen tek kuvvet ipin gerilmesidir: T = m·v²/r.",
              "Weight and the normal force of the table cancel vertically; the only force towards the centre is the tension: T = m·v²/r.",
              "Gewichtskraft und Normalkraft heben sich senkrecht auf; die einzige Kraft zur Mitte ist die Fadenkraft: T = m·v²/r."),
            w("T = {m} · {v}² / {r} = {T:2} N.", "T = {m} · {v}² / {r} = {T:2} N.", "T = {m} · {v}² / {r} = {T:2} N."),
          ]),
        },
        { // k2: buz pistinde kazığa bağlı kızak — tur süresi verilir, gerilme
          vars: { m: { values: [30, 35, 40, 45] }, r: { values: [4, 5, 6] }, P: { values: [6, 8, 10, 12] },
            T: "m * 36 * r / (P * P)", d1: "m * 6 * r / P", d2: "m * r / (P * P)", d3: "9 * m * r / (P * P)", d4: "m * 36 * r / (P * P) + m * 10" },
          where: [...ayri(["T", "d1", "d2", "d3", "d4"], 1), yd("T", 1)],
          answer: "T", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir buz pistinde, kızağıyla birlikte kütlesi {m} kg olan bir çocuk, buza çakılmış bir kazığa {r} m uzunluğundaki yatay bir iple bağlıdır. Kızak, kazığın çevresinde yatay çember üzerinde düzgün dönüyor ve bir turu {P} saniyede tamamlıyor. Buzun sürtünmesi önemsiz olduğuna göre ipteki gerilme kuvveti kaç N'dur? (π = 3)",
            "On an ice rink, a child on a sled (total mass {m} kg) is tied to a stake driven into the ice by a horizontal rope {r} m long. The sled moves uniformly on a horizontal circle around the stake and completes one turn in {P} s. Friction on the ice is negligible. What is the tension in the rope, in N? (π = 3)",
            "Auf einer Eisbahn ist ein Kind auf einem Schlitten (Gesamtmasse {m} kg) mit einem waagerechten, {r} m langen Seil an einem ins Eis geschlagenen Pflock befestigt. Der Schlitten bewegt sich gleichförmig auf einer waagerechten Kreisbahn um den Pflock und braucht für eine Runde {P} s. Die Reibung auf dem Eis ist vernachlässigbar. Wie groß ist die Seilkraft in N? (π = 3)")),
          steps: X((w) => [
            w("Açısal hız: ω = 2π / T<sub>tur</sub> = 2 · 3 / {P} = {=6/P:3} rad/s.", "Angular velocity: ω = 2π / T<sub>turn</sub> = 2 · 3 / {P} = {=6/P:3} rad/s.", "Winkelgeschwindigkeit: ω = 2π / T<sub>Runde</sub> = 2 · 3 / {P} = {=6/P:3} rad/s."),
            w("Merkezcil kuvveti ip sağlar: T = m·ω²·r = {m} · ({=6/P:3})² · {r} = {T:1} N.", "The rope provides the centripetal force: T = m·ω²·r = {m} · ({=6/P:3})² · {r} = {T:1} N.", "Das Seil liefert die Zentripetalkraft: T = m·ω²·r = {m} · ({=6/P:3})² · {r} = {T:1} N."),
          ]),
        },
        { // k3: sürtünmesiz masada lastik banda bağlı top — devir/dk verilir, bandın kuvveti
          vars: { m: { values: [50, 80, 100] }, r: { values: [20, 25, 30, 40] }, n: { values: [60, 90, 120] },
            T: "(m / 1000) * (n / 10) ^ 2 * (r / 100)", d1: "(m / 1000) * (n / 10) * (r / 100)", d2: "(m / 1000) * (n / 60) ^ 2 * (r / 100)", d3: "(m / 1000) * (n / 20) ^ 2 * (r / 100)", d4: "(m / 1000) * (n / 10) ^ 2 / (r / 100)" },
          where: [...ayri(["T", "d1", "d2", "d3", "d4"], 2), yd("T", 2), yd("d2", 2)],
          answer: "T", unit: "N", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Sürtünmesiz yatay bir masanın ortasındaki pime bir lastik bant, bandın ucuna da {m} g kütleli küçük bir top bağlanmıştır. Top, masa üzerinde yarıçapı {r} cm olan yatay bir çember çizerek dakikada {n} devir yapıyor. Lastik bandın topa uyguladığı kuvvet kaç N'dur? (π = 3)",
            "A rubber band is tied to a pin at the centre of a frictionless horizontal table, and a small ball of mass {m} g is attached to the end of the band. The ball moves on a horizontal circle of radius {r} cm on the table, making {n} revolutions per minute. What force does the rubber band exert on the ball, in N? (π = 3)",
            "An einem Stift in der Mitte eines reibungsfreien waagerechten Tisches ist ein Gummiband befestigt, an dessen Ende ein kleiner Ball der Masse {m} g hängt. Der Ball bewegt sich auf dem Tisch auf einer waagerechten Kreisbahn mit dem Radius {r} cm und macht {n} Umdrehungen pro Minute. Welche Kraft übt das Gummiband auf den Ball aus, in N? (π = 3)")),
          steps: X((w) => [
            w("f = {n}/60 = {=n/60:2} Hz; ω = 2π·f = 2 · 3 · {=n/60:2} = {=n/10:1} rad/s.", "f = {n}/60 = {=n/60:2} Hz; ω = 2π·f = 2 · 3 · {=n/60:2} = {=n/10:1} rad/s.", "f = {n}/60 = {=n/60:2} Hz; ω = 2π·f = 2 · 3 · {=n/60:2} = {=n/10:1} rad/s."),
            w("Birimleri çevir: m = {=m/1000:3} kg, r = {=r/100:2} m. Bandın kuvveti merkezcil kuvvettir: F = m·ω²·r = {=m/1000:3} · {=n/10:1}² · {=r/100:2} = {T:2} N.",
              "Convert the units: m = {=m/1000:3} kg, r = {=r/100:2} m. The band's force is the centripetal force: F = m·ω²·r = {=m/1000:3} · {=n/10:1}² · {=r/100:2} = {T:2} N.",
              "Einheiten umrechnen: m = {=m/1000:3} kg, r = {=r/100:2} m. Die Kraft des Bandes ist die Zentripetalkraft: F = m·ω²·r = {=m/1000:3} · {=n/10:1}² · {=r/100:2} = {T:2} N."),
          ]),
        },
        { // k4: ters — dönme tablası + yay dinamometresi: okunan kuvvetten açısal hız
          vars: { m: { values: [0.4, 0.5, 0.8] }, r: { values: [0.2, 0.25, 0.3, 0.4] }, w: { values: [3, 4, 5, 6] },
            F: "m * w * w * r", d1: "sqrt(F * r / m)", d2: "F / (m * r)", d3: "sqrt(F / m)", d4: "sqrt(2 * F / (m * r))" },
          where: ["F <= 10", tam("F", 2), ...ayri(["w", "d1", "d2", "d3", "d4"], 1)],
          answer: "w", unit: "rad/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir laboratuvar deneyinde, yatay bir dönme tablasının üstüne konan {m} kg kütleli bir araba, tablanın ortasındaki direğe bir yay dinamometresiyle bağlanıyor. Tabla döndürülünce araba, dönme ekseninden {r} m uzakta tablayla birlikte yatay çember çiziyor ve dinamometre {F} N gösteriyor. Sürtünme önemsiz olduğuna göre tablanın açısal hızı kaç rad/s'dir?",
            "In a laboratory experiment, a cart of mass {m} kg placed on a horizontal turntable is connected to a post at the centre of the table by a spring balance. When the table rotates, the cart moves with it on a horizontal circle {r} m from the rotation axis and the spring balance reads {F} N. Friction is negligible. What is the angular velocity of the table, in rad/s?",
            "In einem Laborversuch steht ein Wagen der Masse {m} kg auf einem waagerechten Drehtisch und ist über einen Federkraftmesser mit einer Stange in der Tischmitte verbunden. Dreht sich der Tisch, bewegt sich der Wagen mit ihm auf einer waagerechten Kreisbahn im Abstand {r} m von der Drehachse, und der Kraftmesser zeigt {F} N an. Reibung ist vernachlässigbar. Wie groß ist die Winkelgeschwindigkeit des Tisches in rad/s?")),
          steps: X((w) => [
            w("Dinamometrenin gösterdiği kuvvet arabaya merkeze doğru etki eden tek yatay kuvvettir: F = m·ω²·r.", "The reading of the spring balance is the only horizontal force on the cart, directed to the centre: F = m·ω²·r.", "Die Anzeige des Kraftmessers ist die einzige waagerechte Kraft auf den Wagen, zur Mitte gerichtet: F = m·ω²·r."),
            w("ω² = F / (m·r) = {F} / ({m} · {r}) = {=F/(m*r):2} → ω = {w:1} rad/s.", "ω² = F / (m·r) = {F} / ({m} · {r}) = {=F/(m*r):2} → ω = {w:1} rad/s.", "ω² = F / (m·r) = {F} / ({m} · {r}) = {=F/(m*r):2} → ω = {w:1} rad/s."),
          ]),
        },
        { // k5: ters — kontrol hatlı model uçak: tellerin dayanabileceği en büyük gerilmeden en büyük sürat
          vars: { m: { values: [0.6, 0.8, 1, 1.2] }, r: { values: [12, 15, 16, 18, 20] }, v: { values: [20, 24, 25, 30] },
            Tm: "m * v * v / r", d1: "sqrt(2 * Tm * r / m)", d2: "sqrt(Tm / (m * r))", d3: "Tm * r / m", d4: "sqrt(Tm / m)" },
          where: [tam("Tm", 1), "Tm <= 80", ...ayri(["v", "d1", "d2", "d3", "d4"], 0)],
          answer: "v", unit: "m/s", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kontrol hatlı bir model uçak, ortada duran kişinin tuttuğu {r} m uzunluğundaki teller sayesinde yatay bir çember üzerinde uçuyor. Uçağın kütlesi {m} kg, tellerin birlikte dayanabileceği en büyük gerilme kuvveti {Tm} N'dur. Teller yatay kabul edildiğine ve uçağın ağırlığını kanatların taşıma kuvveti dengelediğine göre teller kopmadan uçağın çıkabileceği en büyük sürat kaç m/s'dir?",
            "A control-line model plane flies on a horizontal circle, held by lines {r} m long that a person standing at the centre holds. The plane has a mass of {m} kg, and the greatest tension the lines can withstand together is {Tm} N. Take the lines as horizontal, with the weight of the plane balanced by the lift of the wings. What is the greatest speed, in m/s, the plane can reach without the lines breaking?",
            "Ein Fesselflugmodell fliegt auf einer waagerechten Kreisbahn, gehalten von {r} m langen Leinen, die eine Person in der Mitte hält. Das Flugzeug hat die Masse {m} kg, und die Leinen halten zusammen höchstens eine Zugkraft von {Tm} N aus. Die Leinen gelten als waagerecht, die Gewichtskraft wird vom Auftrieb der Flügel ausgeglichen. Welche größte Geschwindigkeit in m/s kann das Flugzeug erreichen, ohne dass die Leinen reißen?")),
          steps: X((w) => [
            w("Merkezcil kuvveti teller sağlar: m·v²/r = T. En büyük süratte T = T<sub>max</sub> olur.", "The lines provide the centripetal force: m·v²/r = T. At the greatest speed T = T<sub>max</sub>.", "Die Leinen liefern die Zentripetalkraft: m·v²/r = T. Bei der größten Geschwindigkeit ist T = T<sub>max</sub>."),
            w("v<sub>max</sub> = √(T<sub>max</sub>·r / m) = √({Tm} · {r} / {m}) = √{=Tm*r/m} = {v} m/s.", "v<sub>max</sub> = √(T<sub>max</sub>·r / m) = √({Tm} · {r} / {m}) = √{=Tm*r/m} = {v} m/s.", "v<sub>max</sub> = √(T<sub>max</sub>·r / m) = √({Tm} · {r} / {m}) = √{=Tm*r/m} = {v} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-duz-viraj-surtunme-kolay: düz virajda merkezcil kuvveti statik sürtünme sağlar — m·v²/r ≤ μ·m·g ----------
  { // aile cembersel-duz-viraj
    // yol: (cx, cy) merkezli, R yarıçaplı yol ekseni; w yarı genişlik; a0 → a1 (matematik derecesi, saat yönü tersi)
    const yol = (f, cx, cy, R, w, a0, a1, cls = "ln") => {
      const yay = (rr, c) => { const [x0, y0] = ustNokta(cx, cy, rr, a0), [x1, y1] = ustNokta(cx, cy, rr, a1); return f.path(`M ${q1(x0)} ${q1(y0)} A ${rr} ${rr} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${q1(x1)} ${q1(y1)}`, c); };
      return yay(R + w, cls) + yay(R - w, cls) + yay(R, "dash");
    };
    // tepe noktasındaki araç (üstten; sola gider) + hız oku + yarıçap çizgisi + etiketler
    const ortak = (f, s, cx, cy, R, arac, o) => {
      const y = cy - R;
      s.add(f.line(cx, cy, cx, y + 12, "dash"), f.dot(cx, cy, 3), f.text(cx - 8, cy - 2, "O", { a: "end", halo: true }), arac,
        f.arrow(cx - 26, y, cx - 62, y, "acc", 8), f.text(cx - 44, y - 28, o.vEt, { halo: true }),
        o.rPos ? f.text(o.rPos[0], o.rPos[1], o.rEt, { halo: true }) : f.text(cx + 8, cy - 8, o.rEt, { a: "start", halo: true }));
      if (o.ek) s.add(o.ek);
      return s;
    };
    const otoUst = (f, x, y, w = 34) => f.rect(x - w / 2, y - 8, w, 16, "obj", 4) + f.rect(x - w * 0.22, y - 6, w * 0.22, 12, "thin", 2) + f.line(x - w / 2 + 5, y - 10, x - w / 2 + 11, y - 10, "ln thick") + f.line(x + w / 2 - 11, y - 10, x + w / 2 - 5, y - 10, "ln thick") + f.line(x - w / 2 + 5, y + 10, x - w / 2 + 11, y + 10, "ln thick") + f.line(x + w / 2 - 11, y + 10, x + w / 2 - 5, y + 10, "ln thick");
    const figs = {
      1: (v, f) => { // kuru asfalt: otomobil
        const s = f.svg(340, 244), cx = 170, cy = 222, R = 70 + (v.r - 50) * 0.8;
        s.add(yol(f, cx, cy, R, 16, 25, 155), f.text(330, 236, FC(f, "kuru asfalt", "dry asphalt", "trockener Asphalt"), { a: "end", cls: "mut", size: 11 }));
        return ortak(f, s, cx, cy, R, otoUst(f, cx, cy - R), { vEt: "v = " + f.n(v.v) + " m/s", rEt: "r = " + f.n(v.r) + " m",
          ek: f.text(10, 16, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }) });
      },
      2: (v, f) => { // ıslak yol: yağmur
        const s = f.svg(340, 244), cx = 170, cy = 222, R = 70 + (v.r - 25) * 0.45;
        s.add(yol(f, cx, cy, R, 16, 25, 155));
        for (const [x, y] of [[40, 30], [90, 18], [250, 24], [300, 40], [60, 100], [280, 110], [24, 160], [316, 170]]) s.add(f.line(x, y, x - 5, y + 12, "thin"));
        s.add(f.text(330, 236, FC(f, "ıslak yol", "wet road", "nasse Straße"), { a: "end", cls: "mut", size: 11 }), f.text(10, 236, "μ = " + f.n(v.mu), { a: "start", halo: true }));
        return ortak(f, s, cx, cy, R, otoUst(f, cx, cy - R), { vEt: "v_{max} = ?", rEt: "r = " + f.n(v.r) + " m" });
      },
      3: (v, f) => { // buzlu yol: bisiklet (yarıçap soruluyor; çizim ölçeksiz)
        const s = f.svg(340, 244), cx = 170, cy = 222, R = 104, y = cy - R;
        s.add(yol(f, cx, cy, R, 14, 25, 155), f.text(330, 236, FC(f, "buzlu yol", "icy road", "vereiste Straße"), { a: "end", cls: "mut", size: 11 }),
          f.text(10, 236, "μ = " + f.n(v.mu), { a: "start", halo: true }));
        const bis = f.line(cx - 18, y, cx + 18, y, "ln thick") + f.line(cx - 22, y, cx - 12, y, "ln thick") + f.line(cx + 12, y, cx + 22, y, "ln thick") + f.line(cx - 12, y - 7, cx - 12, y + 7) + f.circle(cx + 2, y, 5, "obj");
        return ortak(f, s, cx, cy, R, bis, { vEt: "v = " + f.n(v.v) + " m/s", rEt: "r = ?" });
      },
      4: (v, f) => { // karting: firkete viraj, dışta lastik bariyerler
        const s = f.svg(340, 236), cx = 170, cy = 134, R = 50 + (v.r - 12) * 2.3, w = 14;
        s.add(yol(f, cx, cy, R, w, -28, 208));
        for (const a of [-10, 25, 155, 190]) { const [x, y] = ustNokta(cx, cy, R + w + 9, a); s.add(f.circle(x, y, 6, "obj"), f.circle(x, y, 2.5, "thin")); }
        const y = cy - R, kart = f.rect(cx - 14, y - 7, 28, 14, "obj", 3) + f.rect(cx - 16, y - 11, 7, 4, "obj") + f.rect(cx + 9, y - 11, 7, 4, "obj") + f.rect(cx - 16, y + 7, 7, 4, "obj") + f.rect(cx + 9, y + 7, 7, 4, "obj") + f.circle(cx + 2, y, 4, "thin");
        s.add(f.text(330, 226, "μ = " + f.n(v.mu), { a: "end", halo: true }));
        return ortak(f, s, cx, cy, R, kart, { vEt: "v_{max} = ?", rEt: "r = " + f.n(v.r) + " m", rPos: [cx, cy + 0.47 * (R + w) + 18] });
      },
      5: (v, f) => { // dönel kavşak: orta ada + kamyon
        const s = f.svg(340, 262), cx = 170, cy = 138, R = 66 + (v.r - 20) * 1.4, y = cy - R;
        s.add(f.circle(cx, cy, R + 18), f.circle(cx, cy, R - 18, "obj"), f.circle(cx, cy, R, "ghost"),
          f.line(cx + R + 18, cy, 336, cy), f.line(4, cy, cx - R - 18, cy), f.line(cx, cy + R + 18, cx, 260));
        const kam = f.rect(cx - 22, y - 8, 30, 16, "obj", 2) + f.rect(cx - 26, y - 7, 4, 14, "obj", 1) + f.rect(cx + 10, y - 7, 12, 14, "obj", 3);
        s.add(f.text(10, 16, "m = " + f.n(v.mt) + FC(f, " ton", " t", " t"), { a: "start", halo: true }), f.text(330, 16, "μ = " + f.n(v.mu), { a: "end", halo: true }));
        return ortak(f, s, cx, cy, R, kam, { vEt: "v = " + f.n(v.v) + " m/s", rEt: "r = " + f.n(v.r) + " m" });
      },
    };
    const G10 = ["(g = 10 m/s²)", "(g = 10 m/s²)", "(g = 10 m/s²)"];
    QB.add({
      id: "fiz12-cembersel-duz-viraj-surtunme-kolay", subject: "fizik", topic: "cembersel", grade: 12, level: 1,
      aile: "cembersel-duz-viraj", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "", decimals: 2,
      scenarios: [
        { // k1: kuru asfaltta otomobil — en küçük sürtünme katsayısı
          vars: { m: { values: [1000, 1200, 1400, 1500] }, v: { values: [15, 20, 25] }, r: { values: [50, 60, 80, 100, 125] },
            mu: "v * v / (10 * r)", d1: "v * v / (20 * r)", d2: "10 * r / (v * v)", d3: "v / sqrt(10 * r)", d4: "2 * v * v / (10 * r)" },
          where: ["mu >= 0.3", "mu <= 0.8", tam("mu", 2), ...ayri(["mu", "d1", "d2", "d3", "d4"], 2)],
          answer: "mu", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Kütlesi {m} kg olan bir otomobil, kuru asfalt bir yolda yarıçapı {r} m olan düz (eğimsiz) bir virajı {v} m/s sabit süratle dönüyor. Otomobilin kaymadan dönebilmesi için lastiklerle yol arasındaki statik sürtünme katsayısı en az kaç olmalıdır? " + G10[0],
            "A car of mass {m} kg takes a flat (unbanked) bend of radius {r} m on a dry asphalt road at a constant speed of {v} m/s. What is the smallest coefficient of static friction between the tyres and the road that lets the car take the bend without skidding? " + G10[1],
            "Ein Auto der Masse {m} kg fährt auf trockenem Asphalt mit der konstanten Geschwindigkeit {v} m/s durch eine ebene (nicht überhöhte) Kurve mit dem Radius {r} m. Wie groß muss die Haftreibungszahl zwischen Reifen und Straße mindestens sein, damit das Auto nicht rutscht? " + G10[2])),
          steps: X((w) => [
            w("Düz virajda merkeze yönelen tek yatay kuvvet statik sürtünmedir: m·v²/r ≤ μ·m·g. Kütle sadeleşir.", "On a flat bend the only horizontal force towards the centre is static friction: m·v²/r ≤ μ·m·g. The mass cancels.", "In einer ebenen Kurve ist die Haftreibung die einzige waagerechte Kraft zur Mitte: m·v²/r ≤ μ·m·g. Die Masse kürzt sich."),
            w("μ<sub>min</sub> = v² / (g·r) = {v}² / (10 · {r}) = {mu:2}.", "μ<sub>min</sub> = v² / (g·r) = {v}² / (10 · {r}) = {mu:2}.", "μ<sub>min</sub> = v² / (g·r) = {v}² / (10 · {r}) = {mu:2}."),
          ]),
        },
        { // k2: yağmurda ıslak yol — verilen μ ile en büyük sürat
          vars: { mu: { values: [0.25, 0.3, 0.4] }, r: { values: [25, 27, 40, 48, 64, 75, 90, 100, 108, 160] },
            v: "sqrt(10 * mu * r)", d1: "sqrt(mu * r)", d2: "10 * mu * r", d3: "sqrt(2 * 10 * mu * r)", d4: "sqrt(10 * r)" },
          where: [tam("v", 0), ...ayri(["v", "d1", "d2", "d3", "d4"], 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Yağmurlu bir günde ıslak yolda lastiklerle yol arasındaki statik sürtünme katsayısı {mu} değerine düşüyor. Bir otomobil, yarıçapı {r} m olan düz (eğimsiz) bir virajı kaymadan en çok kaç m/s süratle dönebilir? " + G10[0],
            "On a rainy day, the coefficient of static friction between the tyres and the wet road drops to {mu}. What is the greatest speed, in m/s, at which a car can take a flat (unbanked) bend of radius {r} m without skidding? " + G10[1],
            "An einem Regentag sinkt die Haftreibungszahl zwischen Reifen und nasser Straße auf {mu}. Mit welcher Geschwindigkeit in m/s kann ein Auto eine ebene (nicht überhöhte) Kurve mit dem Radius {r} m höchstens durchfahren, ohne zu rutschen? " + G10[2])),
          steps: X((w) => [
            w("Sınırda gereken merkezcil kuvvet, en büyük statik sürtünmeye eşittir: m·v<sub>max</sub>²/r = μ·m·g.", "At the limit the required centripetal force equals the maximum static friction: m·v<sub>max</sub>²/r = μ·m·g.", "Im Grenzfall ist die nötige Zentripetalkraft gleich der maximalen Haftreibung: m·v<sub>max</sub>²/r = μ·m·g."),
            w("v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = √{=10*mu*r} = {v} m/s.", "v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = √{=10*mu*r} = {v} m/s.", "v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = √{=10*mu*r} = {v} m/s."),
          ]),
        },
        { // k3: buzlu yolda bisiklet — en küçük dönüş yarıçapı
          vars: { v: { values: [4, 5, 6] }, mu: { values: [0.1, 0.2, 0.25] },
            r: "v * v / (10 * mu)", d1: "v / (10 * mu)", d2: "v * v / mu", d3: "v * v / (20 * mu)", d4: "2 * v * v / (10 * mu)" },
          where: [tam("r", 1), ...ayri(["r", "d1", "d2", "d3", "d4"], 1)],
          answer: "r", unit: "m", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Buzlu bir yolda {v} m/s süratle giden bir bisikletli, düz (eğimsiz) bir dönemece giriyor. Lastiklerle buz arasındaki statik sürtünme katsayısı {mu} olduğuna göre bisikletli bu süratle kaymadan en az kaç m yarıçaplı bir yay çizerek dönebilir? " + G10[0],
            "A cyclist riding at {v} m/s on an icy road enters a flat (unbanked) bend. The coefficient of static friction between the tyres and the ice is {mu}. What is the smallest radius, in m, of the arc on which the cyclist can turn at this speed without skidding? " + G10[1],
            "Ein Radfahrer fährt auf einer vereisten Straße mit {v} m/s in eine ebene (nicht überhöhte) Kurve. Die Haftreibungszahl zwischen Reifen und Eis beträgt {mu}. Welchen kleinsten Radius in m darf der Bogen haben, damit der Radfahrer bei dieser Geschwindigkeit nicht rutscht? " + G10[2])),
          steps: X((w) => [
            w("Kaymama koşulu: m·v²/r ≤ μ·m·g. Yarıçap küçüldükçe gereken kuvvet büyür; en küçük yarıçapta eşitlik vardır.", "No-skid condition: m·v²/r ≤ μ·m·g. A smaller radius needs a larger force; at the smallest radius the two are equal.", "Haftbedingung: m·v²/r ≤ μ·m·g. Je kleiner der Radius, desto größer die nötige Kraft; beim kleinsten Radius gilt Gleichheit."),
            w("r<sub>min</sub> = v² / (μ·g) = {v}² / ({mu} · 10) = {r:1} m.", "r<sub>min</sub> = v² / (μ·g) = {v}² / ({mu} · 10) = {r:1} m.", "r<sub>min</sub> = v² / (μ·g) = {v}² / ({mu} · 10) = {r:1} m."),
          ]),
        },
        { // k4: kartingde keskin viraj — en büyük sürat km/h
          vars: { mu: { values: [0.8, 0.9, 1, 1.1] }, r: { values: [12, 15, 18, 20, 25] },
            vk: "sqrt(10 * mu * r) * 3.6", d1: "sqrt(10 * mu * r)", d2: "sqrt(mu * r) * 3.6", d3: "sqrt(10 * mu * r) / 3.6", d4: "sqrt(20 * mu * r) * 3.6" },
          where: [yd("vk", 0), ...ayri(["vk", "d1", "d2", "d3", "d4"], 0)],
          answer: "vk", unit: "km/h", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir karting pistinde yarıçapı {r} m olan düz (eğimsiz) keskin bir viraj var. Kartın lastikleriyle pist arasındaki statik sürtünme katsayısı {mu} olduğuna göre kart bu virajı kaymadan en çok kaç km/h süratle dönebilir? (g = 10 m/s²; 1 m/s = 3,6 km/h)",
            "A karting track has a sharp flat (unbanked) bend of radius {r} m. The coefficient of static friction between the kart's tyres and the track is {mu}. What is the greatest speed, in km/h, at which the kart can take the bend without skidding? (g = 10 m/s²; 1 m/s = 3.6 km/h)",
            "Auf einer Kartbahn gibt es eine enge, ebene (nicht überhöhte) Kurve mit dem Radius {r} m. Die Haftreibungszahl zwischen den Reifen des Karts und der Bahn beträgt {mu}. Mit welcher Geschwindigkeit in km/h kann das Kart die Kurve höchstens durchfahren, ohne zu rutschen? (g = 10 m/s²; 1 m/s = 3,6 km/h)")),
          steps: X((w) => [
            w("Sınırda m·v²/r = μ·m·g → v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(10*mu*r):2} m/s.", "At the limit m·v²/r = μ·m·g → v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(10*mu*r):2} m/s.", "Im Grenzfall m·v²/r = μ·m·g → v<sub>max</sub> = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(10*mu*r):2} m/s."),
            w("km/h birimine çevir: {=sqrt(10*mu*r):2} · 3,6 ≈ {vk:0} km/h.", "Convert to km/h: {=sqrt(10*mu*r):2} · 3.6 ≈ {vk:0} km/h.", "In km/h umrechnen: {=sqrt(10*mu*r):2} · 3,6 ≈ {vk:0} km/h."),
          ]),
        },
        { // k5: dönel kavşakta kamyon — gerçekte etki eden statik sürtünme kuvveti (μ·m·g değil)
          vars: { mt: { values: [8, 10, 12, 15] }, v: { values: [6, 8, 10] }, r: { values: [20, 25, 30, 40] }, mu: { values: [0.5, 0.6, 0.7] },
            F: "mt * v * v / r", d1: "mu * mt * 10", d2: "mt * v / r", d3: "mt * 10", d4: "mt * v * v / (2 * r)" },
          where: ["v * v < mu * 10 * r", yd("F", 1), ...ayri(["F", "d1", "d2", "d3", "d4"], 1)],
          answer: "F", unit: "kN", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kütlesi {mt} ton olan bir kamyon, düz (eğimsiz) bir dönel kavşakta yarıçapı {r} m olan çember üzerinde {v} m/s sabit süratle kaymadan dönüyor. Lastiklerle yol arasındaki statik sürtünme katsayısı {mu} olduğuna göre yolun kamyona uyguladığı sürtünme kuvveti kaç kN'dur? " + G10[0],
            "A truck of mass {mt} t drives without skidding around a flat (unbanked) roundabout on a circle of radius {r} m at a constant speed of {v} m/s. The coefficient of static friction between the tyres and the road is {mu}. What is the friction force the road exerts on the truck, in kN? " + G10[1],
            "Ein Lkw der Masse {mt} t fährt ohne zu rutschen mit der konstanten Geschwindigkeit {v} m/s auf einer Kreisbahn mit dem Radius {r} m durch einen ebenen (nicht überhöhten) Kreisverkehr. Die Haftreibungszahl zwischen Reifen und Straße beträgt {mu}. Wie groß ist die Reibungskraft der Straße auf den Lkw in kN? " + G10[2])),
          steps: X((w) => [
            w("En büyük statik sürtünme: μ·m·g = {mu} · {=mt*1000} · 10 = {=mu*mt*10:1} kN. Gereken merkezcil kuvvet bundan küçükse kamyon kaymaz ve sürtünme yalnız gerektiği kadar olur.", "Maximum static friction: μ·m·g = {mu} · {=mt*1000} · 10 = {=mu*mt*10:1} kN. If the required centripetal force is smaller, the truck does not skid and friction is only as large as needed.", "Maximale Haftreibung: μ·m·g = {mu} · {=mt*1000} · 10 = {=mu*mt*10:1} kN. Ist die nötige Zentripetalkraft kleiner, rutscht der Lkw nicht, und die Reibung ist nur so groß wie nötig."),
            w("f<sub>s</sub> = m·v²/r = {=mt*1000} · {v}² / {r} = {=mt*1000*v*v/r:0} N = {F:1} kN; bu değer {=mu*mt*10:1} kN değerinden küçüktür.", "f<sub>s</sub> = m·v²/r = {=mt*1000} · {v}² / {r} = {=mt*1000*v*v/r:0} N = {F:1} kN, which is less than {=mu*mt*10:1} kN.", "f<sub>H</sub> = m·v²/r = {=mt*1000} · {v}² / {r} = {=mt*1000*v*v/r:0} N = {F:1} kN; das ist kleiner als {=mu*mt*10:1} kN."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-rotor-duvar-orta: dönen duvar — N = m·ω²·r merkezcil; kaymama μ·N ≥ m·g (ters sorular) ----------
  { // aile cembersel-rotor
    const eksen = (f, x, y1, y2) => f.dashed(x, y1, x, y2);
    // üstte dönme yönü: önde (alt yarı) sağa giden elips yay + ok başı
    const ustDon = (f, cx, y, rx) => elipsYay(f, cx, y, rx, 8, 30, 150, "thin") + f.arrow(cx - rx * 0.87 + 3, y + 4.6, cx - rx * 0.87 - 2, y + 3.2, "ln", 6);
    const figs = {
      1: (v, f) => { // lunapark rotoru (kesit): taban çekilmiş, kişi duvara yapışık
        const s = f.svg(340, 244), cx = 170, R = v.r * 45, xl = cx - R, xr = cx + R;
        s.add(f.line(xl, 52, xl, 200, "ln thick"), f.line(xr, 52, xr, 200, "ln thick"), f.dashed(xl, 200, xr, 200), f.rect(xl + 6, 222, 2 * R - 12, 8, "obj"),
          eksen(f, cx, 44, 236), ustDon(f, cx, 60, R - 10), f.kisi(xr - 9, 194, 46, -1),
          f.dashed(xl, 50, xl, 28), f.dashed(xr, 50, xr, 28), f.dimH(cx, xr, 32, "r = " + f.n(v.r) + " m", false, true),
          f.text(xl + 8, 192, FC(f, "eski taban", "old floor", "alter Boden"), { a: "start", cls: "mut", size: 11 }),
          f.text(328, 16, "μ = " + f.n(v.mu), { a: "end", halo: true }), f.text(12, 16, "n_{min} = ?", { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // üstten yüklemeli çamaşır makinesi: kazan duvarında ıslak çorap
        const s = f.svg(340, 250), cx = 170, Rp = v.D * 1.5, xl = cx - Rp, xr = cx + Rp;
        s.add(f.rect(40, 34, 260, 210, "obj", 8), f.line(xl, 62, xl, 196), f.line(xr, 62, xr, 196), f.line(xl, 196, xr, 196));
        for (let y = 76; y < 190; y += 18) s.add(f.circle(xl + 5, y, 1.6, "thin"), f.circle(xr - 5, y, 1.6, "thin"));
        s.add(eksen(f, cx, 50, 206), ustDon(f, cx, 66, Rp - 12), f.rect(xr - 12, 112, 8, 26, "obj", 3), f.path(`M ${xr - 12} 136 Q ${xr - 18} 144 ${xr - 10} 146`, "ln"),
          f.dashed(xl, 58, xl, 16), f.dashed(xr, 58, xr, 16), f.dimH(xl, xr, 20, "D = " + f.n(v.D) + " cm", false, true),
          f.text(cx, 224, devDk(f, v.n), { halo: true }));
        return s;
      },
      3: (v, f) => { // dönme tablasındaki silindir kova: iç duvarda küp
        const s = f.svg(340, 236), cx = 170, Rp = v.r * 400, xl = cx - Rp, xr = cx + Rp;
        s.add(f.line(xl, 86, xl, 186), f.line(xr, 86, xr, 186), f.line(xl, 186, xr, 186), f.rect(xl - 4, 82, 8, 6, "obj"), f.rect(xr - 4, 82, 8, 6, "obj"),
          f.rect(cx - 96, 188, 192, 8, "obj"), f.rect(cx - 5, 196, 10, 20, "obj"), f.rect(cx - 40, 216, 80, 10, "obj", 2), eksen(f, cx, 70, 186),
          f.rect(xr - 15, 128, 14, 14, "obj"), ustDon(f, cx, 98, Rp - 12),
          f.dashed(xr, 80, xr, 58), f.dimH(cx, xr, 62, "r = " + f.n(v.r) + " m", false, true), f.dashed(cx, 66, cx, 58),
          f.text(12, 18, "ω = " + f.n(v.w) + " rad/s", { a: "start", halo: true }),
          f.text(328, 18, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }), f.text(328, 38, "μ = " + f.n(v.mu), { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // dönen silindir uzay istasyonu (kesit): astronot dış duvarın iç yüzeyinde
        const s = f.svg(340, 236), cx = 170, cy = 116, R = 40 + v.r * 0.18, Ri = R - 10;
        s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, Ri, "obj"), f.circle(cx, cy, 9, "obj"));
        for (const a of [45, 135, 225, 315]) { const [x1, y1] = ustNokta(cx, cy, 9, a), [x2, y2] = ustNokta(cx, cy, Ri, a); s.add(f.line(x1, y1, x2, y2, "thin")); }
        const h = Math.min(26, Ri * 0.55), yb = cy + Ri;
        s.add(f.kisi(cx - 4, yb, h, 1), f.arrow(cx + 14, yb - 2, cx + 14, yb - h - 4, "acc", 7), f.text(cx + 22, yb - h / 2 - 4, "N", { a: "start", halo: true }),
          donOk(f, cx, cy, Ri * 0.55, 200, 120, "thin"),
          f.line(cx, cy, cx + R * 0.707, cy - R * 0.707, "dash"), f.text(cx + R * 0.707 + 6, cy - R * 0.707 - 8, "r = " + f.n(v.r) + " m", { a: "start", halo: true }),
          f.text(12, 18, FC(f, "T = ?", "T = ?", "T = ?"), { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // bilim şenliği: dönen silindir tel kafes, iç yüzeyde oyuncak figür
        const s = f.svg(340, 244), cx = 170, Rp = v.r * 230, xl = cx - Rp, xr = cx + Rp, yt = 48, yb = 176;
        s.add(elipsYay(f, cx, yt, Rp, 10, 0, 360, "ln"), elipsYay(f, cx, yb, Rp, 10, 0, 180, "ln"), elipsYay(f, cx, yb, Rp, 10, 180, 360, "dash"));
        for (const a of [0, 30, 60, 90, 120, 150, 180]) { const x = cx + Rp * Math.cos(a * RAD), dy = 10 * Math.sin(a * RAD); s.add(f.line(x, yt + dy, x, yb + dy, a === 0 || a === 180 ? "ln" : "thin")); }
        s.add(elipsYay(f, cx, 214, Rp - 6, 9, 0, 360, "thin"), eksen(f, cx, 26, 232), f.kisi(xr - 9, 128, 30, -1),
          f.arrow(cx - Rp * 0.5 - 6, yt + 9, cx - Rp * 0.5 - 14, yt + 8, "ln", 6),
          f.dashed(cx, 36, cx, 20), f.dashed(xr, 44, xr, 20), f.dimH(cx, xr, 24, "r = " + f.n(v.r) + " m", false, true),
          f.text(12, 236, FC(f, "indirilen taban", "lowered floor", "abgesenkter Boden"), { a: "start", cls: "mut", size: 11 }),
          f.text(12, 16, "μ = " + f.n(v.mu), { a: "start", halo: true }), f.text(328, 236, "v_{min} = ?", { a: "end", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-rotor-duvar-orta", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-rotor", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "", decimals: 2,
      scenarios: [
        { // k1: lunapark rotoru — kaymamak için en küçük devir/dk
          vars: { mu: { values: [0.4, 0.5, 0.6] }, r: { values: [2, 2.5, 3] },
            n: "10 * sqrt(10 / (mu * r))", d1: "60 * sqrt(10 / (mu * r))", d2: "100 / (mu * r)", d3: "10 * sqrt(10 * mu / r)", d4: "10 * sqrt(10 / r)" },
          where: [yd("n", 0), ...ayri(["n", "d1", "d2", "d3", "d4"], 0)],
          answer: "n", unit: { tr: "dev/dk", en: "rpm", de: "U/min" }, decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Lunaparktaki rotor oyuncağında, yarıçapı {r} m olan düşey eksenli silindir biçimli oda kendi ekseni çevresinde döndürülüyor. Oda yeterince hızlanınca taban aşağı çekiliyor ve insanlar duvara yapışık kalıyor. İnsanların sırtı ile duvar arasındaki statik sürtünme katsayısı {mu} olduğuna göre insanların aşağı kaymaması için oda dakikada en az kaç devir yapmalıdır? (g = 10 m/s², π = 3)",
            "In the rotor ride at an amusement park, a cylindrical room of radius {r} m with a vertical axis spins about its axis. Once the room is fast enough, the floor is lowered and the riders stay pressed against the wall. The coefficient of static friction between a rider's back and the wall is {mu}. At least how many revolutions per minute must the room make so that the riders do not slide down? (g = 10 m/s², π = 3)",
            "Im Rotor auf einem Rummelplatz dreht sich ein zylindrischer Raum mit dem Radius {r} m um seine senkrechte Achse. Ist er schnell genug, wird der Boden abgesenkt, und die Fahrgäste bleiben an der Wand haften. Die Haftreibungszahl zwischen Rücken und Wand beträgt {mu}. Wie viele Umdrehungen pro Minute muss der Raum mindestens machen, damit die Fahrgäste nicht nach unten rutschen? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Duvarın tepkisi merkezcil kuvvettir: N = m·ω²·r. Düşmeme koşulu μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = {=sqrt(10/(mu*r)):2} rad/s.",
              "The normal force of the wall is the centripetal force: N = m·ω²·r. No-slip condition μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = {=sqrt(10/(mu*r)):2} rad/s.",
              "Die Normalkraft der Wand ist die Zentripetalkraft: N = m·ω²·r. Haftbedingung μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = {=sqrt(10/(mu*r)):2} rad/s."),
            w("f = ω / (2π) = {=sqrt(10/(mu*r)):2} / 6 Hz; dakikada n = 60·f = 10·ω ≈ {n:0} devir.", "f = ω / (2π) = {=sqrt(10/(mu*r)):2} / 6 Hz; per minute n = 60·f = 10·ω ≈ {n:0} revolutions.", "f = ω / (2π) = {=sqrt(10/(mu*r)):2} / 6 Hz; pro Minute n = 60·f = 10·ω ≈ {n:0} Umdrehungen."),
          ]),
        },
        { // k2: çamaşır makinesi kazanında ıslak çorap — kazan çapı ve devirden en küçük sürtünme katsayısı
          vars: { n: { values: [90, 100, 120, 150] }, D: { values: [40, 50, 60] },
            mu: "10 / ((n / 10) ^ 2 * (D / 200))", d1: "10 / ((n / 10) ^ 2 * (D / 100))", d2: "10 / ((n / 10) * (D / 200))", d3: "10 / ((n / 60) ^ 2 * (D / 200))", d4: "(n / 10) ^ 2 * (D / 200) / 10" },
          where: ["mu >= 0.1", "mu <= 0.9", yd("mu", 2), ...ayri(["mu", "d1", "d2", "d3", "d4"], 2)],
          answer: "mu", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Üstten yüklemeli bir çamaşır makinesinin düşey eksenli silindir kazanının iç çapı {D} cm'dir. Kazan dakikada {n} devirle dönerken ıslak bir çorap kazanın yan duvarına yapışık kalıyor ve aşağı kaymıyor. Çorap ile kazan duvarı arasındaki statik sürtünme katsayısı en az kaç olmalıdır? (g = 10 m/s², π = 3)",
            "The cylindrical drum of a top-loading washing machine has a vertical axis and an inner diameter of {D} cm. While the drum turns at {n} revolutions per minute, a wet sock stays pressed against the side wall and does not slide down. What is the smallest possible coefficient of static friction between the sock and the drum wall? (g = 10 m/s², π = 3)",
            "Die zylindrische Trommel eines Toplader-Waschautomaten hat eine senkrechte Achse und einen Innendurchmesser von {D} cm. Während sich die Trommel mit {n} Umdrehungen pro Minute dreht, bleibt eine nasse Socke an der Seitenwand haften und rutscht nicht nach unten. Wie groß muss die Haftreibungszahl zwischen Socke und Trommelwand mindestens sein? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("r = D/2 = {=D/200:2} m; ω = 2π·n/60 = {=n/10:1} rad/s. Duvarın tepkisi: N = m·ω²·r = m · {=(n/10)^2*D/200:2} (N/kg).", "r = D/2 = {=D/200:2} m; ω = 2π·n/60 = {=n/10:1} rad/s. Normal force of the wall: N = m·ω²·r = m · {=(n/10)^2*D/200:2} (N/kg).", "r = D/2 = {=D/200:2} m; ω = 2π·n/60 = {=n/10:1} rad/s. Normalkraft der Wand: N = m·ω²·r = m · {=(n/10)^2*D/200:2} (N/kg)."),
            w("Kaymama: μ·m·ω²·r ≥ m·g → μ<sub>min</sub> = g / (ω²·r) = 10 / {=(n/10)^2*D/200:2} = {mu:2}.", "No slip: μ·m·ω²·r ≥ m·g → μ<sub>min</sub> = g / (ω²·r) = 10 / {=(n/10)^2*D/200:2} = {mu:2}.", "Kein Rutschen: μ·m·ω²·r ≥ m·g → μ<sub>min</sub> = g / (ω²·r) = 10 / {=(n/10)^2*D/200:2} = {mu:2}."),
          ]),
        },
        { // k3: dönen kovanın iç duvarındaki küp — etkiyen sürtünme kuvveti (μ·N değil, m·g)
          vars: { m: { values: [0.05, 0.08, 0.1, 0.12, 0.15, 0.2] }, w: { values: [6, 8, 10] }, r: { values: [0.12, 0.15, 0.2] }, mu: { values: [0.5, 0.6, 0.8] },
            f: "m * 10", d1: "mu * m * w * w * r", d2: "m * w * w * r", d3: "mu * m * 10", d4: "m * w * w * r + m * 10" },
          where: ["mu * w * w * r > 12", ...ayri(["f", "d1", "d2", "d3", "d4"], 2)],
          answer: "f", unit: "N", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir dönme tablasının ortasına konan silindir biçimli bir kova, düşey ekseni çevresinde {w} rad/s sabit açısal hızla dönüyor. Kütlesi {m} kg olan küçük bir küp, dönme ekseninden {r} m uzaktaki iç yan duvara kaymadan yapışık duruyor. Küp ile duvar arasındaki statik sürtünme katsayısı {mu} olduğuna göre duvarın küpe uyguladığı sürtünme kuvvetinin büyüklüğü kaç N'dur? (g = 10 m/s²)",
            "A cylindrical bucket placed at the centre of a turntable spins about its vertical axis at a constant angular velocity of {w} rad/s. A small cube of mass {m} kg stays pressed against the inner side wall, {r} m from the axis, without slipping. The coefficient of static friction between the cube and the wall is {mu}. What is the magnitude of the friction force the wall exerts on the cube, in N? (g = 10 m/s²)",
            "Ein zylindrischer Eimer in der Mitte eines Drehtellers dreht sich mit der konstanten Winkelgeschwindigkeit {w} rad/s um seine senkrechte Achse. Ein kleiner Würfel der Masse {m} kg haftet im Abstand {r} m von der Achse an der Innenwand, ohne zu rutschen. Die Haftreibungszahl zwischen Würfel und Wand beträgt {mu}. Wie groß ist der Betrag der Reibungskraft der Wand auf den Würfel in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("N = m·ω²·r = {m} · {w}² · {r} = {=m*w*w*r:3} N; en büyük statik sürtünme μ·N = {=mu*m*w*w*r:3} N, ağırlık m·g = {f:2} N'dan büyük olduğu için küp kaymaz.",
              "N = m·ω²·r = {m} · {w}² · {r} = {=m*w*w*r:3} N; the maximum static friction μ·N = {=mu*m*w*w*r:3} N is greater than the weight m·g = {f:2} N, so the cube does not slip.",
              "N = m·ω²·r = {m} · {w}² · {r} = {=m*w*w*r:3} N; die maximale Haftreibung μ·N = {=mu*m*w*w*r:3} N ist größer als die Gewichtskraft m·g = {f:2} N, also rutscht der Würfel nicht."),
            w("Küp düşeyde dengede: sürtünme kuvveti yalnız ağırlığı dengeler, f = m·g = {f:2} N (μ·N değeri yalnız üst sınırdır).", "The cube is in vertical equilibrium: friction only balances the weight, f = m·g = {f:2} N (μ·N is only the upper limit).", "Der Würfel ist senkrecht im Gleichgewicht: Die Reibung gleicht nur die Gewichtskraft aus, f = m·g = {f:2} N (μ·N ist nur die Obergrenze)."),
          ]),
        },
        { // k4: dönen silindir uzay istasyonu — yapay ağırlık için dönme periyodu (N = m·ω²·r = m·g)
          vars: { r: { values: [40, 90, 160, 250, 360] },
            T: "6 * sqrt(r / 10)", d1: "sqrt(r / 10)", d2: "6 * r / 10", d3: "3 * sqrt(r / 10)", d4: "6 * sqrt(10 / r)" },
          where: [...ayri(["T", "d1", "d2", "d3", "d4"], 0)],
          answer: "T", unit: "s", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Ağırlıksız ortamdaki silindir biçimli bir uzay istasyonu tasarımında, yarıçapı {r} m olan istasyon kendi ekseni çevresinde döndürülerek dış duvarın iç yüzeyinde duran astronotlara yapay ağırlık sağlanacaktır. Duvarın bir astronota uyguladığı normal kuvvetin, astronotun Dünya'daki ağırlığına eşit olması için istasyonun dönme periyodu kaç saniye olmalıdır? (g = 10 m/s², π = 3)",
            "In a design for a cylindrical space station in weightless conditions, the station of radius {r} m is spun about its axis to give artificial weight to astronauts standing on the inner surface of the outer wall. What rotation period, in seconds, makes the normal force of the wall on an astronaut equal to the astronaut's weight on Earth? (g = 10 m/s², π = 3)",
            "Bei einem Entwurf für eine zylindrische Raumstation in Schwerelosigkeit wird die Station mit dem Radius {r} m um ihre Achse gedreht, damit Astronauten auf der Innenseite der Außenwand eine künstliche Schwerkraft spüren. Welche Umlaufdauer in Sekunden macht die Normalkraft der Wand auf einen Astronauten gleich seiner Gewichtskraft auf der Erde? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Duvarın tepkisi astronotu çembersel yörüngede tutan tek kuvvettir: N = m·ω²·r. N = m·g istendiğinden ω = √(g / r) = √(10 / {r}) = {=sqrt(10/r):3} rad/s.",
              "The normal force of the wall is the only force keeping the astronaut on the circle: N = m·ω²·r. We want N = m·g, so ω = √(g / r) = √(10 / {r}) = {=sqrt(10/r):3} rad/s.",
              "Die Normalkraft der Wand ist die einzige Kraft, die den Astronauten auf der Kreisbahn hält: N = m·ω²·r. Gefordert ist N = m·g, also ω = √(g / r) = √(10 / {r}) = {=sqrt(10/r):3} rad/s."),
            w("T = 2π / ω = 6 / {=sqrt(10/r):3} = {T:0} s.", "T = 2π / ω = 6 / {=sqrt(10/r):3} = {T:0} s.", "T = 2π / ω = 6 / {=sqrt(10/r):3} = {T:0} s."),
          ]),
        },
        { // k5: dönen tel kafeste oyuncak figür — duvarın en küçük çizgisel sürati
          vars: { r: { values: [0.2, 0.3, 0.4, 0.5] }, mu: { values: [0.3, 0.4, 0.5, 0.6] },
            v: "sqrt(10 * r / mu)", d1: "sqrt(10 * mu * r)", d2: "10 * r / mu", d3: "sqrt(r / mu)", d4: "sqrt(10 / (mu * r))" },
          where: [yd("v", 1), ...ayri(["v", "d1", "d2", "d3", "d4"], 1)],
          answer: "v", unit: "m/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir bilim şenliğinde, yarıçapı {r} m olan düşey eksenli silindir biçimli tel bir kafes döndürülüyor ve iç yan yüzeyine yaslanan plastik bir oyuncak figür, kafesin tabanı aşağı indirildiğinde düşmeden yan yüzeyde kalıyor. Figür ile tel yüzey arasındaki statik sürtünme katsayısı {mu} olduğuna göre figürün aşağı kaymaması için kafesin yan yüzeyinin çizgisel sürati en az kaç m/s olmalıdır? (g = 10 m/s²)",
            "At a science fair, a cylindrical wire cage of radius {r} m with a vertical axis is spun. A plastic toy figure leaning against the inner side surface stays there without falling when the floor of the cage is lowered. The coefficient of static friction between the figure and the wire surface is {mu}. What is the smallest linear speed, in m/s, of the side surface of the cage that keeps the figure from sliding down? (g = 10 m/s²)",
            "Auf einem Wissenschaftsfest wird ein zylindrischer Drahtkäfig mit dem Radius {r} m um seine senkrechte Achse gedreht. Eine Spielfigur aus Kunststoff, die an der inneren Seitenfläche lehnt, bleibt dort, als der Boden des Käfigs abgesenkt wird. Die Haftreibungszahl zwischen Figur und Drahtfläche beträgt {mu}. Wie groß muss die Bahngeschwindigkeit der Seitenfläche mindestens sein, damit die Figur nicht nach unten rutscht, in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Merkezcil kuvveti yan yüzeyin tepkisi sağlar: N = m·v²/r. Kaymama koşulu μ·N ≥ m·g → μ·v²/r ≥ g.", "The normal force of the side surface provides the centripetal force: N = m·v²/r. No-slip condition μ·N ≥ m·g → μ·v²/r ≥ g.", "Die Normalkraft der Seitenfläche liefert die Zentripetalkraft: N = m·v²/r. Haftbedingung μ·N ≥ m·g → μ·v²/r ≥ g."),
            w("v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = {v:1} m/s.", "v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = {v:1} m/s.", "v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = {v:1} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-delikten-asili-kutle-orta: delikten geçen ip — asılı ağırlık M·g, dönen cismin merkezcil kuvvetidir ----------
  { // aile cembersel-delik-asili
    const masa = (f, x0, x1, cx, yt, cls = "obj") => f.rect(x0, yt, cx - 3 - x0, 8, cls) + f.rect(cx + 3, yt, x1 - cx - 3, 8, cls);
    // masa düzleminde (yandan, eğik bakış) dönme yörüngesi + öndeki yön oku
    const yorunge = (f, cx, yc, R) => {
      const p = (a) => [cx + R * Math.cos(a * RAD), yc + 10 * Math.sin(a * RAD)], [xa, ya] = p(112), [xb, yb] = p(100);
      return elipsYay(f, cx, yc, R, 10, 0, 360, "dash") + f.arrow(xa, ya, xb, yb, "ln", 7);
    };
    const olcu = (f, cx, xc, yUst, yAlt, et) => f.dashed(cx, yAlt, cx, yUst - 4) + f.dashed(xc, yAlt, xc, yUst - 4) + f.dimH(cx, xc, yUst, et, false, true);
    const figs = {
      1: (v, f) => { // klasik masa–delik deneyi
        const s = f.svg(340, 236), cx = 150, yt = 100, R = v.r * 250, xc = cx + R;
        s.add(f.ground(20, 320, 226), masa(f, 20, 320, cx, yt), f.line(36, yt + 8, 36, 226, "ln thick"), f.line(304, yt + 8, 304, 226, "ln thick"),
          yorunge(f, cx, yt - 6, R), f.line(cx, yt - 6, xc - 10, yt - 6), f.rect(xc - 10, yt - 12, 20, 12, "obj", 4),
          f.line(cx, yt, cx, 168), f.nesne("weight", cx - 14, 168, 28, 32, ""),
          olcu(f, cx, xc, 40, yt - 22, "r = " + f.n(v.r) + " m"),
          f.text(xc, 64, "m = " + f.n(v.m) + " kg", { halo: true }), f.text(cx + 22, 188, "M = " + f.n(v.M) + " kg", { a: "start", halo: true }),
          f.text(12, 16, "v = ?", { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // iki destek üstünde delikli buz plakası
        const s = f.svg(340, 236), cx = 170, yt = 92, R = v.r * 1.6, xc = cx + R;
        s.add(f.ground(20, 320, 224), f.rect(22, yt, cx - 25, 14, "liq"), f.rect(cx + 3, yt, 315 - cx, 14, "liq"), masa(f, 22, 318, cx, yt, "thin"), f.line(22, yt + 14, 318, yt + 14, "thin"),
          f.rect(34, yt + 14, 34, 118, "obj"), f.rect(272, yt + 14, 34, 118, "obj"),
          yorunge(f, cx, yt - 6, R), f.line(cx, yt - 6, xc - 11, yt - 6), f.rect(xc - 11, yt - 11, 22, 10, "obj", 5),
          f.line(cx, yt + 14, cx, 160), f.nesne("bucket", cx - 15, 160, 30, 34, ""),
          olcu(f, cx, xc, 36, yt - 20, "r = ?"),
          f.text(xc, 60, "m = " + f.n(v.m) + " kg", { halo: true }), f.text(cx + 24, 180, "M = " + f.n(v.M) + " kg", { a: "start", halo: true }),
          f.text(12, 16, "v = " + f.n(v.v) + " m/s", { a: "start", halo: true }));
        return s;
      },
      3: (v, f) => { // merkezcil kuvvet deney seti: cam boru, lastik tıpa, rondelalar
        const s = f.svg(340, 240), cx = 150, yt = 70, R = v.r * 130, xc = cx + R, n = v.n;
        s.add(f.rect(cx - 4, yt, 8, 70, "thin", 2), f.rect(cx - 9, yt + 70, 18, 34, "obj", 6),
          yorunge(f, cx, yt, R), f.line(cx, yt, xc - 8, yt), f.rect(xc - 8, yt - 7, 16, 14, "obj", 3),
          f.line(cx, yt + 104, cx, 190));
        for (let i = 0; i < n; i++) s.add(f.rect(cx - 11, 190 + i * 6, 22, 5, "obj", 2));
        s.add(olcu(f, cx, xc, 28, yt - 14, "r = " + f.n(v.r) + " m"),
          f.text(xc, 50, "m = " + f.n(v.mg) + " g", { halo: true }),
          f.text(cx + 20, 190 + n * 3, n + " × 10 g", { a: "start", halo: true }),
          f.text(cx + 18, yt + 87, FC(f, "tutamak", "handle", "Griff"), { a: "start", cls: "mut", size: 11 }),
          f.text(328, 230, "T = ?", { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // cam masa: dönen vida, altta asılı anahtarlık
        const s = f.svg(340, 236), cx = 170, yt = 96, R = v.r * 400, xc = cx + R;
        s.add(f.ground(20, 320, 226), masa(f, 30, 310, cx, yt, "thin"), f.line(30, yt + 8, 310, yt + 8, "thin"),
          f.line(44, yt + 8, 44, 226), f.line(296, yt + 8, 296, 226),
          yorunge(f, cx, yt - 5, R), f.line(cx, yt - 5, xc - 12, yt - 5), f.rect(xc - 12, yt - 9, 10, 8, "obj", 2), f.rect(xc - 2, yt - 7, 14, 4, "obj"),
          f.line(cx, yt + 8, cx, 158), f.circle(cx, 166, 8, "obj"), f.rect(cx - 9, 172, 5, 22, "obj", 1), f.rect(cx + 3, 172, 5, 18, "obj", 1),
          olcu(f, cx, xc, 40, yt - 18, "r = " + f.n(v.r) + " m"),
          f.text(xc, 64, "m = " + f.n(v.m) + " g", { halo: true }), f.text(cx + 18, 180, "M = ?", { a: "start", halo: true }),
          f.text(12, 16, devDk(f, v.n), { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // hava masası: önce / sonra (asılı ağırlığa ek yapılır, yarıçap aynı)
        const s = f.svg(340, 236), R = 46;
        const panel = (x0, cx, ust, yuk, vEt, et) => {
          const yt = 92, xc = cx + R;
          s.add(f.text(x0 + 4, 16, ust, { a: "start", cls: "mut", size: 11 }), masa(f, x0, x0 + 150, cx, yt), f.line(x0 + 10, yt + 8, x0 + 10, 222, "ln thick"), f.line(x0 + 140, yt + 8, x0 + 140, 222, "ln thick"),
            yorunge(f, cx, yt - 6, R), f.line(cx, yt - 6, xc - 10, yt - 6), f.rect(xc - 10, yt - 12, 20, 12, "obj", 4),
            f.line(cx, yt, cx, 150), f.text(xc, 60, vEt, { halo: true }), f.text(cx + 20, 168, et, { a: "start", halo: true, size: 12 }));
          for (let i = 0; i < yuk; i++) s.add(f.nesne("weight", cx - 12, 150 + i * 22, 24, 22, ""));
        };
        s.add(f.ground(4, 336, 222));
        panel(8, 50, FC(f, "önce", "before", "vorher"), 1, "v_1 = " + f.n(v.v1) + " m/s", "M = " + f.n(v.M) + " kg");
        panel(182, 224, FC(f, "sonra", "after", "nachher"), 2, "v_2 = ?", "M + " + f.n(v.dM) + " kg");
        s.add(f.line(170, 10, 170, 210, "thin"));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-delikten-asili-kutle-orta", subject: "fizik", topic: "cembersel", grade: 12, level: 2,
      aile: "cembersel-delik-asili", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: klasik deney — dönen cismin sürati
          vars: { m: { values: [0.1, 0.2, 0.25] }, M: { values: [0.2, 0.4, 0.5] }, r: { values: [0.2, 0.25, 0.4, 0.5] },
            v: "sqrt(M * 10 * r / m)", d1: "sqrt(m * 10 * r / M)", d2: "M * 10 * r / m", d3: "sqrt(M * 10 / (m * r))", d4: "sqrt(10 * r)" },
          where: [yd("v", 2), ...ayri(["v", "d1", "d2", "d3", "d4"], 2)],
          answer: "v", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir masanın ortasındaki küçük delikten geçirilen hafif bir ipin masa üstündeki ucuna {m} kg kütleli bir cisim, masanın altında kalan ucuna da {M} kg kütleli bir ağırlık bağlanmıştır. Masa üstündeki cisim, deliğin çevresinde {r} m yarıçaplı yatay çember üzerinde düzgün dönerken asılı ağırlık hareketsiz kalıyor. Cismin sürati kaç m/s'dir? (g = 10 m/s²)",
            "A light string passes through a small hole in the middle of a frictionless horizontal table. An object of mass {m} kg is tied to the end on the table and a weight of mass {M} kg to the end below the table. The object moves uniformly on a horizontal circle of radius {r} m around the hole while the hanging weight stays at rest. What is the speed of the object, in m/s? (g = 10 m/s²)",
            "Ein leichter Faden führt durch ein kleines Loch in der Mitte eines reibungsfreien waagerechten Tisches. Am Ende auf dem Tisch hängt ein Körper der Masse {m} kg, am Ende unter dem Tisch ein Gewichtsstück der Masse {M} kg. Der Körper bewegt sich gleichförmig auf einem waagerechten Kreis mit dem Radius {r} m um das Loch, während das Gewichtsstück in Ruhe bleibt. Wie groß ist die Geschwindigkeit des Körpers in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Asılı ağırlık dengede olduğundan ipteki gerilme T = M·g = {M} · 10 = {=M*10} N.", "The hanging weight is in equilibrium, so the tension is T = M·g = {M} · 10 = {=M*10} N.", "Das Gewichtsstück ist im Gleichgewicht, also ist die Fadenkraft T = M·g = {M} · 10 = {=M*10} N."),
            w("Bu gerilme dönen cismin merkezcil kuvvetidir: m·v²/r = T → v = √(T·r / m) = √({=M*10} · {r} / {m}) = {v:2} m/s.", "This tension is the centripetal force on the object: m·v²/r = T → v = √(T·r / m) = √({=M*10} · {r} / {m}) = {v:2} m/s.", "Diese Fadenkraft ist die Zentripetalkraft auf den Körper: m·v²/r = T → v = √(T·r / m) = √({=M*10} · {r} / {m}) = {v:2} m/s."),
          ]),
        },
        { // k2: buz plakası — çemberin yarıçapı (cm)
          vars: { m: { values: [0.1, 0.2, 0.3] }, v: { values: [1, 1.5, 2, 2.5] }, M: { values: [0.3, 0.5, 1] },
            r: "100 * m * v * v / (M * 10)", d1: "100 * m * v / (M * 10)", d2: "100 * M * v * v / (m * 10)", d3: "100 * m * v * v / (2 * M * 10)", d4: "100 * m * v * v / M" },
          where: ["r >= 10", "r <= 80", ...ayri(["r", "d1", "d2", "d3", "d4"], 1), yd("r", 1)],
          answer: "r", unit: "cm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("İki destek üzerinde duran yatay ve pürüzsüz bir buz plakasının ortasında küçük bir delik açılmıştır. Delikten geçen hafif ipin plaka üstündeki ucuna {m} kg kütleli küçük bir metal disk, alttaki ucuna da toplam kütlesi {M} kg olan küçük bir kova bağlıdır. Disk, deliğin çevresinde yatay çember üzerinde {v} m/s sabit süratle dönerken kova hareketsiz kalıyor. Diskin çizdiği çemberin yarıçapı kaç cm'dir? (g = 10 m/s², sürtünme önemsiz)",
            "A small hole is drilled in the middle of a smooth horizontal ice plate resting on two supports. A light string passes through the hole: a small metal disc of mass {m} kg is tied to the end on the plate, and a small bucket of total mass {M} kg to the end below. The disc moves on a horizontal circle around the hole at a constant speed of {v} m/s while the bucket stays at rest. What is the radius of the disc's circle, in cm? (g = 10 m/s², friction negligible)",
            "In der Mitte einer glatten, waagerechten Eisplatte, die auf zwei Stützen liegt, ist ein kleines Loch gebohrt. Ein leichter Faden führt durch das Loch: Am Ende auf der Platte ist eine kleine Metallscheibe der Masse {m} kg befestigt, am unteren Ende ein kleiner Eimer der Gesamtmasse {M} kg. Die Scheibe bewegt sich mit der konstanten Geschwindigkeit {v} m/s auf einem waagerechten Kreis um das Loch, während der Eimer in Ruhe bleibt. Welchen Radius hat die Kreisbahn der Scheibe, in cm? (g = 10 m/s², Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("Kova dengede: T = M·g = {=M*10} N. Bu kuvvet diskin merkezcil kuvvetidir: m·v²/r = M·g.", "The bucket is in equilibrium: T = M·g = {=M*10} N. This is the centripetal force on the disc: m·v²/r = M·g.", "Der Eimer ist im Gleichgewicht: T = M·g = {=M*10} N. Das ist die Zentripetalkraft auf die Scheibe: m·v²/r = M·g."),
            w("r = m·v² / (M·g) = {m} · {v}² / {=M*10} = {=r/100:3} m = {r:1} cm.", "r = m·v² / (M·g) = {m} · {v}² / {=M*10} = {=r/100:3} m = {r:1} cm.", "r = m·v² / (M·g) = {m} · {v}² / {=M*10} = {=r/100:3} m = {r:1} cm."),
          ]),
        },
        { // k3: lastik tıpa + cam boru + rondelalar — dönme periyodu
          vars: { mg: { values: [12, 15, 20] }, r: { values: [0.6, 0.8, 1] }, n: { values: [4, 5, 6] },
            T: "6 * sqrt(mg * r / (100 * n))", d1: "sqrt(mg * r / (100 * n))", d2: "6 * mg * r / (100 * n)", d3: "6 * sqrt(n * r / mg)", d4: "3 * sqrt(mg * r / (100 * n))" },
          where: [yd("T", 2), ...ayri(["T", "d1", "d2", "d3", "d4"], 2)],
          answer: "T", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Merkezcil kuvvet deney setinde, kısa bir cam borudan geçirilen hafif ipin üst ucuna {mg} g kütleli bir lastik tıpa, alt ucuna da her biri 10 g kütleli {n} rondela bağlanmıştır. Öğrenci boruyu tutup tıpayı başının üstünde {r} m yarıçaplı yatay çember üzerinde düzgün döndürürken rondelalar hareketsiz kalıyor. İpin boruyla sürtünmesi ve ipin eğimi önemsiz olduğuna göre tıpanın dönme periyodu kaç saniyedir? (g = 10 m/s², π = 3)",
            "In a centripetal-force kit, a light string passes through a short glass tube. A rubber stopper of mass {mg} g is tied to the upper end and {n} washers of 10 g each to the lower end. A student holds the tube and whirls the stopper above the head on a horizontal circle of radius {r} m while the washers stay at rest. Friction between string and tube and the slope of the string are negligible. What is the period of the stopper, in seconds? (g = 10 m/s², π = 3)",
            "Bei einem Zentripetalkraft-Versuchsset führt ein leichter Faden durch ein kurzes Glasrohr. Am oberen Ende hängt ein Gummistopfen der Masse {mg} g, am unteren Ende hängen {n} Unterlegscheiben zu je 10 g. Eine Schülerin hält das Rohr und lässt den Stopfen über dem Kopf gleichförmig auf einem waagerechten Kreis mit dem Radius {r} m kreisen, während die Scheiben in Ruhe bleiben. Reibung zwischen Faden und Rohr und die Neigung des Fadens sind vernachlässigbar. Wie groß ist die Umlaufdauer des Stopfens in Sekunden? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("Rondelaların toplam kütlesi M = {n} · 10 g = {=n*10} g; ipteki gerilme T<sub>ip</sub> = M·g = {=n*0.1:1} N ve bu, tıpanın merkezcil kuvvetidir: m·ω²·r = M·g.",
              "Total mass of the washers M = {n} · 10 g = {=n*10} g; the tension T<sub>str</sub> = M·g = {=n*0.1:1} N is the centripetal force on the stopper: m·ω²·r = M·g.",
              "Gesamtmasse der Scheiben M = {n} · 10 g = {=n*10} g; die Fadenkraft F<sub>F</sub> = M·g = {=n*0.1:1} N ist die Zentripetalkraft auf den Stopfen: m·ω²·r = M·g."),
            w("ω = √(M·g / (m·r)) = √({=n*0.1:1} / ({=mg/1000:3} · {r})) = {=sqrt(100*n/(mg*r)):2} rad/s; periyot = 2π / ω = 6 / {=sqrt(100*n/(mg*r)):2} = {T:2} s.",
              "ω = √(M·g / (m·r)) = √({=n*0.1:1} / ({=mg/1000:3} · {r})) = {=sqrt(100*n/(mg*r)):2} rad/s; period = 2π / ω = 6 / {=sqrt(100*n/(mg*r)):2} = {T:2} s.",
              "ω = √(M·g / (m·r)) = √({=n*0.1:1} / ({=mg/1000:3} · {r})) = {=sqrt(100*n/(mg*r)):2} rad/s; Umlaufdauer = 2π / ω = 6 / {=sqrt(100*n/(mg*r)):2} = {T:2} s."),
          ]),
        },
        { // k4: cam masada dönen vida, altta asılı anahtarlık — anahtarlığın kütlesi (g)
          vars: { m: { values: [20, 30, 40] }, r: { values: [0.2, 0.25, 0.3] }, n: { values: [60, 90, 120] },
            M: "m * (n / 10) ^ 2 * r / 10", d1: "m * (n / 10) * r / 10", d2: "m * (n / 60) ^ 2 * r / 10", d3: "m * (n / 10) ^ 2 * r", d4: "m * (n / 10) ^ 2 / (10 * r)" },
          where: ["M >= 10", "M <= 150", yd("M", 1), ...ayri(["M", "d1", "d2", "d3", "d4"], 1)],
          answer: "M", unit: "g", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Pürüzsüz yatay bir cam masanın ortasındaki küçük delikten hafif bir ip geçirilmiştir. İpin masa üstündeki ucuna bağlı {m} g kütleli bir vida, deliğin çevresinde {r} m yarıçaplı yatay çember üzerinde dakikada {n} devirle dönüyor; ipin masanın altındaki ucuna asılı anahtarlık ise hareketsiz kalıyor. Sürtünme önemsiz olduğuna göre anahtarlığın kütlesi kaç g'dır? (g = 10 m/s², π = 3)",
            "A light string passes through a small hole in the middle of a smooth horizontal glass table. A screw of mass {m} g tied to the end on the table turns on a horizontal circle of radius {r} m around the hole at {n} revolutions per minute, while a key ring hanging from the end below the table stays at rest. Friction is negligible. What is the mass of the key ring, in g? (g = 10 m/s², π = 3)",
            "Durch ein kleines Loch in der Mitte eines glatten, waagerechten Glastisches führt ein leichter Faden. Eine Schraube der Masse {m} g am Fadenende auf dem Tisch dreht sich mit {n} Umdrehungen pro Minute auf einem waagerechten Kreis mit dem Radius {r} m um das Loch, während ein Schlüsselbund am unteren Fadenende in Ruhe bleibt. Reibung ist vernachlässigbar. Welche Masse hat der Schlüsselbund, in g? (g = 10 m/s², π = 3)")),
          steps: X((w) => [
            w("ω = 2π·n/60 = 2 · 3 · {n}/60 = {=n/10} rad/s; vidanın merkezcil kuvveti m·ω²·r = {=m/1000:3} · {=n/10}² · {r} = {=M/100:4} N.", "ω = 2π·n/60 = 2 · 3 · {n}/60 = {=n/10} rad/s; centripetal force on the screw m·ω²·r = {=m/1000:3} · {=n/10}² · {r} = {=M/100:4} N.", "ω = 2π·n/60 = 2 · 3 · {n}/60 = {=n/10} rad/s; Zentripetalkraft auf die Schraube m·ω²·r = {=m/1000:3} · {=n/10}² · {r} = {=M/100:4} N."),
            w("Bu kuvveti anahtarlığın ağırlığı sağlar: M·g = m·ω²·r → M = {=M/100:4} / 10 = {=M/1000:4} kg = {M:1} g.", "The weight of the key ring provides this force: M·g = m·ω²·r → M = {=M/100:4} / 10 = {=M/1000:4} kg = {M:1} g.", "Die Gewichtskraft des Schlüsselbunds liefert diese Kraft: M·g = m·ω²·r → M = {=M/100:4} / 10 = {=M/1000:4} kg = {M:1} g."),
          ]),
        },
        { // k5: hava masasında pak — asılı ağırlık artırılınca aynı yarıçapta yeni sürat
          vars: { v1: { values: [1.5, 2, 2.5, 3] }, M: { values: [0.1, 0.2] }, dM: { values: [0.1, 0.2, 0.3] },
            v2: "v1 * sqrt((M + dM) / M)", d1: "v1 * (M + dM) / M", d2: "v1 * sqrt(M / (M + dM))", d3: "v1 * sqrt(dM / M)", d4: "v1" },
          where: [yd("v2", 2), ...ayri(["v2", "d1", "d2", "d3", "d4"], 2)],
          answer: "v2", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Sürtünmesiz bir hava masasının ortasındaki delikten geçen hafif ipin masa üstündeki ucunda bir pak, alttaki ucunda {M} kg kütleli bir ağırlık asılıdır. Pak, deliğin çevresinde yatay çember üzerinde {v1} m/s süratle dönerken asılı ağırlık hareketsiz kalıyor. Asılı ağırlığa {dM} kg kütleli bir ağırlık daha eklenirse pakın aynı yarıçaplı çemberde dönmeyi sürdürmesi (asılı ağırlıkların yine hareketsiz kalması) için sürati kaç m/s olmalıdır? (g = 10 m/s²)",
            "A light string passes through a hole in the middle of a frictionless air table. A puck is on the end on the table and a weight of mass {M} kg hangs from the end below. The puck moves on a horizontal circle around the hole at {v1} m/s while the hanging weight stays at rest. If another weight of mass {dM} kg is added to the hanging weight, what speed, in m/s, must the puck have to keep moving on a circle of the same radius (with the hanging weights again at rest)? (g = 10 m/s²)",
            "Durch ein Loch in der Mitte eines reibungsfreien Lufttisches führt ein leichter Faden. Am Ende auf dem Tisch ist ein Puck befestigt, am unteren Ende hängt ein Gewichtsstück der Masse {M} kg. Der Puck bewegt sich mit {v1} m/s auf einem waagerechten Kreis um das Loch, während das Gewichtsstück in Ruhe bleibt. Wird ein weiteres Gewichtsstück der Masse {dM} kg angehängt: Welche Geschwindigkeit in m/s muss der Puck haben, damit er auf einem Kreis mit demselben Radius bleibt (und die Gewichtsstücke wieder ruhen)? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Her iki durumda m·v²/r = (asılı kütle)·g; m ve r değişmediği için v² asılı kütleyle doğru orantılıdır.", "In both cases m·v²/r = (hanging mass)·g; m and r do not change, so v² is proportional to the hanging mass.", "In beiden Fällen gilt m·v²/r = (hängende Masse)·g; m und r ändern sich nicht, also ist v² proportional zur hängenden Masse."),
            w("v<sub>2</sub>² / v<sub>1</sub>² = (M + ΔM) / M = {=(M+dM)/M:2} → v<sub>2</sub> = {v1} · √{=(M+dM)/M:2} = {v2:2} m/s.", "v<sub>2</sub>² / v<sub>1</sub>² = (M + ΔM) / M = {=(M+dM)/M:2} → v<sub>2</sub> = {v1} · √{=(M+dM)/M:2} = {v2:2} m/s.", "v<sub>2</sub>² / v<sub>1</sub>² = (M + ΔM) / M = {=(M+dM)/M:2} → v<sub>2</sub> = {v1} · √{=(M+dM)/M:2} = {v2:2} m/s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-enerji-dusey-cember-zor: (1) enerji korunumu → sürat, (2) Newton'un 2. yasası → normal kuvvet / en küçük yükseklik ----------
  { // aile cembersel-enerji-dusey
    // lup: sol üstteki başlangıç noktasından inen ray + dipte düşey çember. o: {H (m, çizilen başlangıç yüksekliği), R (m), rampa ("egri" | "duz"), hEt, rEt}
    const lup = (f, s, o) => {
      const yb = 222, xL = 226, x0 = 104, K = Math.min(176 / o.H, 50 / o.R), Hp = o.H * K, Rp = o.R * K, y0 = yb - Hp, yc = yb - Rp;
      s.add(f.ground(10, 330, yb + 6));
      if (o.rampa === "duz") s.add(f.poly([[x0, y0], [x0, yb], [xL - 60, yb]], "thead"), f.line(x0, y0, xL - 60, yb, "track"), f.line(xL - 60, yb, xL, yb, "track"));
      else s.add(f.path(`M ${x0} ${q1(y0)} C ${x0 + 60} ${q1(y0)} ${x0 + 50} ${yb} ${xL} ${yb}`, "track"));
      s.add(f.circle(xL, yc, Rp, "track"), f.line(xL, yb, Math.min(332, xL + Rp + 30), yb, "track"), f.dot(xL, yc, 2.5),
        f.line(xL, yc, xL + Rp * 0.707, yc - Rp * 0.707, "dash"), f.text(xL + Rp * 0.707 + 3, yc - Rp * 0.707 - 4, o.rEt, { a: "start", halo: true, size: 12 }),
        f.dashed(18, y0, x0 - 4, y0), f.dimV(22, y0, yb, ""), f.text(28, (y0 + yb) / 2, o.hEt, { a: "start", halo: true }));
      return { x0, y0, xL, yc, Rp, yb };
    };
    const figs = {
      1: (v, f) => { // lunapark lup treni: tepede baş aşağı yolcu
        const s = f.svg(340, 236), g = lup(f, s, { H: v.h, R: v.R, hEt: "h = " + f.n(v.h) + " m", rEt: "R = " + f.n(v.R) + " m" });
        const yt = g.yc - g.Rp;
        s.add(f.rect(g.x0 - 4, g.y0 - 14, 26, 12, "obj", 3), f.circle(g.x0 + 3, g.y0 + 4, 3), f.circle(g.x0 + 15, g.y0 + 4, 3),
          f.rect(g.xL - 13, yt + 3, 26, 11, "obj", 3), f.circle(g.xL, yt + 21, 4, "obj"),
          f.text(g.xL, Math.max(10, yt - 10), "N = ?", { halo: true }), f.text(14, 16, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // oyuncak araba rayı: en küçük başlangıç yüksekliği (çizimde yükseklik ölçeksiz, 3R alınmış)
        const s = f.svg(340, 236), g = lup(f, s, { H: 3.2 * v.R, R: v.R, hEt: "h_{min} = ?", rEt: "R = " + f.n(v.R) + " cm" });
        s.add(f.car(g.x0 - 6, g.y0, 30), f.dot(g.xL, g.yc - g.Rp, 3.5), f.text(g.xL, g.yc - g.Rp - 12, FC(f, "tepe", "top", "oben"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // kayakçı: çember yayı biçimli çanak (merkez O), dipte normal kuvvet
        const s = f.svg(340, 236), yb = 214, cx = 170, th = Math.min(45, Math.acos(1 - (0.5 * v.h) / v.R) / RAD), t = th * RAD;
        const hw = v.R * Math.sin(t) + (v.h - v.R * (1 - Math.cos(t))) / Math.tan(t), K = Math.min(150 / v.h, 146 / hw, 180 / v.R);
        const Rp = v.R * K, ax = Rp * Math.sin(t), ay = Rp * (1 - Math.cos(t)), Hp = v.h * K, dx = (Hp - ay) / Math.tan(t), xl = cx - ax - dx, xr = cx + ax + dx, yo = yb - Rp;
        s.add(f.path(`M ${q1(xl)} ${q1(yb - Hp)} L ${q1(cx - ax)} ${q1(yb - ay)} A ${q1(Rp)} ${q1(Rp)} 0 0 0 ${q1(cx + ax)} ${q1(yb - ay)} L ${q1(xr)} ${q1(yb - Hp)}`, "track"),
          f.line(xl, yb - Hp + 1, xl, yb + 10, "thin"), f.line(xl, yb + 10, xr, yb + 10, "thin"), f.line(xr, yb - Hp + 1, xr, yb + 10, "thin"),
          f.kisi(xl + 8, yb - Hp - 2 + 8 * Math.tan(t), 30, 1),
          f.dot(cx, yo, 2.5), f.text(cx, yo - 8, "O", { halo: true }), f.line(cx, yo, cx, yb, "dash"), f.text(cx + 6, (yo + yb) / 2 + 4, "R = " + f.n(v.R) + " m", { a: "start", halo: true, size: 12 }),
          f.dashed(xl + 16, yb - Hp, cx - 4, yb - Hp), f.dashed(xl + 2, yb, cx - 4, yb), f.dimV(xl + 6, yb - Hp + 8, yb, ""), f.text(xl + 12, yb - 0.2 * Hp, "h = " + f.n(v.h) + " m", { a: "start", halo: true, size: 12 }),
          f.dot(cx, yb, 3.5), f.text(cx + 8, yb - 6, "N = ?", { a: "start", halo: true, size: 12 }), f.text(14, 16, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // su parkı: yarım boru kaydırak (kesit), kenardan itilen çocuk
        const s = f.svg(340, 236), cx = 170, cy = 50, Rp = v.R * 30, xl = cx - Rp;
        s.add(f.path(`M ${q1(cx - Rp)} ${cy} A ${q1(Rp)} ${q1(Rp)} 0 0 0 ${q1(cx + Rp)} ${cy}`, "track"),
          f.path(`M ${q1(cx - Rp - 7)} ${cy} A ${q1(Rp + 7)} ${q1(Rp + 7)} 0 0 0 ${q1(cx + Rp + 7)} ${cy}`, "thin"),
          f.line(cx - Rp - 7, cy, cx - Rp, cy), f.line(cx + Rp, cy, cx + Rp + 7, cy),
          f.dot(cx, cy, 2.5), f.text(cx, cy - 12, "O", { halo: true }), f.line(cx, cy, cx, cy + Rp, "dash"), f.text(cx + 6, cy + Rp * 0.45, "R = " + f.n(v.R) + " m", { a: "start", halo: true, size: 12 }),
          f.circle(xl + 9, cy + 6, 6, "obj"), f.line(xl + 9, cy + 12, xl + 12, cy + 28), f.arrow(xl + 20, cy + 4, xl + 28, cy + 36, "acc", 8),
          f.text(xl + 32, cy + 22, "v_0 = " + f.n(v.v0) + " m/s", { a: "start", halo: true, size: 12 }),
          f.dot(cx, cy + Rp, 3.5), f.text(cx + 10, cy + Rp - 12, FC(f, "en alt nokta", "lowest point", "tiefster Punkt"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
      5: (v, f) => { // tahta rampa + düşey çember: bilye yan noktada
        const s = f.svg(340, 236), g = lup(f, s, { H: v.h, R: v.R, rampa: "duz", hEt: "h = " + f.n(v.h) + " m", rEt: "R = " + f.n(v.R) + " m" });
        const xs = g.xL + g.Rp, ys = g.yc;
        s.add(f.circle(g.x0 + 6, g.y0 - 1, 5, "obj"), f.circle(xs - 6, ys, 5, "obj"), f.dashed(g.xL, ys, xs - 12, ys),
          f.text(Math.min(xs + 4, 300), ys + 22, "N = ?", { a: "start", halo: true, size: 12 }), f.text(14, 16, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-enerji-dusey-cember-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-enerji-dusey", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "N", decimals: 0,
      scenarios: [
        { // k1: lunapark lup treni — tepede koltuğun yolcuya kuvveti
          vars: { m: { values: [50, 60, 70] }, R: { values: [6, 8, 10] }, h: { values: [25, 30, 35, 40] },
            v2: "20 * (h - 2 * R)", N: "m * v2 / R - m * 10", d1: "m * v2 / R", d2: "m * v2 / R + m * 10", d3: "m * 20 * h / R - m * 10", d4: "m * 10 * (h - 2 * R) / R - m * 10" },
          where: ["h >= 2.6 * R", "N >= 100", "d4 >= 50", tam("N", 0), ...ayri(["N", "d1", "d2", "d3", "d4"], 0)],
          answer: "N", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir lunapark treni, yerden {h} m yükseklikteki tepeden ilk hızsız harekete geçip rayın dibindeki, yarıçapı {R} m olan düşey bir çembere (lupa) giriyor. Trendeki {m} kg kütleli bir yolcu, lupun en üst noktasından baş aşağı geçerken koltuğun yolcuya uyguladığı kuvvetin büyüklüğü kaç N'dur? (Sürtünme ve hava direnci önemsiz, tren nokta cisim; g = 10 m/s²)",
            "An amusement-park train starts from rest at a hill {h} m above the ground and enters a vertical loop of radius {R} m at the bottom of the track. What is the magnitude of the force the seat exerts on a passenger of mass {m} kg when the passenger passes the highest point of the loop upside down, in N? (Friction and air resistance negligible, train treated as a point; g = 10 m/s²)",
            "Ein Achterbahnzug startet aus der Ruhe auf einem Hügel {h} m über dem Boden und fährt unten in einen senkrechten Looping mit dem Radius {R} m. Wie groß ist der Betrag der Kraft des Sitzes auf einen Fahrgast der Masse {m} kg, wenn er kopfüber den höchsten Punkt des Loopings durchfährt, in N? (Reibung und Luftwiderstand vernachlässigbar, Zug als Massenpunkt; g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Enerji korunumu: lupun tepesi yerden 2R = {=2*R} m yüksekte. ½·m·v² = m·g·(h − 2R) → v² = 2 · 10 · ({h} − {=2*R}) = {v2} m²/s².",
              "1) Energy conservation: the top of the loop is 2R = {=2*R} m above the ground. ½·m·v² = m·g·(h − 2R) → v² = 2 · 10 · ({h} − {=2*R}) = {v2} m²/s².",
              "1) Energieerhaltung: der höchste Punkt liegt 2R = {=2*R} m über dem Boden. ½·m·v² = m·g·(h − 2R) → v² = 2 · 10 · ({h} − {=2*R}) = {v2} m²/s²."),
            w("2) Tepede koltuk kuvveti N ve ağırlık ikisi de merkeze (aşağı) yönelir: N + m·g = m·v²/R → N = {m} · {v2} / {R} − {=m*10} = {N:0} N.",
              "2) At the top the seat force N and the weight both point to the centre (down): N + m·g = m·v²/R → N = {m} · {v2} / {R} − {=m*10} = {N:0} N.",
              "2) Oben zeigen Sitzkraft N und Gewichtskraft beide zur Mitte (nach unten): N + m·g = m·v²/R → N = {m} · {v2} / {R} − {=m*10} = {N:0} N."),
          ]),
        },
        { // k2: oyuncak araba rayı — tepeden geçebilmek için en küçük yükseklik
          vars: { R: { values: [8, 10, 12, 14, 15, 16, 18, 20, 24, 25] },
            h: "2.5 * R", d1: "2 * R", d2: "3 * R", d3: "5 * R", d4: "1.25 * R" },
          where: [...ayri(["h", "d1", "d2", "d3", "d4"], 1)],
          answer: "h", unit: "cm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir oyuncak araba pistinde araba, eğimli rayın tepesinden ilk hızsız bırakılıyor ve rayın dibindeki, yarıçapı {R} cm olan düşey çembere giriyor. Arabanın çemberin en üst noktasından raydan ayrılmadan geçebilmesi için bırakıldığı nokta, çemberin en alt noktasından en az kaç cm yüksekte olmalıdır? (Sürtünme önemsiz, araba nokta cisim)",
            "On a toy car track, the car is released from rest at the top of a sloping track and enters a vertical loop of radius {R} cm at the bottom. At least how many cm above the lowest point of the loop must the release point be so that the car passes the top of the loop without leaving the track? (Friction negligible, car treated as a point)",
            "Auf einer Spielzeugautobahn wird ein Auto oben auf einer geneigten Schiene aus der Ruhe losgelassen und fährt unten in einen senkrechten Looping mit dem Radius {R} cm. Wie viele cm muss der Startpunkt mindestens über dem tiefsten Punkt des Loopings liegen, damit das Auto den höchsten Punkt durchfährt, ohne sich von der Schiene zu lösen? (Reibung vernachlässigbar, Auto als Massenpunkt)")),
          steps: X((w) => [
            w("1) Tepede raydan ayrılmama sınırı N = 0: m·g = m·v<sub>tepe</sub>²/R → v<sub>tepe</sub>² = g·R.", "1) Limit for staying on the track at the top, N = 0: m·g = m·v<sub>top</sub>²/R → v<sub>top</sub>² = g·R.", "1) Grenzfall oben, N = 0: m·g = m·v<sub>oben</sub>²/R → v<sub>oben</sub>² = g·R."),
            w("2) Enerji korunumu: m·g·h = m·g·2R + ½·m·g·R → h<sub>min</sub> = 2,5·R = 2,5 · {R} = {h:1} cm.", "2) Energy conservation: m·g·h = m·g·2R + ½·m·g·R → h<sub>min</sub> = 2.5·R = 2.5 · {R} = {h:1} cm.", "2) Energieerhaltung: m·g·h = m·g·2R + ½·m·g·R → h<sub>min</sub> = 2,5·R = 2,5 · {R} = {h:1} cm."),
          ]),
        },
        { // k3: kayakçı — çember yayı biçimli çanağın dibinde normal kuvvet
          vars: { m: { values: [55, 60, 70, 80] }, h: { values: [3, 4, 5, 6, 8, 10] }, R: { values: [8, 10, 12, 15, 20] },
            N: "10 * m + 20 * m * h / R", d1: "20 * m * h / R", d2: "10 * m", d3: "10 * m + 10 * m * h / R", d4: "20 * m * h / R - 10 * m" },
          where: ["h >= 0.3 * R", "h <= R", yd("N", 0), ...ayri(["N", "d1", "d2", "d3", "d4"], 0)],
          answer: "N", unit: "N", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, karla kaplı bir çanağın yamacında, çanağın en alt noktasından {h} m yükseklikteki bir noktadan ilk hızsız kaymaya başlıyor. Çanağın dibi, yarıçapı {R} m olan bir çember yayı biçimindedir. Sürtünme ve hava direnci önemsiz olduğuna göre kayakçı en alt noktadan geçerken karın kayakçıya uyguladığı normal kuvvet kaç N'dur? (g = 10 m/s²)",
            "A skier of mass {m} kg starts from rest on the slope of a snow-covered bowl, at a point {h} m above the lowest point of the bowl. The bottom of the bowl is an arc of a circle of radius {R} m. Friction and air resistance are negligible. What is the normal force the snow exerts on the skier at the lowest point, in N? (g = 10 m/s²)",
            "Eine Skifahrerin der Masse {m} kg startet aus der Ruhe am Hang einer verschneiten Mulde, {h} m über dem tiefsten Punkt der Mulde. Der Boden der Mulde ist ein Kreisbogen mit dem Radius {R} m. Reibung und Luftwiderstand sind vernachlässigbar. Wie groß ist die Normalkraft des Schnees auf die Skifahrerin im tiefsten Punkt, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Enerji korunumu: ½·m·v² = m·g·h → v² = 2 · 10 · {h} = {=20*h} m²/s².", "1) Energy conservation: ½·m·v² = m·g·h → v² = 2 · 10 · {h} = {=20*h} m²/s².", "1) Energieerhaltung: ½·m·v² = m·g·h → v² = 2 · 10 · {h} = {=20*h} m²/s²."),
            w("2) Dipte merkez yukarıda: N − m·g = m·v²/R → N = {=10*m} + {m} · {=20*h} / {R} = {N:0} N.", "2) At the bottom the centre is above: N − m·g = m·v²/R → N = {=10*m} + {m} · {=20*h} / {R} = {N:0} N.", "2) Unten liegt der Mittelpunkt oben: N − m·g = m·v²/R → N = {=10*m} + {m} · {=20*h} / {R} = {N:0} N."),
          ]),
        },
        { // k4: su parkı yarım boru — dipteki normal kuvvet ağırlığın kaç katı
          vars: { v0: { values: [2, 3, 4] }, R: { values: [2, 3, 4, 5] },
            k: "3 + v0 * v0 / (10 * R)", d1: "1 + v0 * v0 / (10 * R)", d2: "3", d3: "1 + (v0 * v0 + 20 * R) / (20 * R)", d4: "2 + v0 * v0 / (10 * R)" },
          where: [yd("k", 2), ...ayri(["k", "d1", "d2", "d3", "d4"], 2)],
          answer: "k", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir su parkındaki kaydırak, yatay eksenli ve yarıçapı {R} m olan yarım boru biçimindedir. Bir çocuk, borunun bir kenarından (borunun eksenine dik düzlemde, eksenle aynı yükseklikteki üst uçtan) boru yüzeyi boyunca aşağı doğru {v0} m/s süratle itilerek kaymaya başlıyor. Sürtünme önemsiz olduğuna göre çocuk borunun en alt noktasından geçerken borunun çocuğa uyguladığı normal kuvvet, çocuğun ağırlığının kaç katıdır? (g = 10 m/s²)",
            "A water-park slide is a half-pipe with a horizontal axis and a radius of {R} m. A child is pushed off from one edge of the pipe (from the upper end at the height of the axis, in a plane perpendicular to the axis) and starts sliding down along the surface at {v0} m/s. Friction is negligible. When the child passes the lowest point of the pipe, the normal force of the pipe on the child is how many times the child's weight? (g = 10 m/s²)",
            "Eine Wasserrutsche in einem Freizeitbad ist eine Halbröhre mit waagerechter Achse und dem Radius {R} m. Ein Kind wird an einem Rand der Röhre (am oberen Ende auf Höhe der Achse, in einer Ebene senkrecht zur Achse) mit {v0} m/s entlang der Oberfläche nach unten angeschoben. Reibung ist vernachlässigbar. Das Wievielfache der Gewichtskraft des Kindes beträgt die Normalkraft der Röhre im tiefsten Punkt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Kenardan en alt noktaya düşüş R = {R} m: v² = v<sub>0</sub>² + 2·g·R = {=v0*v0} + {=20*R} = {=v0*v0+20*R} m²/s².", "1) The drop from the edge to the lowest point is R = {R} m: v² = v<sub>0</sub>² + 2·g·R = {=v0*v0} + {=20*R} = {=v0*v0+20*R} m²/s².", "1) Vom Rand bis zum tiefsten Punkt fällt das Kind um R = {R} m: v² = v<sub>0</sub>² + 2·g·R = {=v0*v0} + {=20*R} = {=v0*v0+20*R} m²/s²."),
            w("2) Dipte N − m·g = m·v²/R → N / (m·g) = 1 + v² / (g·R) = 1 + {=v0*v0+20*R} / {=10*R} = {k:2}.", "2) At the bottom N − m·g = m·v²/R → N / (m·g) = 1 + v² / (g·R) = 1 + {=v0*v0+20*R} / {=10*R} = {k:2}.", "2) Unten N − m·g = m·v²/R → N / (m·g) = 1 + v² / (g·R) = 1 + {=v0*v0+20*R} / {=10*R} = {k:2}."),
          ]),
        },
        { // k5: tahta rampa + düşey çember — yan noktada (çeyrek çember) normal kuvvet
          vars: { m: { values: [0.02, 0.03, 0.05] }, h: { values: [0.4, 0.5, 0.6] }, R: { values: [0.1, 0.15, 0.2] },
            N: "m * 20 * (h - R) / R", d1: "m * 20 * (h - R) / R + m * 10", d2: "m * 20 * h / R", d3: "m * 20 * (h - R) / R - m * 10", d4: "m * 10" },
          where: ["h > 2.5 * R", yd("N", 2), ...ayri(["N", "d1", "d2", "d3", "d4"], 2)],
          answer: "N", unit: "N", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Tahta bir rampanın tepesinden, rayın en alt noktasına göre {h} m yükseklikten ilk hızsız bırakılan {m} kg kütleli küçük bir bilye, sürtünmesiz kanaldan kayarak rampanın dibindeki, yarıçapı {R} m olan düşey çembere giriyor. Bilye çemberin merkeziyle aynı yükseklikteki yan noktadan (çeyrek çemberi tamamladığı yerden) geçerken kanalın bilyeye uyguladığı normal kuvvet kaç N'dur? (Bilyenin dönmesi önemsiz; g = 10 m/s²)",
            "A small marble of mass {m} kg is released from rest at the top of a wooden ramp, {h} m above the lowest point of the track. It slides along a frictionless groove into a vertical loop of radius {R} m at the bottom of the ramp. What is the normal force of the groove on the marble, in N, when the marble passes the side point of the loop at the height of its centre (after a quarter of the circle)? (Rotation of the marble negligible; g = 10 m/s²)",
            "Eine kleine Murmel der Masse {m} kg wird oben auf einer Holzrampe, {h} m über dem tiefsten Punkt der Bahn, aus der Ruhe losgelassen. Sie gleitet in einer reibungsfreien Rinne in einen senkrechten Looping mit dem Radius {R} m am Fuß der Rampe. Wie groß ist die Normalkraft der Rinne auf die Murmel in N, wenn sie den seitlichen Punkt des Loopings auf Höhe des Mittelpunkts durchläuft (nach einem Viertelkreis)? (Drehung der Murmel vernachlässigbar; g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Yan nokta en alt noktadan R yukarıda: v² = 2·g·(h − R) = 2 · 10 · ({h} − {R}) = {=20*(h-R):2} m²/s².", "1) The side point is R above the lowest point: v² = 2·g·(h − R) = 2 · 10 · ({h} − {R}) = {=20*(h-R):2} m²/s².", "1) Der seitliche Punkt liegt R über dem tiefsten Punkt: v² = 2·g·(h − R) = 2 · 10 · ({h} − {R}) = {=20*(h-R):2} m²/s²."),
            w("2) Yan noktada ağırlık düşey, merkeze yönelen tek kuvvet yataydaki normal kuvvettir: N = m·v²/R = {m} · {=20*(h-R):2} / {R} = {N:2} N.", "2) At the side point the weight is vertical; the only force towards the centre is the horizontal normal force: N = m·v²/R = {m} · {=20*(h-R):2} / {R} = {N:2} N.", "2) Am seitlichen Punkt ist die Gewichtskraft senkrecht; die einzige Kraft zur Mitte ist die waagerechte Normalkraft: N = m·v²/R = {m} · {=20*(h-R):2} / {R} = {N:2} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-cembersel-ip-kopma-atis-zor: (1) çembersel hareketten kopma/bırakma anındaki sürat, (2) yatay atış ----------
  { // aile cembersel-ip-kopma
    const yb = 200;
    // yer + yatay atış yolu (Q eğrisi: başlangıçta yatay teğetli parabol) + hız oku + düşme noktası
    const atis = (f, s, xr, yr, xl, okEt) => {
      s.add(f.ground(8, 332, yb), f.path(`M ${q1(xr)} ${q1(yr)} Q ${q1((xr + xl) / 2)} ${q1(yr)} ${q1(xl)} ${yb}`, "dash"),
        f.arrow(xr + 6, yr, xr + 38, yr, "acc", 8), f.dot(xl, yb, 3));
      if (okEt) s.add(f.text(xr + 22, yr - 8, okEt, { halo: true, size: 12 }));
    };
    const elips = (f, cx, cy, rx, ry) => elipsYay(f, cx, cy, rx, ry, 0, 360, "thin");
    const figs = {
      1: (v, f) => { // ipli sapan: çocuk taşı başının üstünde yatay çemberde döndürüyor
        const s = f.svg(340, 240), cx = 90, cy = 112, rx = 40, ry = 10, xr = cx + rx * Math.cos(60 * RAD), yr = cy + ry * Math.sin(60 * RAD), xl = 300;
        s.add(f.kisi(cx, yb, 70, -1), f.line(cx, yb - 52, cx, cy), elips(f, cx, cy, rx, ry), f.line(cx, cy, xr, yr), f.circle(xr, yr, 4, "obj"),
          f.dashed(cx, cy, cx + rx, cy), f.text(cx + 10, cy - ry - 6, "r = " + f.n(v.r) + " m", { a: "start", halo: true, size: 12 }));
        atis(f, s, xr, yr, xl);
        s.add(f.dimV(xr, yr + 6, yb, ""), f.text(xr + 6, yb - 12, "h = " + f.n(v.h) + " m", { a: "start", halo: true, size: 12 }),
          f.dimH(xr, xl, yb + 18, "x = ?", true, true),
          f.text(14, 18, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(14, 38, "T_{max} = " + f.n(v.Tm) + " N", { a: "start", halo: true }));
        return s;
      },
      2: (v, f) => { // çekiç atma: sporcu çekici omuz hizasında yatay çemberde döndürüp bırakıyor
        const s = f.svg(340, 240), cx = 80, cy = 150, rx = 54, ry = 13, xr = cx + rx * Math.cos(60 * RAD), yr = cy + ry * Math.sin(60 * RAD), xl = 304;
        s.add(f.kisi(cx, yb, 70, -1), elips(f, cx, cy, rx, ry), f.line(cx, yb - 52, xr, yr), f.circle(xr, yr, 5, "obj"),
          f.dashed(cx, cy, cx + rx, cy), f.text(cx + rx * 0.5, cy - ry - 6, "r = " + f.n(v.r) + " m", { a: "start", halo: true, size: 12 }),
          f.text(cx, cy - 34 - 12, "ω = ?", { halo: true }));
        atis(f, s, xr, yr, xl);
        s.add(f.dimV(xr, yr + 7, yb, ""), f.text(xr + 6, yb - 10, "h = " + f.n(v.h) + " m", { a: "start", halo: true, size: 12 }),
          f.dimH(xr, xl, yb + 18, "x = " + f.n(v.x) + " m", true, true));
        return s;
      },
      3: (v, f) => { // zincirli salıncak: kuşbakışı; anahtar teğet doğrultuda gidip düşüyor
        const s = f.svg(340, 240), xs = v.v * v.t, K = Math.min(70 / v.r, 180 / xs), R = v.r * K, cx = 100, cy = 50 + R, X1 = cx + xs * K;
        s.add(f.circle(cx, cy, R, "dash"), f.dot(cx, cy, 3), f.text(cx, cy + 16, FC(f, "eksen", "axis", "Achse"), { halo: true, cls: "mut", size: 11 }),
          f.line(cx, cy, cx, cy - R), f.text(cx - 6, cy - R / 2, "r = " + f.n(v.r) + " m", { a: "end", halo: true, size: 12 }),
          f.rect(cx - 7, cy - R - 5, 14, 10, "obj", 2), f.dashed(cx + 8, cy - R, X1, cy - R), f.arrow(cx + 8, cy - R, cx + 40, cy - R, "acc", 8),
          f.dot(X1, cy - R, 3.5), f.text(X1, cy - R - 10, FC(f, "anahtar", "key", "Schlüssel"), { halo: true, size: 12 }),
          f.line(cx, cy, X1, cy - R, "acc"), f.text((cx + X1) / 2 + 8, (2 * cy - R) / 2 + 14, "d = ?", { a: "start", halo: true }),
          donOk(f, cx, cy, R + 12, 230, 290),
          f.text(330, 18, FC(f, "kuşbakışı", "top view", "Draufsicht"), { a: "end", halo: true, cls: "mut", size: 11 }),
          f.text(330, 206, "P = " + f.n(v.P) + " s", { a: "end", halo: true }), f.text(330, 226, "h = " + f.n(v.h) + " m", { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // atlı karınca: çocuğun başındaki şapka uçuyor
        const s = f.svg(340, 240), cx = 110, cy = 120, rx = 64, ry = 13, xr = cx + rx * Math.cos(60 * RAD), yr = cy + ry * Math.sin(60 * RAD), xl = 300;
        s.add(f.rect(cx - 82, yb - 12, 164, 12, "thead"), f.line(cx, yb - 12, cx, 46), f.poly([[cx - 86, 60], [cx, 36], [cx + 86, 60]], "thead"),
          f.line(xr + 20, 60, xr + 20, yb - 12, "thin"), f.rect(xr - 14, yr + 22, 32, 10, "obj", 4), f.line(xr - 10, yr + 32, xr - 12, yr + 44), f.line(xr + 14, yr + 32, xr + 16, yr + 44),
          f.kisi(xr, yr + 38, 34, 1), f.poly([[xr - 7, yr + 4], [xr + 7, yr + 4], [xr, yr - 4]], "obj"),
          elips(f, cx, cy, rx, ry), f.dashed(cx, cy, cx + rx, cy), f.text(cx + rx + 6, cy - 4, "r = " + f.n(v.r) + " m", { a: "start", halo: true, size: 12 }),
          f.text(330, 18, devDk(f, v.n), { a: "end", halo: true }));
        atis(f, s, xr, yr, xl);
        s.add(f.dashed(16, yr, xr - 10, yr), f.dimV(20, yr, yb, ""), f.text(26, (yr + yb) / 2 - 8, "h = ?", { a: "start", halo: true }),
          f.dimH(xr, xl, yb + 18, "x = " + f.n(v.x) + " m", true, true));
        return s;
      },
      5: (v, f) => { // yüksek laboratuvar masası + dönme tablası: bilye teğet fırlıyor
        const s = f.svg(340, 240), cx = 168, cy = 92, rx = 30, ry = 7, xr = cx + rx * Math.cos(60 * RAD), yr = cy + ry * Math.sin(60 * RAD), xl = 290;
        s.add(f.rect(108, 110, 100, 6, "thead"), f.line(114, 116, 114, yb), f.line(202, 116, 202, yb),
          f.rect(cx - 26, cy + 2, 52, 16, "obj", 2), elipsYay(f, cx, cy, rx, ry, 0, 360, "ln"), f.circle(xr, yr - 2, 4, "obj"),
          f.dashed(cx, cy, cx - rx, cy), f.text(cx - 14, cy - 14, "r = " + f.n(v.r) + " cm", { halo: true, size: 12 }),
          f.text(14, 18, devDk(f, v.n), { a: "start", halo: true }));
        atis(f, s, xr, yr - 2, xl);
        const L = Math.hypot(xl - xr, 2 * (yb - yr)), ux = (xl - xr) / L, uy = (2 * (yb - yr)) / L;
        s.add(f.dashed(70, yr - 2, cx - rx - 4, yr - 2), f.dimV(74, yr - 2, yb, ""), f.text(68, (yr + yb) / 2, "h = " + f.n(v.h) + " m", { a: "end", halo: true, size: 12 }),
          f.arrow(xl - 30 * ux, yb - 30 * uy, xl, yb, "acc", 8), f.text(xl + 8, yb - 12, "v = ?", { a: "start", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-cembersel-ip-kopma-atis-zor", subject: "fizik", topic: "cembersel", grade: 12, level: 3,
      aile: "cembersel-ip-kopma", outcome: "FİZ.11.1.10",
      celdiriciIsaret: true,
      unit: "m", decimals: 1,
      scenarios: [
        { // k1: ipli sapan — en büyük gerilmede ip kopar → yatay uzaklık
          vars: { m: { values: [0.1, 0.15, 0.2] }, r: { values: [0.6, 0.8, 1] }, v: { values: [10, 12, 15, 18, 20] }, h: { values: [1.8, 2.45, 3.2] },
            Tm: "m * v * v / r", t: "sqrt(h / 5)", x: "v * t", d1: "v * sqrt(h / 10)", d2: "v * h / 5", d3: "v * t + r", d4: "v * t / 2" },
          where: [tam("Tm", 1), ...ayri(["x", "d1", "d2", "d3", "d4"], 1)],
          answer: "x", unit: "m", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir çocuk, ipli sapanının {r} m uzunluğundaki ipinin ucundaki {m} kg kütleli taşı başının üstünde, yerden {h} m yükseklikte yatay bir çember çizecek biçimde döndürüyor. İp en fazla {Tm} N gerilmeye dayanabiliyor; çocuk dönüşü hızlandırdıkça ip bu değere ulaşınca kopuyor. Taş, ipin koptuğu noktanın tam altındaki yer noktasından yatayda kaç m uzağa düşer? (İpin yatay düzlemde döndüğünü kabul edin; hava direnci önemsiz; g = 10 m/s²)",
            "A child whirls the stone of mass {m} kg at the end of the {r} m long cord of a sling above their head, so that it moves on a horizontal circle {h} m above the ground. The cord can withstand a tension of at most {Tm} N; as the child speeds up, the cord breaks when the tension reaches this value. How far, horizontally, from the point on the ground directly below the breaking point does the stone land, in m? (Assume the cord turns in a horizontal plane; air resistance negligible; g = 10 m/s²)",
            "Ein Kind lässt den Stein der Masse {m} kg am Ende der {r} m langen Schnur einer Schleuder über dem Kopf so kreisen, dass er sich {h} m über dem Boden auf einem waagerechten Kreis bewegt. Die Schnur hält höchstens eine Zugkraft von {Tm} N aus; beim Beschleunigen reißt sie, sobald dieser Wert erreicht ist. Wie weit (waagerecht) vom Bodenpunkt direkt unter der Rissstelle landet der Stein, in m? (Annahme: die Schnur dreht sich in einer waagerechten Ebene; Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Kopma anında ipteki gerilme merkezcil kuvvettir: T<sub>max</sub> = m·v²/r → v = √(T<sub>max</sub>·r/m) = √({Tm} · {r} / {m}) = {v} m/s (yatay, çembere teğet).",
              "1) At the moment of breaking, the tension is the centripetal force: T<sub>max</sub> = m·v²/r → v = √(T<sub>max</sub>·r/m) = √({Tm} · {r} / {m}) = {v} m/s (horizontal, tangent to the circle).",
              "1) Im Moment des Reißens ist die Zugkraft die Zentripetalkraft: T<sub>max</sub> = m·v²/r → v = √(T<sub>max</sub>·r/m) = √({Tm} · {r} / {m}) = {v} m/s (waagerecht, tangential)."),
            w("2) Yatay atış: düşme süresi t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; yatay uzaklık x = v·t = {v} · {t:1} = {x:1} m.",
              "2) Horizontal projectile: fall time t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; horizontal distance x = v·t = {v} · {t:1} = {x:1} m.",
              "2) Waagerechter Wurf: Fallzeit t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; Wurfweite x = v·t = {v} · {t:1} = {x:1} m."),
          ]),
        },
        { // k2: çekiç atma — düşme uzaklığından bırakma anındaki açısal hız (ters)
          vars: { w: { values: [12, 13, 14, 15] }, r: { values: [1.6, 1.8, 2] }, h: { values: [1.25, 1.8] },
            t: "sqrt(h / 5)", x: "w * r * t", d1: "x / t", d2: "x / (r * sqrt(h / 10))", d3: "x / (2 * r * t)", d4: "x / (r * h / 5)" },
          where: [...ayri(["w", "d1", "d2", "d3", "d4"], 1)],
          answer: "w", unit: "rad/s", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Basitleştirilmiş bir modelde bir çekiç atıcı, çekici yerden {h} m yükseklikte, yarıçapı {r} m olan yatay bir çember üzerinde döndürüp bırakıyor. Bırakma anında çekicin hızı yatay ve çembere teğettir. Çekiç, bırakıldığı noktanın tam altındaki yer noktasından yatayda {x} m uzağa düşüyor. Buna göre çekicin bırakılmadan hemen önceki açısal hızı kaç rad/s'dir? (Hava direnci önemsiz; g = 10 m/s²)",
            "In a simplified model, a hammer thrower whirls the hammer on a horizontal circle of radius {r} m, {h} m above the ground, and releases it. At release the velocity of the hammer is horizontal and tangent to the circle. The hammer lands {x} m horizontally from the point on the ground directly below the release point. What was the angular velocity of the hammer just before release, in rad/s? (Air resistance negligible; g = 10 m/s²)",
            "In einem vereinfachten Modell lässt ein Hammerwerfer den Hammer {h} m über dem Boden auf einem waagerechten Kreis mit dem Radius {r} m kreisen und lässt ihn los. Beim Loslassen ist die Geschwindigkeit des Hammers waagerecht und tangential. Der Hammer landet waagerecht {x} m vom Bodenpunkt direkt unter der Abwurfstelle entfernt. Wie groß war die Winkelgeschwindigkeit des Hammers kurz vor dem Loslassen, in rad/s? (Luftwiderstand vernachlässigbar; g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Yatay atış: t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; bırakma sürati v = x / t = {x} / {t:1} = {=x/t:1} m/s.",
              "1) Horizontal projectile: t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; release speed v = x / t = {x} / {t:1} = {=x/t:1} m/s.",
              "1) Waagerechter Wurf: t = √(2h/g) = √(2 · {h} / 10) = {t:1} s; Abwurfgeschwindigkeit v = x / t = {x} / {t:1} = {=x/t:1} m/s."),
            w("2) Çembersel hareket: v = ω·r → ω = v / r = {=x/t:1} / {r} = {w:1} rad/s.",
              "2) Circular motion: v = ω·r → ω = v / r = {=x/t:1} / {r} = {w:1} rad/s.",
              "2) Kreisbewegung: v = ω·r → ω = v / r = {=x/t:1} / {r} = {w:1} rad/s."),
          ]),
        },
        { // k3: zincirli salıncak — koltuktan düşen anahtarın dönme ekseninin altındaki noktaya uzaklığı
          vars: { r: { values: [5, 6, 8] }, P: { values: [4, 5, 6] }, h: { values: [3.2, 4.05, 5] },
            v: "6 * r / P", t: "sqrt(h / 5)", x: "v * t", d: "sqrt(r * r + x * x)",
            d1: "x", d2: "r + x", d3: "sqrt(r * r + v * v * h / 10)", d4: "sqrt(r * r + (r * t / P) ^ 2)" },
          where: [yd("d", 1), ...ayri(["d", "d1", "d2", "d3", "d4"], 1)],
          answer: "d", unit: "m", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Lunaparktaki zincirli salıncakta bir koltuk, yerden {h} m yükseklikte, yarıçapı {r} m olan yatay bir çember üzerinde {P} s periyotla düzgün dönüyor. Koltukta oturan birinin cebinden bir anahtar düşüyor; anahtarın ilk hızı koltuğun o andaki hızına eşittir. Anahtar, salıncağın dönme ekseninin tam altındaki yer noktasından kaç m uzağa düşer? (Koltuk nokta kabul; hava direnci önemsiz; π = 3, g = 10 m/s²)",
            "On a chain swing ride at an amusement park, a seat moves uniformly on a horizontal circle of radius {r} m, {h} m above the ground, with a period of {P} s. A key falls out of a rider's pocket; its initial velocity equals the velocity of the seat at that moment. How far from the point on the ground directly below the axis of the ride does the key land, in m? (Treat the seat as a point; air resistance negligible; π = 3, g = 10 m/s²)",
            "Bei einem Kettenkarussell bewegt sich ein Sitz gleichförmig {h} m über dem Boden auf einem waagerechten Kreis mit dem Radius {r} m und der Umlaufdauer {P} s. Einer fahrenden Person fällt ein Schlüssel aus der Tasche; seine Anfangsgeschwindigkeit ist gleich der Geschwindigkeit des Sitzes in diesem Moment. Wie weit vom Bodenpunkt direkt unter der Drehachse landet der Schlüssel, in m? (Sitz als Punkt; Luftwiderstand vernachlässigbar; π = 3, g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Koltuğun sürati v = 2πr/P = 2 · 3 · {r} / {P} = {v:1} m/s; hız yatay ve yarıçapa diktir.",
              "1) Speed of the seat v = 2πr/P = 2 · 3 · {r} / {P} = {v:1} m/s; the velocity is horizontal and perpendicular to the radius.",
              "1) Geschwindigkeit des Sitzes v = 2πr/P = 2 · 3 · {r} / {P} = {v:1} m/s; sie ist waagerecht und senkrecht zum Radius."),
            w("2) Yatay atış: t = √(2h/g) = {t:1} s, teğet doğrultuda yol x = v·t = {x:2} m.",
              "2) Horizontal projectile: t = √(2h/g) = {t:1} s, path along the tangent x = v·t = {x:2} m.",
              "2) Waagerechter Wurf: t = √(2h/g) = {t:1} s, Weg entlang der Tangente x = v·t = {x:2} m."),
            w("3) Teğet yarıçapa dik olduğundan kuşbakışı dik üçgen: d = √(r² + x²) = √({=r*r} + {=x*x:2}) = {d:1} m.",
              "3) The tangent is perpendicular to the radius, so seen from above there is a right triangle: d = √(r² + x²) = √({=r*r} + {=x*x:2}) = {d:1} m.",
              "3) Die Tangente steht senkrecht auf dem Radius, von oben gesehen ergibt sich ein rechtwinkliges Dreieck: d = √(r² + x²) = √({=r*r} + {=x*x:2}) = {d:1} m."),
          ]),
        },
        { // k4: atlı karınca — şapkanın düştüğü yükseklik (ters)
          vars: { n: { values: [4, 5, 6] }, r: { values: [4, 5, 6] }, x: { values: [1.2, 1.5, 1.6, 1.8, 2] },
            v: "n * r / 10", h: "5 * (x / v) ^ 2", d1: "2 * h", d2: "5 * x / v", d3: "9 * h", d4: "5 * ((x * x + r * r) / (v * v))" },
          where: ["h >= 1.4", "h <= 2.6", yd("h", 2), ...ayri(["h", "d1", "d2", "d3", "d4"], 2)],
          answer: "h", unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir atlı karınca {n} dev/dk ile düzgün dönüyor. Dönme ekseninden {r} m uzaktaki bir atın üzerinde oturan çocuğun şapkası başından uçuyor; şapkanın ilk hızı yatay ve o noktanın dönme hızına eşittir. Şapka, uçtuğu noktanın tam altındaki yer noktasından yatayda {x} m uzağa iniyor. Buna göre şapka yerden kaç m yükseklikten düşmüştür? (Hava direnci önemsiz; π = 3, g = 10 m/s²)",
            "A carousel turns uniformly at {n} rpm. The hat of a child sitting on a horse {r} m from the axis of rotation blows off; the hat's initial velocity is horizontal and equal to the speed of that point. The hat lands {x} m horizontally from the point on the ground directly below where it blew off. From what height above the ground did the hat fall, in m? (Air resistance negligible; π = 3, g = 10 m/s²)",
            "Ein Karussell dreht sich gleichförmig mit {n} U/min. Einem Kind, das auf einem Pferd {r} m von der Drehachse entfernt sitzt, fliegt der Hut vom Kopf; die Anfangsgeschwindigkeit des Huts ist waagerecht und gleich der Bahngeschwindigkeit an dieser Stelle. Der Hut landet waagerecht {x} m vom Bodenpunkt direkt unter der Abflugstelle entfernt. Aus welcher Höhe über dem Boden ist der Hut gefallen, in m? (Luftwiderstand vernachlässigbar; π = 3, g = 10 m/s²)")),
          steps: X((w) => [
            w("1) ω = 2π·n/60 = 2 · 3 · {n} / 60 = {=n/10:1} rad/s; şapkanın sürati v = ω·r = {=n/10:1} · {r} = {v:1} m/s.",
              "1) ω = 2π·n/60 = 2 · 3 · {n} / 60 = {=n/10:1} rad/s; speed of the hat v = ω·r = {=n/10:1} · {r} = {v:1} m/s.",
              "1) ω = 2π·n/60 = 2 · 3 · {n} / 60 = {=n/10:1} rad/s; Geschwindigkeit des Huts v = ω·r = {=n/10:1} · {r} = {v:1} m/s."),
            w("2) Uçuş süresi t = x / v = {x} / {v:1} = {=x/v:3} s; düşme yüksekliği h = ½·g·t² = 5 · {=x/v:3}² = {h:2} m.",
              "2) Flight time t = x / v = {x} / {v:1} = {=x/v:3} s; drop height h = ½·g·t² = 5 · {=x/v:3}² = {h:2} m.",
              "2) Flugzeit t = x / v = {x} / {v:1} = {=x/v:3} s; Fallhöhe h = ½·g·t² = 5 · {=x/v:3}² = {h:2} m."),
          ]),
        },
        { // k5: yüksek masadaki dönme tablası — bilyenin yere çarpma sürati
          vars: { n: { values: [60, 80, 100, 120] }, r: { values: [15, 20, 25] }, h: { values: [0.8, 1, 1.25] },
            v: "n * r / 1000", u: "sqrt(v * v + 20 * h)", d1: "sqrt(20 * h)", d2: "v + sqrt(20 * h)", d3: "sqrt(v * v + 10 * h)", d4: "sqrt(2 * v * v + 20 * h)" },
          where: [yd("u", 2), ...ayri(["u", "d1", "d2", "d3", "d4"], 2)],
          answer: "u", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Yüksek bir laboratuvar masasının kenarına yakın konmuş bir dönme tablası {n} dev/dk ile düzgün dönüyor. Tablanın üstünde, dönme ekseninden {r} cm uzaktaki küçük bir bilye tutucusundan kurtuluyor ve teğet doğrultuda yatay olarak fırlayıp masanın kenarını geçerek yere düşüyor. Tablanın üst yüzeyi yerden {h} m yükseklikte olduğuna göre bilye yere kaç m/s süratle çarpar? (Hava direnci ve bilyenin dönmesi önemsiz; π = 3, g = 10 m/s²)",
            "A turntable placed near the edge of a high laboratory bench turns uniformly at {n} rpm. A small marble on it, {r} cm from the axis of rotation, slips out of its holder, flies off horizontally along the tangent, passes the edge of the bench and falls to the floor. The top surface of the turntable is {h} m above the floor. With what speed does the marble hit the floor, in m/s? (Air resistance and rotation of the marble negligible; π = 3, g = 10 m/s²)",
            "Ein Drehteller nahe der Kante eines hohen Labortisches dreht sich gleichförmig mit {n} U/min. Eine kleine Murmel darauf, {r} cm von der Drehachse entfernt, löst sich aus ihrer Halterung, fliegt tangential waagerecht weg, passiert die Tischkante und fällt auf den Boden. Die Oberseite des Drehtellers liegt {h} m über dem Boden. Mit welcher Geschwindigkeit trifft die Murmel auf den Boden, in m/s? (Luftwiderstand und Drehung der Murmel vernachlässigbar; π = 3, g = 10 m/s²)")),
          steps: X((w) => [
            w("1) Fırlama sürati (yatay): v<sub>x</sub> = 2π·n·r/60 = 2 · 3 · {n} · {=r/100:2} / 60 = {v:2} m/s.",
              "1) Launch speed (horizontal): v<sub>x</sub> = 2π·n·r/60 = 2 · 3 · {n} · {=r/100:2} / 60 = {v:2} m/s.",
              "1) Abfluggeschwindigkeit (waagerecht): v<sub>x</sub> = 2π·n·r/60 = 2 · 3 · {n} · {=r/100:2} / 60 = {v:2} m/s."),
            w("2) Düşey hız: v<sub>y</sub>² = 2·g·h = 2 · 10 · {h} = {=20*h} m²/s²; yatay hız değişmez.",
              "2) Vertical velocity: v<sub>y</sub>² = 2·g·h = 2 · 10 · {h} = {=20*h} m²/s²; the horizontal velocity does not change.",
              "2) Senkrechte Geschwindigkeit: v<sub>y</sub>² = 2·g·h = 2 · 10 · {h} = {=20*h} m²/s²; die waagerechte bleibt gleich."),
            w("3) Çarpma sürati v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v*v:4} + {=20*h}) = {u:2} m/s.",
              "3) Impact speed v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v*v:4} + {=20*h}) = {u:2} m/s.",
              "3) Aufprallgeschwindigkeit v = √(v<sub>x</sub>² + v<sub>y</sub>²) = √({=v*v:4} + {=20*h}) = {u:2} m/s."),
          ]),
        },
      ],
    });
  }

})();
