// FİZİK · kütle çekim (12. sınıf) — çoktan seçmeli kalıplar (#74, aile39-12).
//   Yüzey çekim ivmesi (g = G·M/R², oranlar, ağırlık, ters soru: kütle, serbest düşme süresi),
//   eşzamanlı ve başka periyotlu uydular (v = 2πr/T ya da tersi),
//   uydu yörüngesinden merkezdeki gök cisminin kütlesi (M = 4π²r³/(G·T²)).
// Gök cisimlerinin kütle, yarıçap, yörünge yarıçapı ve periyotları gerçek değerlerdir (yuvarlatılmış).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const lejant = (f, s, x, y0, satir, dy = 20, size = 13) => satir.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true, size })));
  // ondalık virgül → İngilizcede nokta (yalnız rakamlar arasındaki virgül)
  const ev = (s, L) => (L === "en" ? s.replace(/(\d),(\d)/g, "$1.$2") : s);
  const nf = (f, s) => ev(s, f.lang);
  // secim(["a", "b", "c"], L, ad): {if:ad == 1|a|{if:ad == 2|b|c}} (metinde değişkene bağlı sabit parça)
  const secim = (dz, L, ad = "sw") => dz.map((x) => ev(x, L)).reduceRight((acc, x, i) => (acc === null ? x : `{if:${ad} == ${i + 1}|${x}|${acc}}`), null);
  const GS = X((w) => w("G = 6,67·10⁻¹¹ N·m²/kg²", "G = 6.67·10⁻¹¹ N·m²/kg²", "G = 6,67·10⁻¹¹ N·m²/kg²"));

  // ---- ortak sahne parçaları (yalnız figures.js temel parçalarından) ----
  // iniş aracı: gövde alt orta noktası (x, y), ayaklar yüzeye
  const inisAraci = (f, x, y) => f.rect(x - 10, y - 16, 20, 12, "obj", 2) + f.line(x - 8, y - 4, x - 14, y + 2) + f.line(x + 8, y - 4, x + 14, y + 2) +
    f.line(x, y - 16, x, y - 24) + f.circle(x, y - 26, 2, "dot");
  // krater izleri (daire içinde küçük yaylar)
  const krater = (f, pts) => pts.map(([x, y, r]) => f.path(`M ${x - r} ${y} Q ${x} ${y + r} ${x + r} ${y}`, "thin")).join("");
  // dairesel yörünge sahnesi (ölçekli): merkez (cx, cy), gezegen yarıçapı Rp px, yörünge ro px; uydu aci (°) konumunda
  const yorungeSahne = (f, s, cx, cy, Rp, ro, aci, o = {}) => {
    const a = (aci * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), sx = cx + ro * ux, sy = cy + ro * uy;
    s.add(f.yorunge(cx, cy, ro), f.gezegen(cx, cy, Rp, ""));
    if (o.halka) s.add(f.path(`M${cx - Rp * 2.2},${cy} A${Rp * 2.2},${Rp * 0.55} 0 1 0 ${cx + Rp * 2.2},${cy} A${Rp * 2.2},${Rp * 0.55} 0 1 0 ${cx - Rp * 2.2},${cy}`, "ln"));
    if (o.r !== false) s.add(f.line(cx, cy, sx - 9 * ux, sy - 9 * uy, "thin"), f.text(cx + ro * 0.55 * ux - 10 * uy, cy + ro * 0.55 * uy + 10 * ux, o.r || "r", { cls: "mut", halo: true }));
    s.add(o.ay ? f.circle(sx, sy, 5, "obj") : f.uydu(sx, sy, "", { ac: -aci }));
    if (o.v) s.add(f.arrow(sx - 10 * uy, sy + 10 * ux, sx - 44 * uy, sy + 44 * ux, "acc", 8), f.text(sx - 50 * uy + 8, Math.max(16, sy + 50 * ux + 4), o.v, { a: "start", halo: true, size: 12 }));
    return [sx, sy];
  };
  // ölçeksiz uzaklık: solda büyük merkez cisim, sağda yörüngedeki cisim; aradaki çizgide kırık işareti
  const kirikSahne = (f, s, Rm, ad, uad, r) => {
    const y = 96, x1 = 64, x2 = 282, m = (x1 + Rm + x2) / 2;
    s.add(f.gezegen(x1, y, Rm, ""), f.text(x1, y + Rm + 14, ad, { cls: "b", halo: true, size: 12 }), f.path(`M ${x2 - 6} ${y - 46} Q ${x2 + 14} ${y} ${x2 - 6} ${y + 46}`, "dash"),
      f.circle(x2, y, 6, "obj"), f.text(x2, y + 22, uad, { halo: true, size: 12 }),
      f.line(x1 + Rm + 2, y, m - 7, y, "thin"), f.line(m + 7, y, x2 - 8, y, "thin"), f.line(m - 11, y + 7, m - 3, y - 7, "thin"), f.line(m + 3, y + 7, m + 11, y - 7, "thin"),
      f.text(m, y - 16, r, { halo: true, size: 12 }), f.text(m, y + 18, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { cls: "mut", size: 10 }));
  };

  // ---------- fiz12-kutlecekim-yuzey-g-kolay: g = G·M/R² ile yüzey çekim ivmesi ----------
  { // aile kutlecekim-yuzey-g
    const B1 = { M: ["3,30·10²³", "1,08·10²³", "1,35·10²³", "1,08·10²⁰"], R: ["2,44·10⁶", "2,41·10⁶", "2,57·10⁶", "2,52·10⁵"],
      ad: [["Merkür", "Mercury", "Merkur"], ["Callisto", "Callisto", "Kallisto"], ["Titan", "Titan", "Titan"], ["Enceladus", "Enceladus", "Enceladus"]] };
    const B2 = { m: ["0,107", "0,815", "14,5", "17,1"], r: ["0,532", "0,950", "4,01", "3,88"], ad: [["Mars", "Mars", "Mars"], ["Venüs", "Venus", "Venus"], ["Uranüs", "Uranus", "Uranus"], ["Neptün", "Neptune", "Neptun"]] };
    const B3 = { M: ["9,38·10²⁰", "1,30·10²²", "1,66·10²²"], R: ["4,73·10⁵", "1,19·10⁶", "1,16·10⁶"], ad: [["Ceres", "Ceres", "Ceres"], ["Plüton", "Pluto", "Pluto"], ["Eris", "Eris", "Eris"]] };
    const B4 = { g: ["1,31", "1,80", "1,43", "0,78"], R: ["1,56·10⁶", "1,82·10⁶", "2,63·10⁶", "1,35·10⁶"], ad: [["Europa", "Europa", "Europa"], ["Io", "Io", "Io"], ["Ganymede", "Ganymede", "Ganymed"], ["Triton", "Triton", "Triton"]] };
    const adi = (f, b, i) => FC(f, ...b.ad[i]);
    const figs = {
      1: (v, f) => { // gök cismi + üstüne inmiş iniş aracı + yarıçap çizgisi
        const s = f.svg(340, 200), cx = 104, cy = 118, R = 70, i = v.sw - 1;
        s.add(f.circle(cx, cy, R, "obj"), krater(f, [[cx - 30, cy - 20, 9], [cx + 22, cy + 30, 7], [cx - 10, cy + 40, 5]]), inisAraci(f, cx, cy - R + 1),
          f.line(cx, cy, cx + R, cy, "thin"), f.dot(cx, cy, 2.5), f.text(cx + R / 2, cy - 10, "R", { cls: "mut", halo: true }), f.text(cx - 8, cy + 14, adi(f, B1, i), { cls: "b", halo: true, size: 12 }));
        lejant(f, s, 196, 92, ["M = " + nf(f, B1.M[i]) + " kg", "R = " + nf(f, B1.R[i]) + " m"], 26, 13);
        return s;
      },
      2: (v, f) => { // Dünya ve gezegen yan yana, yarıçaplar ölçekli
        const s = f.svg(340, 214), i = v.sw - 1, r = v.r, RE = Math.min(34, 62 / r), RP = RE * r, cy = 86;
        s.add(f.gezegen(70, cy, RE, ""), f.gezegen(222, cy, RP, ""), f.text(70, cy + Math.max(RE, RP) + 16, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true, size: 12 }),
          f.text(222, cy + Math.max(RE, RP) + 16, adi(f, B2, i), { cls: "b", halo: true, size: 12 }));
        lejant(f, s, 14, 184, ["g = " + nf(f, "9,8") + " m/s²"], 20, 12);
        lejant(f, s, 158, 184, ["M = " + nf(f, B2.m[i]) + "·M_" + FC(f, "D", "E", "E"), "R = " + nf(f, B2.r[i]) + "·R_" + FC(f, "D", "E", "E")], 18, 12);
        return s;
      },
      3: (v, f) => { // cüce gezegenin üstünde duran astronot
        const s = f.svg(340, 200), cx = 104, cy = 136, R = 58, i = v.sw - 1;
        s.add(f.circle(cx, cy, R, "obj"), krater(f, [[cx - 26, cy - 10, 8], [cx + 28, cy - 24, 6]]), f.kisi(cx, cy - R + 1, 40), f.rect(cx - 6, cy - R - 32, 12, 14, "ghost", 3),
          f.text(cx, cy + 20, adi(f, B3, i), { cls: "b", halo: true, size: 12 }), f.arrow(cx + 26, cy - R - 26, cx + 26, cy - R - 2, "acc", 7), f.text(cx + 32, cy - R - 16, "m·g", { a: "start", cls: "b", halo: true, size: 12 }));
        lejant(f, s, 196, 70, ["M = " + nf(f, B3.M[i]) + " kg", "R = " + nf(f, B3.R[i]) + " m", "m = " + f.$("m") + " kg"], 26, 13);
        return s;
      },
      4: (v, f) => { // uydunun yüzeyinde iniş aracı + bırakılan cisim (serbest düşme ölçümü)
        const s = f.svg(340, 200), cx = 100, cy = 132, R = 62, i = v.sw - 1;
        s.add(f.circle(cx, cy, R, "obj"), krater(f, [[cx + 28, cy + 4, 7], [cx + 18, cy + 36, 6]]), inisAraci(f, cx, cy - R + 1), f.text(cx, cy - 22, adi(f, B4, i), { cls: "b", halo: true, size: 12 }));
        s.add(f.circle(cx + 32, cy - R - 40, 4, "obj"), f.arrow(cx + 32, cy - R - 34, cx + 32, cy - R - 10, "acc", 7), f.text(cx + 40, cy - R - 24, "g", { a: "start", cls: "b", halo: true }),
          f.line(cx, cy, cx - R * 0.8, cy + R * 0.6, "thin"), f.text(cx - 17, cy + 34, "R", { cls: "mut", halo: true }));
        lejant(f, s, 196, 90, ["g = " + nf(f, B4.g[i]) + " m/s²", "R = " + nf(f, B4.R[i]) + " m"], 26, 13);
        return s;
      },
      5: (v, f) => { // Ay yüzeyinde astronot çekici ve tüyü h yüksekliğinden bırakıyor (ölçekli: 50 px = 1 m)
        const s = f.svg(340, 200), yb = 182, hy = yb - v.h * 50;
        s.add(f.line(10, yb, 330, yb), krater(f, [[60, yb + 4, 12], [232, yb + 4, 9]]), f.kisi(110, yb, 90), f.rect(140, hy - 4, 14, 8, "obj", 1), f.line(147, hy + 4, 147, hy + 12),
          f.path(`M 160 ${hy} Q 168 ${hy - 6} 178 ${hy - 2} Q 168 ${hy + 4} 160 ${hy} Z`, "obj"));
        s.add(f.dimV(196, hy, yb, "h = " + f.$("h") + " m", false, true), f.line(184, hy, 192, hy, "dash"));
        s.add(f.text(300, yb + 12, FC(f, "Ay yüzeyi", "lunar surface", "Mondoberfläche"), { cls: "mut", size: 10 }));
        lejant(f, s, 214, 34, ["M = " + nf(f, "7,35·10²²") + " kg", "R = " + nf(f, "1,74·10⁶") + " m"], 22, 12);
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-yuzey-g-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kutlecekim-yuzey-g",
      celdiriciIsaret: true,
      unit: "m/s²", decimals: 2,
      scenarios: [
        { // k1: iniş aracı bir gezegen/uydunun yüzeyinde — M ve R'den g
          vars: { sw: { values: [1, 2, 3, 4] }, M: "pick(sw, 3.30e23, 1.08e23, 1.35e23, 1.08e20)", R: "pick(sw, 2.44e6, 2.41e6, 2.57e6, 2.52e5)",
            ans: "6.67e-11 * M / (R * R)", d1: "ans / 4", d2: "ans * 10", d3: "ans / 10", d4: "ans * 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, L) => w("Bir uzay ajansının iniş aracı " + secim(["Merkür'ün", "Jüpiter'in uydusu Callisto'nun", "Satürn'ün uydusu Titan'ın", "Satürn'ün uydusu Enceladus'un"], L) + " yüzeyine inmiştir (şekil). Gök cisminin kütlesi M = " + secim(B1.M, L) + " kg, yarıçapı R = " + secim(B1.R, L) + " m'dir. Gök cismi küre biçimli kabul edilirse, yüzeyindeki çekim ivmesi kaç m/s²'dir? (" + GS.tr + ")",
            "A space agency's lander has touched down on the surface of " + secim(["Mercury", "Jupiter's moon Callisto", "Saturn's moon Titan", "Saturn's moon Enceladus"], L) + " (figure). The body has a mass of M = " + secim(B1.M, L) + " kg and a radius of R = " + secim(B1.R, L) + " m. Treating the body as a sphere, what is the gravitational acceleration at its surface, in m/s²? (" + GS.en + ")",
            "Ein Landegerät einer Raumfahrtagentur ist auf der Oberfläche " + secim(["des Merkur", "des Jupitermondes Kallisto", "des Saturnmondes Titan", "des Saturnmondes Enceladus"], L) + " gelandet (Abbildung). Der Himmelskörper hat die Masse M = " + secim(B1.M, L) + " kg und den Radius R = " + secim(B1.R, L) + " m. Er sei kugelförmig. Wie groß ist die Fallbeschleunigung an seiner Oberfläche in m/s²? (" + GS.de + ")")),
          steps: X((w, L) => [
            w("Yüzeydeki m kütleli cisme etki eden çekim kuvveti onun ağırlığıdır: G·M·m/R² = m·g ⇒ g = G·M/R².",
              "The gravitational force on a mass m at the surface is its weight: G·M·m/R² = m·g ⇒ g = G·M/R².",
              "Die Gravitationskraft auf eine Masse m an der Oberfläche ist ihre Gewichtskraft: G·M·m/R² = m·g ⇒ g = G·M/R²."),
            w("g = 6,67·10⁻¹¹ · " + secim(B1.M, L) + " / (" + secim(B1.R, L) + ")² ≈ {ans:2} m/s².",
              "g = 6.67·10⁻¹¹ · " + secim(B1.M, L) + " / (" + secim(B1.R, L) + ")² ≈ {ans:2} m/s².",
              "g = 6,67·10⁻¹¹ · " + secim(B1.M, L) + " / (" + secim(B1.R, L) + ")² ≈ {ans:2} m/s²."),
          ]),
        },
        { // k2: gezegenin kütle ve yarıçapı Dünya'nınkinin katları — oranla g
          vars: { sw: { values: [1, 2, 3, 4] }, m: "pick(sw, 0.107, 0.815, 14.5, 17.1)", r: "pick(sw, 0.532, 0.950, 4.01, 3.88)",
            ans: "9.8 * m / (r * r)", d1: "9.8 * m / r", d2: "9.8 * r * r / m", d3: "9.8 * m * r * r", d4: "9.8 * m" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w, L) => w(secim(["Mars'ın", "Venüs'ün", "Uranüs'ün", "Neptün'ün"], L) + " kütlesi Dünya'nın kütlesinin " + secim(B2.m, L) + " katı, yarıçapı ise Dünya'nın yarıçapının " + secim(B2.r, L) + " katıdır (şekil, yarıçaplar ölçekli). Dünya yüzeyinde çekim ivmesi 9,8 m/s² olduğuna göre, bu gezegenin yüzeyindeki çekim ivmesi kaç m/s²'dir?",
            "The mass of " + secim(["Mars", "Venus", "Uranus", "Neptune"], L) + " is " + secim(B2.m, L) + " times the mass of the Earth, and its radius is " + secim(B2.r, L) + " times the Earth's radius (figure, radii to scale). If the gravitational acceleration at the Earth's surface is 9.8 m/s², what is the gravitational acceleration at the surface of this planet, in m/s²?",
            "Die Masse " + secim(["des Mars", "der Venus", "des Uranus", "des Neptun"], L) + " ist das " + secim(B2.m, L) + "-Fache der Erdmasse, ihr Radius das " + secim(B2.r, L) + "-Fache des Erdradius (Abbildung, Radien maßstäblich). An der Erdoberfläche beträgt die Fallbeschleunigung 9,8 m/s². Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s²?")),
          steps: X((w, L) => [
            w("g = G·M/R² olduğundan g<sub>gezegen</sub>/g<sub>Dünya</sub> = (M<sub>g</sub>/M<sub>D</sub>) / (R<sub>g</sub>/R<sub>D</sub>)² = " + secim(B2.m, L) + " / " + secim(B2.r, L) + "² ≈ {=m/(r*r):3}.",
              "Since g = G·M/R², g<sub>planet</sub>/g<sub>Earth</sub> = (M<sub>p</sub>/M<sub>E</sub>) / (R<sub>p</sub>/R<sub>E</sub>)² = " + secim(B2.m, L) + " / " + secim(B2.r, L) + "² ≈ {=m/(r*r):3}.",
              "Wegen g = G·M/R² gilt g<sub>Planet</sub>/g<sub>Erde</sub> = (M<sub>P</sub>/M<sub>E</sub>) / (R<sub>P</sub>/R<sub>E</sub>)² = " + secim(B2.m, L) + " / " + secim(B2.r, L) + "² ≈ {=m/(r*r):3}."),
            w("g<sub>gezegen</sub> = 9,8 · {=m/(r*r):3} ≈ {ans:2} m/s².", "g<sub>planet</sub> = 9.8 · {=m/(r*r):3} ≈ {ans:2} m/s².", "g<sub>Planet</sub> = 9,8 · {=m/(r*r):3} ≈ {ans:2} m/s²."),
          ]),
        },
        { // k3: cüce gezegende duran astronotun ağırlığı (g sonra W = m·g)
          vars: { sw: { values: [1, 2, 3] }, m: { values: [90, 100, 110, 120] }, M: "pick(sw, 9.38e20, 1.30e22, 1.66e22)", R: "pick(sw, 4.73e5, 1.19e6, 1.16e6)",
            gk: "6.67e-11 * M / (R * R)", ans: "m * gk", d1: "m * 9.8", d2: "ans / 4", d3: "ans * 2", d4: "gk" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w, L) => w("Giysisiyle birlikte kütlesi {m} kg olan bir astronot, cüce gezegen " + secim(["Ceres'in", "Plüton'un", "Eris'in"], L) + " yüzeyinde duruyor (şekil). Cüce gezegenin kütlesi M = " + secim(B3.M, L) + " kg, yarıçapı R = " + secim(B3.R, L) + " m'dir. Astronotun buradaki ağırlığı kaç N'dur? (" + GS.tr + ")",
            "An astronaut whose mass, including the suit, is {m} kg stands on the surface of the dwarf planet " + secim(["Ceres", "Pluto", "Eris"], L) + " (figure). The dwarf planet has a mass of M = " + secim(B3.M, L) + " kg and a radius of R = " + secim(B3.R, L) + " m. What is the astronaut's weight there, in N? (" + GS.en + ")",
            "Eine Astronautin mit der Masse {m} kg (einschließlich Anzug) steht auf der Oberfläche des Zwergplaneten " + secim(["Ceres", "Pluto", "Eris"], L) + " (Abbildung). Der Zwergplanet hat die Masse M = " + secim(B3.M, L) + " kg und den Radius R = " + secim(B3.R, L) + " m. Wie groß ist dort die Gewichtskraft der Astronautin in N? (" + GS.de + ")")),
          steps: X((w, L) => [
            w("Yüzey çekim ivmesi: g = G·M/R² = 6,67·10⁻¹¹ · " + secim(B3.M, L) + " / (" + secim(B3.R, L) + ")² ≈ {gk:3} m/s².",
              "Surface gravity: g = G·M/R² = 6.67·10⁻¹¹ · " + secim(B3.M, L) + " / (" + secim(B3.R, L) + ")² ≈ {gk:3} m/s².",
              "Fallbeschleunigung: g = G·M/R² = 6,67·10⁻¹¹ · " + secim(B3.M, L) + " / (" + secim(B3.R, L) + ")² ≈ {gk:3} m/s²."),
            w("Ağırlık = m·g = {m} · {gk:3} ≈ {ans:1} N.", "Weight: W = m·g = {m} · {gk:3} ≈ {ans:1} N.", "Gewichtskraft: F<sub>G</sub> = m·g = {m} · {gk:3} ≈ {ans:1} N."),
          ]),
        },
        { // k4: ters soru — uydunun yüzeyinde ölçülen g ve yarıçaptan kütle
          vars: { sw: { values: [1, 2, 3, 4] }, g: "pick(sw, 1.31, 1.80, 1.43, 0.78)", Rm: "pick(sw, 1.56, 1.82, 2.63, 1.35)",
            ans: "g * Rm * Rm * 10 / 6.67", d1: "9.8 * Rm * Rm * 10 / 6.67", d2: "ans * 4", d3: "ans / 10", d4: "ans * 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²² kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w, L) => w(secim(["Jüpiter'in uydusu Europa'ya", "Jüpiter'in uydusu Io'ya", "Jüpiter'in uydusu Ganymede'e", "Neptün'ün uydusu Triton'a"], L) + " inen bir araç, bıraktığı küçük bir cismin düşüşünü ölçerek yüzeydeki çekim ivmesini g = " + secim(B4.g, L) + " m/s² buluyor (şekil). Uydunun yarıçapı R = " + secim(B4.R, L) + " m olduğuna göre, kütlesi kaç kg'dır? (" + GS.tr + ")",
            "A lander on " + secim(["Jupiter's moon Europa", "Jupiter's moon Io", "Jupiter's moon Ganymede", "Neptune's moon Triton"], L) + " measures the fall of a small object it releases and finds the gravitational acceleration at the surface to be g = " + secim(B4.g, L) + " m/s² (figure). If the radius of the moon is R = " + secim(B4.R, L) + " m, what is its mass, in kg? (" + GS.en + ")",
            "Ein Landegerät auf " + secim(["dem Jupitermond Europa", "dem Jupitermond Io", "dem Jupitermond Ganymed", "dem Neptunmond Triton"], L) + " misst den Fall eines kleinen losgelassenen Körpers und findet die Fallbeschleunigung g = " + secim(B4.g, L) + " m/s² (Abbildung). Der Mond hat den Radius R = " + secim(B4.R, L) + " m. Welche Masse in kg hat er? (" + GS.de + ")")),
          steps: X((w, L) => [
            w("g = G·M/R² ⇒ M = g·R²/G.", "g = G·M/R² ⇒ M = g·R²/G.", "g = G·M/R² ⇒ M = g·R²/G."),
            w("M = " + secim(B4.g, L) + " · (" + secim(B4.R, L) + ")² / 6,67·10⁻¹¹ ≈ {ans:2}·10²² kg.",
              "M = " + secim(B4.g, L) + " · (" + secim(B4.R, L) + ")² / 6.67·10⁻¹¹ ≈ {ans:2}·10²² kg.",
              "M = " + secim(B4.g, L) + " · (" + secim(B4.R, L) + ")² / 6,67·10⁻¹¹ ≈ {ans:2}·10²² kg."),
          ]),
        },
        { // k5: Ay'da çekiç–tüy deneyi — M, R'den g; sonra h yüksekliğinden düşme süresi
          vars: { h: { values: [1.2, 1.4, 1.6, 1.8] }, gA: "6.67e-11 * 7.35e22 / (1.74e6 * 1.74e6)",
            ans: "sqrt(2 * h / gA)", d1: "sqrt(2 * h / 9.8)", d2: "sqrt(h / gA)", d3: "2 * h / gA", d4: "h / gA" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w, L) => w("Ay'da bir astronot, bir çekiçle bir tüyü yüzeyden {h} m yükseklikten aynı anda serbest bırakıyor; havasız ortamda ikisi birlikte düşüyor (şekil). Ay'ın kütlesi " + ev("7,35·10²²", L) + " kg, yarıçapı " + ev("1,74·10⁶", L) + " m'dir. Cisimler kaç saniyede yüzeye ulaşır? (" + GS.tr + ")",
            "On the Moon an astronaut releases a hammer and a feather at the same moment from a height of {h} m above the surface; with no air they fall together (figure). The Moon has a mass of " + ev("7,35·10²²", L) + " kg and a radius of " + ev("1,74·10⁶", L) + " m. After how many seconds do the objects reach the surface? (" + GS.en + ")",
            "Auf dem Mond lässt eine Astronautin einen Hammer und eine Feder gleichzeitig aus {h} m Höhe über der Oberfläche los; ohne Luft fallen beide gemeinsam (Abbildung). Der Mond hat die Masse " + ev("7,35·10²²", L) + " kg und den Radius " + ev("1,74·10⁶", L) + " m. Nach wie vielen Sekunden erreichen die Körper die Oberfläche? (" + GS.de + ")")),
          steps: X((w, L) => [
            w("Ay'da çekim ivmesi: g = G·M/R² = 6,67·10⁻¹¹ · 7,35·10²² / (1,74·10⁶)² ≈ {gA:3} m/s².",
              "Gravity on the Moon: g = G·M/R² = 6.67·10⁻¹¹ · 7.35·10²² / (1.74·10⁶)² ≈ {gA:3} m/s².",
              "Fallbeschleunigung auf dem Mond: g = G·M/R² = 6,67·10⁻¹¹ · 7,35·10²² / (1,74·10⁶)² ≈ {gA:3} m/s²."),
            w("Serbest düşme: h = ½·g·t² ⇒ t = √(2h/g) = √(2 · {h} / {gA:3}) ≈ {ans:2} s.",
              "Free fall: h = ½·g·t² ⇒ t = √(2h/g) = √(2 · {h} / {gA:3}) ≈ {ans:2} s.",
              "Freier Fall: h = ½·g·t² ⇒ t = √(2h/g) = √(2 · {h} / {gA:3}) ≈ {ans:2} s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-sabit-uydu-kolay: dairesel yörüngede v = 2πr/T (ya da tersi) ----------
  { // aile kutlecekim-sabit-uydu
    const E1 = { r: ["42 200", "20 400", "160 000"], T: ["24", "24,6", "9,93"], R: [6370, 3390, 71500], ro: [42200, 20400, 160000], ad: [["Dünya", "Earth", "Erde"], ["Mars", "Mars", "Mars"], ["Jüpiter", "Jupiter", "Jupiter"]] };
    const E2 = { r: ["26 600", "29 600", "25 500"], v: ["3,87", "3,67", "3,95"], ro: [26600, 29600, 25500], ad: ["GPS", "Galileo", "GLONASS"] };
    const E3 = { h: ["420", "540", "390"], T: ["92,7", "95,4", "92,2"], hs: [420, 540, 390], ad: ["ISS", "Hubble", "Tiangong"] };
    const E4 = { v: ["5,57", "8,48", "12,6"], T: ["15,95", "4,52", "1,37"], ro: [1221900, 527100, 237400], ad: ["Titan", "Rhea", "Enceladus"] };
    const E5 = { h: ["30", "50", "100"], v: ["1,66", "1,65", "1,63"], hs: [30, 50, 100] };
    const figs = {
      1: (v, f) => { // eşzamanlı uydu: gezegen + yörünge (ölçekli)
        const s = f.svg(340, 200), i = v.sw - 1, ro = 84, Rp = (ro * E1.R[i]) / E1.ro[i], cx = 106, cy = 100;
        yorungeSahne(f, s, cx, cy, Rp, ro, 35, { v: "v = ?" });
        s.add(f.text(cx, cy + Rp + 12, FC(f, ...E1.ad[i]), { cls: "b", halo: true, size: 12 }));
        lejant(f, s, 216, 130, ["r = " + E1.r[i] + " km", "T = " + nf(f, E1.T[i]) + " h"], 24, 13);
        return s;
      },
      2: (v, f) => { // navigasyon uydusu: Dünya + yörünge (ölçekli), hız oku
        const s = f.svg(340, 200), i = v.sw - 1, ro = 84, Rp = (ro * 6370) / E2.ro[i], cx = 106, cy = 100;
        yorungeSahne(f, s, cx, cy, Rp, ro, 155, { v: "v" });
        s.add(f.text(cx, cy, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true, size: 11 }), f.text(cx + 48, cy + 74, E2.ad[i], { cls: "mut", size: 11, a: "start" }));
        lejant(f, s, 214, 110, ["r = " + E2.r[i] + " km", "v = " + nf(f, E2.v[i]) + " km/s", "T = ?"], 24, 13);
        return s;
      },
      3: (v, f) => { // alçak yörüngedeki istasyon: Dünya yarıçapına göre ölçekli (h çok küçük)
        const s = f.svg(340, 220), i = v.sw - 1, R = 92, ro = (R * (6370 + E3.hs[i])) / 6370, cx = 112, cy = 110, a = (40 * Math.PI) / 180;
        yorungeSahne(f, s, cx, cy, R, ro, 40, { r: false });
        s.add(f.text(cx, cy, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true, size: 12 }), f.line(cx, cy, cx - R * Math.cos(a), cy + R * Math.sin(a), "thin"),
          f.text(cx - R * 0.5 * Math.cos(a) - 8, cy + R * 0.5 * Math.sin(a) - 8, "R", { cls: "mut", halo: true }));
        const bx = cx + (R + 2) * Math.cos(a), by = cy - (R + 2) * Math.sin(a);
        s.add(f.line(bx + 6, by - 4, 226, 34, "thin"), f.text(230, 34, "h", { a: "start", cls: "mut", halo: true }), f.text(214, 196, E3.ad[i], { cls: "mut", size: 11, a: "start" }));
        lejant(f, s, 228, 92, ["R = " + nf(f, "6 370") + " km", "h = " + E3.h[i] + " km", "T = " + nf(f, E3.T[i]) + " min"], 24, 13);
        return s;
      },
      4: (v, f) => { // Satürn (halkalı) ve uydusu, ölçekli
        const s = f.svg(340, 200), i = v.sw - 1, ro = 84, Rp = (ro * 58200) / E4.ro[i], cx = 106, cy = 100;
        yorungeSahne(f, s, cx, cy, Rp, ro, 50, { halka: true, ay: true, v: "v", r: "r = ?" });
        s.add(f.text(cx, cy + Rp * 0.55 + 14, FC(f, "Satürn", "Saturn", "Saturn"), { cls: "b", halo: true, size: 11 }), f.text(cx + 66, cy - 82, E4.ad[i], { size: 11, a: "start", halo: true }));
        lejant(f, s, 214, 130, ["v = " + nf(f, E4.v[i]) + " km/s", "T = " + nf(f, E4.T[i]) + FC(f, " gün", " days", " Tage")], 24, 13);
        return s;
      },
      5: (v, f) => { // Ay ve çevresinde alçak yörüngedeki keşif aracı (ölçekli)
        const s = f.svg(340, 220), i = v.sw - 1, R = 92, ro = (R * (1740 + E5.hs[i])) / 1740, cx = 112, cy = 110;
        yorungeSahne(f, s, cx, cy, R, ro, 140, { r: false, v: "v" });
        s.add(krater(f, [[cx - 30, cy - 30, 12], [cx + 34, cy + 10, 10], [cx - 10, cy + 48, 8], [cx + 40, cy - 46, 7]]), f.text(cx, cy + 10, FC(f, "Ay", "Moon", "Mond"), { cls: "b", halo: true, size: 12 }));
        lejant(f, s, 228, 92, ["R = " + nf(f, "1 740") + " km", "h = " + E5.h[i] + " km", "v = " + nf(f, E5.v[i]) + " km/s"], 24, 13);
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-sabit-uydu-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kutlecekim-sabit-uydu",
      celdiriciIsaret: true,
      unit: "km/s", decimals: 2,
      scenarios: [
        { // k1: eşzamanlı uydu (Dünya, Mars, Jüpiter) — r ve T'den yörünge hızı
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 42200, 20400, 160000)", T: "pick(sw, 24, 24.6, 9.93)",
            ans: "2 * pi * r / (T * 3600)", d1: "ans / 2", d2: "r / (T * 3600)", d3: "ans * 60", d4: "ans * 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "km/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, L) => w(secim(["Dünya", "Mars", "Jüpiter"], L) + " çevresinde, gezegenin kendi ekseni çevresindeki dönme periyoduyla aynı periyotla (T = " + secim(E1.T, L) + " saat) dolanan eşzamanlı bir uydu, gezegenin merkezinden r = " + secim(E1.r, L) + " km uzaklıktaki dairesel yörüngededir (şekil, ölçekli). Uydunun yörünge hızı kaç km/s'dir?",
            "A synchronous satellite orbiting " + secim(["the Earth", "Mars", "Jupiter"], L) + " with the same period as the planet's rotation about its own axis (T = " + secim(E1.T, L) + " hours) moves in a circular orbit at a distance r = " + secim(E1.r, L) + " km from the planet's centre (figure, to scale). What is the orbital speed of the satellite, in km/s?",
            "Ein synchroner Satellit umkreist " + secim(["die Erde", "den Mars", "den Jupiter"], L) + " mit derselben Periode wie die Eigendrehung des Planeten (T = " + secim(E1.T, L) + " Stunden) auf einer Kreisbahn im Abstand r = " + secim(E1.r, L) + " km vom Planetenmittelpunkt (Abbildung, maßstäblich). Wie groß ist die Bahngeschwindigkeit des Satelliten in km/s?")),
          steps: X((w, L) => [
            w("Bir turda alınan yol çevre: 2πr = 2π · " + secim(E1.r, L) + " km ≈ {=2*pi*r:0} km; süre T = " + secim(E1.T, L) + " · 3600 s = {=T*3600:0} s.",
              "Distance in one revolution is the circumference: 2πr = 2π · " + secim(E1.r, L) + " km ≈ {=2*pi*r:0} km; time T = " + secim(E1.T, L) + " · 3600 s = {=T*3600:0} s.",
              "Weg pro Umlauf ist der Umfang: 2πr = 2π · " + secim(E1.r, L) + " km ≈ {=2*pi*r:0} km; Zeit T = " + secim(E1.T, L) + " · 3600 s = {=T*3600:0} s."),
            w("v = 2πr/T ≈ {=2*pi*r:0} km / {=T*3600:0} s ≈ {ans:2} km/s.", "v = 2πr/T ≈ {=2*pi*r:0} km / {=T*3600:0} s ≈ {ans:2} km/s.", "v = 2πr/T ≈ {=2*pi*r:0} km / {=T*3600:0} s ≈ {ans:2} km/s."),
          ]),
        },
        { // k2: navigasyon uydusu (GPS, Galileo, GLONASS) — r ve v'den periyot (ters)
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 26600, 29600, 25500)", v: "pick(sw, 3.87, 3.67, 3.95)",
            ans: "2 * pi * r / v / 3600", d1: "r / v / 3600", d2: "ans / 2", d3: "ans * 60", d4: "ans * 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "h", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w, L) => w(secim(["GPS", "Galileo", "GLONASS"], L) + " konum belirleme sisteminin bir uydusu, Dünya'nın merkezinden r = " + secim(E2.r, L) + " km uzaklıktaki dairesel yörüngede v = " + secim(E2.v, L) + " km/s hızla dolanıyor (şekil, ölçekli). Uydunun dolanma periyodu kaç saattir?",
            "A satellite of the " + secim(["GPS", "Galileo", "GLONASS"], L) + " navigation system moves at v = " + secim(E2.v, L) + " km/s in a circular orbit at a distance r = " + secim(E2.r, L) + " km from the Earth's centre (figure, to scale). What is the satellite's orbital period, in hours?",
            "Ein Satellit des Navigationssystems " + secim(["GPS", "Galileo", "GLONASS"], L) + " bewegt sich mit v = " + secim(E2.v, L) + " km/s auf einer Kreisbahn im Abstand r = " + secim(E2.r, L) + " km vom Erdmittelpunkt (Abbildung, maßstäblich). Wie groß ist seine Umlaufzeit in Stunden?")),
          steps: X((w, L) => [
            w("Bir tur: 2πr = 2π · " + secim(E2.r, L) + " km ≈ {=2*pi*r:0} km.", "One revolution: 2πr = 2π · " + secim(E2.r, L) + " km ≈ {=2*pi*r:0} km.", "Ein Umlauf: 2πr = 2π · " + secim(E2.r, L) + " km ≈ {=2*pi*r:0} km."),
            w("T = 2πr/v = {=2*pi*r:0} / " + secim(E2.v, L) + " ≈ {=2*pi*r/v:0} s ≈ {ans:2} h.", "T = 2πr/v = {=2*pi*r:0} / " + secim(E2.v, L) + " ≈ {=2*pi*r/v:0} s ≈ {ans:2} h.", "T = 2πr/v = {=2*pi*r:0} / " + secim(E2.v, L) + " ≈ {=2*pi*r/v:0} s ≈ {ans:2} h."),
          ]),
        },
        { // k3: alçak yörüngedeki istasyon/teleskop — r = R + h, sonra v
          vars: { sw: { values: [1, 2, 3] }, h: "pick(sw, 420, 540, 390)", T: "pick(sw, 92.7, 95.4, 92.2)",
            ans: "2 * pi * (6370 + h) / (T * 60)", d1: "2 * pi * h / (T * 60)", d2: "2 * pi * 6370 / (T * 60)", d3: "ans / 2", d4: "ans * 60" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "km/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w, L) => w(secim(["Uluslararası Uzay İstasyonu (ISS)", "Hubble Uzay Teleskobu", "Çin'in uzay istasyonu Tiangong"], L) + ", Dünya yüzeyinden h = " + secim(E3.h, L) + " km yükseklikte dairesel bir yörüngede T = " + secim(E3.T, L) + " dakikada bir tur atıyor (şekil, ölçekli). Dünya'nın yarıçapı " + ev("6 370", L) + " km olduğuna göre, yörünge hızı kaç km/s'dir?",
            secim(["The International Space Station (ISS)", "The Hubble Space Telescope", "China's space station Tiangong"], L) + " completes one revolution every T = " + secim(E3.T, L) + " minutes in a circular orbit at a height h = " + secim(E3.h, L) + " km above the Earth's surface (figure, to scale). If the Earth's radius is " + ev("6 370", L) + " km, what is its orbital speed, in km/s?",
            secim(["Die Internationale Raumstation (ISS)", "Das Hubble-Weltraumteleskop", "Die chinesische Raumstation Tiangong"], L) + " umrundet die Erde in der Höhe h = " + secim(E3.h, L) + " km über der Oberfläche auf einer Kreisbahn in T = " + secim(E3.T, L) + " Minuten einmal (Abbildung, maßstäblich). Der Erdradius beträgt " + ev("6 370", L) + " km. Wie groß ist die Bahngeschwindigkeit in km/s?")),
          steps: X((w, L) => [
            w("Yörünge yarıçapı merkezden ölçülür: r = R + h = " + ev("6 370", L) + " + " + secim(E3.h, L) + " = {=6370+h:0} km; T = " + secim(E3.T, L) + " · 60 = {=T*60:0} s.",
              "The orbital radius is measured from the centre: r = R + h = " + ev("6 370", L) + " + " + secim(E3.h, L) + " = {=6370+h:0} km; T = " + secim(E3.T, L) + " · 60 = {=T*60:0} s.",
              "Der Bahnradius wird vom Mittelpunkt gemessen: r = R + h = " + ev("6 370", L) + " + " + secim(E3.h, L) + " = {=6370+h:0} km; T = " + secim(E3.T, L) + " · 60 = {=T*60:0} s."),
            w("v = 2πr/T = 2π · {=6370+h:0} / {=T*60:0} ≈ {ans:2} km/s.", "v = 2πr/T = 2π · {=6370+h:0} / {=T*60:0} ≈ {ans:2} km/s.", "v = 2πr/T = 2π · {=6370+h:0} / {=T*60:0} ≈ {ans:2} km/s."),
          ]),
        },
        { // k4: Satürn'ün uyduları — v ve T'den yörünge yarıçapı (ters)
          vars: { sw: { values: [1, 2, 3] }, v: "pick(sw, 5.57, 8.48, 12.6)", T: "pick(sw, 15.95, 4.52, 1.37)",
            ans: "v * T * 86400 / (2 * pi) / 100000", d1: "ans * 2", d2: "ans * 2 * pi", d3: "ans / 2", d4: "ans * 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10⁵ km", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w, L) => w("Satürn'ün uydusu " + secim(E4.ad, L) + ", gezegen çevresinde yaklaşık dairesel yörüngesinde v = " + secim(E4.v, L) + " km/s hızla dolanıyor ve bir turunu T = " + secim(E4.T, L) + " günde tamamlıyor (şekil, ölçekli). Uydunun yörünge yarıçapı kaç km'dir?",
            "Saturn's moon " + secim(E4.ad, L) + " moves at v = " + secim(E4.v, L) + " km/s in a nearly circular orbit around the planet and completes one revolution in T = " + secim(E4.T, L) + " days (figure, to scale). What is the radius of its orbit, in km?",
            "Der Saturnmond " + secim(E4.ad, L) + " bewegt sich mit v = " + secim(E4.v, L) + " km/s auf einer nahezu kreisförmigen Bahn um den Planeten und braucht für einen Umlauf T = " + secim(E4.T, L) + " Tage (Abbildung, maßstäblich). Welchen Bahnradius in km hat er?")),
          steps: X((w, L) => [
            w("T = " + secim(E4.T, L) + " · 86 400 s ≈ {=T*86400:0} s; bir turda alınan yol v·T ≈ {=v*T*86400:0} km.",
              "T = " + secim(E4.T, L) + " · 86 400 s ≈ {=T*86400:0} s; distance in one revolution v·T ≈ {=v*T*86400:0} km.",
              "T = " + secim(E4.T, L) + " · 86 400 s ≈ {=T*86400:0} s; Weg pro Umlauf v·T ≈ {=v*T*86400:0} km."),
            w("Bu yol çevredir: 2πr = v·T ⇒ r = v·T/(2π) ≈ {ans:2}·10⁵ km.", "This distance is the circumference: 2πr = v·T ⇒ r = v·T/(2π) ≈ {ans:2}·10⁵ km.", "Dieser Weg ist der Umfang: 2πr = v·T ⇒ r = v·T/(2π) ≈ {ans:2}·10⁵ km."),
          ]),
        },
        { // k5: Ay çevresindeki keşif aracı — r = R + h ve v'den periyot (ters)
          vars: { sw: { values: [1, 2, 3] }, h: "pick(sw, 30, 50, 100)", v: "pick(sw, 1.66, 1.65, 1.63)",
            ans: "2 * pi * (1740 + h) / v / 60", d1: "2 * pi * h / v / 60", d2: "2 * pi * 1740 / v / 60", d3: "ans * 60", d4: "ans / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "min", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w, L) => w("Ay'ı haritalayan bir keşif aracı, Ay yüzeyinden h = " + secim(E5.h, L) + " km yükseklikteki dairesel yörüngede v = " + secim(E5.v, L) + " km/s hızla dolanıyor (şekil, ölçekli). Ay'ın yarıçapı " + ev("1 740", L) + " km olduğuna göre, aracın Ay çevresinde bir turu kaç dakika sürer?",
            "A probe mapping the Moon moves at v = " + secim(E5.v, L) + " km/s in a circular orbit at a height h = " + secim(E5.h, L) + " km above the lunar surface (figure, to scale). If the Moon's radius is " + ev("1 740", L) + " km, how many minutes does one revolution of the probe around the Moon take?",
            "Eine Sonde, die den Mond kartiert, bewegt sich mit v = " + secim(E5.v, L) + " km/s auf einer Kreisbahn in der Höhe h = " + secim(E5.h, L) + " km über der Mondoberfläche (Abbildung, maßstäblich). Der Mondradius beträgt " + ev("1 740", L) + " km. Wie viele Minuten dauert ein Umlauf der Sonde um den Mond?")),
          steps: X((w, L) => [
            w("r = R + h = " + ev("1 740", L) + " + " + secim(E5.h, L) + " = {=1740+h:0} km; çevre 2πr ≈ {=2*pi*(1740+h):0} km.",
              "r = R + h = " + ev("1 740", L) + " + " + secim(E5.h, L) + " = {=1740+h:0} km; circumference 2πr ≈ {=2*pi*(1740+h):0} km.",
              "r = R + h = " + ev("1 740", L) + " + " + secim(E5.h, L) + " = {=1740+h:0} km; Umfang 2πr ≈ {=2*pi*(1740+h):0} km."),
            w("T = 2πr/v ≈ {=2*pi*(1740+h):0} / " + secim(E5.v, L) + " ≈ {=2*pi*(1740+h)/v:0} s ≈ {ans:1} min.",
              "T = 2πr/v ≈ {=2*pi*(1740+h):0} / " + secim(E5.v, L) + " ≈ {=2*pi*(1740+h)/v:0} s ≈ {ans:1} min.",
              "T = 2πr/v ≈ {=2*pi*(1740+h):0} / " + secim(E5.v, L) + " ≈ {=2*pi*(1740+h)/v:0} s ≈ {ans:1} min."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-kutle-olcumu-kolay: uydunun r ve T'sinden merkezdeki cismin kütlesi M = 4π²r³/(G·T²) ----------
  { // aile kutlecekim-kutle-olcumu
    // her kurgu: [ad (tr, en, de), r metni, T metni (tr), T (SI) metni, r/R oranı (çizim)]
    const K = {
      1: { ad: [["Ay", "the Moon", "der Mond"], ["Yer eşzamanlı bir haberleşme uydusu", "A geostationary communications satellite", "Ein geostationärer Nachrichtensatellit"], ["Uluslararası Uzay İstasyonu", "The International Space Station", "Die Internationale Raumstation"]],
        r: ["3,84·10⁸", "4,22·10⁷", "6,79·10⁶"], T: [["27,3 günde", "27.3 days", "27,3 Tagen"], ["24 saatte", "24 hours", "24 Stunden"], ["92,7 dakikada", "92.7 minutes", "92,7 Minuten"]],
        Ts: ["2,36·10⁶", "8,64·10⁴", "5 562"], oran: [60.3, 6.62, 1.066] },
      2: { ad: [["Phobos", "Phobos", "Phobos"], ["Deimos", "Deimos", "Deimos"]], r: ["9,38·10⁶", "2,35·10⁷"], T: [["7,65 saatte", "7.65 hours", "7,65 Stunden"], ["30,3 saatte", "30.3 hours", "30,3 Stunden"]],
        Ts: ["27 540", "1,09·10⁵"], oran: [2.77, 6.93] },
      3: { ad: [["Io", "Io", "Io"], ["Europa", "Europa", "Europa"], ["Ganymede", "Ganymede", "Ganymed"]], r: ["4,22·10⁸", "6,71·10⁸", "1,07·10⁹"],
        T: [["1,77 günde", "1.77 days", "1,77 Tagen"], ["3,55 günde", "3.55 days", "3,55 Tagen"], ["7,15 günde", "7.15 days", "7,15 Tagen"]], Ts: ["1,53·10⁵", "3,07·10⁵", "6,18·10⁵"], oran: [5.9, 9.38, 15] },
      4: { r: ["4,73·10⁵", "9,50·10⁵", "2,95·10⁶"], T: [["4,32 saatte", "4.32 hours", "4,32 Stunden"], ["12,3 saatte", "12.3 hours", "12,3 Stunden"], ["67,3 saatte", "67.3 hours", "67,3 Stunden"]],
        Ts: ["15 552", "44 280", "2,42·10⁵"], oran: [1.8, 3.61, 11.2] },
      5: { ad: [["Dünya", "the Earth", "die Erde"], ["Mars", "Mars", "der Mars"], ["Venüs", "Venus", "die Venus"]], r: ["1,50·10¹¹", "2,28·10¹¹", "1,08·10¹¹"],
        T: [["365 günde", "365 days", "365 Tagen"], ["687 günde", "687 days", "687 Tagen"], ["225 günde", "225 days", "225 Tagen"]], Ts: ["3,15·10⁷", "5,94·10⁷", "1,94·10⁷"] },
    };
    const tl = (k, j, L) => secim(K[k].T.map((t) => t[j]), L);
    // ölçekli yörünge ya da (oran büyükse) kırık işaretli ölçeksiz çizim
    const cizim = (f, s, oran, merkez, uad, r, T, o = {}) => {
      if (oran > 20) kirikSahne(f, s, 34, merkez, uad, "r = " + r);
      else {
        const ro = 80, cx = 110, cy = 98, Rp = ro / oran, a = 0.6;
        s.add(f.yorunge(cx, cy, ro), o.vesta ? f.poly([[cx - Rp, cy - Rp * 0.2], [cx - Rp * 0.6, cy - Rp * 0.9], [cx + Rp * 0.3, cy - Rp * 0.95], [cx + Rp, cy - Rp * 0.3], [cx + Rp * 0.8, cy + Rp * 0.6], [cx - Rp * 0.1, cy + Rp], [cx - Rp * 0.8, cy + Rp * 0.6]], "obj") : f.gezegen(cx, cy, Rp, ""));
        const sx = cx + ro * Math.cos(a), sy = cy - ro * Math.sin(a);
        s.add(o.uydu ? f.uydu(sx, sy, "", { ac: -34 }) : f.circle(sx, sy, 5, "obj"), f.line(cx, cy, sx - 7 * Math.cos(a), sy + 7 * Math.sin(a), "thin"),
          f.text(cx + ro * 0.5 * Math.cos(a) - 9, cy - ro * 0.5 * Math.sin(a) - 9, "r", { cls: "mut", halo: true }),
          f.text(cx, Rp > 40 ? cy + 4 : cy + Math.max(Rp, 6) + 13, merkez, { cls: "b", halo: true, size: 12 }), f.text(sx + 12, sy - 10, uad, { a: "start", halo: true, size: 12 }));
        lejant(f, s, 214, 150, ["r = " + r], 20, 12);
      }
      lejant(f, s, 214, 172, ["T = " + T], 20, 12);
    };
    const figs = {
      1: (v, f) => { const s = f.svg(340, 190), i = v.sw - 1; cizim(f, s, K[1].oran[i], FC(f, "Dünya", "Earth", "Erde"), [FC(f, "Ay", "Moon", "Mond"), FC(f, "uydu", "satellite", "Satellit"), "ISS"][i], nf(f, K[1].r[i]) + " m", [FC(f, "27,3 gün", "27.3 d", "27,3 d"), "24 h", nf(f, "92,7") + " min"][i], { uydu: i > 0 }); return s; },
      2: (v, f) => { const s = f.svg(340, 190), i = v.sw - 1; cizim(f, s, K[2].oran[i], "Mars", K[2].ad[i][0], nf(f, K[2].r[i]) + " m", nf(f, ["7,65", "30,3"][i]) + " h"); return s; },
      3: (v, f) => { const s = f.svg(340, 190), i = v.sw - 1; cizim(f, s, K[3].oran[i], FC(f, "Jüpiter", "Jupiter", "Jupiter"), FC(f, ...K[3].ad[i]), nf(f, K[3].r[i]) + " m", nf(f, ["1,77", "3,55", "7,15"][i]) + FC(f, " gün", " d", " d")); return s; },
      4: (v, f) => { const s = f.svg(340, 190), i = v.sw - 1; cizim(f, s, K[4].oran[i], "Vesta", "Dawn", nf(f, K[4].r[i]) + " m", nf(f, ["4,32", "12,3", "67,3"][i]) + " h", { vesta: true, uydu: true }); return s; },
      5: (v, f) => { const s = f.svg(340, 190), i = v.sw - 1; cizim(f, s, 216, FC(f, "Güneş", "Sun", "Sonne"), [FC(f, "Dünya", "Earth", "Erde"), "Mars", FC(f, "Venüs", "Venus", "Venus")][i], nf(f, K[5].r[i]) + " m", ["365", "687", "225"][i] + FC(f, " gün", " d", " d")); return s; },
    };
    // M = 4π²r³/(G·T²) — r (m), T (s)
    const MF = "4 * pi * pi * r * r * r / (6.67e-11 * T * T)";
    const dis = (b) => ({ ans: `${MF} / ${b}`, d1: "ans / pi", d2: "ans / (4 * pi * pi)", d3: "ans * 8", d4: "ans / 2" });
    const adim = (k, us, L, bas) => [
      w3(L, "Çekim kuvveti merkezcil kuvveti sağlar: G·M·m/r² = m·4π²r/T² ⇒ M = 4π²r³/(G·T²). Süre saniyeye çevrilir: T = " + secim(K[k].T.map((t) => t[0].replace(/ (günde|saatte|dakikada)$/, (m, x) => " " + { günde: "gün", saatte: "saat", dakikada: "dakika" }[x])), L) + " ≈ " + secim(K[k].Ts, L) + " s.",
        "Gravity provides the centripetal force: G·M·m/r² = m·4π²r/T² ⇒ M = 4π²r³/(G·T²). Convert the period to seconds: T = " + tl(k, 1, L) + " ≈ " + secim(K[k].Ts, L) + " s.",
        "Die Gravitationskraft ist die Zentripetalkraft: G·M·m/r² = m·4π²r/T² ⇒ M = 4π²r³/(G·T²). Periode in Sekunden: T = " + tl(k, 2, L) + " ≈ " + secim(K[k].Ts, L) + " s."),
      w3(L, bas + "M = 4π² · (" + secim(K[k].r, L) + ")³ / (6,67·10⁻¹¹ · (" + secim(K[k].Ts, L) + ")²) ≈ {ans:2}·" + us + " kg.",
        bas + "M = 4π² · (" + secim(K[k].r, L) + ")³ / (6.67·10⁻¹¹ · (" + secim(K[k].Ts, L) + ")²) ≈ {ans:2}·" + us + " kg.",
        bas + "M = 4π² · (" + secim(K[k].r, L) + ")³ / (6,67·10⁻¹¹ · (" + secim(K[k].Ts, L) + ")²) ≈ {ans:2}·" + us + " kg."),
    ];
    function w3(L, tr, en, de) { return L === "en" ? en : L === "de" ? de : tr; }
    QB.add({
      id: "fiz12-kutlecekim-kutle-olcumu-kolay", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
      aile: "kutlecekim-kutle-olcumu",
      celdiriciIsaret: true,
      unit: "× 10²⁴ kg", decimals: 2,
      scenarios: [
        { // k1: Dünya'nın kütlesi — Ay, yer eşzamanlı uydu ya da ISS yörüngesinden
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 3.84e8, 4.22e7, 6.79e6)", T: "pick(sw, 27.3 * 86400, 86400, 92.7 * 60)", ...dis("1e24") },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²⁴ kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, L) => w(secim(K[1].ad.map((a) => a[0]), L) + ", Dünya'nın merkezinden r = " + secim(K[1].r, L) + " m uzaklıktaki yaklaşık dairesel yörüngesinde bir turunu " + tl(1, 0, L) + " tamamlıyor (şekil). Buna göre Dünya'nın kütlesi kaç kg'dır? (" + GS.tr + ")",
            secim(["The Moon", "A geostationary communications satellite", "The International Space Station"], L) + " completes one revolution in its nearly circular orbit, at a distance r = " + secim(K[1].r, L) + " m from the Earth's centre, in " + tl(1, 1, L) + " (figure). What is the mass of the Earth, in kg? (" + GS.en + ")",
            secim(["Der Mond", "Ein geostationärer Nachrichtensatellit", "Die Internationale Raumstation"], L) + " durchläuft seine nahezu kreisförmige Bahn im Abstand r = " + secim(K[1].r, L) + " m vom Erdmittelpunkt einmal in " + tl(1, 2, L) + " (Abbildung). Welche Masse in kg hat die Erde? (" + GS.de + ")")),
          steps: X((w, L) => adim(1, "10²⁴", L, "")),
        },
        { // k2: Mars'ın kütlesi — Phobos ya da Deimos yörüngesinden
          vars: { sw: { values: [1, 2] }, r: "pick(sw, 9.38e6, 2.35e7)", T: "pick(sw, 7.65 * 3600, 30.3 * 3600)", ...dis("1e23") },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²³ kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w, L) => w("Mars'ın küçük uydusu " + secim(["Phobos", "Deimos"], L) + ", gezegenin merkezinden r = " + secim(K[2].r, L) + " m uzaklıktaki yaklaşık dairesel yörüngesinde bir turunu " + tl(2, 0, L) + " tamamlıyor (şekil, ölçekli). Buna göre Mars'ın kütlesi kaç kg'dır? (" + GS.tr + ")",
            "Mars's small moon " + secim(["Phobos", "Deimos"], L) + " completes one revolution in its nearly circular orbit, at a distance r = " + secim(K[2].r, L) + " m from the planet's centre, in " + tl(2, 1, L) + " (figure, to scale). What is the mass of Mars, in kg? (" + GS.en + ")",
            "Der kleine Marsmond " + secim(["Phobos", "Deimos"], L) + " durchläuft seine nahezu kreisförmige Bahn im Abstand r = " + secim(K[2].r, L) + " m vom Planetenmittelpunkt einmal in " + tl(2, 2, L) + " (Abbildung, maßstäblich). Welche Masse in kg hat der Mars? (" + GS.de + ")")),
          steps: X((w, L) => adim(2, "10²³", L, "")),
        },
        { // k3: Jüpiter'in kütlesi — Galile uydularından birinin yörüngesinden
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 4.22e8, 6.71e8, 1.07e9)", T: "pick(sw, 1.77 * 86400, 3.55 * 86400, 7.15 * 86400)", ...dis("1e27") },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²⁷ kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w, L) => w("Galileo'nun keşfettiği Jüpiter uydularından " + secim(["Io", "Europa", "Ganymede"], L) + ", gezegenin merkezinden r = " + secim(K[3].r, L) + " m uzaklıktaki yaklaşık dairesel yörüngesinde bir turunu " + tl(3, 0, L) + " tamamlıyor (şekil, ölçekli). Buna göre Jüpiter'in kütlesi kaç kg'dır? (" + GS.tr + ")",
            "Jupiter's moon " + secim(["Io", "Europa", "Ganymede"], L) + ", discovered by Galileo, completes one revolution in its nearly circular orbit, at a distance r = " + secim(K[3].r, L) + " m from the planet's centre, in " + tl(3, 1, L) + " (figure, to scale). What is the mass of Jupiter, in kg? (" + GS.en + ")",
            "Der von Galilei entdeckte Jupitermond " + secim(["Io", "Europa", "Ganymed"], L) + " durchläuft seine nahezu kreisförmige Bahn im Abstand r = " + secim(K[3].r, L) + " m vom Planetenmittelpunkt einmal in " + tl(3, 2, L) + " (Abbildung, maßstäblich). Welche Masse in kg hat der Jupiter? (" + GS.de + ")")),
          steps: X((w, L) => adim(3, "10²⁷", L, "")),
        },
        { // k4: asteroit Vesta'nın kütlesi — Dawn sondasının yörüngesinden
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 4.73e5, 9.50e5, 2.95e6)", T: "pick(sw, 4.32 * 3600, 12.3 * 3600, 67.3 * 3600)", ...dis("1e20") },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²⁰ kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w, L) => w("Dawn uzay sondası, asteroit Vesta'nın merkezinden r = " + secim(K[4].r, L) + " m uzaklıktaki dairesel bir yörüngede bir turunu " + tl(4, 0, L) + " tamamlıyor (şekil, ölçekli). Buna göre Vesta'nın kütlesi kaç kg'dır? (" + GS.tr + ")",
            "The Dawn space probe completes one revolution in a circular orbit, at a distance r = " + secim(K[4].r, L) + " m from the centre of the asteroid Vesta, in " + tl(4, 1, L) + " (figure, to scale). What is the mass of Vesta, in kg? (" + GS.en + ")",
            "Die Raumsonde Dawn durchläuft eine Kreisbahn im Abstand r = " + secim(K[4].r, L) + " m vom Mittelpunkt des Asteroiden Vesta einmal in " + tl(4, 2, L) + " (Abbildung, maßstäblich). Welche Masse in kg hat Vesta? (" + GS.de + ")")),
          steps: X((w, L) => adim(4, "10²⁰", L, "")),
        },
        { // k5: Güneş'in kütlesi — bir gezegenin yörüngesinden
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 1.50e11, 2.28e11, 1.08e11)", T: "pick(sw, 365 * 86400, 687 * 86400, 225 * 86400)", ...dis("1e30") },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10³⁰ kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w, L) => w(secim(["Dünya", "Mars", "Venüs"], L) + ", Güneş'in merkezinden ortalama r = " + secim(K[5].r, L) + " m uzaklıktaki yaklaşık dairesel yörüngesinde bir turunu " + tl(5, 0, L) + " tamamlıyor (şekil, ölçeksiz). Buna göre Güneş'in kütlesi kaç kg'dır? (" + GS.tr + ")",
            secim(["The Earth", "Mars", "Venus"], L) + " completes one revolution in its nearly circular orbit, at an average distance r = " + secim(K[5].r, L) + " m from the centre of the Sun, in " + tl(5, 1, L) + " (figure, not to scale). What is the mass of the Sun, in kg? (" + GS.en + ")",
            secim(["Die Erde", "Der Mars", "Die Venus"], L) + " durchläuft ihre nahezu kreisförmige Bahn im mittleren Abstand r = " + secim(K[5].r, L) + " m vom Sonnenmittelpunkt einmal in " + tl(5, 2, L) + " (Abbildung, nicht maßstäblich). Welche Masse in kg hat die Sonne? (" + GS.de + ")")),
          steps: X((w, L) => adim(5, "10³⁰", L, "")),
        },
      ],
    });
  }
})();
