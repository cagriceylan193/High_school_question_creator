// FİZİK · kütle çekim (12. sınıf) — çoktan seçmeli kalıplar (aile43-12).
//   İkili sistemler: ortak kütle merkezi (m₁·r₁ = m₂·r₂) + Newton'un kütle çekim yasası ile periyot, uzaklık, kütle, sürat.
//   Uydu yörüngesinden gezegen kütlesi (M = 4π²r³/(G·T²)) ve ardından ortalama yoğunluk ya da yüzey çekim ivmesi.
// Gök cisimlerinin kütle, yarıçap, yörünge yarıçapı ve periyotları gerçek değerlere yakındır (yuvarlatılmış).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile43-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const lejant = (f, s, x, y0, satir, dy = 18, size = 12) => satir.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true, size })));
  // ondalık virgül → İngilizcede nokta (yalnız rakamlar arasındaki virgül)
  const ev = (s, L) => (L === "en" ? s.replace(/(\d),(\d)/g, "$1.$2") : s);
  // secim(["a", "b"], L, ad): {if:ad == 1|a|b} (metinde değişkene bağlı sabit parça)
  const secim = (dz, L, ad = "sw") => dz.map((x) => ev(x, L)).reduceRight((acc, x, i) => (acc === null ? x : `{if:${ad} == ${i + 1}|${x}|${acc}}`), null);
  const GS = X((w) => w("G = 6,67·10⁻¹¹ N·m²/kg²", "G = 6.67·10⁻¹¹ N·m²/kg²", "G = 6,67·10⁻¹¹ N·m²/kg²"));
  const KM = (f) => FC(f, "KM", "CM", "SP");
  const arti = (f, x, y) => f.line(x - 5, y, x + 5, y, "thin") + f.line(x, y - 5, x, y + 5, "thin");
  const yil = (f) => FC(f, "yıl", "years", "Jahre");
  // yay(cx, cy, R, a1, a2): (cx, cy) merkezli R yarıçaplı kesikli yay, a1→a2 derece (0 = sağ, yukarı pozitif)
  const yay = (f, cx, cy, R, a1, a2) => { const p = (a) => [cx + R * Math.cos((a * Math.PI) / 180), cy - R * Math.sin((a * Math.PI) / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2);
    return f.path(`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`, "dash"); };
  // kırık uzaklık çizgisi (ölçeksiz): x1→x2, y yüksekliğinde; ortada kırık işareti
  const kirik = (f, x1, x2, y) => { const m = (x1 + x2) / 2;
    return f.line(x1, y, m - 7, y, "thin") + f.line(m + 7, y, x2, y, "thin") + f.line(m - 11, y + 7, m - 3, y - 7, "thin") + f.line(m + 3, y + 7, m + 11, y - 7, "thin"); };

  // ---------- fiz12-kutlecekim-ikili-yildiz-zor: kütle merkezi (m₁r₁ = m₂r₂) + G·m₁·m₂/d² = m·ω²·r ----------
  {
    const KS = X((w) => w("M<sub>☉</sub> = 2·10³⁰ kg, 1 AB = 1,5·10¹¹ m, 1 yıl = 3,15·10⁷ s", "M<sub>☉</sub> = 2·10³⁰ kg, 1 AU = 1.5·10¹¹ m, 1 year = 3.15·10⁷ s", "M<sub>☉</sub> = 2·10³⁰ kg, 1 AE = 1,5·10¹¹ m, 1 Jahr = 3,15·10⁷ s"));
    const AB = { tr: "AB", en: "AU", de: "AE" };
    // k4 cüce gezegen çiftleri: 1 Plüton–Kharon, 2 Eris–Dysnomia, 3 Haumea–Hiʻiaka, 4 Orcus–Vanth
    const B4 = { mP: ["1,30·10²²", "1,66·10²²", "4,01·10²¹", "5,5·10²⁰"], mU: ["1,59·10²¹", "8,2·10¹⁹", "1,8·10¹⁹", "8,7·10¹⁹"], d: ["1,96·10⁷", "3,74·10⁷", "4,99·10⁷", "9,0·10⁶"],
      P: [["Plüton", "Pluto", "Pluto"], ["Eris", "Eris", "Eris"], ["Haumea", "Haumea", "Haumea"], ["Orcus", "Orcus", "Orcus"]],
      U: [["Kharon", "Charon", "Charon"], ["Dysnomia", "Dysnomia", "Dysnomia"], ["Hiʻiaka", "Hiʻiaka", "Hiʻiaka"], ["Vanth", "Vanth", "Vanth"]],
      RP: [1.19e6, 1.16e6, 8.0e5, 4.6e5], RU: [6.06e5, 3.5e5, 1.6e5, 2.2e5], dm: [1.96e7, 3.74e7, 4.99e7, 9.0e6], q: [1.59e21 / 1.459e22, 8.2e19 / 1.668e22, 1.8e19 / 4.028e21, 8.7e19 / 6.37e20] };
    const figs = {
      1: (v, f) => { // Sirius A–B: eğik görülen çembersel yörüngeler, kütle merkezi ortada
        const s = f.svg(340, 212), cx = 166, cy = 118, M = v.mA + v.mB, rA = (200 * v.mB) / M, rB = (200 * v.mA) / M, yb = cy + 0.36 * rB + 12;
        s.add(f.yorunge(cx, cy, rA, rA * 0.36), f.yorunge(cx, cy, rB, rB * 0.36), arti(f, cx, cy), f.text(cx + 12, cy - 7, KM(f), { halo: true, size: 11 }),
          f.gezegen(cx - rA, cy, 10, "", { yildiz: true }), f.circle(cx + rB, cy, 4, "obj"),
          f.text(cx - rA, cy - 26, "Sirius A", { halo: true, size: 12 }), f.text(cx + rB - 10, cy - 5, "Sirius B", { a: "end", halo: true, size: 12 }),
          f.line(cx, cy + 6, cx, yb + 5, "dash"), f.line(cx + rB, cy + 6, cx + rB, yb + 5, "dash"), f.dimH(cx, cx + rB, yb, "r_B = ?", true, true));
        lejant(f, s, 8, 18, ["m_A = " + f.n(v.mA) + " M_☉", "m_B = " + f.n(v.mB) + " M_☉", "T = " + f.n(v.T) + " " + yil(f)]);
        return s;
      },
      2: (v, f) => { // Alpha Centauri A–B: yan yana görünüş, d ve r_A ölçülü
        const s = f.svg(340, 212), xA = 50, xB = 290, cy = 100, xK = xA + (240 * v.rA) / v.d, a1 = xK - xA, a2 = xB - xK;
        s.add(f.yorunge(xK, cy, a1, a1 * 0.22), f.yorunge(xK, cy, a2, a2 * 0.22), arti(f, xK, cy), f.text(xK, cy + 17, KM(f), { halo: true, size: 11 }),
          f.gezegen(xA, cy, 8, "", { yildiz: true }), f.gezegen(xB, cy, 7, "", { yildiz: true }),
          f.text(xA, 66, "α Cen A", { halo: true, size: 12 }), f.text(xB - 6, 66, "α Cen B", { halo: true, size: 12 }),
          f.line(xA, cy - 18, xA, 30, "dash"), f.line(xB, cy - 18, xB, 30, "dash"), f.dimH(xA, xB, 34, "d = " + f.n(v.d) + " " + FC(f, "AB", "AU", "AE"), false, true),
          f.line(xA, cy + 18, xA, 156, "dash"), f.line(xK, cy + 24, xK, 156, "dash"), f.dimH(xA, xK, 152, "r_A = " + f.n(v.rA) + " " + FC(f, "AB", "AU", "AE"), true, true));
        lejant(f, s, 214, 176, ["T = " + f.n(v.T) + " " + yil(f), "m_A = ?"]);
        return s;
      },
      3: (v, f) => { // beyaz cüce çifti: üstten görünüş, iki çembersel yörünge ve hız okları
        const s = f.svg(340, 226), cx = 120, cy = 114, M = v.m1 + v.m2, r1 = (130 * v.m2) / M, r2 = (130 * v.m1) / M;
        s.add(f.yorunge(cx, cy, r1), f.yorunge(cx, cy, r2), arti(f, cx, cy), f.text(cx + 2, cy + 18, KM(f), { halo: true, size: 11 }),
          f.line(cx - r1 + 6, cy, cx + r2 - 6, cy, "thin"), f.text(cx + (r1 + r2) / 2, cy - 8, "d", { halo: true, cls: "mut" }),
          f.circle(cx - r1, cy, 6, "obj"), f.circle(cx + r2, cy, 5, "obj"),
          f.arrow(cx - r1, cy + 9, cx - r1, cy + 9 + 0.5 * r1, "acc", 7), f.arrow(cx + r2, cy - 9, cx + r2, cy - 9 - 0.5 * r2, "acc", 7),
          f.text(cx - r1 - 10, cy - 10, "m_1", { a: "end", halo: true }), f.text(cx + r2 + 10, cy + 16, "m_2", { a: "start", halo: true }),
          f.text(cx + r2 + 8, cy - 9 - 0.5 * r2 + 4, "v_2 = ?", { a: "start", halo: true, cls: "b" }));
        lejant(f, s, 236, 170, ["m_1 = " + f.n(v.m1) + " M_☉", "m_2 = " + f.n(v.m2) + " M_☉", "d = " + f.n(v.dk) + "·10⁵ km"]);
        return s;
      },
      4: (v, f) => { // cüce gezegen + uydusu: ölçekli uzaklık ve boyutlar, kütle merkezi ve uydunun yörünge yayı
        const i = v.sw - 1, s = f.svg(340, 172), xP = 60, xU = 290, cy = 90, dp = xU - xP, RP = Math.max(3, (dp * B4.RP[i]) / B4.dm[i]), RU = Math.max(2.5, (dp * B4.RU[i]) / B4.dm[i]),
          xK = xP + dp * B4.q[i] / (1 + B4.q[i]);
        if (xK - xP >= 5) s.add(f.yorunge(xK, cy, xK - xP));
        s.add(yay(f, xK, cy, xU - xK, -16, 16), f.line(xP + RP + 2, cy, xU - RU - 2, cy, "thin"), f.text((xP + xU) / 2, cy - 8, "d", { halo: true, cls: "mut" }),
          f.circle(xP, cy, RP, "obj"), f.circle(xU, cy, RU, "obj"), arti(f, xK, cy + RP + 9), f.line(xK, cy, xK, cy + RP + 4, "thin"),
          f.text(xK, cy + RP + 26, KM(f), { halo: true, size: 11 }),
          f.text(xP, cy - Math.max(RP, 25) - 8, FC(f, ...B4.P[i]), { halo: true, size: 12 }), f.text(xU - 10, cy - 10, FC(f, ...B4.U[i]), { a: "end", halo: true, size: 12 }),
          f.text(178, 30, "T = ?", { halo: true, cls: "b" }));
        return s;
      },
      5: (v, f) => { // birleşmeye giden çift karadelik: iki yörünge, ağır karadeliğin hızı
        const s = f.svg(340, 200), cx = 130, cy = 100, M = v.m1 + v.m2, r1 = (140 * v.m2) / M, r2 = (140 * v.m1) / M;
        s.add(f.yorunge(cx, cy, r1), f.yorunge(cx, cy, r2), arti(f, cx, cy), f.text(cx + 2, cy + 18, KM(f), { halo: true, size: 11 }),
          f.circle(cx - r1, cy, 12, "thin"), f.circle(cx - r1, cy, 8, "obj"), f.circle(cx + r2, cy, 10, "thin"), f.circle(cx + r2, cy, 6, "obj"),
          f.arrow(cx - r1, cy + 14, cx - r1, cy + 46, "acc", 7), f.arrow(cx + r2, cy - 13, cx + r2, cy - 40, "acc", 7),
          f.text(cx - r1 - 10, cy + 40, "v_1 = ?", { a: "end", halo: true, cls: "b" }),
          f.text(cx - r1 - 14, cy - 12, "m_1", { a: "end", halo: true }), f.text(cx + r2 + 14, cy + 16, "m_2", { a: "start", halo: true }));
        lejant(f, s, 244, 20, ["m_1 = " + f.n(v.m1) + " M_☉", "m_2 = " + f.n(v.m2) + " M_☉", "T = " + f.n(v.Ts) + " s"]);
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-ikili-yildiz-zor", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
      aile: "kutlecekim-ikili-yildiz",
      celdiriciIsaret: true,
      unit: AB, decimals: 2,
      scenarios: [
        { // k1: Sirius A–B — kütleler ve periyot verili: Kepler'den d, kütle merkezinden r_B
          vars: { mA: { values: [2, 2.1] }, mB: { values: [0.98, 1.02] }, T: { values: [49.5, 50, 50.5] }, M: "mA + mB",
            dA: "(6.67e-11 * M * 2e30 * (T * 3.15e7)^2 / (4 * pi^2))^(1 / 3) / 1.5e11", ans: "dA * mA / M",
            d1x: "dA * mB / M", d2x: "dA", d3x: "dA / 2", d4x: "(6.67e-11 * mA * 2e30 * (T * 3.15e7)^2 / (4 * pi^2))^(1 / 3) / 1.5e11 * mA / M" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: AB, decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w) => w("Gökyüzünün en parlak yıldızı Sirius aslında bir çift yıldızdır: kütlesi m<sub>A</sub> = {mA} M<sub>☉</sub> olan Sirius A ile kütlesi m<sub>B</sub> = {mB} M<sub>☉</sub> olan beyaz cüce Sirius B, ortak kütle merkezleri (KM) çevresinde T = {T} yıl periyotla dolanır (şekil). Yörüngeler çember kabul edilirse Sirius B'nin kütle merkezine uzaklığı r<sub>B</sub> kaç AB olur? (" + GS.tr + ", " + KS.tr + ")",
            "Sirius, the brightest star in the night sky, is really a binary: Sirius A, of mass m<sub>A</sub> = {mA} M<sub>☉</sub>, and the white dwarf Sirius B, of mass m<sub>B</sub> = {mB} M<sub>☉</sub>, orbit their common centre of mass (CM) with a period of T = {T} years (figure). Treating the orbits as circles, how far from the centre of mass, r<sub>B</sub>, in AU, is Sirius B? (" + GS.en + ", " + KS.en + ")",
            "Sirius, der hellste Stern am Nachthimmel, ist eigentlich ein Doppelstern: Sirius A mit der Masse m<sub>A</sub> = {mA} M<sub>☉</sub> und der Weiße Zwerg Sirius B mit der Masse m<sub>B</sub> = {mB} M<sub>☉</sub> umkreisen ihren gemeinsamen Schwerpunkt (SP) mit der Periode T = {T} Jahre (Abbildung). Die Bahnen seien Kreise. Wie weit ist Sirius B in AE vom Schwerpunkt entfernt (r<sub>B</sub>)? (" + GS.de + ", " + KS.de + ")")),
          steps: X((w) => [
            w("1. adım — iki yıldız aynı ω ile döner. Sirius B için çekim kuvveti merkezcil kuvvettir: G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub>; kütle merkezi koşulu m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> ve r<sub>A</sub> + r<sub>B</sub> = d ⇒ r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>). Yerine yazınca ω² = G·(m<sub>A</sub> + m<sub>B</sub>)/d³.",
              "Step 1 — both stars turn with the same ω. For Sirius B, gravity provides the centripetal force: G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub>; the centre-of-mass condition m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> with r<sub>A</sub> + r<sub>B</sub> = d gives r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>). Substituting: ω² = G·(m<sub>A</sub> + m<sub>B</sub>)/d³.",
              "Schritt 1 — beide Sterne drehen sich mit demselben ω. Für Sirius B liefert die Gravitation die Zentripetalkraft: G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub>; die Schwerpunktbedingung m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> mit r<sub>A</sub> + r<sub>B</sub> = d liefert r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>). Eingesetzt: ω² = G·(m<sub>A</sub> + m<sub>B</sub>)/d³."),
            w("2. adım — ω = 2π/T ile d³ = G·(m<sub>A</sub> + m<sub>B</sub>)·T²/(4π²); toplam kütle {M} M<sub>☉</sub> ve T = {T} yıl için d ≈ {dA:2} AB.",
              "Step 2 — with ω = 2π/T: d³ = G·(m<sub>A</sub> + m<sub>B</sub>)·T²/(4π²); for a total mass of {M} M<sub>☉</sub> and T = {T} years, d ≈ {dA:2} AU.",
              "Schritt 2 — mit ω = 2π/T: d³ = G·(m<sub>A</sub> + m<sub>B</sub>)·T²/(4π²); für die Gesamtmasse {M} M<sub>☉</sub> und T = {T} Jahre ist d ≈ {dA:2} AE."),
            w("3. adım — r<sub>B</sub> = {dA:2} · {mA} / {M} ≈ {ans:2} AB (ağır olan Sirius A kütle merkezine daha yakındır).",
              "Step 3 — r<sub>B</sub> = {dA:2} · {mA} / {M} ≈ {ans:2} AU (the heavier Sirius A lies closer to the centre of mass).",
              "Schritt 3 — r<sub>B</sub> = {dA:2} · {mA} / {M} ≈ {ans:2} AE (der schwerere Sirius A liegt näher am Schwerpunkt)."),
          ]),
        },
        { // k2: Alpha Centauri A–B — uzaklık, periyot ve r_A ölçülmüş: önce toplam kütle, sonra m_A
          vars: { d: { values: [23.3, 23.5, 23.7] }, T: { values: [79, 80, 81] }, rA: { values: [10.5, 10.7, 10.9] },
            Mt: "4 * pi^2 * (d * 1.5e11)^3 / (6.67e-11 * (T * 3.15e7)^2) / 2e30", ans: "Mt * (d - rA) / d",
            d1x: "Mt * rA / d", d2x: "Mt", d3x: "Mt / 2", d4x: "4 * pi^2 * (rA * 1.5e11)^3 / (6.67e-11 * (T * 3.15e7)^2) / 2e30" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "M☉", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w) => w("Güneş'e en yakın yıldız sistemindeki Alpha Centauri A ve B yıldızları, ortak kütle merkezleri çevresinde T = {T} yıl periyotla dolanır. Gözlemlere göre iki yıldız arasındaki uzaklık d = {d} AB, A yıldızının kütle merkezine uzaklığı r<sub>A</sub> = {rA} AB'dir (şekil). Yörüngeler çember kabul edilirse A yıldızının kütlesi m<sub>A</sub> kaç M<sub>☉</sub> olur? (" + GS.tr + ", " + KS.tr + ")",
            "Alpha Centauri A and B, in the star system nearest the Sun, orbit their common centre of mass with a period of T = {T} years. Observations give a separation of d = {d} AU between the two stars and a distance of r<sub>A</sub> = {rA} AU from star A to the centre of mass (figure). Treating the orbits as circles, what is the mass m<sub>A</sub> of star A, in M<sub>☉</sub>? (" + GS.en + ", " + KS.en + ")",
            "Alpha Centauri A und B im sonnennächsten Sternsystem umkreisen ihren gemeinsamen Schwerpunkt mit der Periode T = {T} Jahre. Beobachtungen ergeben den Abstand d = {d} AE zwischen den beiden Sternen und den Abstand r<sub>A</sub> = {rA} AE von Stern A zum Schwerpunkt (Abbildung). Die Bahnen seien Kreise. Wie groß ist die Masse m<sub>A</sub> von Stern A in M<sub>☉</sub>? (" + GS.de + ", " + KS.de + ")")),
          steps: X((w) => [
            w("1. adım — B yıldızı için G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub> ve r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>) ⇒ m<sub>A</sub> + m<sub>B</sub> = 4π²·d³/(G·T²) ≈ {Mt:2} M<sub>☉</sub>.",
              "Step 1 — for star B, G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub> and r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>) ⇒ m<sub>A</sub> + m<sub>B</sub> = 4π²·d³/(G·T²) ≈ {Mt:2} M<sub>☉</sub>.",
              "Schritt 1 — für Stern B gilt G·m<sub>A</sub>·m<sub>B</sub>/d² = m<sub>B</sub>·ω²·r<sub>B</sub> und r<sub>B</sub> = d·m<sub>A</sub>/(m<sub>A</sub> + m<sub>B</sub>) ⇒ m<sub>A</sub> + m<sub>B</sub> = 4π²·d³/(G·T²) ≈ {Mt:2} M<sub>☉</sub>."),
            w("2. adım — kütle merkezi koşulu: m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> ⇒ m<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·r<sub>B</sub>/d, r<sub>B</sub> = d − r<sub>A</sub> = {=d-rA:1} AB ⇒ m<sub>A</sub> ≈ {Mt:2} · {=d-rA:1} / {d} ≈ {ans:2} M<sub>☉</sub>.",
              "Step 2 — centre-of-mass condition: m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> ⇒ m<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·r<sub>B</sub>/d, with r<sub>B</sub> = d − r<sub>A</sub> = {=d-rA:1} AU ⇒ m<sub>A</sub> ≈ {Mt:2} · {=d-rA:1} / {d} ≈ {ans:2} M<sub>☉</sub>.",
              "Schritt 2 — Schwerpunktbedingung: m<sub>A</sub>·r<sub>A</sub> = m<sub>B</sub>·r<sub>B</sub> ⇒ m<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·r<sub>B</sub>/d mit r<sub>B</sub> = d − r<sub>A</sub> = {=d-rA:1} AE ⇒ m<sub>A</sub> ≈ {Mt:2} · {=d-rA:1} / {d} ≈ {ans:2} M<sub>☉</sub>."),
          ]),
        },
        { // k3: beyaz cüce çifti (kısa periyot) — kütleler ve uzaklık verili: hafif yıldızın yörünge sürati
          vars: { m1: { values: [0.6, 0.7, 0.8] }, m2: { values: [0.3, 0.4, 0.5] }, dk: { values: [2, 2.5, 3, 4] },
            vr: "sqrt(6.67e-11 * (m1 + m2) * 2e30 / (dk * 1e8)) / 1000", r2: "dk * 100000 * m1 / (m1 + m2)", ans: "vr * m1 / (m1 + m2)",
            d1x: "vr * m2 / (m1 + m2)", d2x: "vr", d3x: "sqrt(6.67e-11 * m1 * 2e30 / (dk * 1e8)) / 1000", d4x: "vr / 2" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "km/s", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w) => w("Bir saat mertebesinde periyotla birbirinin çevresinde dolanan iki beyaz cüceden oluşan bir çift yıldızda kütleler m<sub>1</sub> = {m1} M<sub>☉</sub> ve m<sub>2</sub> = {m2} M<sub>☉</sub>, yıldızlar arası uzaklık d = {dk}·10⁵ km'dir. Yörüngeler, ortak kütle merkezi (KM) çevresinde çember kabul ediliyor (şekil). Hafif yıldızın (m<sub>2</sub>) yörünge sürati v<sub>2</sub> kaç km/s olur? (" + GS.tr + ", M<sub>☉</sub> = 2·10³⁰ kg)",
            "In a binary made of two white dwarfs that orbit each other with a period of the order of an hour, the masses are m<sub>1</sub> = {m1} M<sub>☉</sub> and m<sub>2</sub> = {m2} M<sub>☉</sub>, and the separation of the stars is d = {dk}·10⁵ km. The orbits around the common centre of mass (CM) are taken as circles (figure). What is the orbital speed v<sub>2</sub> of the lighter star (m<sub>2</sub>), in km/s? (" + GS.en + ", M<sub>☉</sub> = 2·10³⁰ kg)",
            "In einem Doppelstern aus zwei Weißen Zwergen, die einander mit einer Periode in der Größenordnung einer Stunde umkreisen, betragen die Massen m<sub>1</sub> = {m1} M<sub>☉</sub> und m<sub>2</sub> = {m2} M<sub>☉</sub>, der Abstand der Sterne d = {dk}·10⁵ km. Die Bahnen um den gemeinsamen Schwerpunkt (SP) seien Kreise (Abbildung). Wie groß ist die Bahngeschwindigkeit v<sub>2</sub> des leichteren Sterns (m<sub>2</sub>) in km/s? (" + GS.de + ", M<sub>☉</sub> = 2·10³⁰ kg)")),
          steps: X((w) => [
            w("1. adım — kütle merkezi: m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub>, r<sub>1</sub> + r<sub>2</sub> = d ⇒ r<sub>2</sub> = d·m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r2:0} km.",
              "Step 1 — centre of mass: m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub>, r<sub>1</sub> + r<sub>2</sub> = d ⇒ r<sub>2</sub> = d·m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r2:0} km.",
              "Schritt 1 — Schwerpunkt: m<sub>1</sub>·r<sub>1</sub> = m<sub>2</sub>·r<sub>2</sub>, r<sub>1</sub> + r<sub>2</sub> = d ⇒ r<sub>2</sub> = d·m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r2:0} km."),
            w("2. adım — hafif yıldız için çekim = merkezcil kuvvet: G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>2</sub>·v<sub>2</sub>²/r<sub>2</sub> ⇒ v<sub>2</sub> = √(G·m<sub>1</sub>·r<sub>2</sub>/d²) = √(G·(m<sub>1</sub> + m<sub>2</sub>)/d) · m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {vr:0} · {m1}/{=m1+m2:1} ≈ {ans:0} km/s.",
              "Step 2 — for the lighter star, gravity = centripetal force: G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>2</sub>·v<sub>2</sub>²/r<sub>2</sub> ⇒ v<sub>2</sub> = √(G·m<sub>1</sub>·r<sub>2</sub>/d²) = √(G·(m<sub>1</sub> + m<sub>2</sub>)/d) · m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {vr:0} · {m1}/{=m1+m2:1} ≈ {ans:0} km/s.",
              "Schritt 2 — für den leichteren Stern gilt Gravitation = Zentripetalkraft: G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>2</sub>·v<sub>2</sub>²/r<sub>2</sub> ⇒ v<sub>2</sub> = √(G·m<sub>1</sub>·r<sub>2</sub>/d²) = √(G·(m<sub>1</sub> + m<sub>2</sub>)/d) · m<sub>1</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {vr:0} · {m1}/{=m1+m2:1} ≈ {ans:0} km/s."),
          ]),
        },
        { // k4: cüce gezegen + büyük uydusu (ölçekli kütleler 10²⁰–10²² kg): kütle merkezi dışarıda olabilir, periyot gün
          vars: { sw: { values: [1, 2, 3, 4] }, mP: "pick(sw, 1.30e22, 1.66e22, 4.01e21, 5.5e20)", mU: "pick(sw, 1.59e21, 8.2e19, 1.8e19, 8.7e19)", dm: "pick(sw, 1.96e7, 3.74e7, 4.99e7, 9.0e6)",
            rP: "dm * mU / (mP + mU) / 1000", ans: "2 * pi * sqrt(dm^3 / (6.67e-11 * (mP + mU))) / 86400",
            d1x: "2 * pi * sqrt(dm^3 / (6.67e-11 * mP)) / 86400", d2x: "sqrt(dm^3 / (6.67e-11 * (mP + mU))) / 86400",
            d3x: "2 * pi * sqrt((dm * mP / (mP + mU))^3 / (6.67e-11 * (mP + mU))) / 86400", d4x: "ans * 2 * pi" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: { tr: "gün", en: "days", de: "Tage" }, decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w, L) => w("Cüce gezegen " + secim(["Plüton", "Eris", "Haumea", "Orcus"], L) + " (m<sub>P</sub> = " + secim(B4.mP, L) + " kg) ile uydusu " + secim(["Kharon", "Dysnomia", "Hiʻiaka", "Vanth"], L) + " (m<sub>U</sub> = " + secim(B4.mU, L) + " kg) arasındaki uzaklık d = " + secim(B4.d, L) + " m'dir. İki cisim, ortak kütle merkezleri (KM) çevresinde çembersel yörüngelerde dolanır (şekil ölçeklidir). Bu ikili sistemin dolanma periyodu kaç gündür? (" + GS.tr + ", 1 gün = 86 400 s)",
            "The distance between the dwarf planet " + secim(["Pluto", "Eris", "Haumea", "Orcus"], L) + " (m<sub>P</sub> = " + secim(B4.mP, L) + " kg) and its moon " + secim(["Charon", "Dysnomia", "Hiʻiaka", "Vanth"], L) + " (m<sub>U</sub> = " + secim(B4.mU, L) + " kg) is d = " + secim(B4.d, L) + " m. The two bodies move on circular orbits around their common centre of mass (CM) (the figure is to scale). What is the orbital period of this pair, in days? (" + GS.en + ", 1 day = 86 400 s)",
            "Der Abstand zwischen dem Zwergplaneten " + secim(["Pluto", "Eris", "Haumea", "Orcus"], L) + " (m<sub>P</sub> = " + secim(B4.mP, L) + " kg) und seinem Mond " + secim(["Charon", "Dysnomia", "Hiʻiaka", "Vanth"], L) + " (m<sub>U</sub> = " + secim(B4.mU, L) + " kg) beträgt d = " + secim(B4.d, L) + " m. Beide Körper bewegen sich auf Kreisbahnen um ihren gemeinsamen Schwerpunkt (SP) (Abbildung maßstäblich). Wie groß ist die Umlaufdauer dieses Paares in Tagen? (" + GS.de + ", 1 Tag = 86 400 s)")),
          steps: X((w) => [
            w("1. adım — kütle merkezi cüce gezegenin merkezinden r<sub>P</sub> = d·m<sub>U</sub>/(m<sub>P</sub> + m<sub>U</sub>) ≈ {rP:0} km uzaktadır; uydu ise r<sub>U</sub> = d − r<sub>P</sub> yarıçaplı çemberde döner.",
              "Step 1 — the centre of mass lies r<sub>P</sub> = d·m<sub>U</sub>/(m<sub>P</sub> + m<sub>U</sub>) ≈ {rP:0} km from the centre of the dwarf planet; the moon moves on a circle of radius r<sub>U</sub> = d − r<sub>P</sub>.",
              "Schritt 1 — der Schwerpunkt liegt r<sub>P</sub> = d·m<sub>U</sub>/(m<sub>P</sub> + m<sub>U</sub>) ≈ {rP:0} km vom Mittelpunkt des Zwergplaneten entfernt; der Mond läuft auf einem Kreis mit dem Radius r<sub>U</sub> = d − r<sub>P</sub>."),
            w("2. adım — uydu için G·m<sub>P</sub>·m<sub>U</sub>/d² = m<sub>U</sub>·(2π/T)²·r<sub>U</sub> ve r<sub>U</sub> = d·m<sub>P</sub>/(m<sub>P</sub> + m<sub>U</sub>) ⇒ T = 2π·√(d³/(G·(m<sub>P</sub> + m<sub>U</sub>))) ≈ {=ans*86400:0} s ≈ {ans:2} gün.",
              "Step 2 — for the moon, G·m<sub>P</sub>·m<sub>U</sub>/d² = m<sub>U</sub>·(2π/T)²·r<sub>U</sub> with r<sub>U</sub> = d·m<sub>P</sub>/(m<sub>P</sub> + m<sub>U</sub>) ⇒ T = 2π·√(d³/(G·(m<sub>P</sub> + m<sub>U</sub>))) ≈ {=ans*86400:0} s ≈ {ans:2} days.",
              "Schritt 2 — für den Mond gilt G·m<sub>P</sub>·m<sub>U</sub>/d² = m<sub>U</sub>·(2π/T)²·r<sub>U</sub> mit r<sub>U</sub> = d·m<sub>P</sub>/(m<sub>P</sub> + m<sub>U</sub>) ⇒ T = 2π·√(d³/(G·(m<sub>P</sub> + m<sub>U</sub>))) ≈ {=ans*86400:0} s ≈ {ans:2} Tage."),
          ]),
        },
        { // k5: birleşmeden önceki çift karadelik — kütleler ve periyot verili: d, sonra ağır karadeliğin sürati
          vars: { m1: { values: [30, 35, 40] }, m2: { values: [20, 25, 30] }, Ts: { values: [0.1, 0.15, 0.2] },
            dk: "(6.67e-11 * (m1 + m2) * 2e30 * Ts^2 / (4 * pi^2))^(1 / 3) / 1000", r1: "dk * m2 / (m1 + m2)", ans: "2 * pi * r1 / Ts",
            d1x: "2 * pi * dk * m1 / ((m1 + m2) * Ts)", d2x: "2 * pi * dk / Ts", d3x: "r1 / Ts",
            d4x: "2 * pi * (6.67e-11 * m1 * 2e30 * Ts^2 / (4 * pi^2))^(1 / 3) / 1000 * m2 / ((m1 + m2) * Ts)" },
          where: ["m1 > m2", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "km/s", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("Kütle çekim dalgası gözlemevlerinin izlediği bir çift karadelikte kütleler m<sub>1</sub> = {m1} M<sub>☉</sub> ve m<sub>2</sub> = {m2} M<sub>☉</sub>'dir. Birleşmeden kısa süre önce karadelikler, ortak kütle merkezi (KM) çevresinde T = {Ts} s periyotla çembersel yörüngelerde dolanmaktadır (şekil). Newton'un kütle çekim yasası yaklaşık olarak geçerli kabul edilirse ağır karadeliğin (m<sub>1</sub>) yörünge sürati v<sub>1</sub> kaç km/s olur? (" + GS.tr + ", M<sub>☉</sub> = 2·10³⁰ kg)",
            "In a binary black hole followed by gravitational-wave observatories, the masses are m<sub>1</sub> = {m1} M<sub>☉</sub> and m<sub>2</sub> = {m2} M<sub>☉</sub>. Shortly before merging, the black holes move on circular orbits around their common centre of mass (CM) with a period of T = {Ts} s (figure). Taking Newton's law of gravitation as approximately valid, what is the orbital speed v<sub>1</sub> of the heavier black hole (m<sub>1</sub>), in km/s? (" + GS.en + ", M<sub>☉</sub> = 2·10³⁰ kg)",
            "In einem von Gravitationswellen-Observatorien beobachteten Doppel-Schwarzen-Loch betragen die Massen m<sub>1</sub> = {m1} M<sub>☉</sub> und m<sub>2</sub> = {m2} M<sub>☉</sub>. Kurz vor der Verschmelzung bewegen sich die Schwarzen Löcher mit der Periode T = {Ts} s auf Kreisbahnen um ihren gemeinsamen Schwerpunkt (SP) (Abbildung). Das Newtonsche Gravitationsgesetz gelte näherungsweise. Wie groß ist die Bahngeschwindigkeit v<sub>1</sub> des schwereren Schwarzen Lochs (m<sub>1</sub>) in km/s? (" + GS.de + ", M<sub>☉</sub> = 2·10³⁰ kg)")),
          steps: X((w) => [
            w("1. adım — G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>1</sub>·ω²·r<sub>1</sub> ve r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ⇒ d³ = G·(m<sub>1</sub> + m<sub>2</sub>)·T²/(4π²) ⇒ d ≈ {dk:0} km.",
              "Step 1 — G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>1</sub>·ω²·r<sub>1</sub> with r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ⇒ d³ = G·(m<sub>1</sub> + m<sub>2</sub>)·T²/(4π²) ⇒ d ≈ {dk:0} km.",
              "Schritt 1 — G·m<sub>1</sub>·m<sub>2</sub>/d² = m<sub>1</sub>·ω²·r<sub>1</sub> mit r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ⇒ d³ = G·(m<sub>1</sub> + m<sub>2</sub>)·T²/(4π²) ⇒ d ≈ {dk:0} km."),
            w("2. adım — r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r1:0} km ⇒ v<sub>1</sub> = 2π·r<sub>1</sub>/T ≈ {ans:0} km/s (ışık hızının yaklaşık %{=ans/3000:0} kadarı).",
              "Step 2 — r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r1:0} km ⇒ v<sub>1</sub> = 2π·r<sub>1</sub>/T ≈ {ans:0} km/s (about {=ans/3000:0}% of the speed of light).",
              "Schritt 2 — r<sub>1</sub> = d·m<sub>2</sub>/(m<sub>1</sub> + m<sub>2</sub>) ≈ {r1:0} km ⇒ v<sub>1</sub> = 2π·r<sub>1</sub>/T ≈ {ans:0} km/s (etwa {=ans/3000:0} % der Lichtgeschwindigkeit)."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-kutlecekim-uydu-gezegen-yogunluk-zor: uydu yörüngesinden M = 4π²r³/(G·T²), sonra yoğunluk ya da yüzey g ----------
  {
    const B1 = { r: ["4,22·10⁸", "6,71·10⁸", "1,07·10⁹"], ad: [["Io", "Io", "Io"], ["Europa", "Europa", "Europa"], ["Ganymede", "Ganymede", "Ganymed"]] };
    const B2 = { r: ["9,38·10⁶", "2,35·10⁷", "3,69·10⁶"], ad: [["Phobos", "Phobos", "Phobos"], ["Deimos", "Deimos", "Deimos"], ["MRO", "MRO", "MRO"]] };
    const B3 = { r: ["1,222·10⁹", "5,27·10⁸", "2,38·10⁸"], ad: [["Titan", "Titan", "Titan"], ["Rhea", "Rhea", "Rhea"], ["Enceladus", "Enceladus", "Enceladus"]] };
    const B4 = { r: ["3,84·10⁸", "2,66·10⁷", "6,91·10⁶"], T: [["27,3 gün", "27.3 days", "27,3 Tage"], ["11,97 saat", "11.97 hours", "11,97 Stunden"], ["95,4 dakika", "95.4 minutes", "95,4 Minuten"]],
      ad: [["Ay", "Moon", "Mond"], ["GPS", "GPS", "GPS"], ["Hubble", "Hubble", "Hubble"]] };
    const adi = (f, b, i) => FC(f, ...b.ad[i]);
    const olceksiz = (f) => FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)");
    const figs = {
      1: (v, f) => { // Jüpiter (kuşaklı) ve Galileo uydusu: ölçeksiz kırık uzaklık, uydunun yörünge yayı
        const i = v.sw - 1, s = f.svg(340, 196), cx = 70, cy = 96, R = 52, xU = 300;
        let kusak = ""; [-30, -13, 6, 24].forEach((dy) => { const h = Math.sqrt(R * R - dy * dy) - 2; kusak += f.line(cx - h, cy + dy, cx + h, cy + dy, "thin"); });
        s.add(yay(f, cx, cy, xU - cx, -17, 17), f.circle(cx, cy, R, "obj"), kusak, f.line(cx, cy, cx - 37, cy + 37, "thin"), f.text(cx - 26, cy + 18, "R", { halo: true, cls: "mut" }),
          kirik(f, cx + R + 2, xU - 7, cy), f.text((cx + R + xU) / 2 - 26, cy - 10, "r", { halo: true, cls: "mut" }), f.text((cx + R + xU) / 2, cy + 20, olceksiz(f), { cls: "mut", size: 10 }),
          f.circle(xU, cy, 5, "obj"), f.text(xU - 10, cy - 12, adi(f, B1, i), { a: "end", halo: true, size: 12 }),
          f.text(cx, cy + R + 18, FC(f, "Jüpiter", "Jupiter", "Jupiter"), { halo: true, cls: "b", size: 12 }), f.text(150, 30, "ρ = ?", { halo: true, cls: "b" }));
        return s;
      },
      2: (v, f) => { // Mars üstten: ölçeksiz dairesel yörünge, uydu (ya da sonda) ve yarıçaplar
        const i = v.sw - 1, s = f.svg(340, 206), cx = 110, cy = 102, R = 30, ro = 80, a = (35 * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), sx = cx + ro * ux, sy = cy + ro * uy;
        s.add(f.yorunge(cx, cy, ro), f.circle(cx, cy, R, "obj"), f.path(`M ${cx - 14} ${cy - 18} Q ${cx - 4} ${cy - 10} ${cx + 8} ${cy - 20}`, "thin"), f.path(`M ${cx - 6} ${cy + 12} Q ${cx + 6} ${cy + 6} ${cx + 16} ${cy + 16}`, "thin"),
          f.line(cx, cy, sx - 8 * ux, sy - 8 * uy, "thin"), f.text(cx + ro * 0.62 * ux - 10 * uy, cy + ro * 0.62 * uy - 10 * ux + 4, "r", { halo: true, cls: "mut" }),
          f.line(cx, cy, cx - R * 0.71, cy + R * 0.71, "thin"), f.text(cx - 9, cy + 6, "R", { halo: true, cls: "mut", size: 11 }),
          v.sw === 3 ? f.uydu(sx, sy, "", { ac: -55 }) : f.path(`M ${sx - 7} ${sy} Q ${sx - 6} ${sy - 5} ${sx} ${sy - 4} Q ${sx + 7} ${sy - 4} ${sx + 6} ${sy + 1} Q ${sx + 4} ${sy + 5} ${sx - 1} ${sy + 4} Q ${sx - 7} ${sy + 4} ${sx - 7} ${sy} Z`, "obj"),
          f.arrow(sx + 12 * uy, sy - 12 * ux, sx + 36 * uy, sy - 36 * ux, "acc", 7),
          f.text(cx, cy + ro + 16, "Mars", { halo: true, cls: "b", size: 12 }));
        lejant(f, s, 214, 28, [adi(f, B2, i), "T = " + f.n(v.Th) + " " + FC(f, "saat", "h", "h"), "g = ?", olceksiz(f)], 20);
        return s;
      },
      3: (v, f) => { // Satürn (halkalı) ve uydusu: ölçeksiz kırık uzaklık; ekvator yarıçapı
        const i = v.sw - 1, s = f.svg(340, 190), cx = 82, cy = 95, R = 36, xU = 305;
        s.add(yay(f, cx, cy, xU - cx, -17, 17), f.circle(cx, cy, R, "obj"),
          f.path(`M ${cx - 68} ${cy} A 68 16 0 0 0 ${cx + 68} ${cy}`, "ln"), f.path(`M ${cx - 68} ${cy} A 68 16 0 0 1 ${cx - R + 1} ${cy - 6}`, "ln"), f.path(`M ${cx + R - 1} ${cy - 6} A 68 16 0 0 1 ${cx + 68} ${cy}`, "ln"),
          f.line(cx, cy, cx, cy - R, "thin"), f.text(cx + 9, cy - 16, "R", { halo: true, cls: "mut", size: 11 }),
          kirik(f, cx + 72, xU - 7, cy), f.text((cx + 72 + xU) / 2 - 26, cy - 10, "r", { halo: true, cls: "mut" }), f.text((cx + 72 + xU) / 2, cy + 20, olceksiz(f), { cls: "mut", size: 10 }),
          f.circle(xU, cy, 5, "obj"), f.text(xU - 10, cy - 12, adi(f, B3, i), { a: "end", halo: true, size: 12 }),
          f.text(cx, cy + R + 22, FC(f, "Satürn", "Saturn", "Saturn"), { halo: true, cls: "b", size: 12 }), f.text(180, 30, "g = ?", { halo: true, cls: "b" }));
        return s;
      },
      4: (v, f) => { // Dünya ve yörüngedeki cisim (Ay ya da yapay uydu): ölçü çizgisi üstte, ölçeksiz
        const i = v.sw - 1, s = f.svg(340, 196), cx = 70, cy = 112, R = 48, xU = 300;
        s.add(yay(f, cx, cy, xU - cx, -15, 15), f.circle(cx, cy, R, "obj"),
          f.path(`M ${cx - 30} ${cy - 22} Q ${cx - 14} ${cy - 34} ${cx + 2} ${cy - 24} Q ${cx + 10} ${cy - 10} ${cx - 6} ${cy - 2} Q ${cx - 26} ${cy} ${cx - 30} ${cy - 22}`, "thin"),
          f.path(`M ${cx + 14} ${cy + 8} Q ${cx + 30} ${cy + 4} ${cx + 32} ${cy + 20} Q ${cx + 20} ${cy + 34} ${cx + 10} ${cy + 24} Z`, "thin"),
          f.line(cx, cy, cx - 34, cy + 34, "thin"), f.text(cx - 24, cy + 16, "R", { halo: true, cls: "mut", size: 11 }),
          f.line(cx, cy - R - 4, cx, 34, "dash"), f.line(xU, cy - 10, xU, 34, "dash"), f.dimH(cx, xU, 40, "r", false, true),
          v.sw === 1 ? f.circle(xU, cy, 7, "obj") : f.uydu(xU, cy, "", {}), f.text(xU - 14, cy + 22, adi(f, B4, i), { a: "end", halo: true, size: 12 }),
          f.text(185, cy + 30, olceksiz(f), { cls: "mut", size: 10 }), f.text(cx, cy + R + 18, FC(f, "Dünya", "Earth", "Erde"), { halo: true, cls: "b", size: 12 }),
          f.text(10, 20, "ρ = ?", { a: "start", halo: true, cls: "b" }));
        return s;
      },
      5: (v, f) => { // ötegezegen ve keşif sondası: ölçekli yörünge, yükseklik h; solda yıldızın kenarı
        const s = f.svg(340, 210), cx = 180, cy = 108, q = (v.R + v.hk) / v.R, Rp = Math.min(40, 92 / q), ro = Rp * q, a = (40 * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), b = (15 * Math.PI) / 180, ex = Math.cos(b), ey = -Math.sin(b);
        let isin = ""; for (let k = -2; k <= 2; k++) { const t = (k * 22 * Math.PI) / 180; isin += f.line(26 * Math.cos(t) + 4, cy + 80 * Math.sin(t), 26 * Math.cos(t) + 14, cy + 80 * Math.sin(t), "thin"); }
        s.add(f.path(`M 2 ${cy - 90} Q 46 ${cy} 2 ${cy + 90}`, "obj"), isin, f.yorunge(cx, cy, ro), f.circle(cx, cy, Rp, "obj"),
          f.line(cx, cy, cx - Rp * 0.71, cy + Rp * 0.71, "thin"), f.text(cx - Rp * 0.36 - 9, cy + Rp * 0.36 - 3, "R", { halo: true, cls: "mut", size: 11 }),
          f.line(cx + Rp * ex, cy + Rp * ey, cx + ro * ex, cy + ro * ey, "thin"), f.line(cx + Rp * ex - 4 * ey, cy + Rp * ey + 4 * ex, cx + Rp * ex + 4 * ey, cy + Rp * ey - 4 * ex, "thin"),
          f.line(cx + ro * ex - 4 * ey, cy + ro * ey + 4 * ex, cx + ro * ex + 4 * ey, cy + ro * ey - 4 * ex, "thin"), f.text(cx + (ro + 12) * ex + 2, cy + (ro + 12) * ey + 5, "h", { a: "start", halo: true, cls: "mut" }),
          f.uydu(cx + ro * ux, cy + ro * uy, "", { ac: 50 }), f.text(cx, cy + ro + 18, FC(f, "ötegezegen", "exoplanet", "Exoplanet"), { halo: true, cls: "b", size: 12 }));
        lejant(f, s, 262, 28, ["T = " + f.n(v.Th) + " " + FC(f, "saat", "h", "h"), "ρ = ?"], 20);
        return s;
      },
    };
    QB.add({
      id: "fiz12-kutlecekim-uydu-gezegen-yogunluk-zor", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
      aile: "kutlecekim-yogunluk",
      celdiriciIsaret: true,
      unit: "kg/m³", decimals: 0,
      scenarios: [
        { // k1: Jüpiter + Galileo uydusu → kütle → ortalama yoğunluk (kg/m³)
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 4.22e8, 6.71e8, 1.07e9)", Td: "pick(sw, 1.77, 3.55, 7.15)",
            Mj: "4 * pi^2 * r^3 / (6.67e-11 * (Td * 86400)^2)", ans: "Mj / (4 / 3 * pi * 6.99e7^3)",
            d1x: "ans / (4 * pi^2)", d2x: "ans / (2 * pi)", d3x: "ans * 4 / 3", d4x: "Mj / 6.99e7^3" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "kg/m³", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[1],
          text: X((w, L) => w("Galileo'nun 1610'da keşfettiği Jüpiter uydularından " + secim(["Io", "Europa", "Ganymede"], L) + ", Jüpiter'in merkezinden r = " + secim(B1.r, L) + " m uzaklıkta, T = {Td} gün periyotla çembersel yörüngede dolanır (şekil). Jüpiter'in yarıçapı R = 6,99·10⁷ m'dir. Jüpiter küre biçimli kabul edilirse ortalama yoğunluğu kaç kg/m³ olur? (" + GS.tr + ", 1 gün = 86 400 s)",
            "Of the moons of Jupiter discovered by Galileo in 1610, " + secim(["Io", "Europa", "Ganymede"], L) + " moves on a circular orbit at r = " + secim(B1.r, L) + " m from Jupiter's centre with a period of T = {Td} days (figure). Jupiter's radius is R = 6.99·10⁷ m. Treating Jupiter as a sphere, what is its mean density, in kg/m³? (" + GS.en + ", 1 day = 86 400 s)",
            "Von den 1610 von Galilei entdeckten Jupitermonden umläuft " + secim(["Io", "Europa", "Ganymed"], L) + " den Jupiter auf einer Kreisbahn im Abstand r = " + secim(B1.r, L) + " m von dessen Mittelpunkt mit der Periode T = {Td} Tage (Abbildung). Der Jupiterradius beträgt R = 6,99·10⁷ m. Jupiter sei kugelförmig. Wie groß ist seine mittlere Dichte in kg/m³? (" + GS.de + ", 1 Tag = 86 400 s)")),
          steps: X((w) => [
            w("1. adım — uydu için çekim kuvveti merkezcil kuvvettir: G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mj/1e27:2}·10²⁷ kg.",
              "Step 1 — for the moon, gravity provides the centripetal force: G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mj/1e27:2}·10²⁷ kg.",
              "Schritt 1 — für den Mond liefert die Gravitation die Zentripetalkraft: G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mj/1e27:2}·10²⁷ kg."),
            w("2. adım — hacim V = (4/3)·π·R³ ≈ {=4/3*pi*6.99e7^3/1e24:2}·10²⁴ m³ ⇒ ρ = M/V ≈ {ans:0} kg/m³ (suyunkinden biraz fazla: gaz devi).",
              "Step 2 — volume V = (4/3)·π·R³ ≈ {=4/3*pi*6.99e7^3/1e24:2}·10²⁴ m³ ⇒ ρ = M/V ≈ {ans:0} kg/m³ (a little more than water: a gas giant).",
              "Schritt 2 — Volumen V = (4/3)·π·R³ ≈ {=4/3*pi*6.99e7^3/1e24:2}·10²⁴ m³ ⇒ ρ = M/V ≈ {ans:0} kg/m³ (etwas mehr als Wasser: ein Gasriese)."),
          ]),
        },
        { // k2: Mars + uydu ya da yörünge sondası → kütle → yüzeydeki çekim ivmesi
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 9.38e6, 2.35e7, 3.69e6)", Th: "pick(sw, 7.65, 30.3, 1.89)",
            Mm: "4 * pi^2 * r^3 / (6.67e-11 * (Th * 3600)^2)", ans: "6.67e-11 * Mm / 3.39e6^2",
            d1x: "ans * 3.39e6 / r", d2x: "ans * (3.39e6 / r)^2", d3x: "6.67e-11 * Mm / (r - 3.39e6)^2", d4x: "ans / (2 * pi)" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[2],
          text: X((w, L) => w(secim(["Mars'ın uydusu Phobos", "Mars'ın uydusu Deimos", "Mars Reconnaissance Orbiter (MRO) sondası"], L) + ", Mars'ın merkezinden r = " + secim(B2.r, L) + " m uzaklıkta, T = {Th} saat periyotla çembersel yörüngede dolanır (şekil). Mars'ın yarıçapı R = 3,39·10⁶ m'dir. Mars küre biçimli kabul edilirse yüzeyindeki çekim ivmesi kaç m/s² olur? (" + GS.tr + ", 1 saat = 3600 s)",
            secim(["Mars's moon Phobos", "Mars's moon Deimos", "The Mars Reconnaissance Orbiter (MRO) probe"], L) + " moves on a circular orbit at r = " + secim(B2.r, L) + " m from the centre of Mars with a period of T = {Th} hours (figure). The radius of Mars is R = 3.39·10⁶ m. Treating Mars as a sphere, what is the gravitational acceleration at its surface, in m/s²? (" + GS.en + ", 1 hour = 3600 s)",
            secim(["Der Marsmond Phobos", "Der Marsmond Deimos", "Die Sonde Mars Reconnaissance Orbiter (MRO)"], L) + " umläuft den Mars auf einer Kreisbahn im Abstand r = " + secim(B2.r, L) + " m von dessen Mittelpunkt mit der Periode T = {Th} Stunden (Abbildung). Der Marsradius beträgt R = 3,39·10⁶ m. Mars sei kugelförmig. Wie groß ist die Fallbeschleunigung an seiner Oberfläche in m/s²? (" + GS.de + ", 1 Stunde = 3600 s)")),
          steps: X((w) => [
            w("1. adım — yörüngedeki cisim için G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mm/1e23:2}·10²³ kg.",
              "Step 1 — for the orbiting body, G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mm/1e23:2}·10²³ kg.",
              "Schritt 1 — für den umlaufenden Körper gilt G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mm/1e23:2}·10²³ kg."),
            w("2. adım — yüzeyde ağırlık = çekim kuvveti: m·g = G·M·m/R² ⇒ g = G·M/R² ≈ {ans:2} m/s² (yörüngedeki r değil, gezegenin yarıçapı R kullanılır).",
              "Step 2 — at the surface, weight = gravitational force: m·g = G·M·m/R² ⇒ g = G·M/R² ≈ {ans:2} m/s² (use the planet's radius R, not the orbital radius r).",
              "Schritt 2 — an der Oberfläche gilt Gewichtskraft = Gravitationskraft: m·g = G·M·m/R² ⇒ g = G·M/R² ≈ {ans:2} m/s² (der Planetenradius R, nicht der Bahnradius r)."),
          ]),
        },
        { // k3: Satürn + uydusu → kütle → ekvatordaki çekim ivmesi
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 1.222e9, 5.27e8, 2.38e8)", Td: "pick(sw, 15.95, 4.518, 1.370)",
            Ms: "4 * pi^2 * r^3 / (6.67e-11 * (Td * 86400)^2)", ans: "6.67e-11 * Ms / 6.03e7^2",
            d1x: "ans * 6.03e7 / r", d2x: "ans / (4 * pi^2)", d3x: "ans / (2 * pi)", d4x: "ans * (6.03e7 / r)^2" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[3],
          text: X((w, L) => w("Cassini sondasının yakından incelediği Satürn uydularından " + secim(["Titan", "Rhea", "Enceladus"], L) + ", Satürn'ün merkezinden r = " + secim(B3.r, L) + " m uzaklıkta, T = {Td} gün periyotla çembersel yörüngede dolanır (şekil). Satürn'ün ekvator yarıçapı R = 6,03·10⁷ m'dir. Satürn'ün dönmesinin etkisi önemsenmezse ekvatorundaki çekim ivmesi kaç m/s² olur? (" + GS.tr + ", 1 gün = 86 400 s)",
            "Of the moons of Saturn studied closely by the Cassini probe, " + secim(["Titan", "Rhea", "Enceladus"], L) + " moves on a circular orbit at r = " + secim(B3.r, L) + " m from Saturn's centre with a period of T = {Td} days (figure). Saturn's equatorial radius is R = 6.03·10⁷ m. Ignoring the effect of Saturn's rotation, what is the gravitational acceleration at its equator, in m/s²? (" + GS.en + ", 1 day = 86 400 s)",
            "Von den durch die Sonde Cassini genau untersuchten Saturnmonden umläuft " + secim(["Titan", "Rhea", "Enceladus"], L) + " den Saturn auf einer Kreisbahn im Abstand r = " + secim(B3.r, L) + " m von dessen Mittelpunkt mit der Periode T = {Td} Tage (Abbildung). Der Äquatorradius des Saturn beträgt R = 6,03·10⁷ m. Die Wirkung der Saturnrotation wird vernachlässigt. Wie groß ist die Fallbeschleunigung am Äquator in m/s²? (" + GS.de + ", 1 Tag = 86 400 s)")),
          steps: X((w) => [
            w("1. adım — uydu için G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Ms/1e26:2}·10²⁶ kg.",
              "Step 1 — for the moon, G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Ms/1e26:2}·10²⁶ kg.",
              "Schritt 1 — für den Mond gilt G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Ms/1e26:2}·10²⁶ kg."),
            w("2. adım — ekvatorda m·g = G·M·m/R² ⇒ g = G·M/R² = 6,67·10⁻¹¹ · {=Ms/1e26:2}·10²⁶ / (6,03·10⁷)² ≈ {ans:2} m/s².",
              "Step 2 — at the equator, m·g = G·M·m/R² ⇒ g = G·M/R² = 6.67·10⁻¹¹ · {=Ms/1e26:2}·10²⁶ / (6.03·10⁷)² ≈ {ans:2} m/s².",
              "Schritt 2 — am Äquator gilt m·g = G·M·m/R² ⇒ g = G·M/R² = 6,67·10⁻¹¹ · {=Ms/1e26:2}·10²⁶ / (6,03·10⁷)² ≈ {ans:2} m/s²."),
          ]),
        },
        { // k4: Dünya + Ay ya da yapay uydu → kütle → Dünya'nın ortalama yoğunluğu (g/cm³)
          vars: { sw: { values: [1, 2, 3] }, r: "pick(sw, 3.84e8, 2.66e7, 6.91e6)", Ts: "pick(sw, 27.3 * 86400, 11.97 * 3600, 95.4 * 60)",
            Me: "4 * pi^2 * r^3 / (6.67e-11 * Ts^2)", ans: "Me / (4 / 3 * pi * 6.37e6^3) / 1000",
            d1x: "ans / (4 * pi^2)", d2x: "ans * 4 / 3", d3x: "ans / 3", d4x: "ans / (2 * pi)" },
          where: [...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 2), yd("ans", 2)],
          answer: "ans", unit: "g/cm³", decimals: 2,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[4],
          text: X((w, L) => w(secim(["Ay", "Bir GPS uydusu", "Hubble Uzay Teleskobu"], L) + ", Dünya'nın merkezinden r = " + secim(B4.r, L) + " m uzaklıkta, T = " + secim(B4.T.map((x) => x[0]), L) + " periyotla çembersel yörüngede dolanır (şekil). Dünya'nın yarıçapı R = 6,37·10⁶ m'dir. Yörüngedeki cismin kütlesi Dünya'nınkinin yanında önemsiz sayılırsa Dünya'nın ortalama yoğunluğu kaç g/cm³ olur? (" + GS.tr + ")",
            secim(["The Moon", "A GPS satellite", "The Hubble Space Telescope"], L) + " moves on a circular orbit at r = " + secim(B4.r, L) + " m from the Earth's centre with a period of T = " + secim(B4.T.map((x) => x[1]), L) + " (figure). The Earth's radius is R = 6.37·10⁶ m. Neglecting the mass of the orbiting body compared with the Earth's, what is the Earth's mean density, in g/cm³? (" + GS.en + ")",
            secim(["Der Mond", "Ein GPS-Satellit", "Das Hubble-Weltraumteleskop"], L) + " umläuft die Erde auf einer Kreisbahn im Abstand r = " + secim(B4.r, L) + " m von deren Mittelpunkt mit der Periode T = " + secim(B4.T.map((x) => x[2]), L) + " (Abbildung). Der Erdradius beträgt R = 6,37·10⁶ m. Die Masse des umlaufenden Körpers sei gegenüber der Erdmasse vernachlässigbar. Wie groß ist die mittlere Dichte der Erde in g/cm³? (" + GS.de + ")")),
          steps: X((w) => [
            w("1. adım — T = {Ts:0} s; yörüngedeki cisim için G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Me/1e24:2}·10²⁴ kg.",
              "Step 1 — T = {Ts:0} s; for the orbiting body, G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Me/1e24:2}·10²⁴ kg.",
              "Schritt 1 — T = {Ts:0} s; für den umlaufenden Körper gilt G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Me/1e24:2}·10²⁴ kg."),
            w("2. adım — V = (4/3)·π·R³ ≈ {=4/3*pi*6.37e6^3/1e21:3}·10²¹ m³ ⇒ ρ = M/V ≈ {=ans*1000:0} kg/m³ = {ans:2} g/cm³ (kayaçlardan yoğun: Dünya'nın çekirdeği metaldir).",
              "Step 2 — V = (4/3)·π·R³ ≈ {=4/3*pi*6.37e6^3/1e21:3}·10²¹ m³ ⇒ ρ = M/V ≈ {=ans*1000:0} kg/m³ = {ans:2} g/cm³ (denser than surface rocks: the Earth has a metal core).",
              "Schritt 2 — V = (4/3)·π·R³ ≈ {=4/3*pi*6.37e6^3/1e21:3}·10²¹ m³ ⇒ ρ = M/V ≈ {=ans*1000:0} kg/m³ = {ans:2} g/cm³ (dichter als Oberflächengestein: die Erde hat einen Metallkern)."),
          ]),
        },
        { // k5: ötegezegen + keşif sondası (yükseklik verili) → kütle → ortalama yoğunluk
          vars: { R: { values: [5000, 6000, 8000] }, hk: { values: [1000, 1500, 2000, 3000] }, Th: { values: [1.5, 2, 2.5, 3, 4] },
            Mx: "4 * pi^2 * ((R + hk) * 1000)^3 / (6.67e-11 * (Th * 3600)^2)", ans: "Mx / (4 / 3 * pi * (R * 1000)^3)",
            d1x: "ans * (R / (R + hk))^3", d2x: "ans * 4 / 3", d3x: "ans / (4 * pi^2)", d4x: "ans * (hk / (R + hk))^3" },
          where: ["ans > 1500", "ans < 9000", ...ayri(["ans", "d1x", "d2x", "d3x", "d4x"], 0), yd("ans", 0)],
          answer: "ans", unit: "kg/m³", decimals: 0,
          distractors: ["d1x", "d2x", "d3x", "d4x"],
          figure: figs[5],
          text: X((w) => w("Yarıçapı R = {R} km olan bir ötegezegene gönderilen keşif sondası, gezegenin yüzeyinden h = {hk} km yükseklikte, T = {Th} saat periyotla çembersel yörüngeye oturuyor (şekil). Gezegen küre biçimli kabul edilirse ortalama yoğunluğu kaç kg/m³ olur? (" + GS.tr + ", 1 saat = 3600 s)",
            "A space probe sent to an exoplanet of radius R = {R} km settles into a circular orbit at a height of h = {hk} km above the planet's surface with a period of T = {Th} hours (figure). Treating the planet as a sphere, what is its mean density, in kg/m³? (" + GS.en + ", 1 hour = 3600 s)",
            "Eine zu einem Exoplaneten mit dem Radius R = {R} km geschickte Raumsonde schwenkt in eine Kreisbahn in der Höhe h = {hk} km über der Planetenoberfläche mit der Periode T = {Th} Stunden ein (Abbildung). Der Planet sei kugelförmig. Wie groß ist seine mittlere Dichte in kg/m³? (" + GS.de + ", 1 Stunde = 3600 s)")),
          steps: X((w) => [
            w("1. adım — yörünge yarıçapı gezegenin merkezinden ölçülür: r = R + h = {=R+hk} km. Sonda için G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mx/1e24:2}·10²⁴ kg.",
              "Step 1 — the orbital radius is measured from the planet's centre: r = R + h = {=R+hk} km. For the probe, G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mx/1e24:2}·10²⁴ kg.",
              "Schritt 1 — der Bahnradius wird vom Planetenmittelpunkt aus gemessen: r = R + h = {=R+hk} km. Für die Sonde gilt G·M·m/r² = m·4π²·r/T² ⇒ M = 4π²·r³/(G·T²) ≈ {=Mx/1e24:2}·10²⁴ kg."),
            w("2. adım — ρ = M/((4/3)·π·R³) ≈ {=Mx/1e24:2}·10²⁴ / {=4/3*pi*(R*1000)^3/1e20:2}·10²⁰ ≈ {ans:0} kg/m³.",
              "Step 2 — ρ = M/((4/3)·π·R³) ≈ {=Mx/1e24:2}·10²⁴ / {=4/3*pi*(R*1000)^3/1e20:2}·10²⁰ ≈ {ans:0} kg/m³.",
              "Schritt 2 — ρ = M/((4/3)·π·R³) ≈ {=Mx/1e24:2}·10²⁴ / {=4/3*pi*(R*1000)^3/1e20:2}·10²⁰ ≈ {ans:0} kg/m³."),
          ]),
        },
      ],
    });
  }
})();
