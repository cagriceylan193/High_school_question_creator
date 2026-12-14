// FİZİK · vektör (11. sınıf) — aile 8: bileşenlere ayırma, bileşke, fark vektörü ve birim vektör (tools/iskelet.js ile açıldı, 2026-12-06).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile8.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  const { X, FC, L3 } = QB.ORTAK;
  const pk = (rows, i) => "pick(p, " + rows.map((r) => r[i]).join(", ") + ")"; // p. satırın i. sütunu

  const ik = (f, ad, cx, cy) => (ad === "dron" ? f.dron(cx, cy, "") : f.simgeBuyuk(ad, cx, cy, 1.0));
  // kareli zemin + vektörler + sağda nesne simgesi. Vektör adı, diğer vektörlerden uzak tarafa yazılır.
  // o: {vek: [[ad, dx, dy], …] (hepsi sol alt köşedeki ortak başlangıçtan; ızgara boyutu vektörlere göre) ya da cols/rows/c ve vek: [[ad, i, j, dx, dy], …],
  //     olcek, ikon, ad}
  const izg = (f, o) => {
    let cols = o.cols, rows = o.rows, c = o.c, vek = o.vek;
    if (!cols) {
      cols = 2 + Math.max(...vek.map((q) => q[1])); rows = 1 + Math.max(...vek.map((q) => q[2]));
      c = Math.max(16, Math.min(34, Math.floor(210 / cols), Math.floor(124 / rows)));
      cols = Math.max(cols, Math.ceil(196 / c)); // alt yazılar (+x ve ölçek) çakışmasın
      vek = vek.map(([ad, dx, dy]) => [ad, 1, rows, dx, dy]);
    }
    const x0 = 10, y0 = 8, yb = y0 + rows * c, s = f.svg(340, rows * c + 44);
    s.add(f.grid(x0, y0, cols, rows, c));
    const dir = vek.map(([, , , dx, dy]) => { const L = Math.hypot(dx, dy) || 1; return [dx / L, -dy / L]; }); // ekran koordinatı
    vek.forEach(([ad, i, j, dx, dy], k) => {
      const X1 = x0 + i * c, Y1 = y0 + j * c, d = dir[k], n = [-d[1], d[0]]; // vektorOk'un normali
      const yan = dir.reduce((t, e, m) => (m === k ? t : t + n[0] * e[0] + n[1] * e[1]), 0); // diğerleri bu yanda mı?
      if (!o.ek && vek.length > 1) { // ortak başlangıçlı vektörler: ad okun ucunda (belirsizlik olmasın)
        s.add(f.vektorOk(X1, Y1, X1 + dx * c, Y1 - dy * c, "", {}), f.text(X1 + dx * c + d[0] * 11, Y1 - dy * c + d[1] * 11 + 4, ad, { cls: "b", halo: true }));
        return;
      }
      s.add(f.vektorOk(X1, Y1, X1 + dx * c, Y1 - dy * c, ad, { off: dy === 0 ? -15 : yan > 0 ? -15 : 15 }));
    });
    if (o.ek) { // bilinmeyen vektör: kesikli çizgi + "ad = ?" etiketi (ek: [ad, i, j, dx, dy], i/j ortak başlangıca göre kare cinsinden uç noktaları)
      const [ad, ax, ay, ex, ey] = o.ek, X1 = x0 + c, Y1 = y0 + rows * c, P1 = [X1 + ax * c, Y1 - ay * c], P2 = [X1 + ex * c, Y1 - ey * c];
      const L = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]) || 1; let n = [(P2[1] - P1[1]) / L, -(P2[0] - P1[0]) / L];
      if (n[0] * ((P1[0] + P2[0]) / 2 - X1) + n[1] * ((P1[1] + P2[1]) / 2 - Y1) < 0) n = [-n[0], -n[1]]; // orijinden uzak yana
      s.add(f.dashed(P1[0], P1[1], P2[0], P2[1]), f.text((P1[0] + P2[0]) / 2 + n[0] * 24, (P1[1] + P2[1]) / 2 + n[1] * 14 + 4, ad, { cls: "b", halo: true }));
    }
    s.add(f.arrow(x0 + 4, yb + 14, x0 + 4 + 2 * c, yb + 14, "ln", 7), f.text(x0 + 10 + 2 * c, yb + 14, "+x", { cls: "mut", a: "start" }),
      f.text(x0 + cols * c, yb + 14, o.olcek, { cls: "mut", a: "end" }));
    if (o.ikon) s.add(ik(f, o.ikon, 300, 40), f.text(300, 66, o.ad, { cls: "mut", size: 10 }));
    return s;
  };
  // açılı tek vektör (yatay referans çizgisi, açı yayı). o: {ang, et, asagi (true: aşağı doğru), ikon, ad}
  const vecFig = (f, o) => {
    const s = f.svg(340, 150), ox = 70, L = o.asagi ? 130 : 108, r = (o.ang * Math.PI) / 180, sg = o.asagi ? 1 : -1, oy = o.asagi ? 26 : 120;
    const ex = ox + L * Math.cos(r), ey = oy + sg * L * Math.sin(r), R = 38, bx = ox + R * Math.cos(r), by = oy + sg * R * Math.sin(r);
    s.add(f.dashed(ox, oy, ox + L + 14, oy), f.vektorOk(ox, oy, ex, ey, "", {}), f.text(ex + 8, ey + sg * 6, o.et, { a: "start", cls: "b", halo: true }),
      f.path(`M ${ox + R} ${oy} A ${R} ${R} 0 0 ${o.asagi ? 1 : 0} ${bx.toFixed(1)} ${by.toFixed(1)}`, "thin"),
      f.text(ox + (R + 18) * Math.cos(r / 2), oy + sg * (R + 18) * Math.sin(r / 2), o.ang + "°", { cls: "mut", halo: true }));
    s.add(ik(f, o.ikon, 300, 52), f.text(300, 78, o.ad, { cls: "mut", size: 10 }));
    return s;
  };
  // eğik düzlem üstünde blok + düşey ağırlık vektörü. o: {ang, et (G etiketi), ikon, ad}
  const vecEgik = (f, o) => {
    const s = f.svg(340, 160), d = { x: 24, L: Math.min(200, Math.round(112 / Math.tan((o.ang * Math.PI) / 180))), yb: 144, aci: o.ang, aciEt: o.ang + "°", zemin: true, blok: { s: 0.6, w: 34, h: 20 } };
    const a = (o.ang * Math.PI) / 180, [px, py] = f.egikNokta(d, 0.6), cx = px - Math.sin(a) * 10, cy = py - Math.cos(a) * 10;
    s.add(f.egikDuzlem(d), f.vektorOk(cx, cy, cx, cy + 44, "", {}), f.text(d.x + d.L + 10, cy + 30, o.et, { a: "start", cls: "b", halo: true }));
    s.add(ik(f, o.ikon, 300, 40), f.text(300, 66, o.ad, { cls: "mut", size: 10 }));
    return s;
  };
  // tavandan ipte asılı top: gerilme vektörü düşeyle açı yapar. o: {ang, et, ikon, ad}
  const vecDusey = (f, o) => {
    const s = f.svg(340, 160), r = (o.ang * Math.PI) / 180, hx = 150, hy = 14, L = 118, bx = hx - L * Math.sin(r), by = hy + L * Math.cos(r), R = 34;
    const ex = bx + 84 * Math.sin(r), ey = by - 84 * Math.cos(r);
    s.add(f.line(hx - 60, hy, hx + 60, hy, "ln thick"), f.line(bx, by, hx, hy, "thin"), f.dashed(bx, by, bx, Math.max(by - 96, 4)),
      f.vektorOk(bx, by, ex, ey, "", {}), f.circle(bx, by, 9),
      f.text(ex + 10, ey + 6, o.et, { a: "start", cls: "b", halo: true }),
      f.path(`M ${bx} ${by - R} A ${R} ${R} 0 0 1 ${(bx + R * Math.sin(r)).toFixed(1)} ${(by - R * Math.cos(r)).toFixed(1)}`, "thin"),
      f.text(bx + (R + 14) * Math.sin(r / 2), by - (R + 14) * Math.cos(r / 2), o.ang + "°", { cls: "mut", halo: true }));
    s.add(ik(f, o.ikon, 300, 52), f.text(300, 78, o.ad, { cls: "mut", size: 10 }));
    return s;
  };
  // iki vektör ve bileşkesi (kollar orantılı çizilir). o: {A, B (büyüklükler), ang (A ile B arası °), eA, eB, eR (etiketler), aci (yay yazısı)}
  const ikiVek = (f, o) => {
    const s = f.svg(340, 160), r = (o.ang * Math.PI) / 180, k = 105 / Math.max(o.A, o.B, 1);
    const ox = o.ang > 90 ? 120 : 50, oy = 130;
    const ax = ox + o.A * k, ay = oy, bx = ox + o.B * k * Math.cos(r), by = oy - o.B * k * Math.sin(r), rx = ax + (bx - ox), ry = by;
    s.add(f.vektorOk(ox, oy, ax, ay, o.eA, { off: 20 }), f.vektorOk(ox, oy, bx, by, o.eB, { off: -24 }),
      f.dashed(ax, ay, rx, ry), f.dashed(bx, by, rx, ry), f.arrow(ox, oy, rx, ry, "ln", 8), f.text(rx + 6, ry - 2, o.eR, { a: "start", cls: "b", halo: true }));
    const R = 24;
    s.add(f.path(`M ${ox + R} ${oy} A ${R} ${R} 0 0 0 ${(ox + R * Math.cos(r)).toFixed(1)} ${(oy - R * Math.sin(r)).toFixed(1)}`, "thin"));
    if (o.aci) s.add(f.text(ox + (R + 16) * Math.cos(r / 2), oy - (R + 16) * Math.sin(r / 2), o.aci, { cls: "mut", halo: true }));
    if (o.aciR) { // bileşke ile A arasındaki açı (yay + yazı)
      const q = Math.atan2(oy - ry, rx - ox), R2 = 46;
      s.add(f.path(`M ${ox + R2} ${oy} A ${R2} ${R2} 0 0 0 ${(ox + R2 * Math.cos(q)).toFixed(1)} ${(oy - R2 * Math.sin(q)).toFixed(1)}`, "thin"), f.text(ox + (R2 + 14) * Math.cos(q / 2), oy - (R2 + 14) * Math.sin(q / 2), o.aciR, { cls: "mut", halo: true }));
    }
    if (o.ikon) s.add(ik(f, o.ikon, 300, 40), f.text(300, 66, o.ad, { cls: "mut", size: 10 }));
    return s;
  };

  // ---------- Aile "vektor-bilesen" (11 | vektor, kolay): vektörü bileşenlerine ayırma ----------
  {
    const sc = "(sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)";
    QB.add({
      id: "fiz11-vektor-bilesenlere-ayirma", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-bilesen",
      unit: "N",
      scenarios: [
        { // k1 halatla çekilen sandık: yatay bileşen (37° / 53°)
          vars: { p: { values: [1, 2] }, F: { values: [10, 20, 30, 40, 50] }, ang: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)", s: "pick(p, 0.6, 0.8)" },
          answer: "F * c", decimals: 0, unit: "N",
          distractors: ["F * s", "F", "F / c", "F * c * c"],
          figure: (v, f) => vecFig(f, { ang: v.ang, et: "F = " + v.F + " N", ikon: "crate", ad: FC(f, "sandık", "crate", "Kiste") }),
          text: X((w) => w("Yatay zeminde duran bir sandık, yatayla {ang}° açı yapan bir halatla {F} N büyüklüğünde bir kuvvetle çekiliyor. Bu kuvvetin yatay bileşeni kaç N'dur? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)",
            "A crate on a horizontal floor is pulled with a force of {F} N by a rope that makes an angle of {ang}° with the horizontal. What is the horizontal component of this force, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8)",
            "Eine Kiste auf waagerechtem Boden wird mit einer Kraft von {F} N an einem Seil gezogen, das den Winkel {ang}° mit der Waagerechten bildet. Wie groß ist die waagerechte Komponente dieser Kraft in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)")),
          steps: X((w) => [
            w("Yatay bileşen, kuvvetin açıyla komşu olan bileşenidir: Fₓ = F·cosθ.", "The horizontal component is the one adjacent to the angle: Fₓ = F·cosθ.", "Die waagerechte Komponente liegt am Winkel an: Fₓ = F·cosθ."),
            w("Fₓ = {F} · cos{ang}° = {F} · {c} = {=F*c:0} N.", "Fₓ = {F} · cos{ang}° = {F} · {c} = {=F*c:0} N.", "Fₓ = {F} · cos{ang}° = {F} · {c} = {=F*c:0} N."),
          ]),
        },
        { // k2 eğik düzlemde kızak: ağırlığın yamaca paralel bileşeni
          vars: { p: { values: [1, 2] }, G: { values: [10, 20, 30, 40, 50] }, ang: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)", s: "pick(p, 0.6, 0.8)" },
          answer: "G * s", decimals: 0, unit: "N",
          distractors: ["G * c", "G", "G / s", "G * s * s"],
          figure: (v, f) => vecEgik(f, { ang: v.ang, et: "G = " + v.G + " N", ikon: "sled", ad: FC(f, "kızak", "sled", "Schlitten") }),
          text: X((w) => w("Yatayla {ang}° açı yapan sürtünmesiz bir kar yamacında duran kızağın ağırlığı {G} N'dur. Ağırlığın yamaca paralel bileşeni kaç N'dur? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)",
            "A sled rests on a frictionless snow slope that makes an angle of {ang}° with the horizontal; its weight is {G} N. What is the component of the weight parallel to the slope, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8)",
            "Ein Schlitten steht auf einem reibungsfreien Schneehang, der den Winkel {ang}° mit der Waagerechten bildet; seine Gewichtskraft beträgt {G} N. Wie groß ist die Komponente der Gewichtskraft parallel zum Hang in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)")),
          steps: X((w) => [
            w("Ağırlık düşeydir; yamacın yatayla yaptığı açı kadar, ağırlık ile yamaca dik doğrultu arasındaki açı da {ang}°'dir. Yamaca paralel bileşen açının karşısındadır: G_∥ = G·sin{ang}°.", "The weight is vertical; the angle between the weight and the normal to the slope equals the slope angle, {ang}°. The component parallel to the slope is opposite this angle: G_∥ = G·sin{ang}°.", "Die Gewichtskraft ist senkrecht; der Winkel zwischen ihr und der Hangnormalen ist gleich dem Hangwinkel {ang}°. Die Komponente parallel zum Hang liegt gegenüber: G_∥ = G·sin{ang}°."),
            w("G_∥ = {G} · {s} = {=G*s:0} N.", "G_∥ = {G} · {s} = {=G*s:0} N.", "G_∥ = {G} · {s} = {=G*s:0} N."),
          ]),
        },
        { // k3 çim biçme makinesi: aşağı doğru itme, 30°, düşey bileşen
          vars: { F: { values: [20, 30, 40, 50, 60, 80] } },
          answer: "F / 2", decimals: 0, unit: "N",
          distractors: ["F", "F * 0.87", "2 * F", "F / 4"],
          figure: (v, f) => vecFig(f, { ang: 30, et: "F = " + v.F + " N", asagi: true, ikon: "cart", ad: FC(f, "çim biçme makinesi", "lawn mower", "Rasenmäher") }),
          text: X((w) => w("Bir çim biçme makinesi, sapı boyunca yatayla 30° açı yapacak biçimde aşağı doğru {F} N'luk bir kuvvetle itiliyor. Bu kuvvetin makineyi zemine bastıran düşey bileşeni kaç N'dur? (sin30° = 0,5)",
            "A lawn mower is pushed along its handle with a force of {F} N directed downwards at 30° to the horizontal. What is the vertical component of this force, which presses the mower onto the ground, in N? (sin30° = 0.5)",
            "Ein Rasenmäher wird entlang seines Holms mit einer Kraft von {F} N geschoben, die unter 30° zur Waagerechten nach unten gerichtet ist. Wie groß ist die senkrechte Komponente dieser Kraft, die den Mäher auf den Boden drückt, in N? (sin30° = 0,5)")),
          steps: X((w) => [
            w("Düşey bileşen açının karşısındadır: F_y = F·sin30°.", "The vertical component is opposite the angle: F_y = F·sin30°.", "Die senkrechte Komponente liegt dem Winkel gegenüber: F_y = F·sin30°."),
            w("F_y = {F} · 0,5 = {=F/2:0} N.", "F_y = {F} · 0.5 = {=F/2:0} N.", "F_y = {F} · 0,5 = {=F/2:0} N."),
          ]),
        },
        { // k4 tavandan ipte asılı top: açı düşeyle ölçülür, yatay bileşen
          vars: { p: { values: [1, 2] }, T: { values: [10, 20, 30, 40, 50] }, ang: "pick(p, 37, 53)", c: "pick(p, 0.8, 0.6)", s: "pick(p, 0.6, 0.8)" },
          answer: "T * s", decimals: 0, unit: "N",
          distractors: ["T * c", "T", "T / s", "T * s * s"],
          figure: (v, f) => vecDusey(f, { ang: v.ang, et: "T = " + v.T + " N", ikon: "ball", ad: FC(f, "top", "ball", "Ball") }),
          text: X((w) => w("Tavana bağlı bir ipin ucundaki top, yana çekilerek ip düşeyle {ang}° açı yapacak biçimde tutuluyor; ipteki gerilme kuvveti {T} N'dur. Gerilme kuvvetinin yatay bileşeni kaç N'dur? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)",
            "A ball hanging from a string tied to the ceiling is pulled aside and held so that the string makes an angle of {ang}° with the vertical; the tension in the string is {T} N. What is the horizontal component of the tension, in N? (sin37° = cos53° = 0.6; cos37° = sin53° = 0.8)",
            "Ein an einer Schnur an der Decke hängender Ball wird zur Seite gezogen und so gehalten, dass die Schnur den Winkel {ang}° mit der Senkrechten bildet; die Zugkraft in der Schnur beträgt {T} N. Wie groß ist die waagerechte Komponente der Zugkraft in N? (sin37° = cos53° = 0,6; cos37° = sin53° = 0,8)")),
          steps: X((w) => [
            w("Açı bu kez düşeyle ölçülür; yatay bileşen açının karşısındadır: T_x = T·sin{ang}°.", "This time the angle is measured from the vertical; the horizontal component is opposite the angle: T_x = T·sin{ang}°.", "Der Winkel wird diesmal zur Senkrechten gemessen; die waagerechte Komponente liegt dem Winkel gegenüber: T_x = T·sin{ang}°."),
            w("T_x = {T} · {s} = {=T*s:0} N.", "T_x = {T} · {s} = {=T*s:0} N.", "T_x = {T} · {s} = {=T*s:0} N."),
          ]),
        },
        { // k5 kareli zeminde bileşenlerden büyüklük
          vars: { p: { values: [1, 2, 3, 4] }, u: { values: [1, 2, 3] }, dx: "pick(p, 3, 4, 6, 8)", dy: "pick(p, 4, 3, 8, 6)" },
          answer: "u * sqrt(dx * dx + dy * dy)", decimals: 0, unit: "N",
          distractors: ["u * (dx + dy)", "u * dx * dy / 2", "u * (dx + dy) / 2", "u * dx", "u * dy"],
          figure: (v, f) => izg(f, { vek: [["F", v.dx, v.dy]], olcek: FC(f, "1 kare = " + v.u + " N", "1 square = " + v.u + " N", "1 Kästchen = " + v.u + " N"), ikon: "dron", ad: FC(f, "dron", "drone", "Drohne") }),
          text: X((w) => w("Havada asılı duran bir dronu etkileyen bir F kuvveti, kareli zeminde şekildeki gibi gösterilmiştir. Kuvvetin yatay ve düşey bileşenleri kare sayısıyla okunabildiğine göre F kuvvetinin büyüklüğü kaç N'dur?",
            "A force F acting on a hovering drone is drawn on the square grid as shown. Reading its horizontal and vertical components from the squares, what is the magnitude of F, in N?",
            "Eine Kraft F, die auf eine schwebende Drohne wirkt, ist wie abgebildet im Karogitter dargestellt. Die waagerechte und die senkrechte Komponente lassen sich an den Kästchen ablesen. Wie groß ist der Betrag von F in N?")),
          steps: X((w) => [
            w("Şekilden bileşenler: {dx} kare yatay, {dy} kare düşey; 1 kare = {u} N → Fₓ = {=u*dx} N, F_y = {=u*dy} N.", "From the figure: {dx} squares horizontally, {dy} squares vertically; 1 square = {u} N → Fₓ = {=u*dx} N, F_y = {=u*dy} N.", "Aus der Abbildung: {dx} Kästchen waagerecht, {dy} senkrecht; 1 Kästchen = {u} N → Fₓ = {=u*dx} N, F_y = {=u*dy} N."),
            w("F = √(Fₓ² + F_y²) = √({=u*dx}² + {=u*dy}²) = {=u*sqrt(dx*dx+dy*dy):0} N.", "F = √(Fₓ² + F_y²) = √({=u*dx}² + {=u*dy}²) = {=u*sqrt(dx*dx+dy*dy):0} N.", "F = √(Fₓ² + F_y²) = √({=u*dx}² + {=u*dy}²) = {=u*sqrt(dx*dx+dy*dy):0} N."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "vektor-bilesen" (11 | vektor, orta): ters soru — bileşke ve bir vektör verilir, diğeri sorulur ----------
  {
    const tr = (rows) => ({ p: { values: rows.map((_, i) => i + 1) } });
    const T60 = [[3, 5, 7], [5, 3, 7], [7, 8, 13], [8, 7, 13]];   // A, B, R (60° arası)
    const T120 = [[3, 8, 7], [5, 8, 7], [7, 15, 13], [8, 15, 13], [6, 16, 14], [10, 16, 14], [5, 21, 19], [16, 21, 19]]; // A, B, R (120° arası)
    const T90 = [[6, 8, 10], [5, 12, 13], [12, 16, 20], [9, 12, 15]];
    const T4 = [[3, 0, 3, 4], [0, 3, 4, 3], [4, 0, 3, 4], [0, 2, 3, 4]]; // k4: A (ax, ay), B (bx, by): R = A + B
    QB.add({
      id: "fiz11-vektor-bileske-ters", subject: "fizik", topic: "vektor", grade: 11, level: 2,
      aile: "vektor-bilesen",
      unit: "N",
      scenarios: [
        { // k1 birbirine dik iki halat: bileşke ve biri verilmiş
          vars: { ...tr(T90), F1: pk(T90, 0), F2: pk(T90, 1), R: pk(T90, 2) },
          answer: "F2", decimals: 0, unit: "N",
          distractors: ["R - F1", "R + F1", "R * R - F1 * F1", "sqrt(R * R + F1 * F1)"],
          figure: (v, f) => ikiVek(f, { A: v.F1, B: v.F2, ang: 90, eA: "F₁ = " + v.F1 + " N", eB: "F₂ = ?", eR: "R = " + v.R + " N", aci: "90°", ikon: "crate", ad: FC(f, "sandık", "crate", "Kiste") }),
          text: X((w) => w("Sürtünmesiz zeminde duran bir sandığa birbirine dik doğrultuda iki halatla F₁ ve F₂ kuvvetleri uygulanıyor. F₁ = {F1} N ve bu iki kuvvetin bileşkesi R = {R} N olduğuna göre F₂ kaç N'dur?",
            "Two ropes apply perpendicular forces F₁ and F₂ to a crate on a frictionless floor. If F₁ = {F1} N and the resultant of the two forces is R = {R} N, what is F₂, in N?",
            "Zwei Seile üben senkrecht zueinander die Kräfte F₁ und F₂ auf eine Kiste auf reibungsfreiem Boden aus. Ist F₁ = {F1} N und die Resultierende R = {R} N, wie groß ist F₂ in N?")),
          steps: X((w) => [
            w("Kuvvetler dik olduğundan R² = F₁² + F₂².", "The forces are perpendicular, so R² = F₁² + F₂².", "Die Kräfte stehen senkrecht, also R² = F₁² + F₂²."),
            w("F₂ = √(R² − F₁²) = √({R}² − {F1}²) = {F2} N.", "F₂ = √(R² − F₁²) = √({R}² − {F1}²) = {F2} N.", "F₂ = √(R² − F₁²) = √({R}² − {F1}²) = {F2} N."),
          ]),
        },
        { // k2 aralarında 60° olan iki römorkör
          vars: { ...tr(T60), A: pk(T60, 0), B: pk(T60, 1), R: pk(T60, 2) },
          answer: "B", decimals: 0, unit: "kN",
          distractors: ["R - A", "R + A", "sqrt(R * R - A * A)", "R * R - A * A"],
          figure: (v, f) => ikiVek(f, { A: v.A, B: v.B, ang: 60, eA: "F₁ = " + v.A + " kN", eB: "F₂ = ?", eR: "R = " + v.R + " kN", aci: "60°", ikon: "boat", ad: FC(f, "gemi", "ship", "Schiff") }),
          text: X((w) => w("Bir geminin limana yanaşmasına yardım eden iki römorkör, halatlarla geminin aynı noktasına aralarındaki açı 60° olacak biçimde F₁ ve F₂ kuvvetlerini uyguluyor. F₁ = {A} kN, bileşke kuvvet R = {R} kN ise F₂ kaç kN'dur? (cos60° = 0,5)",
            "Two tugboats helping a ship to dock pull on the same point of the ship with forces F₁ and F₂ whose directions make an angle of 60°. If F₁ = {A} kN and the resultant is R = {R} kN, what is F₂, in kN? (cos60° = 0.5)",
            "Zwei Schlepper, die ein Schiff beim Anlegen unterstützen, ziehen mit den Kräften F₁ und F₂ am selben Punkt des Schiffs; ihre Richtungen bilden 60°. Ist F₁ = {A} kN und die Resultierende R = {R} kN, wie groß ist F₂ in kN? (cos60° = 0,5)")),
          steps: X((w) => [
            w("Aradaki açı 60° olduğundan R² = F₁² + F₂² + 2·F₁·F₂·cos60° = F₁² + F₂² + F₁·F₂.", "With 60° between them R² = F₁² + F₂² + 2·F₁·F₂·cos60° = F₁² + F₂² + F₁·F₂.", "Bei 60° gilt R² = F₁² + F₂² + 2·F₁·F₂·cos60° = F₁² + F₂² + F₁·F₂."),
            w("{=R*R} = {=A*A} + F₂² + {A}·F₂ → F₂² + {A}·F₂ − {=R*R-A*A} = 0 → F₂ = {B} kN (pozitif kök).", "{=R*R} = {=A*A} + F₂² + {A}·F₂ → F₂² + {A}·F₂ − {=R*R-A*A} = 0 → F₂ = {B} kN (positive root).", "{=R*R} = {=A*A} + F₂² + {A}·F₂ → F₂² + {A}·F₂ − {=R*R-A*A} = 0 → F₂ = {B} kN (positive Lösung)."),
          ]),
        },
        { // k3 aralarında 120° olan iki ip
          vars: { ...tr(T120), A: pk(T120, 0), B: pk(T120, 1), R: pk(T120, 2) },
          answer: "B", decimals: 0, unit: "N",
          distractors: ["R - A", "R + A", "sqrt(R * R - A * A)", "R * R - A * A"],
          figure: (v, f) => ikiVek(f, { A: v.A, B: v.B, ang: 120, eA: "T₁ = " + v.A + " N", eB: "T₂ = ?", eR: "R = " + v.R + " N", aci: "120°", ikon: "bucket", ad: FC(f, "kova", "bucket", "Eimer") }),
          text: X((w) => w("Bir kovayı kuyudan çeken iki ipin gerilme kuvvetleri T₁ ve T₂'dir; ipler arasındaki açı 120°'dir. T₁ = {A} N ve iki gerilmenin bileşkesi R = {R} N olduğuna göre T₂ kaç N'dur? (cos120° = −0,5)",
            "Two ropes pull a bucket out of a well with tensions T₁ and T₂; the angle between the ropes is 120°. If T₁ = {A} N and the resultant of the two tensions is R = {R} N, what is T₂, in N? (cos120° = −0.5)",
            "Zwei Seile ziehen einen Eimer aus einem Brunnen mit den Zugkräften T₁ und T₂; der Winkel zwischen den Seilen beträgt 120°. Ist T₁ = {A} N und die Resultierende R = {R} N, wie groß ist T₂ in N? (cos120° = −0,5)")),
          steps: X((w) => [
            w("Aradaki açı 120° olduğundan R² = T₁² + T₂² + 2·T₁·T₂·cos120° = T₁² + T₂² − T₁·T₂.", "With 120° between them R² = T₁² + T₂² + 2·T₁·T₂·cos120° = T₁² + T₂² − T₁·T₂.", "Bei 120° gilt R² = T₁² + T₂² + 2·T₁·T₂·cos120° = T₁² + T₂² − T₁·T₂."),
            w("{=R*R} = {=A*A} + T₂² − {A}·T₂ → T₂² − {A}·T₂ − {=R*R-A*A} = 0 → T₂ = {B} N (pozitif kök).", "{=R*R} = {=A*A} + T₂² − {A}·T₂ → T₂² − {A}·T₂ − {=R*R-A*A} = 0 → T₂ = {B} N (positive root).", "{=R*R} = {=A*A} + T₂² − {A}·T₂ → T₂² − {A}·T₂ − {=R*R-A*A} = 0 → T₂ = {B} N (positive Lösung)."),
          ]),
        },
        { // k4 kareli zeminde A ve R verilmiş, B'nin büyüklüğü
          vars: { ...tr(T4), ax: pk(T4, 0), ay: pk(T4, 1), bx: pk(T4, 2), by: pk(T4, 3), u: { values: [1, 2, 3] }, rx: "ax + bx", ry: "ay + by" },
          answer: "u * sqrt(bx * bx + by * by)", decimals: 0, unit: "N",
          distractors: ["u * (bx + by)", "u * sqrt(rx * rx + ry * ry)", "u * sqrt(ax * ax + ay * ay)", "u * (rx + ry - ax - ay) / 2", "u * bx * by / 2"],
          figure: (v, f) => izg(f, { vek: [["A", v.ax, v.ay], ["R", v.rx, v.ry]], ek: ["B = ?", v.ax, v.ay, v.rx, v.ry], olcek: FC(f, "1 kare = " + v.u + " N", "1 square = " + v.u + " N", "1 Kästchen = " + v.u + " N"), ikon: "dron", ad: FC(f, "dron", "drone", "Drohne") }),
          text: X((w) => w("Bir drona A ve B kuvvetleri uygulanıyor. Kareli zeminde A kuvveti ile bu iki kuvvetin bileşkesi R şekildeki gibi gösterilmiştir; B kuvveti kesikli çizgiyle ve \"?\" ile işaretlidir. B kuvvetinin büyüklüğü kaç N'dur?",
            "Forces A and B act on a drone. On the square grid, force A and the resultant R of the two forces are drawn as shown; force B is marked by a dashed line and \"?\". What is the magnitude of force B, in N?",
            "Auf eine Drohne wirken die Kräfte A und B. Im Karogitter sind die Kraft A und die Resultierende R der beiden Kräfte wie abgebildet gezeichnet; die Kraft B ist gestrichelt und mit \"?\" markiert. Wie groß ist der Betrag der Kraft B in N?")),
          steps: X((w) => [
            w("R = A + B → B = R − A. Bileşenler (kare): B = ({=rx} − {ax}, {=ry} − {ay}) = ({bx}, {by}).", "R = A + B → B = R − A. Components (squares): B = ({=rx} − {ax}, {=ry} − {ay}) = ({bx}, {by}).", "R = A + B → B = R − A. Komponenten (Kästchen): B = ({=rx} − {ax}, {=ry} − {ay}) = ({bx}, {by})."),
            w("|B| = {u} · √({bx}² + {by}²) = {=u*sqrt(bx*bx+by*by):0} N.", "|B| = {u} · √({bx}² + {by}²) = {=u*sqrt(bx*bx+by*by):0} N.", "|B| = {u} · √({bx}² + {by}²) = {=u*sqrt(bx*bx+by*by):0} N."),
          ]),
        },
        { // k5 dik iki kuvvet: bileşke A ile 53° yapıyor, A verilmiş
          vars: { A: { values: [3, 6, 9, 12, 15] }, B: "A * 4 / 3" },
          answer: "B", decimals: 0, unit: "N",
          distractors: ["A * 3 / 4", "A * 5 / 3", "A * 5 / 4", "A"],
          figure: (v, f) => ikiVek(f, { A: v.A, B: v.B, ang: 90, eA: "F₁ = " + v.A + " N", eB: "F₂ = ?", eR: "R", aci: "", aciR: "53°", ikon: "cart", ad: FC(f, "araba", "cart", "Wagen") }),
          text: X((w) => w("Sürtünmesiz bir rayda duran bir arabaya birbirine dik iki kuvvet uygulanıyor: yatay F₁ = {A} N ve düşey doğrultuda F₂. Bileşke kuvvet, F₁ ile 53° açı yaptığına göre F₂ kaç N'dur? (tan53° = 4/3)",
            "Two perpendicular forces act on a cart on a frictionless track: a horizontal F₁ = {A} N and a vertical F₂. The resultant makes an angle of 53° with F₁. What is F₂, in N? (tan53° = 4/3)",
            "Auf einen Wagen auf einer reibungsfreien Bahn wirken zwei senkrechte Kräfte: eine waagerechte F₁ = {A} N und eine senkrechte F₂. Die Resultierende bildet mit F₁ den Winkel 53°. Wie groß ist F₂ in N? (tan53° = 4/3)")),
          steps: X((w) => [
            w("Bileşke ile F₁ arasındaki açının tanjantı karşı bileşen / komşu bileşendir: tan53° = F₂ / F₁.", "The tangent of the angle between the resultant and F₁ is opposite / adjacent: tan53° = F₂ / F₁.", "Der Tangens des Winkels zwischen Resultierender und F₁ ist Gegenkathete / Ankathete: tan53° = F₂ / F₁."),
            w("F₂ = F₁ · tan53° = {A} · 4/3 = {B} N.", "F₂ = F₁ · tan53° = {A} · 4/3 = {B} N.", "F₂ = F₁ · tan53° = {A} · 4/3 = {B} N."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "vektor-bilesen" (11 | vektor, zor): kareli zeminde vektör işlemleri — fark, katlı toplam, birim vektör (iki adım) ----------
  {
    const TF = [[5, 1, 2, 5], [1, 4, 5, 1], [6, 2, 2, 5], [2, 6, 6, 3]];      // k1: v1 (a), v2 (b); Δ = b − a, |Δ| = 5
    const T2 = [[1, 0, 1, 2], [4, 0, 2, 3], [2, 4, 3, 1], [4, 2, 1, 3]];      // k2: A, B; |A + 2B| = 5, 10, 10, 10
    const TU = [[5, 1, 2, 5], [1, 4, 5, 1], [2, 2, 5, 6], [6, 5, 2, 2]];      // k3: K (konum), L (konum); D = L − K = (−3,4), (4,−3), (3,4), (−4,−3)
    const T4 = [[1, 2, 3, 1], [1, 3, 3, 0], [2, 3, 2, 0], [3, 1, 1, 2]];      // k4: A, B; |A + B| = 5
    const T5 = [[2, 3, 3, 2, 2, 1], [3, 2, 4, 3, 4, 1], [5, 3, 2, 3, 4, 2], [5, 2, 0, 3, 2, 1]]; // k5: A, B, C; |A + B − C| = 5
    const P = { p: { values: [1, 2, 3, 4] } };
    QB.add({
      id: "fiz11-vektor-fark-birim", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-bilesen",
      unit: "m/s",
      scenarios: [
        { // k1 viraj alan araç: hız değişimi vektörü
          vars: { ...P, ax: pk(TF, 0), ay: pk(TF, 1), bx: pk(TF, 2), by: pk(TF, 3), u: { values: [2, 3, 4] }, dx: "bx - ax", dy: "by - ay" },
          answer: "u * sqrt(dx * dx + dy * dy)", decimals: 0, unit: "m/s",
          distractors: ["u * (sqrt(ax * ax + ay * ay) - sqrt(bx * bx + by * by))", "u * sqrt((ax + bx) * (ax + bx) + (ay + by) * (ay + by))", "u * (abs(dx) + abs(dy))", "u * sqrt(ax * ax + ay * ay)"],
          figure: (v, f) => izg(f, { vek: [["v₁", v.ax, v.ay], ["v₂", v.bx, v.by]], olcek: FC(f, "1 kare = " + v.u + " m/s", "1 square = " + v.u + " m/s", "1 Kästchen = " + v.u + " m/s"), ikon: "car", ad: FC(f, "otomobil", "car", "Auto") }),
          text: X((w) => w("Bir otomobil virajı dönerken hız vektörü v₁'den v₂'ye değişiyor; iki vektör kareli zeminde şekildeki gibi gösterilmiştir. Otomobilin hız değişimi vektörünün (Δv = v₂ − v₁) büyüklüğü kaç m/s'dir?",
            "A car's velocity vector changes from v₁ to v₂ while it goes round a bend; both vectors are drawn on the square grid. What is the magnitude of the change in velocity (Δv = v₂ − v₁), in m/s?",
            "Der Geschwindigkeitsvektor eines Autos ändert sich in einer Kurve von v₁ zu v₂; beide Vektoren sind im Karogitter gezeichnet. Wie groß ist der Betrag der Geschwindigkeitsänderung (Δv = v₂ − v₁) in m/s?")),
          steps: X((w) => [
            w("Bileşenler (kare): v₁ = ({ax}, {ay}), v₂ = ({bx}, {by}). Fark vektörü: Δv = v₂ − v₁ = ({=bx-ax}, {=by-ay}).", "Components (squares): v₁ = ({ax}, {ay}), v₂ = ({bx}, {by}). Difference vector: Δv = v₂ − v₁ = ({=bx-ax}, {=by-ay}).", "Komponenten (Kästchen): v₁ = ({ax}, {ay}), v₂ = ({bx}, {by}). Differenzvektor: Δv = v₂ − v₁ = ({=bx-ax}, {=by-ay})."),
            w("|Δv| = {u} · √(({=bx-ax})² + ({=by-ay})²) = {u} · {=sqrt(dx*dx+dy*dy):0} = {=u*sqrt(dx*dx+dy*dy):0} m/s.", "|Δv| = {u} · √(({=bx-ax})² + ({=by-ay})²) = {u} · {=sqrt(dx*dx+dy*dy):0} = {=u*sqrt(dx*dx+dy*dy):0} m/s.", "|Δv| = {u} · √(({=bx-ax})² + ({=by-ay})²) = {u} · {=sqrt(dx*dx+dy*dy):0} = {=u*sqrt(dx*dx+dy*dy):0} m/s."),
          ]),
        },
        { // k2 A + 2B kuvveti
          vars: { ...P, ax: pk(T2, 0), ay: pk(T2, 1), bx: pk(T2, 2), by: pk(T2, 3), u: { values: [1, 2, 3] }, sx: "ax + 2 * bx", sy: "ay + 2 * by" },
          answer: "u * sqrt(sx * sx + sy * sy)", decimals: 0, unit: "N",
          distractors: ["u * sqrt((ax + bx) * (ax + bx) + (ay + by) * (ay + by))", "u * (sx + sy)", "u * (sqrt(ax * ax + ay * ay) + 2 * sqrt(bx * bx + by * by))", "u * sqrt(sx * sx + sy * sy) / 2"],
          figure: (v, f) => izg(f, { vek: [["A", v.ax, v.ay], ["B", v.bx, v.by]], olcek: FC(f, "1 kare = " + v.u + " N", "1 square = " + v.u + " N", "1 Kästchen = " + v.u + " N"), ikon: "boat", ad: FC(f, "tekne", "boat", "Boot") }),
          text: X((w) => w("Bir tekneyi, kareli zeminde şekildeki gibi gösterilen A kuvveti çeken motor ile, B kuvvetinin iki katını uygulayan ikinci bir motor birlikte itiyor. Teknenin üzerindeki toplam kuvvet A + 2B'nin büyüklüğü kaç N'dur?",
            "A boat is pushed by one engine producing force A, drawn on the square grid, and by a second engine that applies twice the force B. What is the magnitude of the total force A + 2B on the boat, in N?",
            "Ein Boot wird von einem Motor mit der im Karogitter gezeichneten Kraft A und von einem zweiten Motor, der die doppelte Kraft B ausübt, gemeinsam geschoben. Wie groß ist der Betrag der Gesamtkraft A + 2B auf das Boot in N?")),
          steps: X((w) => [
            w("Bileşenler (kare): A = ({ax}, {ay}), B = ({bx}, {by}). 2B = ({=2*bx}, {=2*by}), A + 2B = ({=ax+2*bx}, {=ay+2*by}).", "Components (squares): A = ({ax}, {ay}), B = ({bx}, {by}). 2B = ({=2*bx}, {=2*by}), A + 2B = ({=ax+2*bx}, {=ay+2*by}).", "Komponenten (Kästchen): A = ({ax}, {ay}), B = ({bx}, {by}). 2B = ({=2*bx}, {=2*by}), A + 2B = ({=ax+2*bx}, {=ay+2*by})."),
            w("|A + 2B| = {u} · √({=ax+2*bx}² + {=ay+2*by}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "|A + 2B| = {u} · √({=ax+2*bx}² + {=ay+2*by}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "|A + 2B| = {u} · √({=ax+2*bx}² + {=ay+2*by}²) = {=u*sqrt(sx*sx+sy*sy):0} N.")]),
        },
        { // k3 dron K'dan L'ye: yer değiştirme vektörünün birim vektörünün x bileşeni
          vars: { ...P, kx: pk(TU, 0), ky: pk(TU, 1), lx: pk(TU, 2), ly: pk(TU, 3), dx: "lx - kx", dy: "ly - ky", n: "sqrt(dx * dx + dy * dy)" },
          answer: "dx / n", decimals: 1, unit: "",
          distractors: ["dy / n", "-dx / n", "dx / (abs(dx) + abs(dy))", "dx", "lx / n"],
          figure: (v, f) => izg(f, { vek: [["r_K", v.kx, v.ky], ["r_L", v.lx, v.ly]], olcek: FC(f, "1 kare = 100 m", "1 square = 100 m", "1 Kästchen = 100 m"), ikon: "dron", ad: FC(f, "dron", "drone", "Drohne") }),
          text: X((w) => w("Bir dron, K noktasından L noktasına gidiyor. K ve L noktalarının konum vektörleri (r_K, r_L) başlangıç noktasına göre kareli haritada gösterilmiştir. Dronun yer değiştirme vektörü r_L − r_K'nin yönündeki birim vektörün x bileşeni kaçtır?",
            "A drone flies from point K to point L. The position vectors r_K and r_L of the two points relative to the origin are shown on the square map. What is the x component of the unit vector in the direction of the displacement vector r_L − r_K?",
            "Eine Drohne fliegt von Punkt K zu Punkt L. Die Ortsvektoren r_K und r_L der beiden Punkte bezüglich des Ursprungs sind auf der Karokarte gezeigt. Wie groß ist die x-Komponente des Einheitsvektors in Richtung des Verschiebungsvektors r_L − r_K?")),
          steps: X((w) => [
            w("Yer değiştirme: r_L − r_K = ({lx} − {kx}, {ly} − {ky}) = ({dx}, {dy}) kare; büyüklüğü √({dx}² + {dy}²) = {=n:0} kare.", "Displacement: r_L − r_K = ({lx} − {kx}, {ly} − {ky}) = ({dx}, {dy}) squares; its magnitude is √({dx}² + {dy}²) = {=n:0} squares.", "Verschiebung: r_L − r_K = ({lx} − {kx}, {ly} − {ky}) = ({dx}, {dy}) Kästchen; Betrag √({dx}² + {dy}²) = {=n:0} Kästchen."),
            w("Birim vektör = vektör / büyüklük: x bileşeni = {dx} / {=n:0} = {=dx/n:1}.", "Unit vector = vector / magnitude: x component = {dx} / {=n:0} = {=dx/n:1}.", "Einheitsvektor = Vektor / Betrag: x-Komponente = {dx} / {=n:0} = {=dx/n:1}."),
          ]),
        },
        { // k4 üç ip dengede: üçüncü ipin gerilmesi
          vars: { ...P, ax: pk(T4, 0), ay: pk(T4, 1), bx: pk(T4, 2), by: pk(T4, 3), u: { values: [2, 3, 5] }, sx: "ax + bx", sy: "ay + by" },
          answer: "u * sqrt(sx * sx + sy * sy)", decimals: 0, unit: "N",
          distractors: ["u * (sqrt(ax * ax + ay * ay) + sqrt(bx * bx + by * by))", "u * (sx + sy)", "u * sqrt(ax * ax + ay * ay)", "u * sqrt(sx * sx + sy * sy) / 2"],
          figure: (v, f) => izg(f, { vek: [["T₁", v.ax, v.ay], ["T₂", v.bx, v.by]], olcek: FC(f, "1 kare = " + v.u + " N", "1 square = " + v.u + " N", "1 Kästchen = " + v.u + " N"), ikon: "bucket", ad: FC(f, "yük", "load", "Last") }),
          text: X((w) => w("Bir düğüm noktasına bağlı üç iple tutulan yük dengededir. İplerden ikisinin gerilme kuvvetleri T₁ ve T₂ kareli zeminde şekildeki gibi gösterilmiştir. Üçüncü ipteki gerilme kuvveti T₃ kaç N'dur?",
            "A load held by three ropes tied to one knot is in equilibrium. The tensions T₁ and T₂ of two of the ropes are drawn on the square grid. What is the tension T₃ in the third rope, in N?",
            "Eine von drei an einem Knoten befestigten Seilen gehaltene Last ist im Gleichgewicht. Die Zugkräfte T₁ und T₂ von zwei Seilen sind im Karogitter gezeichnet. Wie groß ist die Zugkraft T₃ im dritten Seil in N?")),
          steps: X((w) => [
            w("Dengede T₁ + T₂ + T₃ = 0 → T₃, T₁ + T₂ bileşkesine eşit büyüklükte ve zıt yönlüdür. T₁ + T₂ = ({=ax+bx}, {=ay+by}) kare.", "In equilibrium T₁ + T₂ + T₃ = 0 → T₃ has the same magnitude as, and opposite direction to, T₁ + T₂. T₁ + T₂ = ({=ax+bx}, {=ay+by}) squares.", "Im Gleichgewicht gilt T₁ + T₂ + T₃ = 0 → T₃ hat denselben Betrag wie T₁ + T₂ und die Gegenrichtung. T₁ + T₂ = ({=ax+bx}, {=ay+by}) Kästchen."),
            w("T₃ = {u} · √({=ax+bx}² + {=ay+by}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "T₃ = {u} · √({=ax+bx}² + {=ay+by}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "T₃ = {u} · √({=ax+bx}² + {=ay+by}²) = {=u*sqrt(sx*sx+sy*sy):0} N."),
          ]),
        },
        { // k5 üç kuvvet: A + B − C
          vars: { ...P, ax: pk(T5, 0), ay: pk(T5, 1), bx: pk(T5, 2), by: pk(T5, 3), cx: pk(T5, 4), cy: pk(T5, 5), u: { values: [1, 2, 4] }, sx: "ax + bx - cx", sy: "ay + by - cy" },
          answer: "u * sqrt(sx * sx + sy * sy)", decimals: 0, unit: "N",
          distractors: ["u * sqrt((ax + bx + cx) * (ax + bx + cx) + (ay + by + cy) * (ay + by + cy))", "u * (abs(sx) + abs(sy))", "u * sqrt(sx * sx + sy * sy) / 2", "u * (sqrt(ax * ax + ay * ay) + sqrt(bx * bx + by * by) - sqrt(cx * cx + cy * cy))"],
          figure: (v, f) => izg(f, { vek: [["A", v.ax, v.ay], ["B", v.bx, v.by], ["C", v.cx, v.cy]], olcek: FC(f, "1 kare = " + v.u + " N", "1 square = " + v.u + " N", "1 Kästchen = " + v.u + " N"), ikon: "sled", ad: FC(f, "kızak", "sled", "Schlitten") }),
          text: X((w) => w("Buz üzerindeki bir kızağa A, B ve C kuvvetleri uygulanıyor; kuvvetler kareli zeminde şekildeki gibi gösterilmiştir. Kızağa etkiyen A + B − C vektörünün büyüklüğü kaç N'dur?",
            "Forces A, B and C act on a sled on ice; the forces are drawn on the square grid. What is the magnitude of the vector A + B − C, in N?",
            "Auf einen Schlitten auf Eis wirken die Kräfte A, B und C; die Kräfte sind im Karogitter gezeichnet. Wie groß ist der Betrag des Vektors A + B − C in N?")),
          steps: X((w) => [
            w("Bileşenler (kare): A = ({ax}, {ay}), B = ({bx}, {by}), C = ({cx}, {cy}). A + B − C = ({=ax+bx-cx}, {=ay+by-cy}).", "Components (squares): A = ({ax}, {ay}), B = ({bx}, {by}), C = ({cx}, {cy}). A + B − C = ({=ax+bx-cx}, {=ay+by-cy}).", "Komponenten (Kästchen): A = ({ax}, {ay}), B = ({bx}, {by}), C = ({cx}, {cy}). A + B − C = ({=ax+bx-cx}, {=ay+by-cy})."),
            w("|A + B − C| = {u} · √({=ax+bx-cx}² + {=ay+by-cy}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "|A + B − C| = {u} · √({=ax+bx-cx}² + {=ay+by-cy}²) = {=u*sqrt(sx*sx+sy*sy):0} N.", "|A + B − C| = {u} · √({=ax+bx-cx}² + {=ay+by-cy}²) = {=u*sqrt(sx*sx+sy*sy):0} N."),
          ]),
        },
      ],
    });
  }

  // ---------- Aile "vektor-bilesen" (11 | vektor, açık uçlu): üç kuvvetin bileşenleri, bileşke ve denge ----------
  {
    const TY = [[2, 1, -4, -3, -2, -1], [2, 1, 2, -2, -1, -3], [2, 2, -2, -1, -4, 2], [3, 3, 2, -3, -1, 3], [4, 2, 2, 1, -3, 1]]; // A, B, C bileşenleri; R = (−4,−3), (3,−4), (−4,3), (4,3), (3,4)
    const vv = { p: { values: [1, 2, 3, 4, 5] }, ax: pk(TY, 0), ay: pk(TY, 1), bx: pk(TY, 2), by: pk(TY, 3), cx: pk(TY, 4), cy: pk(TY, 5), u: { values: [1, 2, 5] },
      rx: "ax + bx + cx", ry: "ay + by + cy", r: "sqrt(rx * rx + ry * ry)" };
    // sahne: üç kuvvet merkezden çıkar (12×8 kare, orta nokta (6, 4))
    const fg = (ikon, ad, etU) => (v, f) => izg(f, { cols: 12, rows: 8, c: 18, vek: [["F₁", 6, 4, v.ax, v.ay], ["F₂", 6, 4, v.bx, v.by], ["F₃", 6, 4, v.cx, v.cy]], olcek: FC(f, "1 kare = " + v.u + " " + etU, "1 square = " + v.u + " " + etU, "1 Kästchen = " + v.u + " " + etU), ikon, ad: FC(f, ...ad) });
    QB.add({
      id: "yazili-vektor-uc-kuvvet-bileske", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-bilesen",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "u * rx", decimals: 0,
          text: L3("Üç kuvvetin yatay (x) bileşenlerinin toplamı Rₓ kaç N'dur? (Sağ yönü pozitif alınız.)", "What is the sum Rₓ of the horizontal (x) components of the three forces, in N? (Take rightwards as positive.)", "Wie groß ist die Summe Rₓ der waagerechten (x-)Komponenten der drei Kräfte in N? (Rechts gilt als positiv.)"),
          solution: L3("Kareler: {ax} + ({bx}) + ({cx}) = {rx}; Rₓ = {u} · {rx} = {=u*rx} N.", "Squares: {ax} + ({bx}) + ({cx}) = {rx}; Rₓ = {u} · {rx} = {=u*rx} N.", "Kästchen: {ax} + ({bx}) + ({cx}) = {rx}; Rₓ = {u} · {rx} = {=u*rx} N.") },
        { kind: "number", points: 2, unit: "N", answer: "u * ry", decimals: 0,
          text: L3("Üç kuvvetin düşey (y) bileşenlerinin toplamı R_y kaç N'dur? (Yukarı yönü pozitif alınız.)", "What is the sum R_y of the vertical (y) components of the three forces, in N? (Take upwards as positive.)", "Wie groß ist die Summe R_y der senkrechten (y-)Komponenten der drei Kräfte in N? (Oben gilt als positiv.)"),
          solution: L3("Kareler: {ay} + ({by}) + ({cy}) = {ry}; R_y = {u} · {ry} = {=u*ry} N.", "Squares: {ay} + ({by}) + ({cy}) = {ry}; R_y = {u} · {ry} = {=u*ry} N.", "Kästchen: {ay} + ({by}) + ({cy}) = {ry}; R_y = {u} · {ry} = {=u*ry} N.") },
        { kind: "number", points: 3, unit: "N", answer: "u * r", decimals: 0,
          text: L3("Bileşke kuvvetin büyüklüğü R kaç N'dur?", "What is the magnitude R of the resultant force, in N?", "Wie groß ist der Betrag R der resultierenden Kraft in N?"),
          partial: [{ points: 1, text: L3("R = √(Rₓ² + R_y²) bağıntısını kullanır.", "Uses R = √(Rₓ² + R_y²).", "Verwendet R = √(Rₓ² + R_y²).") }],
          solution: L3("R = √(Rₓ² + R_y²) = √(({=u*rx})² + ({=u*ry})²) = {=u*r} N.", "R = √(Rₓ² + R_y²) = √(({=u*rx})² + ({=u*ry})²) = {=u*r} N.", "R = √(Rₓ² + R_y²) = √(({=u*rx})² + ({=u*ry})²) = {=u*r} N.") },
        { kind: "text",
          text: L3("Cismi dengede tutmak için dördüncü bir F₄ kuvveti eklenseydi bu kuvvet nasıl bir kuvvet olurdu? Büyüklüğünü ve yönünü bileşenlerle açıklayınız.",
            "If a fourth force F₄ were added to keep the object in equilibrium, what kind of force would it have to be? Describe its magnitude and direction using components.",
            "Wenn eine vierte Kraft F₄ hinzukäme, um den Körper im Gleichgewicht zu halten, wie müsste sie aussehen? Beschreibe Betrag und Richtung mithilfe der Komponenten."),
          model: L3("Dengede toplam kuvvet sıfır olmalıdır, bu yüzden F₄ bileşkeye eşit büyüklükte ve zıt yönlü olmalıdır: büyüklüğü {=u*r} N'dur. Bileşenleri F₄ₓ = {=-u*rx} N ve F₄_y = {=-u*ry} N'dur; yani her iki bileşen de bileşkenin bileşenlerinin işaretçe tersidir. Bu durumda yatay ve düşey doğrultuda toplam kuvvet ayrı ayrı sıfır olur.",
            "In equilibrium the total force must be zero, so F₄ must have the same magnitude as the resultant and point the opposite way: its magnitude is {=u*r} N. Its components are F₄ₓ = {=-u*rx} N and F₄_y = {=-u*ry} N, i.e. each component is the resultant's component with the opposite sign. Then the total force is zero separately in the horizontal and vertical directions.",
            "Im Gleichgewicht muss die Gesamtkraft null sein; F₄ muss also denselben Betrag wie die Resultierende haben und ihr entgegengerichtet sein: Betrag {=u*r} N. Die Komponenten sind F₄ₓ = {=-u*rx} N und F₄_y = {=-u*ry} N, also jeweils die Komponente der Resultierenden mit umgekehrtem Vorzeichen. Dann ist die Gesamtkraft in waagerechter und senkrechter Richtung getrennt null."),
          rubric: [
            { points: 2, text: L3("Dengede toplam kuvvetin sıfır olması gerektiğini belirtir.", "States that the total force must be zero in equilibrium.", "Gibt an, dass die Gesamtkraft im Gleichgewicht null sein muss.") },
            { points: 2, text: L3("F₄'ün büyüklüğünü bileşkeye eşit ({=u*r} N) ve yönünü zıt olarak verir.", "Gives F₄ the magnitude of the resultant ({=u*r} N) and the opposite direction.", "Gibt F₄ den Betrag der Resultierenden ({=u*r} N) und die Gegenrichtung.") },
            { points: 2, text: L3("Bileşenleri ({=-u*rx} N, {=-u*ry} N) doğru işaretlerle yazar.", "Writes the components ({=-u*rx} N, {=-u*ry} N) with the correct signs.", "Schreibt die Komponenten ({=-u*rx} N, {=-u*ry} N) mit richtigen Vorzeichen.") },
          ] },
      ],
      scenarios: [
        { // k1 sandık, üç halat
          vars: vv, figure: fg("crate", ["sandık", "crate", "Kiste"], "N"),
          text: X((w) => w("Yatay zeminde duran bir sandığa üç halatla F₁, F₂ ve F₃ kuvvetleri uygulanıyor; kuvvetler kareli zeminde (yukarıdan görünüş) gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
            "Three ropes apply forces F₁, F₂ and F₃ to a crate on a horizontal floor; the forces are drawn on the square grid (view from above). Answer the questions.",
            "Drei Seile üben die Kräfte F₁, F₂ und F₃ auf eine Kiste auf waagerechtem Boden aus; die Kräfte sind im Karogitter (Draufsicht) gezeichnet. Beantworte die Fragen.")),
        },
        { // k2 dron: üç itme kuvveti
          vars: vv, figure: fg("dron", ["dron", "drone", "Drohne"], "N"),
          text: X((w) => w("Havada bir dronu üç farklı kuvvet etkiliyor: iki pervanenin itmesi ve rüzgâr. Kuvvetler F₁, F₂ ve F₃ olarak kareli zeminde (yandan görünüş) gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
            "Three forces act on a drone in the air: the thrust of two propellers and the wind. The forces F₁, F₂ and F₃ are drawn on the square grid (side view). Answer the questions.",
            "Auf eine Drohne in der Luft wirken drei Kräfte: der Schub zweier Propeller und der Wind. Die Kräfte F₁, F₂ und F₃ sind im Karogitter (Seitenansicht) gezeichnet. Beantworte die Fragen.")),
        },
        { // k3 tutulan balon: üç ip
          vars: vv, figure: fg("ball", ["balon", "balloon", "Ballon"], "N"),
          text: X((w) => w("Bir helyum balonu, yere sabitlenmiş üç ipin F₁, F₂ ve F₃ kuvvetleriyle tutuluyor; kuvvetler kareli zeminde (yandan görünüş) gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
            "A helium balloon is held by three strings fixed to the ground, which exert forces F₁, F₂ and F₃; the forces are drawn on the square grid (side view). Answer the questions.",
            "Ein Heliumballon wird von drei am Boden befestigten Schnüren gehalten, die die Kräfte F₁, F₂ und F₃ ausüben; die Kräfte sind im Karogitter (Seitenansicht) gezeichnet. Beantworte die Fragen.")),
        },
        { // k4 kızak: buz üzerinde üç kuvvet
          vars: vv, figure: fg("sled", ["kızak", "sled", "Schlitten"], "N"),
          text: X((w) => w("Buz üzerindeki bir kızağa üç kişi F₁, F₂ ve F₃ kuvvetleriyle aynı anda iplerle asılıyor (üstten görünüş, kareli zemin). Buz sürtünmesizdir. Aşağıdaki soruları cevaplayınız.",
            "Three people pull a sled on ice with ropes, applying forces F₁, F₂ and F₃ at the same time (view from above, square grid). The ice is frictionless. Answer the questions.",
            "Drei Personen ziehen mit Seilen gleichzeitig mit den Kräften F₁, F₂ und F₃ an einem Schlitten auf Eis (Draufsicht, Karogitter). Das Eis ist reibungsfrei. Beantworte die Fragen.")),
        },
        { // k5 düğüm noktası: üç ip
          vars: vv, figure: fg("bucket", ["yük", "load", "Last"], "N"),
          text: X((w) => w("Bir düğüm noktasına bağlı üç ipin gerilme kuvvetleri F₁, F₂ ve F₃ kareli zeminde gösterilmiştir (düğüm, kuvvetlerin ortak başlangıç noktasıdır). Aşağıdaki soruları cevaplayınız.",
            "The tensions F₁, F₂ and F₃ of three ropes tied to a knot are drawn on the square grid (the knot is the common starting point of the forces). Answer the questions.",
            "Die Zugkräfte F₁, F₂ und F₃ von drei an einem Knoten befestigten Seilen sind im Karogitter gezeichnet (der Knoten ist der gemeinsame Anfangspunkt der Kräfte). Beantworte die Fragen.")),
        },
      ],
    });
  }
  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
