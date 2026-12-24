// FİZİK · Düzgün çembersel hareket — kalıp çeşitlendirme 2 (Maarif 2026, 11. sınıf, FİZ.11.1.9–11.1.10):
//   aynı ipe sıralı bağlı iki cisimde iç ipin gerilmesi (çok adımlı, zor), masa deliğinden geçen ipe asılı
//   cisimle dengelenen çembersel hareket (şekilli), Dünya'nın dönmesinde ekvator ve enlemdeki noktalar (yargı),
//   pist yarıçapı ve periyot değişince açısal hız / sürat / ivme (artar–azalır), dönen uzay istasyonunda yapay
//   ağırlık (yazılı, zor).
// grade: 12 → eski programdaki sınıf (repodaki diğer cembersel şablonlarıyla aynı); Maarif sınıfı _mufredat.js'te 11.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).  g = 10 m/s², π = 3.
// Çeldiriciler d1…d5 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Yargı sorusunda hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "cembersel", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // Masa–delik düzeneği şekli: masadaki cisim (on) ve asılı cisim (hang) kurguya göre değişir.
  const masaFig = (o) => (v, f) => {
    const s = f.svg(340, 220), hx = 170, hy = 70, ex = hx + 85;
    const on = o.on === "puck" ? f.nesne("puck", ex - 12, hy - 11, 24, 14, "") + f.text(ex + 14, hy - 14, o.onEt || "m", { a: "start", halo: true })
      : o.on === "stone" ? f.nesne("stone", ex - 13, hy - 11, 26, 16, "") + f.text(ex + 16, hy - 14, o.onEt || "m", { a: "start", halo: true })
      : f.circle(ex, hy, 7) + f.text(ex + 11, hy - 12, o.onEt || "m", { a: "start", halo: true });
    const hang = o.hang === "weight" ? f.line(hx, 88, hx, 150) + f.nesne("weight", hx - 14, 150, 28, 40, "M")
      : o.hang === "bucket" ? f.line(hx, 88, hx, 150) + f.nesne("bucket", hx - 16, 150, 32, 38, "M")
      : o.hang === "basket" ? f.line(hx, 88, hx, 148) + f.nesne("basket", hx - 17, 148, 34, 38, "M")
      : f.line(hx, 88, hx, 160) + f.rect(hx - 16, 160, 32, 28) + f.text(hx, 174, "M");
    s.add(f.poly([[40, 88], [290, 88], [320, 52], [70, 52]]),
      f.line(48, 88, 48, 205), f.line(282, 88, 282, 205), f.line(312, 58, 312, 170, "thin"),
      f.path(`M${hx - 85},${hy} A85,12 0 1 0 ${hx + 85},${hy} A85,12 0 1 0 ${hx - 85},${hy}`, "dash"),
      f.line(hx, hy, ex, hy), f.circle(hx, hy, 2.5, "dot"), on, f.text(hx + 48, hy + 14, "r = " + f.$("r") + " m", { cls: "mut", halo: true }),
      f.arrow(hx - 10, hy + 12, hx + 18, hy + 12, "acc", 8), hang);
    return s;
  };

  // ---------- 1) Aynı ipe sıralı bağlı iki cisim: iç ipin gerilmesi (çok adımlı, zor) ----------
  // Aynı ω. Dış cisim L: F_KL = m_L·ω²·r_L. İç cisim K: F_OK − F_KL = m_K·ω²·r_K → F_OK = ω²·(m_K·r_K + m_L·r_L).
  add({
    id: "fiz11-cembersel-iki-cisim-ic-ip", level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m1: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] },
      m2: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] },
      r1: { values: [0.2, 0.3, 0.4, 0.5] },
      dr: { values: [0.1, 0.2, 0.3, 0.4, 0.5] },
      r2: "r1 + dr",
      Tp: { values: [0.5, 0.6, 1, 1.2, 1.5, 2, 3] },
      w: "6 / Tp",
      F: "w * w * (m1 * r1 + m2 * r2)",
      d1: "w * w * m2 * r2",             // dış ipin gerilmesi (iç cismin payı unutuldu)
      d2: "w * w * (m1 + m2) * r2",      // iki cismi de dış yarıçapta sanmak
      d3: "w * (m1 * r1 + m2 * r2)",     // ω'nın karesini almamak
      d4: "w * w * m1 * r1",             // yalnız iç cismin merkezcil kuvveti
      d5: "w * w * (m1 + m2) * r1",      // iki cismi de iç yarıçapta sanmak
    },
    where: [isInt("F", 1), "F <= 200", "F >= 1", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Sürtünmesiz yatay bir masanın üzerindeki O çivisine hafif ve esnemeyen bir ip bağlanmıştır. İpin O'dan {r1} m uzaktaki noktasına {m1} kg kütleli K cismi, O'dan {r2} m uzaktaki ucuna {m2} kg kütleli L cismi bağlıdır. Cisimler ve ip, şekildeki gibi O çevresinde aynı doğru üzerinde kalarak yatay düzlemde düzgün çembersel hareket yapıyor ve bir turu {Tp} s'de tamamlıyor. Buna göre ipin O ile K arasındaki parçasındaki gerilme kuvveti kaç N'dir? (π = 3)",
      "A light, inextensible string is tied to a peg O on a frictionless horizontal table. Object K of mass {m1} kg is fixed to the string {r1} m from O, and object L of mass {m2} kg to its end, {r2} m from O. The objects and the string turn uniformly about O in the horizontal plane, staying on one straight line as shown, and complete one revolution in {Tp} s. What is the tension, in N, in the part of the string between O and K? (π = 3)",
      "An einem Stift O auf einem reibungsfreien waagerechten Tisch ist ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist der Körper K der Masse {m1} kg am Faden befestigt, am Fadenende im Abstand {r2} m von O der Körper L der Masse {m2} kg. Körper und Faden drehen sich wie abgebildet auf einer Geraden bleibend gleichförmig um O in der waagerechten Ebene und brauchen für einen Umlauf {Tp} s. Wie groß ist die Fadenkraft in N im Fadenstück zwischen O und K? (π = 3)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 230);
      const cx = 170, cy = 115, sc = 100 / v.r2;
      const x1 = cx + v.r1 * sc, x2 = cx + v.r2 * sc;
      s.add(
        f.circle(cx, cy, v.r1 * sc, "ghost"), f.circle(cx, cy, v.r2 * sc, "ghost"),
        f.line(cx, cy, x2, cy),
        f.dot(cx, cy, 3.5), f.text(cx - 10, cy + 14, "O", { cls: "b" }),
        f.circle(x1, cy, 6), f.text(x1 - 4, cy + 18, "K", { cls: "b", halo: true }),
        f.circle(x2, cy, 7), f.text(x2 + 8, cy + 16, "L", { cls: "b", a: "start", halo: true }),
        f.arrow(x2, cy - 9, x2, cy - 38, "acc", 8),
        f.text(cx, 222, f.t({ tr: "(üstten görünüş)", en: "(top view)", de: "(Draufsicht)" }), { cls: "mut" }),
      );
      return s;
    },
    // Kurgular: aynı ip üzerinde iki cisim, aynı ω; her kurguda nesneler, düzenek ve sorulan büyüklük farklıdır.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(340, 230);
        const cx = 170, cy = 115, sc = 100 / v.r2;
        const x1 = cx + v.r1 * sc, x2 = cx + v.r2 * sc;
        s.add(
          f.circle(cx, cy, v.r1 * sc, "ghost"), f.circle(cx, cy, v.r2 * sc, "ghost"),
          f.line(cx, cy, x2, cy),
          f.dot(cx, cy, 3.5), f.text(cx - 10, cy + 14, "O", { cls: "b" }),
          f.circle(x1, cy, 6), f.text(x1 - 4, cy + 18, "K", { cls: "b" }),
          f.circle(x2, cy, 7), f.text(x2 + 8, cy + 16, "L", { cls: "b", a: "start" }),
          f.arrow(x2, cy - 9, x2, cy - 38, "acc", 8),
          f.text(cx, 222, f.t({ tr: "(üstten görünüş)", en: "(top view)", de: "(Draufsicht)" }), { cls: "mut" }),
        );
        return s;
      },
    },
    scenarios: (() => {
      // Üstten görünüş: O çivisi, K (iç) ve L (dış) cisimleri; hız okları yarıçapla orantılı uzunlukta.
      const icFig = (kind, lab, labEn, labDe) => (v, f) => {
        const s = f.svg(340, 230), cx = 170, cy = 115, sc = 100 / v.r2, x1 = cx + v.r1 * sc, x2 = cx + v.r2 * sc;
        const body = (x, rr, nm) => {
          const sh = kind === "disc" ? f.circle(x, cy, rr) + f.circle(x, cy, rr - 3.5, "thin")
            : kind === "sled" ? f.rect(x - rr, cy - rr * 0.6, rr * 2, rr * 1.2, "obj", 2) + f.line(x - rr + 3, cy + rr * 0.6 + 2, x + rr - 3, cy + rr * 0.6 + 2)
            : kind === "car" ? f.rect(x - rr, cy - rr * 0.6, rr * 2, rr * 1.2, "obj", 3) + f.rect(x - rr * 0.5, cy - rr * 0.35, rr, rr * 0.7, "thin")
            : kind === "stone" ? f.circle(x, cy, rr) + f.rect(x - rr * 0.55, cy - 2, rr * 1.1, 4, "obj", 2)
            : f.circle(x, cy, rr);
          return sh + f.text(x, cy + rr + 14, nm, { cls: "b", halo: true });
        };
        s.add(f.circle(cx, cy, v.r1 * sc, "ghost"), f.circle(cx, cy, v.r2 * sc, "ghost"), f.line(cx, cy, x2, cy),
          f.dot(cx, cy, 3.5), f.text(cx - 11, cy + 15, "O", { cls: "b", halo: true }),
          body(x1, 7, "K"), body(x2, 8, "L"),
          f.arrow(x1, cy - 10, x1, cy - 10 - Math.max(16, 34 * v.r1 / v.r2), "acc", 8), f.arrow(x2, cy - 11, x2, cy - 45, "acc", 8),
          f.text(x2 + 8, cy - 32, "v", { a: "start", halo: true }),
          f.text(cx, 222, f.t({ tr: "(üstten görünüş", en: "(top view", de: "(Draufsicht" }) + f.et(lab, labEn, labDe) + ")", { cls: "mut" }));
        return s;
      };
      const D = (ex, k) => ex.flatMap((a, i) => ex.slice(i + 1).map((b) => `round(${k} * (${a})) != round(${k} * (${b}))`));
      const I = (e, k) => `abs((${e}) * ${k} - round((${e}) * ${k})) < 0.000001`;
      return [
        {}, // 1: masada iki bilye, O–K ipinin gerilmesi
        { // 2: hava hokeyi masasında iki disk, dış ipin (K–L) gerilmesi
          figure: icFig("disc", ": hava hokeyi masası", ": air hockey table", ": Airhockeytisch"),
          vars: { m1: { values: [0.1, 0.2, 0.25, 0.4, 0.5] }, m2: { values: [0.1, 0.2, 0.25, 0.4, 0.5] }, r1: { values: [0.2, 0.3, 0.4, 0.5] }, dr: { values: [0.1, 0.2, 0.3, 0.4] }, r2: "r1 + dr", Tp: { values: [0.5, 0.6, 1, 1.2, 1.5, 2, 3] }, w: "6 / Tp", F2: "w * w * m2 * r2", d1: "w * w * m1 * r1", d2: "w * w * (m1 * r1 + m2 * r2)", d3: "w * m2 * r2", d4: "w * w * m2 * r1", d5: "w * w * (m1 + m2) * r2" },
          where: [I("F2", 10), "F2 >= 0.5", "F2 <= 100", ...D(["F2", "d1", "d2", "d3", "d4"], 10)],
          answer: "F2", unit: "N", decimals: 1, distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T("Sürtünmesiz bir hava hokeyi masasında O çivisine hafif, esnemeyen bir ip bağlıdır. İpin O'dan {r1} m uzaktaki noktasına {m1} kg kütleli K diski, ucuna (O'dan {r2} m uzakta) {m2} kg kütleli L diski bağlıdır. Diskler ve ip O çevresinde aynı doğru üzerinde kalarak düzgün çembersel hareket yapıyor ve bir turu {Tp} s'de tamamlıyor. Buna göre K ile L arasındaki ipin gerilme kuvveti kaç N'dir? (π = 3)",
            "On a frictionless air-hockey table a light, inextensible string is tied to a peg O. Puck K of mass {m1} kg is fixed to the string {r1} m from O, and puck L of mass {m2} kg to its end ({r2} m from O). The pucks and the string turn uniformly about O, staying on one line, and complete one turn in {Tp} s. What is the tension, in N, in the string between K and L? (π = 3)",
            "Auf einem reibungsfreien Lufthockeytisch ist an einem Stift O ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist der Puck K der Masse {m1} kg am Faden befestigt, am Fadenende ({r2} m von O) der Puck L der Masse {m2} kg. Pucks und Faden drehen sich gleichförmig auf einer Geraden um O und brauchen für einen Umlauf {Tp} s. Wie groß ist die Fadenkraft in N zwischen K und L? (π = 3)"),
          steps: { tr: ["Açısal hız: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s; iki disk aynı doğru üzerinde olduğundan ω aynıdır.", "K–L ipi yalnız dış cisim L'ye etki eder ve onun merkezcil kuvvetini sağlar: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub>.", "F<sub>KL</sub> = {m2} · {w}² · {r2} = {F2:1} N. (K diskinin kütlesi bu ipin gerilmesini etkilemez.)"],
            en: ["Angular speed: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s; both pucks stay on one line, so ω is the same.", "String K–L acts only on the outer object L and provides its centripetal force: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub>.", "F<sub>KL</sub> = {m2} · {w}² · {r2} = {F2:1} N. (The mass of puck K does not affect this tension.)"],
            de: ["Winkelgeschwindigkeit: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s; beide Pucks bleiben auf einer Geraden, ω ist also gleich.", "Der Faden K–L wirkt nur auf den äußeren Körper L und liefert dessen Zentripetalkraft: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub>.", "F<sub>KL</sub> = {m2} · {w}² · {r2} = {F2:1} N. (Die Masse von Puck K beeinflusst diese Fadenkraft nicht.)"] },
        },
        { // 3: buzda iki kızak; O–K ipinin gerilmesi verilir, periyot sorulur
          figure: icFig("sled", ": buz pisti", ": ice rink", ": Eisbahn"),
          vars: { m1: { values: [2, 3, 4, 5, 6] }, m2: { values: [2, 3, 4, 5, 6] }, r1: { values: [1, 1.5, 2, 2.5, 3] }, dr: { values: [0.5, 1, 1.5, 2] }, r2: "r1 + dr", w: { values: [1, 1.5, 2, 3] }, F: "w * w * (m1 * r1 + m2 * r2)", Tp: "6 / w", d1: "6 / sqrt(F / (m2 * r2))", d2: "6 / sqrt(F / ((m1 + m2) * r2))", d3: "6 / (F / (m1 * r1 + m2 * r2))", d4: "3 / w", d5: "6 / sqrt(F / (m1 * r1))" },
          where: [I("F", 1), I("Tp", 100), "F <= 900", ...D(["Tp", "d1", "d2", "d3", "d4"], 100)],
          answer: "Tp", unit: "s", decimals: 2, distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T("Sürtünmesiz bir buz pistinde O direğine bağlı hafif, esnemeyen bir ipin O'dan {r1} m uzaktaki noktasına {m1} kg kütleli K kızağı, ucuna (O'dan {r2} m uzakta) {m2} kg kütleli L kızağı bağlanmıştır. Kızaklar ve ip O çevresinde aynı doğru üzerinde kalarak düzgün çembersel hareket yapıyor; O ile K arasındaki ipin gerilmesi {F} N ölçülüyor. Buna göre kızakların dönme periyodu kaç s'dir? (π = 3)",
            "On a frictionless ice rink a light, inextensible string is tied to a post O. Sled K of mass {m1} kg is fixed to the string {r1} m from O, and sled L of mass {m2} kg to its end ({r2} m from O). The sleds and the string turn uniformly about O, staying on one line; the tension in the string between O and K is measured as {F} N. What is the period of the rotation, in s? (π = 3)",
            "Auf einer reibungsfreien Eisbahn ist an einem Pfosten O ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist der Schlitten K der Masse {m1} kg am Faden befestigt, am Fadenende ({r2} m von O) der Schlitten L der Masse {m2} kg. Schlitten und Faden drehen sich gleichförmig auf einer Geraden um O; die Fadenkraft zwischen O und K wird mit {F} N gemessen. Wie groß ist die Umlaufdauer in s? (π = 3)"),
          steps: { tr: ["Aynı doğru üzerinde olduklarından ω aynıdır. L için: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub>; K için: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>ω²r<sub>K</sub>.", "İkisini toplayınca F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "ω² = {F} / {=m1*r1+m2*r2} = {=w*w} → ω = {w} rad/s.", "T = 2π / ω = 6 / {w} = {Tp:2} s."],
            en: ["Both stay on one line, so ω is the same. For L: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub>; for K: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>ω²r<sub>K</sub>.", "Adding them gives F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "ω² = {F} / {=m1*r1+m2*r2} = {=w*w} → ω = {w} rad/s.", "T = 2π / ω = 6 / {w} = {Tp:2} s."],
            de: ["Beide bleiben auf einer Geraden, ω ist gleich. Für L: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub>; für K: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>ω²r<sub>K</sub>.", "Addiert ergibt sich F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "ω² = {F} / {=m1*r1+m2*r2} = {=w*w} → ω = {w} rad/s.", "T = 2π / ω = 6 / {w} = {Tp:2} s."] },
        },
        { // 4: oyuncak arabalar; iç ip / dış ip gerilme oranı (ω verilmez)
          figure: icFig("car", ": oyuncak yarış pisti", ": toy race track", ": Spielzeugrennbahn"),
          vars: { m1: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] }, m2: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 1] }, r1: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, dr: { values: [0.1, 0.2, 0.3, 0.4] }, r2: "r1 + dr", q: "(m1 * r1 + m2 * r2) / (m2 * r2)", d1: "m1 * r1 / (m2 * r2)", d2: "(m1 + m2) / m2", d3: "(m1 * r1 + m2 * r2) / (m1 * r1)", d4: "r2 / r1", d5: "m1 / m2" },
          where: [I("q", 100), "q >= 1.2", "q <= 6", ...D(["q", "d1", "d2", "d3", "d4"], 100)],
          answer: "q", unit: "", decimals: 2, distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T("Yatay ve sürtünmesiz bir oyuncak pistte O direğine bağlı hafif, esnemeyen bir ipin O'dan {r1} m uzaktaki noktasına {m1} kg kütleli K arabası, ucuna (O'dan {r2} m uzakta) {m2} kg kütleli L arabası bağlıdır. Arabalar ve ip O çevresinde aynı doğru üzerinde kalarak düzgün çembersel hareket yapıyor. Buna göre O–K ipinin gerilmesinin K–L ipinin gerilmesine oranı kaçtır?",
            "On a horizontal, frictionless toy track a light, inextensible string is tied to a post O. Car K of mass {m1} kg is fixed to the string {r1} m from O, and car L of mass {m2} kg to its end ({r2} m from O). The cars and the string turn uniformly about O, staying on one line. What is the ratio of the tension in string O–K to the tension in string K–L?",
            "Auf einer waagerechten, reibungsfreien Spielzeugbahn ist an einem Pfosten O ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist das Auto K der Masse {m1} kg am Faden befestigt, am Fadenende ({r2} m von O) das Auto L der Masse {m2} kg. Autos und Faden drehen sich gleichförmig auf einer Geraden um O. Wie groß ist das Verhältnis der Fadenkraft in O–K zur Fadenkraft in K–L?"),
          steps: { tr: ["ω iki araba için aynıdır; verilmediği için oranda sadeleşir. L: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub> = ω² · {=m2*r2}.", "O–K ipi her iki arabayı da döndürür: F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "Oran: F<sub>OK</sub> / F<sub>KL</sub> = {=m1*r1+m2*r2} / {=m2*r2} = {q:2}."],
            en: ["ω is the same for both cars and cancels in the ratio. L: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub> = ω² · {=m2*r2}.", "String O–K turns both cars: F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "Ratio: F<sub>OK</sub> / F<sub>KL</sub> = {=m1*r1+m2*r2} / {=m2*r2} = {q:2}."],
            de: ["ω ist für beide Autos gleich und kürzt sich im Verhältnis. L: F<sub>KL</sub> = m<sub>L</sub>ω²r<sub>L</sub> = ω² · {=m2*r2}.", "Der Faden O–K dreht beide Autos: F<sub>OK</sub> = ω²·(m<sub>K</sub>r<sub>K</sub> + m<sub>L</sub>r<sub>L</sub>) = ω² · {=m1*r1+m2*r2}.", "Verhältnis: F<sub>OK</sub> / F<sub>KL</sub> = {=m1*r1+m2*r2} / {=m2*r2} = {q:2}."] },
        },
        { // 5: curling taşları; iki ipin gerilmesi verilir, iç taşın kütlesi sorulur
          figure: icFig("stone", ": buz yüzeyi", ": ice surface", ": Eisfläche"),
          vars: { m1: { values: [1, 2, 3, 4, 5] }, m2: { values: [1, 2, 3, 4, 5] }, r1: { values: [0.5, 1, 1.5, 2] }, dr: { values: [0.5, 1, 1.5, 2] }, r2: "r1 + dr", w: { values: [1, 2, 3, 4] }, F: "w * w * (m1 * r1 + m2 * r2)", G2: "w * w * m2 * r2", d1: "(F + G2) / (w * w * r1)", d2: "F / (w * w * r1)", d3: "(F - G2) / (w * r1)", d4: "(F - G2) / (w * w * r2)", d5: "(F - G2) * r1 / (w * w)" },
          where: [I("F", 1), I("G2", 1), "F <= 500", ...D(["m1", "d1", "d2", "d3", "d4"], 100)],
          answer: "m1", unit: "kg", decimals: 0, distractors: ["d1", "d2", "d3", "d4", "d5"],
          text: T("Sürtünmesiz buz yüzeyindeki O çivisine hafif, esnemeyen bir ip bağlıdır. İpin O'dan {r1} m uzaktaki noktasına K taşı, ucuna (O'dan {r2} m uzakta) {m2} kg kütleli L taşı bağlıdır. Taşlar ve ip O çevresinde aynı doğru üzerinde kalarak açısal hızı {w} rad/s olan düzgün çembersel hareket yapıyor. İpin O ile K arasındaki parçasında {F} N, K ile L arasındaki parçasında {G2} N gerilme ölçülüyor. Buna göre K taşının kütlesi kaç kg'dır?",
            "A light, inextensible string is tied to a peg O on frictionless ice. Stone K is fixed to the string {r1} m from O, and stone L of mass {m2} kg to its end ({r2} m from O). The stones and the string turn uniformly about O at an angular speed of {w} rad/s, staying on one line. The tension is measured as {F} N in the part between O and K and {G2} N in the part between K and L. What is the mass of stone K, in kg?",
            "An einem Stift O auf reibungsfreiem Eis ist ein leichter, undehnbarer Faden befestigt. Im Abstand {r1} m von O ist der Stein K am Faden befestigt, am Fadenende ({r2} m von O) der Stein L der Masse {m2} kg. Die Steine und der Faden drehen sich gleichförmig mit der Winkelgeschwindigkeit {w} rad/s auf einer Geraden um O. Im Fadenstück zwischen O und K wird eine Fadenkraft von {F} N gemessen, zwischen K und L von {G2} N. Welche Masse hat der Stein K, in kg?"),
          steps: { tr: ["K taşında O–K ipi içeri, K–L ipi dışarı çeker; farkları merkezcil kuvvettir: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub>.", "Fark: {F} − {G2} = {=F-G2} N.", "m<sub>K</sub> = {=F-G2} / (ω²·r<sub>K</sub>) = {=F-G2} / ({w}² · {r1}) = {m1} kg.", "(L taşı için kontrol: m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {G2} N olur.)"],
            en: ["On stone K string O–K pulls inwards and string K–L outwards; their difference is the centripetal force: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub>.", "Difference: {F} − {G2} = {=F-G2} N.", "m<sub>K</sub> = {=F-G2} / (ω²·r<sub>K</sub>) = {=F-G2} / ({w}² · {r1}) = {m1} kg.", "(Check with stone L: m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {G2} N.)"],
            de: ["Am Stein K zieht der Faden O–K nach innen und der Faden K–L nach außen; die Differenz ist die Zentripetalkraft: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub>.", "Differenz: {F} − {G2} = {=F-G2} N.", "m<sub>K</sub> = {=F-G2} / (ω²·r<sub>K</sub>) = {=F-G2} / ({w}² · {r1}) = {m1} kg.", "(Kontrolle mit Stein L: m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {G2} N.)"] },
        },
      ];
    })(),
  });

  // ---------- 2) Masa deliğinden geçen ip: asılı cisim dengede (şekilli) ----------
  // Asılı M dengede → ip gerilmesi = M·g; bu kuvvet masadaki m için merkezcil kuvvettir: M·g = m·v²/r → v = √(M·g·r / m).
  add({
    id: "fiz11-cembersel-masa-delik-asili-cisim", level: 2,
    vars: {
      m: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1] },
      M: { values: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 1.6, 2] },
      r: { values: [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 1.6, 2] },
      v: "sqrt(M * 10 * r / m)",
      d1: "sqrt(10 * r)",                     // kütleleri yok saymak (v² = g·r)
      d2: "sqrt(m * 10 * r / M)",             // kütleleri ters yazmak
      d3: "M * 10 * r / m",                   // karekök almamak
      d4: "sqrt((M + m) * 10 * r / m)",       // masadaki cismin ağırlığını da merkezcil kuvvete katmak
      d5: "sqrt(M * 10 * r / (M + m))",       // iki cismin birlikte ivmelendiğini sanmak
    },
    where: [isInt("v", 1), "v <= 12", "m != M", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
    answer: "v", decimals: 1, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Sürtünmesiz yatay bir masanın ortasındaki küçük bir delikten hafif bir ip geçirilmiştir. İpin masanın üstündeki ucuna {m} kg kütleli küçük bir cisim, alttaki ucuna {M} kg kütleli bir cisim bağlıdır. Masadaki cisim, deliğin çevresinde {r} m yarıçaplı bir çember üzerinde düzgün çembersel hareket yaparken asılı cisim şekildeki gibi hareketsiz kalıyor. Buna göre masadaki cismin çizgisel sürati kaç m/s'dir? (g = 10 m/s²; delikteki sürtünme önemsizdir.)",
      "A light string passes through a small hole in the middle of a frictionless horizontal table. A small object of mass {m} kg is tied to the end on the table and an object of mass {M} kg to the hanging end. The object on the table moves uniformly on a circle of radius {r} m around the hole while the hanging object stays at rest, as shown. What is the linear speed of the object on the table, in m/s? (g = 10 m/s²; friction at the hole is negligible.)",
      "Durch ein kleines Loch in der Mitte eines reibungsfreien waagerechten Tisches ist ein leichter Faden geführt. Am Fadenende auf dem Tisch hängt ein kleiner Körper der Masse {m} kg, am unteren Ende ein Körper der Masse {M} kg. Der Körper auf dem Tisch bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während der hängende Körper wie abgebildet in Ruhe bleibt. Wie groß ist die Bahngeschwindigkeit des Körpers auf dem Tisch in m/s? (g = 10 m/s²; Reibung am Loch vernachlässigbar.)",
    ),
    figure: masaFig({ on: "ball", hang: "box" }),
    // Kurgular: masadaki cismin merkezcil kuvveti, asılı cismin ağırlığına (ip gerilmesine) eşittir; cisimler ve sorulan büyüklük değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(340, 220);
        const hx = 170, hy = 70;
        s.add(
          f.poly([[40, 88], [290, 88], [320, 52], [70, 52]]),
          f.line(48, 88, 48, 205), f.line(282, 88, 282, 205), f.line(312, 58, 312, 170, "thin"),
          f.path(`M${hx - 85},${hy} A85,12 0 1 0 ${hx + 85},${hy} A85,12 0 1 0 ${hx - 85},${hy}`, "dash"),
          f.line(hx, hy, hx + 85, hy),
          f.circle(hx, hy, 2.5, "dot"),
          f.circle(hx + 85, hy, 7),
          f.text(hx + 96, hy - 12, "m", { a: "start" }),
          f.text(hx + 42, hy - 9, "r", { cls: "mut" }),
          f.arrow(hx - 10, hy + 12, hx + 18, hy + 12, "acc", 8),
          f.line(hx, 88, hx, 160),
          f.rect(hx - 16, 160, 32, 28),
          f.text(hx, 174, "M"),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: top, sürat sorulur
      { // 2: hokey diski, asılı cismin kütlesi sorulur
        figure: masaFig({ on: "puck", hang: "weight", onEt: "m" }),
        vars: { m: { values: [0.2, 0.4, 0.5, 0.8, 1] }, r: { values: [0.5, 1, 1.5, 2] }, v: { values: [2, 3, 4, 5] }, M: "m * v * v / (10 * r)" },
        where: ["abs(M * 100 - round(M * 100)) < 0.000001", "M >= 0.05"],
        answer: "M", unit: "kg", decimals: 2,
        distractors: ["m * v * v / r", "m * v / (10 * r)", "m * v * v * r / 10", "m * v * v / (20 * r)"],
        text: T("Sürtünmesiz bir hava hokeyi masasının ortasındaki delikten geçirilmiş hafif bir ipin masadaki ucuna {m} kg kütleli bir disk, alttaki ucuna bir ağırlık bağlanmıştır. Disk, deliğin çevresinde {r} m yarıçaplı çember üzerinde {v} m/s süratle düzgün dönerken ağırlık şekildeki gibi hareketsiz kalıyor. Ağırlığın kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A light string passes through a hole in the middle of a frictionless air-hockey table; a puck of mass {m} kg is tied to its end on the table and a weight to the hanging end. The puck moves uniformly at {v} m/s on a circle of radius {r} m around the hole while the weight hangs at rest, as shown. What is the mass of the weight, in kg? (g = 10 m/s²)",
          "Ein leichter Faden führt durch ein Loch in der Mitte eines reibungsfreien Lufthockeytisches; auf dem Tisch hängt am Fadenende ein Puck der Masse {m} kg, am unteren Ende ein Gewicht. Der Puck bewegt sich mit {v} m/s gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während das Gewicht wie abgebildet ruht. Wie groß ist die Masse des Gewichts in kg? (g = 10 m/s²)"),
        steps: { tr: ["Asılı ağırlık dengededir: ip gerilmesi T = M·g.", "Disk için T merkezcil kuvvettir: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."],
          en: ["The hanging weight is in equilibrium: tension T = M·g.", "For the puck T is the centripetal force: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."],
          de: ["Das hängende Gewicht ist im Gleichgewicht: Fadenkraft T = M·g.", "Für den Puck ist T die Zentripetalkraft: T = m·v²/r.", "M·g = m·v²/r → M = {m} · {v}² / (10 · {r}) = {M:2} kg."] } },
      { // 3: kova (asılı), periyot sorulur
        figure: masaFig({ on: "ball", hang: "bucket" }),
        vars: { m: { values: [0.1, 0.2, 0.5] }, M: { values: [0.2, 0.5, 1, 2] }, r: { values: [0.2, 0.4, 0.5, 0.8, 1] }, w: "sqrt(M * 10 / (m * r))", Tp: "6 / w" },
        where: ["abs(w * 10 - round(w * 10)) < 0.000001", "abs(Tp * 100 - round(Tp * 100)) < 0.000001"],
        answer: "Tp", unit: "s", decimals: 2,
        distractors: ["6 * w", "w", "3 / w", "6 / (w * w)"],
        text: T("Sürtünmesiz yatay bir masadaki delikten geçen hafif bir ipin masadaki ucunda {m} kg'lık küçük bir bilye, alttaki ucunda içinde toplam {M} kg kütle bulunan bir kova asılıdır. Bilye deliğin çevresinde {r} m yarıçaplı çemberde düzgün dönerken kova şekildeki gibi hareketsiz kalıyor. Bilyenin periyodu kaç s'dir? (π = 3, g = 10 m/s²)",
          "A light string passes through a hole in a frictionless horizontal table, with a small marble of mass {m} kg on its table end and a bucket (total mass {M} kg) hanging from its lower end. The marble moves uniformly on a circle of radius {r} m around the hole while the bucket hangs at rest, as shown. What is the marble's period, in s? (π = 3, g = 10 m/s²)",
          "Ein leichter Faden führt durch ein Loch in einem reibungsfreien waagerechten Tisch; am Tischende hängt eine kleine Kugel der Masse {m} kg, am unteren Ende ein Eimer (Gesamtmasse {M} kg). Die Kugel bewegt sich gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch, während der Eimer wie abgebildet ruht. Wie groß ist die Umlaufdauer der Kugel in s? (π = 3, g = 10 m/s²)"),
        steps: { tr: ["Kova dengede: T = M·g = {=M*10} N. Bilye için merkezcil kuvvet T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Periyot: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          en: ["The bucket is in equilibrium: T = M·g = {=M*10} N. For the marble the centripetal force is T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Period: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          de: ["Der Eimer ist im Gleichgewicht: T = M·g = {=M*10} N. Für die Kugel ist die Zentripetalkraft T = m·ω²·r.", "ω² = T / (m·r) = {=M*10} / ({m} · {r}) = {=M*10/(m*r)} → ω = {w:1} rad/s.", "Umlaufdauer: T<sub>p</sub> = 2π / ω = 6 / {w:1} = {Tp:2} s."] } },
      { // 4: curling taşı, yarıçap sorulur
        figure: masaFig({ on: "stone", hang: "basket" }),
        vars: { m: { values: [0.5, 1, 2, 4] }, M: { values: [0.5, 1, 2, 4, 5] }, v: { values: [2, 3, 4, 5, 6] }, r: "m * v * v / (M * 10)" },
        where: ["abs(r * 100 - round(r * 100)) < 0.000001", "r >= 0.2", "r <= 4"],
        answer: "r", unit: "m", decimals: 2,
        distractors: ["m * v * v / M", "M * 10 / (m * v * v)", "m * v / (M * 10)", "m * v * v / (M * 5)"],
        text: T("Sürtünmesiz buz yüzeyindeki {m} kg kütleli bir taş, buzdaki delikten geçen hafif bir ipin ucuna bağlıdır; ipin alttaki ucunda {M} kg kütleli bir sepet hareketsiz asılıdır. Taş delik çevresinde {v} m/s süratle düzgün çembersel hareket yaptığına göre yörüngenin yarıçapı kaç m'dir? (g = 10 m/s²)",
          "A stone of mass {m} kg on frictionless ice is tied to a light string passing through a hole in the ice; a basket of mass {M} kg hangs at rest from the lower end. If the stone moves uniformly at {v} m/s on a circle around the hole, what is the radius of its path, in m? (g = 10 m/s²)",
          "Ein Stein der Masse {m} kg auf reibungsfreiem Eis ist an einem leichten Faden befestigt, der durch ein Loch im Eis führt; am unteren Ende hängt ein Korb der Masse {M} kg in Ruhe. Der Stein bewegt sich mit {v} m/s gleichförmig auf einem Kreis um das Loch. Wie groß ist der Bahnradius in m? (g = 10 m/s²)"),
        steps: { tr: ["Sepet dengede: T = M·g = {=M*10} N. Taş için T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."],
          en: ["The basket is in equilibrium: T = M·g = {=M*10} N. For the stone T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."],
          de: ["Der Korb ist im Gleichgewicht: T = M·g = {=M*10} N. Für den Stein gilt T = m·v²/r.", "r = m·v² / T = {m} · {v}² / {=M*10}.", "r = {r:2} m."] } },
      { // 5: ip gerilmesi ve çizgisel sürat → masadaki cismin kütlesi
        figure: masaFig({ on: "ball", hang: "weight" }),
        vars: { M: { values: [0.5, 1, 2, 3] }, r: { values: [0.5, 1, 1.5, 2] }, v: { values: [2, 3, 4, 5] }, m: "M * 10 * r / (v * v)" },
        where: ["abs(m * 100 - round(m * 100)) < 0.000001", "m >= 0.1", "m <= 3"],
        answer: "m", unit: "kg", decimals: 2,
        distractors: ["M * r / (v * v)", "M * 10 * r / v", "M * 10 * v * v / r", "M * 5 * r / (v * v)"],
        text: T("Sürtünmesiz yatay bir masanın deliğinden geçirilmiş hafif bir ipin alt ucunda {M} kg kütleli bir ağırlık hareketsiz asılıdır. İpin masadaki ucuna bağlı küçük bir cisim, deliğin çevresinde {r} m yarıçaplı çember üzerinde {v} m/s süratle düzgün dönmektedir. Bu cismin kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A weight of mass {M} kg hangs at rest from the lower end of a light string passing through a hole in a frictionless horizontal table. A small object tied to the table end moves uniformly at {v} m/s on a circle of radius {r} m around the hole. What is the mass of this object, in kg? (g = 10 m/s²)",
          "An einem leichten Faden, der durch ein Loch in einem reibungsfreien waagerechten Tisch führt, hängt unten ein Gewicht der Masse {M} kg in Ruhe. Ein kleiner Körper am Tischende bewegt sich mit {v} m/s gleichförmig auf einem Kreis mit dem Radius {r} m um das Loch. Wie groß ist die Masse dieses Körpers in kg? (g = 10 m/s²)"),
        steps: { tr: ["Ağırlık dengede: T = M·g = {=M*10} N; bu gerilme masadaki cismin merkezcil kuvvetidir: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."],
          en: ["The weight is in equilibrium: T = M·g = {=M*10} N; this tension is the centripetal force of the object on the table: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."],
          de: ["Das Gewicht ist im Gleichgewicht: T = M·g = {=M*10} N; diese Fadenkraft ist die Zentripetalkraft des Körpers auf dem Tisch: T = m·v²/r.", "m = T·r / v² = {=M*10} · {r} / {v}².", "m = {m:2} kg."] } },
    ],
  });

  // ---------- 3) Dünya'nın dönmesi: ekvatordaki ve φ enlemindeki noktalar (yargı) ----------
  // Aynı ω (ve aynı periyot). Dönme eksenine uzaklık: ekvatorda R, φ enleminde R·cosφ →
  //   v_L / v_K = cosφ, a_L / a_K = cosφ; v_K = 2πR / T = 2·3·6400 / 24 = 1600 km/sa.
  // Merkezcil ivme dönme eksenine dik ve eksene doğrudur (Dünya'nın merkezine doğru değil; ekvator hariç).
  // Yargı havuzu: p1 (açısal hız / periyot), q (sürat oranı / ivme oranı / L'nin sürati), p3 (ivmenin yönü / büyüklüğü).
  add({
    id: "fiz11-cembersel-dunya-enlem-yargi", level: 2,
    vars: {
      phi: { values: [37, 53, 60] },
      yar: { values: [0, 1] },                     // 0: kuzey, 1: güney yarım küre
      cphi: "if(phi == 37, 0.8, if(phi == 53, 0.6, 0.5))",
      sphi: "if(phi == 37, 0.6, if(phi == 53, 0.8, 0.87))",
      p1: { values: [0, 1] }, q: { values: [0, 1, 2] }, p3: { values: [0, 1] },
      vc: "1600 * cphi", vs: "1600 * sphi",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    statements: [
      { text: T(
          "K ve L noktalarının {if:p1|bir tam dönüş süreleri (periyotları) {if:s1|eşittir|farklıdır; L'ninki daha büyüktür}|açısal hızları {if:s1|eşittir|farklıdır; K'ninki daha büyüktür}}.",
          "{if:p1|The times for one full turn (periods) of points K and L are {if:s1|equal|different; that of L is longer}|The angular speeds of points K and L are {if:s1|equal|different; that of K is greater}}.",
          "{if:p1|Die Umlaufdauern (Perioden) der Punkte K und L sind {if:s1|gleich|verschieden; die von L ist länger}|Die Winkelgeschwindigkeiten der Punkte K und L sind {if:s1|gleich|verschieden; die von K ist größer}}."),
        truth: "s1" },
      { text: T(
          "{if:q == 2|L noktasının çizgisel sürati yaklaşık {if:s2|{vc}|{vs}} km/sa olur.|L noktasının {if:q|merkezcil ivmesinin büyüklüğü|çizgisel sürati}, K noktasınınkinin {if:s2|{cphi}|{sphi}} katıdır.}",
          "{if:q == 2|The linear speed of point L is about {if:s2|{vc}|{vs}} km/h.|The {if:q|magnitude of the centripetal acceleration|linear speed} of point L is {if:s2|{cphi}|{sphi}} times that of point K.}",
          "{if:q == 2|Die Bahngeschwindigkeit von Punkt L beträgt etwa {if:s2|{vc}|{vs}} km/h.|{if:q|Der Betrag der Zentripetalbeschleunigung|Die Bahngeschwindigkeit} von Punkt L ist das {if:s2|{cphi}|{sphi}}-Fache des Werts von Punkt K.}"),
        truth: "s2" },
      { text: T(
          "L noktasının merkezcil ivmesi {if:p3|K noktasınınkinden {if:s3|büyüktür|küçüktür}|{if:s3|Dünya'nın merkezine doğrudur|dönme eksenine dik ve eksene doğrudur}}.",
          "The centripetal acceleration of point L {if:p3|is {if:s3|greater|smaller} than that of point K|points {if:s3|towards the centre of the Earth|perpendicular to the rotation axis, towards the axis}}.",
          "Die Zentripetalbeschleunigung von Punkt L {if:p3|ist {if:s3|größer|kleiner} als die von Punkt K|zeigt {if:s3|zum Erdmittelpunkt|senkrecht zur Drehachse zur Achse hin}}."),
        truth: "1 - s3" },
    ],
    // yanılgı 1: ekvatordaki nokta daha hızlı "döner" (açısal hız da büyük) ve ivme merkeze doğru / L'de daha büyüktür;
    // yanılgı 2: eksene uzaklıkta sin/cos karıştırılır
    lures: [["1 - s1", "if(s1 == 1 and s2 == 0 and s3 == 0, 1, s2)", "s3"], ["if(s1 == 0 and s2 == 1 and s3 == 1, 1, s1)", "1 - s2", "1 - s3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
    },
    text: T(
      "Dünya kendi ekseni çevresinde sabit açısal hızla dönüyor. K noktası ekvator üzerinde, L noktası ise {phi}° {if:yar|güney|kuzey} enlemindedir. Dünya'yı yarıçapı 6400 km olan tam bir küre kabul ederek ve yalnız Dünya'nın 24 saatte bir tur atan kendi ekseni çevresindeki dönmesini düşünerek, (π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)",
      "The Earth rotates about its axis with constant angular speed. Point K is on the equator and point L is at latitude {phi}° {if:yar|south|north}. Treat the Earth as a perfect sphere of radius 6400 km and consider only its rotation about its own axis, one turn every 24 hours. (π = 3; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8; sin 60° ≈ 0.87; cos 60° = 0.5)",
      "Die Erde dreht sich mit konstanter Winkelgeschwindigkeit um ihre Achse. Punkt K liegt auf dem Äquator, Punkt L auf {phi}° {if:yar|südlicher|nördlicher} Breite. Betrachte die Erde als exakte Kugel mit dem Radius 6400 km und berücksichtige nur ihre Drehung um die eigene Achse, eine Umdrehung in 24 Stunden. (π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)",
    ),
    // Kurgular: dönen gök cisminde noktalar; gök cismi, kişiler/noktalar ve yargıların içeriği kurguya göre değişir (ortak model: ω aynı, r = R·cosφ).
    scenarios: (() => {
      const TR = "(π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)";
      const EN = "(π = 3; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8; sin 60° ≈ 0.87; cos 60° = 0.5)";
      const DE = "(π = 3; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8; sin 60° ≈ 0,87; cos 60° = 0,5)";
      const cs = (p) => `if(${p} == 37, 0.8, if(${p} == 53, 0.6, 0.5))`;
      const sn = (p) => `if(${p} == 37, 0.6, if(${p} == 53, 0.8, 0.87))`;
      const sv = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
      return [
        {}, // 1: Dünya, ekvator ve enlem (ana şablon)
        { // 2: Mars: R = 3600 km, T = 24 saat
          vars: { phi: { values: [37, 53, 60] }, yar: { values: [0, 1] }, cphi: cs("phi"), sphi: sn("phi"), vc: "900 * cphi", vs: "900 * sphi", ...sv },
          statements: [
            { text: T("K ve L noktalarının açısal hızları {if:s1|eşittir|farklıdır; L'ninki daha küçüktür}.", "The angular speeds of points K and L are {if:s1|equal|different; that of L is smaller}.", "Die Winkelgeschwindigkeiten der Punkte K und L sind {if:s1|gleich|verschieden; die von L ist kleiner}."), truth: "s1" },
            { text: T("L noktasının çizgisel sürati yaklaşık {if:s2|{vc}|{vs}} km/sa olur.", "The linear speed of point L is about {if:s2|{vc}|{vs}} km/h.", "Die Bahngeschwindigkeit von Punkt L beträgt etwa {if:s2|{vc}|{vs}} km/h."), truth: "s2" },
            { text: T("K noktasındaki bir cismin merkezcil ivmesi, L noktasındaki aynı cismin merkezcil ivmesinden {if:s3|büyüktür|küçüktür}.", "The centripetal acceleration of an object at point K is {if:s3|greater|smaller} than that of the same object at point L.", "Die Zentripetalbeschleunigung eines Körpers an Punkt K ist {if:s3|größer|kleiner} als die desselben Körpers an Punkt L."), truth: "s3" },
          ],
          text: T("Mars kendi ekseni çevresinde sabit açısal hızla dönüyor. K noktası ekvator üzerinde, L noktası ise {phi}° {if:yar|güney|kuzey} enlemindedir. Mars'ı yarıçapı 3600 km olan tam bir küre ve dönme periyodunu 24 saat kabul ederek, " + TR,
            "Mars rotates about its axis with constant angular speed. Point K is on the equator and point L is at latitude {phi}° {if:yar|south|north}. Treat Mars as a perfect sphere of radius 3600 km with a rotation period of 24 hours. " + EN,
            "Der Mars dreht sich mit konstanter Winkelgeschwindigkeit um seine Achse. Punkt K liegt auf dem Äquator, Punkt L auf {phi}° {if:yar|südlicher|nördlicher} Breite. Betrachte den Mars als exakte Kugel mit dem Radius 3600 km und der Rotationsdauer 24 Stunden. " + DE),
          steps: { tr: ["Mars'ın bütün noktaları bir turu aynı sürede tamamlar; açısal hızları eşittir → I. yargı {if:s1|doğru|yanlış}.", "v<sub>K</sub> = 2πR / T = 2 · 3 · 3600 / 24 = 900 km/sa. L'nin çemberinin yarıçapı R·cos {phi}° = {cphi}·R olduğundan v<sub>L</sub> = 900 · {cphi} = {vc} km/sa (sin ile çarpmak {vs} verir) → II. yargı {if:s2|doğru|yanlış}.", "a = ω²·r ve ω ortak; r<sub>L</sub> = {cphi}·R &lt; R olduğundan a<sub>L</sub> &lt; a<sub>K</sub> → III. yargı {if:s3|doğru|yanlış}."],
            en: ["All points of Mars complete a turn in the same time; their angular speeds are equal → statement I is {if:s1|true|false}.", "v<sub>K</sub> = 2πR / T = 2 · 3 · 3600 / 24 = 900 km/h. The circle of L has radius R·cos {phi}° = {cphi}·R, so v<sub>L</sub> = 900 · {cphi} = {vc} km/h (multiplying by sin would give {vs}) → statement II is {if:s2|true|false}.", "a = ω²·r with common ω; r<sub>L</sub> = {cphi}·R &lt; R, so a<sub>L</sub> &lt; a<sub>K</sub> → statement III is {if:s3|true|false}."],
            de: ["Alle Punkte des Mars brauchen für einen Umlauf gleich lange; ihre Winkelgeschwindigkeiten sind gleich → Aussage I ist {if:s1|richtig|falsch}.", "v<sub>K</sub> = 2πR / T = 2 · 3 · 3600 / 24 = 900 km/h. Der Kreis von L hat den Radius R·cos {phi}° = {cphi}·R, also v<sub>L</sub> = 900 · {cphi} = {vc} km/h (mit sin ergäbe sich {vs}) → Aussage II ist {if:s2|richtig|falsch}.", "a = ω²·r mit gemeinsamem ω; r<sub>L</sub> = {cphi}·R &lt; R, also a<sub>L</sub> &lt; a<sub>K</sub> → Aussage III ist {if:s3|richtig|falsch}."] },
        },
        { // 3: Dünya'da aynı yarım kürede iki enlem noktası (ikisi de ekvatorda değil)
          vars: { pK: { values: [37, 53] }, pL: { values: [53, 60] }, cK: cs("pK"), cL: cs("pL"), sK: sn("pK"), sL: sn("pL"), dK: "6400 * cK", dKw: "6400 * sK", ...sv },
          where: ["pL > pK"],
          statements: [
            { text: T("L noktasının çizgisel sürati K noktasınınkinden {if:s1|küçüktür|büyüktür}.", "The linear speed of point L is {if:s1|smaller|greater} than that of point K.", "Die Bahngeschwindigkeit von Punkt L ist {if:s1|kleiner|größer} als die von Punkt K."), truth: "s1" },
            { text: T("K noktasının dönme eksenine uzaklığı yaklaşık {if:s2|{dK}|{dKw}} km'dir.", "The distance of point K from the rotation axis is about {if:s2|{dK}|{dKw}} km.", "Der Abstand von Punkt K zur Drehachse beträgt etwa {if:s2|{dK}|{dKw}} km."), truth: "s2" },
            { text: T("K ve L noktalarının merkezcil ivmelerinin oranı için a<sub>L</sub> / a<sub>K</sub> = {if:s3|cos {pL}° / cos {pK}°|sin {pL}° / sin {pK}°} yazılabilir.", "For the ratio of the centripetal accelerations of points K and L, a<sub>L</sub> / a<sub>K</sub> = {if:s3|cos {pL}° / cos {pK}°|sin {pL}° / sin {pK}°} holds.", "Für das Verhältnis der Zentripetalbeschleunigungen der Punkte K und L gilt a<sub>L</sub> / a<sub>K</sub> = {if:s3|cos {pL}° / cos {pK}°|sin {pL}° / sin {pK}°}."), truth: "s3" },
          ],
          text: T("Dünya kendi ekseni çevresinde sabit açısal hızla dönüyor. K ve L noktaları aynı meridyen üzerinde, kuzey yarım kürede sırasıyla {pK}° ve {pL}° enlemlerindedir. Dünya'yı yarıçapı 6400 km olan tam bir küre kabul ederek ve yalnız kendi ekseni çevresindeki dönmesini düşünerek, " + TR,
            "The Earth rotates about its axis with constant angular speed. Points K and L lie on the same meridian in the northern hemisphere, at latitudes {pK}° and {pL}° respectively. Treat the Earth as a perfect sphere of radius 6400 km and consider only its rotation about its own axis. " + EN,
            "Die Erde dreht sich mit konstanter Winkelgeschwindigkeit um ihre Achse. Die Punkte K und L liegen auf demselben Meridian der Nordhalbkugel, auf {pK}° bzw. {pL}° nördlicher Breite. Betrachte die Erde als exakte Kugel mit dem Radius 6400 km und berücksichtige nur ihre Drehung um die eigene Achse. " + DE),
          steps: { tr: ["Bir noktanın dönme eksenine uzaklığı r = R·cos φ'dir (sin değil). Enlem büyüdükçe r küçülür; L daha yüksek enlemde olduğundan r<sub>L</sub> &lt; r<sub>K</sub> ve v = ω·r ile v<sub>L</sub> &lt; v<sub>K</sub> → I. yargı {if:s1|doğru|yanlış}.", "r<sub>K</sub> = 6400 · cos {pK}° = 6400 · {cK} = {dK} km (sin ile {dKw} km çıkardı) → II. yargı {if:s2|doğru|yanlış}.", "a = ω²·r olduğundan a<sub>L</sub> / a<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub> = cos {pL}° / cos {pK}° = {cL} / {cK} → III. yargı {if:s3|doğru|yanlış}."],
            en: ["The distance of a point from the rotation axis is r = R·cos φ (not sin). r decreases with latitude; L is at the higher latitude, so r<sub>L</sub> &lt; r<sub>K</sub> and v = ω·r gives v<sub>L</sub> &lt; v<sub>K</sub> → statement I is {if:s1|true|false}.", "r<sub>K</sub> = 6400 · cos {pK}° = 6400 · {cK} = {dK} km (sin would give {dKw} km) → statement II is {if:s2|true|false}.", "Since a = ω²·r, a<sub>L</sub> / a<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub> = cos {pL}° / cos {pK}° = {cL} / {cK} → statement III is {if:s3|true|false}."],
            de: ["Der Abstand eines Punkts von der Drehachse ist r = R·cos φ (nicht sin). r nimmt mit der Breite ab; L liegt höher, also r<sub>L</sub> &lt; r<sub>K</sub> und mit v = ω·r folgt v<sub>L</sub> &lt; v<sub>K</sub> → Aussage I ist {if:s1|richtig|falsch}.", "r<sub>K</sub> = 6400 · cos {pK}° = 6400 · {cK} = {dK} km (mit sin ergäbe sich {dKw} km) → Aussage II ist {if:s2|richtig|falsch}.", "Wegen a = ω²·r gilt a<sub>L</sub> / a<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub> = cos {pL}° / cos {pK}° = {cL} / {cK} → Aussage III ist {if:s3|richtig|falsch}."] },
        },
        { // 4: iki kişi: ekvatordaki ve enlemdeki kişiyi döndüren kuvvet
          vars: { phi: { values: [37, 53, 60] }, yar: { values: [0, 1] }, cphi: cs("phi"), mK: { values: [50, 60, 70, 80, 90] }, mL: { values: [50, 60, 70, 80, 90] }, ...sv },
          statements: [
            { text: T("K'deki kişiyi çembersel hareket ettiren net kuvvet, L'deki kişiyi çembersel hareket ettiren net kuvvetten {if:s1|büyüktür|küçüktür}.", "The net force that keeps the person at K moving in a circle is {if:s1|greater|smaller} than the net force on the person at L.", "Die resultierende Kraft, die die Person bei K auf der Kreisbahn hält, ist {if:s1|größer|kleiner} als die resultierende Kraft auf die Person bei L."), truth: "if(s1, mK > mL * cphi, mK < mL * cphi)" },
            { text: T("Her iki kişinin Dünya'nın dönmesi nedeniyle bir tam tur süresi {if:s2|24|12} saattir.", "Because of the Earth's rotation, each of the two persons needs {if:s2|24|12} hours for one full turn.", "Wegen der Erdrotation braucht jede der beiden Personen {if:s2|24|12} Stunden für einen vollen Umlauf."), truth: "s2" },
            { text: T("L'deki kişinin çizgisel sürati, kişinin kütlesine {if:s3|bağlı değildir ve K'deki kişinin süratinden küçüktür|bağlıdır}.", "The linear speed of the person at L {if:s3|does not depend on the person's mass and is smaller than that of the person at K|depends on the person's mass}.", "Die Bahngeschwindigkeit der Person bei L {if:s3|hängt nicht von ihrer Masse ab und ist kleiner als die der Person bei K|hängt von ihrer Masse ab}."), truth: "s3" },
          ],
          text: T("Dünya kendi ekseni çevresinde sabit açısal hızla dönüyor. Ekvator üzerindeki K noktasında kütlesi {mK} kg, {phi}° {if:yar|güney|kuzey} enlemindeki L noktasında kütlesi {mL} kg olan birer kişi duruyor. Dünya'yı yarıçapı 6400 km olan tam bir küre kabul ederek ve yalnız kendi ekseni çevresindeki dönmesini düşünerek, " + TR,
            "The Earth rotates about its axis with constant angular speed. A person of mass {mK} kg stands at point K on the equator and a person of mass {mL} kg at point L at latitude {phi}° {if:yar|south|north}. Treat the Earth as a perfect sphere of radius 6400 km and consider only its rotation about its own axis. " + EN,
            "Die Erde dreht sich mit konstanter Winkelgeschwindigkeit um ihre Achse. Am Äquatorpunkt K steht eine Person der Masse {mK} kg, am Punkt L auf {phi}° {if:yar|südlicher|nördlicher} Breite eine Person der Masse {mL} kg. Betrachte die Erde als exakte Kugel mit dem Radius 6400 km und berücksichtige nur ihre Drehung um die eigene Achse. " + DE),
          steps: { tr: ["Gereken merkezcil (net) kuvvet F = m·ω²·r. K için r = R, L için r = R·cos {phi}° = {cphi}·R. Oran: F<sub>K</sub> / F<sub>L</sub> = {mK} / ({mL} · {cphi}) = {=mK/(mL*cphi):2} → {if:mK > mL * cphi|F<sub>K</sub> büyüktür|F<sub>K</sub> küçüktür} → I. yargı {if:s1|doğru|yanlış}.", "Dünya'nın bütün noktaları bir turu 24 saatte tamamlar; 12 saat değildir → II. yargı {if:s2|doğru|yanlış}.", "v = ω·r kütleye bağlı değildir; r<sub>L</sub> &lt; R olduğundan v<sub>L</sub> &lt; v<sub>K</sub> → III. yargı {if:s3|doğru|yanlış}."],
            en: ["The required centripetal (net) force is F = m·ω²·r. For K r = R, for L r = R·cos {phi}° = {cphi}·R. Ratio: F<sub>K</sub> / F<sub>L</sub> = {mK} / ({mL} · {cphi}) = {=mK/(mL*cphi):2} → {if:mK > mL * cphi|F<sub>K</sub> is greater|F<sub>K</sub> is smaller} → statement I is {if:s1|true|false}.", "All points of the Earth complete a turn in 24 hours, not 12 → statement II is {if:s2|true|false}.", "v = ω·r does not depend on mass; r<sub>L</sub> &lt; R, so v<sub>L</sub> &lt; v<sub>K</sub> → statement III is {if:s3|true|false}."],
            de: ["Die nötige Zentripetalkraft (resultierende Kraft) ist F = m·ω²·r. Für K ist r = R, für L r = R·cos {phi}° = {cphi}·R. Verhältnis: F<sub>K</sub> / F<sub>L</sub> = {mK} / ({mL} · {cphi}) = {=mK/(mL*cphi):2} → {if:mK > mL * cphi|F<sub>K</sub> ist größer|F<sub>K</sub> ist kleiner} → Aussage I ist {if:s1|richtig|falsch}.", "Alle Punkte der Erde brauchen für einen Umlauf 24 Stunden, nicht 12 → Aussage II ist {if:s2|richtig|falsch}.", "v = ω·r hängt nicht von der Masse ab; r<sub>L</sub> &lt; R, also v<sub>L</sub> &lt; v<sub>K</sub> → Aussage III ist {if:s3|richtig|falsch}."] },
        },
        { // 5: K Kuzey Kutbu'nda: dönme ekseni üzerindeki nokta
          vars: { phi: { values: [37, 53, 60] }, cphi: cs("phi"), vc: "1600 * cphi", ...sv },
          statements: [
            { text: T("K noktasının çizgisel sürati {if:s1|sıfırdır|1600 km/sa'tir}.", "The linear speed of point K is {if:s1|zero|1600 km/h}.", "Die Bahngeschwindigkeit von Punkt K ist {if:s1|null|1600 km/h}."), truth: "s1" },
            { text: T("K noktasının merkezcil ivmesi {if:s2|sıfırdır|L noktasınınkinden büyüktür}.", "The centripetal acceleration of point K is {if:s2|zero|greater than that of point L}.", "Die Zentripetalbeschleunigung von Punkt K ist {if:s2|null|größer als die von Punkt L}."), truth: "s2" },
            { text: T("L noktasının bir tam tur süresi {if:s3|24 saattir|{=24*cphi:1} saattir}.", "The time point L needs for one full turn is {if:s3|24 hours|{=24*cphi:1} hours}.", "Punkt L braucht für einen vollen Umlauf {if:s3|24 Stunden|{=24*cphi:1} Stunden}."), truth: "s3" },
          ],
          text: T("Bir araştırma istasyonu Kuzey Kutbu'ndaki K noktasında, bir gözlemevi ise {phi}° kuzey enlemindeki L noktasındadır; ikisi de Dünya ile birlikte dönüyor. Gezegeni yarıçapı 6400 km olan tam bir küre sayıp yalnız öz dönmesini göz önüne alarak, " + TR,
            "A research station stands at point K on the North Pole and an observatory at point L on latitude {phi}° north; both turn with the Earth. Taking the planet as a sphere of radius 6400 km and considering only its spin, " + EN,
            "Eine Forschungsstation steht am Nordpol (Punkt K), ein Observatorium auf {phi}° nördlicher Breite (Punkt L); beide drehen sich mit der Erde. Nimm den Planeten als Kugel mit dem Radius 6400 km und berücksichtige nur seine Eigendrehung. " + DE),
          steps: { tr: ["Kuzey Kutbu dönme ekseni üzerindedir: çemberin yarıçapı r = 0. Bu yüzden v = ω·r = 0 → I. yargı {if:s1|doğru|yanlış} (1600 km/sa ekvatorun sürati).", "a = ω²·r = 0 olduğundan K'nin merkezcil ivmesi sıfırdır; L'ninki sıfırdan büyüktür → II. yargı {if:s2|doğru|yanlış}.", "Dünya'nın bütün noktalarının periyodu 24 saattir; enlem periyodu değiştirmez (24·cos {phi}° = {=24*cphi:1} saat olamaz) → III. yargı {if:s3|doğru|yanlış}."],
            en: ["The North Pole lies on the rotation axis: the radius of its circle is r = 0. So v = ω·r = 0 → statement I is {if:s1|true|false} (1600 km/h is the speed on the equator).", "a = ω²·r = 0, so the centripetal acceleration of K is zero; that of L is greater than zero → statement II is {if:s2|true|false}.", "All points of the Earth have a period of 24 hours; latitude does not change the period (24·cos {phi}° = {=24*cphi:1} h is impossible) → statement III is {if:s3|true|false}."],
            de: ["Der Nordpol liegt auf der Drehachse: Der Radius seiner Kreisbahn ist r = 0. Also ist v = ω·r = 0 → Aussage I ist {if:s1|richtig|falsch} (1600 km/h ist die Geschwindigkeit am Äquator).", "a = ω²·r = 0, die Zentripetalbeschleunigung von K ist also null; die von L ist größer als null → Aussage II ist {if:s2|richtig|falsch}.", "Alle Punkte der Erde haben die Umlaufdauer 24 Stunden; die Breite ändert die Dauer nicht (24·cos {phi}° = {=24*cphi:1} h ist unmöglich) → Aussage III ist {if:s3|richtig|falsch}."] },
        },
      ];
    })(),
  });

  // ---------- 4) Pist yarıçapı ve periyot değişince ω, v ve a (artar / azalır / değişmez) ----------
  // ω = 2π/T, v = 2πr/T, a = 4π²r/T² (π = 3)
  add({
    id: "fiz11-cembersel-yaricap-periyot-degisim", level: 2,
    vars: {
      r1: { values: [0.5, 1, 1.5, 2, 3] },
      kr: { values: [0.5, 1, 2, 3] },
      T1: { values: [2, 3, 4, 6] },
      kT: { values: [0.5, 1, 1.5, 2, 3] },
      r2: "r1 * kr", T2: "T1 * kT",
    },
    where: ["kr != 1 || kT != 1"],
    changes: [
      { label: T("Açısal hız", "Angular speed", "Winkelgeschwindigkeit"), before: "6 / T1", after: "6 / T2" },
      { label: T("Çizgisel sürat", "Linear speed", "Bahngeschwindigkeit"), before: "6 * r1 / T1", after: "6 * r2 / T2" },
      { label: T("Merkezcil ivme", "Centripetal acceleration", "Zentripetalbeschleunigung"), before: "36 * r1 / (T1 * T1)", after: "36 * r2 / (T2 * T2)" },
    ],
    text: T(
      "Uzaktan kumandalı bir oyuncak araba, yatay zemindeki {r1} m yarıçaplı çembersel bir pistte sabit süratle dolanıyor ve bir turunu {T1} s'de tamamlıyor. Daha sonra araba {r2} m yarıçaplı bir pistte, bir turunu {T2} s'de tamamlayacak biçimde sabit süratle dolanıyor. İkinci durumda arabanın açısal hızı, çizgisel sürati ve merkezcil ivmesinin büyüklüğü ilk duruma göre nasıl değişir?",
      "A remote-controlled toy car goes round a circular track of radius {r1} m on level ground at constant speed and completes one lap in {T1} s. Later the car goes round a track of radius {r2} m at constant speed, completing one lap in {T2} s. Compared with the first case, how do the car's angular speed, linear speed and the magnitude of its centripetal acceleration change in the second case?",
      "Ein ferngesteuertes Spielzeugauto fährt mit konstantem Tempo auf einer kreisförmigen Bahn mit dem Radius {r1} m auf ebenem Boden und braucht für eine Runde {T1} s. Danach fährt das Auto mit konstantem Tempo auf einer Bahn mit dem Radius {r2} m und braucht für eine Runde {T2} s. Wie ändern sich im zweiten Fall Winkelgeschwindigkeit, Bahngeschwindigkeit und Betrag der Zentripetalbeschleunigung gegenüber dem ersten Fall?",
    ),
    // Kurgular: düzgün çembersel harekette üç büyüklüğün değişimi; her kurguda düzenek, değişen nicelikler (yarıçap, periyot, kütle, sürat, devir sayısı) ve sorulan büyüklükler farklıdır.
    scenarios: [
      {}, // 1: oyuncak araba, yarıçap ve periyot değişir (ana şablon)
      { // 2: döner tabla: cisim eksene yaklaştırılır/uzaklaştırılır, periyot aynı kalır
        vars: { r1: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, kr: { values: [0.5, 1.5, 2, 3] }, Tp: { values: [1, 2, 3, 4] }, r2: "r1 * kr" },
        changes: [
          { label: T("Açısal hız", "Angular speed", "Winkelgeschwindigkeit"), before: "6 / Tp", after: "6 / Tp" },
          { label: T("Çizgisel sürat", "Linear speed", "Bahngeschwindigkeit"), before: "6 * r1 / Tp", after: "6 * r2 / Tp" },
          { label: T("Merkezcil ivme", "Centripetal acceleration", "Zentripetalbeschleunigung"), before: "36 * r1 / (Tp * Tp)", after: "36 * r2 / (Tp * Tp)" },
        ],
        text: T("Yatay bir döner tablanın bir turu {Tp} s'de tamamlayacak biçimde sabit açısal hızla dönmesi sağlanmıştır. Tablanın üzerindeki küçük bir bozuk para, dönme ekseninden {r1} m uzaktayken tabla ile birlikte dönmektedir. Para, tablanın hızı değişmeden dönme eksenine {r2} m uzaklıktaki bir noktaya kaydırılıyor ve yine tabla ile birlikte dönüyor. İkinci durumda paranın açısal hızı, çizgisel sürati ve merkezcil ivmesinin büyüklüğü ilk duruma göre nasıl değişir?",
          "A horizontal turntable turns at a constant angular speed, completing one turn in {Tp} s. A small coin turns with it while it is {r1} m from the rotation axis. Without changing the speed of the turntable, the coin is moved to a point {r2} m from the axis and turns with the turntable again. Compared with the first case, how do the coin's angular speed, linear speed and the magnitude of its centripetal acceleration change in the second case?",
          "Ein waagerechter Drehteller dreht sich mit konstanter Winkelgeschwindigkeit und braucht für eine Umdrehung {Tp} s. Eine kleine Münze dreht sich mit ihm mit, solange sie {r1} m von der Drehachse entfernt liegt. Ohne die Drehzahl des Tellers zu ändern, wird die Münze auf einen Punkt im Abstand {r2} m von der Achse geschoben und dreht sich wieder mit. Wie ändern sich im zweiten Fall Winkelgeschwindigkeit, Bahngeschwindigkeit und Betrag der Zentripetalbeschleunigung der Münze gegenüber dem ersten Fall?"),
        where: ["kr != 1"],
        steps: { tr: ["Açısal hız yalnız periyoda bağlıdır; tabla aynı hızla döndüğü için ω = 6 / {Tp} = {=6/Tp:2} rad/s iki durumda da aynıdır.","Çizgisel sürat v = ω·r: {=6*r1/Tp:2} m/s → {=6*r2/Tp:2} m/s (r ile doğru orantılı).","Merkezcil ivme a = ω²·r: {=36*r1/(Tp*Tp):2} m/s² → {=36*r2/(Tp*Tp):2} m/s² (ω sabitken r ile doğru orantılı)."], en: ["The angular speed depends only on the period; the turntable keeps its speed, so ω = 6 / {Tp} = {=6/Tp:2} rad/s in both cases.","Linear speed v = ω·r: {=6*r1/Tp:2} m/s → {=6*r2/Tp:2} m/s (proportional to r).","Centripetal acceleration a = ω²·r: {=36*r1/(Tp*Tp):2} m/s² → {=36*r2/(Tp*Tp):2} m/s² (proportional to r for constant ω)."], de: ["Die Winkelgeschwindigkeit hängt nur von der Periode ab; der Teller behält seine Drehzahl, also ω = 6 / {Tp} = {=6/Tp:2} rad/s in beiden Fällen.","Bahngeschwindigkeit v = ω·r: {=6*r1/Tp:2} m/s → {=6*r2/Tp:2} m/s (proportional zu r).","Zentripetalbeschleunigung a = ω²·r: {=36*r1/(Tp*Tp):2} m/s² → {=36*r2/(Tp*Tp):2} m/s² (bei konstantem ω proportional zu r)."] },
      },
      { // 3: virajdaki araç: yük bindirilir ve sürat değişir, yarıçap sabit
        vars: { m1: { values: [800, 1000, 1200, 1500] }, km: { values: [0.8, 1, 1.25, 1.5] }, v1: { values: [10, 15, 20, 25] }, kv: { values: [0.5, 1, 1.5, 2] }, r: { values: [50, 100, 200] }, m2: "m1 * km", v2: "v1 * kv" },
        changes: [
          { label: T("Açısal hız", "Angular speed", "Winkelgeschwindigkeit"), before: "v1 / r", after: "v2 / r" },
          { label: T("Merkezcil ivme", "Centripetal acceleration", "Zentripetalbeschleunigung"), before: "v1 * v1 / r", after: "v2 * v2 / r" },
          { label: T("Merkezcil kuvvet", "Centripetal force", "Zentripetalkraft"), before: "m1 * v1 * v1 / r", after: "m2 * v2 * v2 / r" },
        ],
        where: ["km != 1 || kv != 1"],
        steps: { tr: ["Açısal hız ω = v / r: {=v1/r:3} rad/s → {=v2/r:3} rad/s (yarıçap sabit, yalnız sürat etkiler).","Merkezcil ivme a = v² / r: {=v1*v1/r:2} m/s² → {=v2*v2/r:2} m/s² (kütleye bağlı değildir).","Merkezcil kuvvet F = m·v² / r: {=m1*v1*v1/r:0} N → {=m2*v2*v2/r:0} N (hem kütle hem sürat etkiler)."], en: ["Angular speed ω = v / r: {=v1/r:3} rad/s → {=v2/r:3} rad/s (constant radius, only the speed matters).","Centripetal acceleration a = v² / r: {=v1*v1/r:2} m/s² → {=v2*v2/r:2} m/s² (independent of mass).","Centripetal force F = m·v² / r: {=m1*v1*v1/r:0} N → {=m2*v2*v2/r:0} N (both mass and speed matter)."], de: ["Winkelgeschwindigkeit ω = v / r: {=v1/r:3} rad/s → {=v2/r:3} rad/s (Radius konstant, nur das Tempo zählt).","Zentripetalbeschleunigung a = v² / r: {=v1*v1/r:2} m/s² → {=v2*v2/r:2} m/s² (unabhängig von der Masse).","Zentripetalkraft F = m·v² / r: {=m1*v1*v1/r:0} N → {=m2*v2*v2/r:0} N (Masse und Tempo zählen)."] },
        text: T("Bir kamyonet, yarıçapı {r} m olan yatay çembersel bir virajı, yüküyle birlikte {m1} kg kütleyle ve sabit {v1} m/s süratle dönüyor. Yükü değiştirildikten sonra kamyonet aynı virajı {m2} kg kütleyle ve sabit {v2} m/s süratle dönüyor. İkinci durumda kamyonetin açısal hızı, merkezcil ivmesinin büyüklüğü ve üzerine etki eden merkezcil kuvvetin büyüklüğü ilk duruma göre nasıl değişir?",
          "A pick-up truck goes round a horizontal circular bend of radius {r} m at {v1} m/s with a total mass (including load) of {m1} kg. After its load has changed, it goes round the same bend with a mass of {m2} kg at a constant {v2} m/s, on a path of the same radius. Compared with the first case, how do the truck's angular speed, the magnitude of its centripetal acceleration and the magnitude of the centripetal force on it change in the second case?",
          "Ein Kleintransporter fährt mit {v1} m/s durch eine waagerechte Kreiskurve mit dem Radius {r} m; seine Gesamtmasse (mit Ladung) beträgt {m1} kg. Nach einer Änderung der Ladung fährt er mit der Masse {m2} kg und gleichbleibenden {v2} m/s auf einer Bahn mit demselben Radius durch die Kurve. Wie ändern sich im zweiten Fall Winkelgeschwindigkeit, Betrag der Zentripetalbeschleunigung und Betrag der Zentripetalkraft gegenüber dem ersten Fall?"),
      },
      { // 4: çamaşır makinesi tamburu: devir sayısı verilir, tambur yarıçapı ve dönüş hızı değişir
        vars: { n1: { values: [600, 900, 1200] }, kn: { values: [0.5, 1, 1.5, 2] }, r1: { values: [0.2, 0.3, 0.4] }, kr: { values: [0.5, 1, 1.5, 2] }, n2: "n1 * kn", r2: "r1 * kr" },
        changes: [
          { label: T("Periyot", "Period", "Umlaufdauer"), before: "60 / n1", after: "60 / n2" },
          { label: T("Çizgisel sürat", "Linear speed", "Bahngeschwindigkeit"), before: "n1 * r1 / 10", after: "n2 * r2 / 10" },
          { label: T("Merkezcil ivme", "Centripetal acceleration", "Zentripetalbeschleunigung"), before: "n1 * n1 * r1 / 100", after: "n2 * n2 * r2 / 100" },
        ],
        where: ["kr != 1 || kn != 1"],
        steps: { tr: ["Periyot T = 60 / n: {=60/n1:3} s → {=60/n2:3} s. (π = 3: ω = 6n/60 = n/10 rad/s.)","Çizgisel sürat v = ω·r = n·r / 10: {=n1*r1/10:2} m/s → {=n2*r2/10:2} m/s.","Merkezcil ivme a = ω²·r = (n/10)²·r: {=n1*n1*r1/100:1} m/s² → {=n2*n2*r2/100:1} m/s²."], en: ["Period T = 60 / n: {=60/n1:3} s → {=60/n2:3} s. (π = 3: ω = 6n/60 = n/10 rad/s.)","Linear speed v = ω·r = n·r / 10: {=n1*r1/10:2} m/s → {=n2*r2/10:2} m/s.","Centripetal acceleration a = ω²·r = (n/10)²·r: {=n1*n1*r1/100:1} m/s² → {=n2*n2*r2/100:1} m/s²."], de: ["Umlaufdauer T = 60 / n: {=60/n1:3} s → {=60/n2:3} s. (π = 3: ω = 6n/60 = n/10 rad/s.)","Bahngeschwindigkeit v = ω·r = n·r / 10: {=n1*r1/10:2} m/s → {=n2*r2/10:2} m/s.","Zentripetalbeschleunigung a = ω²·r = (n/10)²·r: {=n1*n1*r1/100:1} m/s² → {=n2*n2*r2/100:1} m/s²."] },
        text: T("Bir çamaşır makinesinin tamburu sıkma programında dakikada {n1} devirle, yarıçapı {r1} m olan çeperiyle dönüyor. Başka boyda bir makinede aynı program, yarıçapı {r2} m olan tamburla dakikada {n2} devirle uygulanıyor. Tamburun çeperindeki bir çamaşır parçası için ikinci durumda periyot, çizgisel sürat ve merkezcil ivmenin büyüklüğü ilk duruma göre nasıl değişir?",
          "In its spin cycle the drum of a washing machine turns at {n1} revolutions per minute, with a wall of radius {r1} m. In a machine of a different size the same cycle is run with a drum of radius {r2} m at {n2} revolutions per minute. For a piece of laundry on the drum wall, how do the period, the linear speed and the magnitude of the centripetal acceleration change in the second case compared with the first?",
          "Die Trommel einer Waschmaschine dreht sich im Schleudergang mit {n1} Umdrehungen pro Minute; ihre Wand hat den Radius {r1} m. In einer Maschine anderer Größe läuft derselbe Gang mit einer Trommel vom Radius {r2} m bei {n2} Umdrehungen pro Minute. Wie ändern sich für ein Wäschestück an der Trommelwand im zweiten Fall Umlaufdauer, Bahngeschwindigkeit und Betrag der Zentripetalbeschleunigung gegenüber dem ersten Fall?"),
      },
      { // 5: ipe bağlı taş: kütle, ip uzunluğu ve periyot değişir; ipin gerilmesi sorulur
        vars: { m1: { values: [0.1, 0.2, 0.25, 0.5] }, km: { values: [0.5, 1, 2] }, r1: { values: [0.5, 1, 1.5, 2] }, kr: { values: [0.5, 1, 2] }, T1: { values: [1, 2, 3, 4] }, kT: { values: [0.5, 1, 2] }, m2: "m1 * km", r2: "r1 * kr", T2: "T1 * kT" },
        changes: [
          { label: T("Frekans", "Frequency", "Frequenz"), before: "1 / T1", after: "1 / T2" },
          { label: T("Çizgisel sürat", "Linear speed", "Bahngeschwindigkeit"), before: "6 * r1 / T1", after: "6 * r2 / T2" },
          { label: T("İpteki gerilme kuvveti", "Tension in the string", "Fadenkraft"), before: "36 * m1 * r1 / (T1 * T1)", after: "36 * m2 * r2 / (T2 * T2)" },
        ],
        where: ["km != 1 || kr != 1 || kT != 1"],
        steps: { tr: ["Frekans f = 1 / T: {=1/T1:3} Hz → {=1/T2:3} Hz (yalnız periyoda bağlıdır).","Çizgisel sürat v = 2π·r / T (π = 3): {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.","İpin gerilmesi merkezcil kuvvettir: T<sub>ip</sub> = m·4π²·r / T² = 36·m·r / T²: {=36*m1*r1/(T1*T1):2} N → {=36*m2*r2/(T2*T2):2} N."], en: ["Frequency f = 1 / T: {=1/T1:3} Hz → {=1/T2:3} Hz (depends only on the period).","Linear speed v = 2π·r / T (π = 3): {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.","The tension is the centripetal force: F = m·4π²·r / T² = 36·m·r / T²: {=36*m1*r1/(T1*T1):2} N → {=36*m2*r2/(T2*T2):2} N."], de: ["Frequenz f = 1 / T: {=1/T1:3} Hz → {=1/T2:3} Hz (hängt nur von der Periode ab).","Bahngeschwindigkeit v = 2π·r / T (π = 3): {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.","Die Fadenkraft ist die Zentripetalkraft: F = m·4π²·r / T² = 36·m·r / T²: {=36*m1*r1/(T1*T1):2} N → {=36*m2*r2/(T2*T2):2} N."] },
        text: T("Sürtünmesiz yatay bir masada, bir ucu çiviye bağlı hafif bir ipin diğer ucundaki {m1} kg kütleli bir taş, {r1} m yarıçaplı çemberde bir turu {T1} s'de tamamlayacak biçimde sabit süratle dönüyor. Daha sonra ip değiştirilerek {m2} kg kütleli bir taş, {r2} m yarıçaplı çemberde bir turu {T2} s'de tamamlayacak biçimde sabit süratle döndürülüyor. İkinci durumda taşın frekansı, çizgisel sürati ve ipteki gerilme kuvvetinin büyüklüğü ilk duruma göre nasıl değişir?",
          "On a frictionless horizontal table a stone of mass {m1} kg at the end of a light string, whose other end is tied to a peg, moves at constant speed on a circle of radius {r1} m, completing one turn in {T1} s. Later the string is changed and a stone of mass {m2} kg is whirled at constant speed on a circle of radius {r2} m, completing one turn in {T2} s. Compared with the first case, how do the stone's frequency, its linear speed and the magnitude of the tension in the string change in the second case?",
          "Auf einem reibungsfreien waagerechten Tisch bewegt sich ein Stein der Masse {m1} kg am Ende eines leichten Fadens, dessen anderes Ende an einem Stift befestigt ist, mit konstantem Tempo auf einem Kreis mit dem Radius {r1} m und braucht für einen Umlauf {T1} s. Danach wird der Faden ausgetauscht und ein Stein der Masse {m2} kg läuft mit konstantem Tempo auf einem Kreis mit dem Radius {r2} m und braucht für einen Umlauf {T2} s. Wie ändern sich im zweiten Fall Frequenz, Bahngeschwindigkeit und Betrag der Fadenkraft des Steins gegenüber dem ersten Fall?"),
      },
    ],
  });

  // ---------- 5) Yazılı: dönen uzay istasyonunda yapay ağırlık (MEB yazılı biçimi, kısmi puanlı, FİZ.11.1.10) ----------
  // Zemin (dış duvar) merkezcil kuvveti sağlar: N = m·ω²·r. İstenen a = ω²·r → ω = √(a / r), T = 2π/ω, v = ω·r.
  QB.add({
    id: "yazili-cembersel-uzay-istasyonu",
    subject: "fizik", topic: "cembersel", grade: 12, level: 3,
    outcome: "FİZ.11.1.10",
    vars: {
      w: { values: [0.1, 0.2, 0.25, 0.5] },
      a: { values: [4, 5, 8, 10] },
      r: "a / (w * w)",
      Tp: "6 / w",
      v: "w * r",
      m: { values: [50, 60, 70, 80] },
    },
    where: ["r >= 64", "r <= 1000", isInt("r")],
    text: T(
      "Uzayda, ağırlıksız ortamda bulunan halka biçimli bir uzay istasyonu, merkezinden geçen eksen çevresinde sabit açısal hızla döndürülerek içinde “yapay ağırlık” oluşturuluyor. Astronotlar halkanın dış duvarını zemin olarak kullanıyor; zeminin dönme eksenine uzaklığı {r} m'dir. Zeminde duran astronotun, ivmesi {a} m/s² olan bir yer çekimindeymiş gibi zemine bastırılması isteniyor. (π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
      "A ring-shaped space station far from any planet (weightless conditions) is spun at a constant angular speed about an axis through its centre to create “artificial gravity” inside. The astronauts use the outer wall of the ring as the floor; the floor is {r} m from the rotation axis. An astronaut standing on the floor should be pressed against it as if in a gravitational field of {a} m/s². (π = 3) Answer the following questions.",
      "Eine ringförmige Raumstation in Schwerelosigkeit wird mit konstanter Winkelgeschwindigkeit um eine Achse durch ihren Mittelpunkt gedreht, um innen „künstliche Schwerkraft“ zu erzeugen. Die Astronauten nutzen die Außenwand des Rings als Boden; der Boden ist {r} m von der Drehachse entfernt. Ein auf dem Boden stehender Astronaut soll so gegen den Boden gedrückt werden, als befände er sich in einem Schwerefeld von {a} m/s². (π = 3) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "rad/s", answer: "w", decimals: 2,
        text: T("İstasyon kaç rad/s açısal hızla döndürülmelidir?", "At what angular speed, in rad/s, must the station turn?", "Mit welcher Winkelgeschwindigkeit (in rad/s) muss sich die Station drehen?"),
        partial: [{ points: 1, text: T("Merkezcil ivmenin istenen ivmeye eşit olması gerektiğini yazar: ω²·r = {a} m/s².", "Writes that the centripetal acceleration must equal the required acceleration: ω²·r = {a} m/s².", "Schreibt, dass die Zentripetalbeschleunigung gleich der geforderten sein muss: ω²·r = {a} m/s².") }],
        solution: T("a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s", "a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s", "a = ω²·r → ω = √(a / r) = √({a} / {r}) = √{=a/r:4} = {w:2} rad/s"),
      },
      {
        kind: "number", points: 2, unit: "s", answer: "Tp", decimals: 0,
        text: T("İstasyon bir turunu kaç saniyede tamamlar?", "How many seconds does the station take for one revolution?", "Wie viele Sekunden braucht die Station für eine Umdrehung?"),
        solution: T("T = 2π / ω = 2 · 3 / {w:2} = {Tp} s", "T = 2π / ω = 2 · 3 / {w:2} = {Tp} s", "T = 2π / ω = 2 · 3 / {w:2} = {Tp} s"),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 0,
        text: T("Zemindeki bir noktanın çizgisel sürati kaç m/s'dir?", "What is the linear speed of a point on the floor, in m/s?", "Wie groß ist die Bahngeschwindigkeit eines Bodenpunkts in m/s?"),
        solution: T("v = ω·r = {w:2} · {r} = {v} m/s", "v = ω·r = {w:2} · {r} = {v} m/s", "v = ω·r = {w:2} · {r} = {v} m/s"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "m * a", decimals: 0,
        text: T("Kütlesi {m} kg olan astronota zeminin uyguladığı tepki kuvveti kaç N'dir?", "What normal force, in N, does the floor exert on an astronaut of mass {m} kg?", "Welche Normalkraft in N übt der Boden auf einen Astronauten der Masse {m} kg aus?"),
        solution: T("N = m·ω²·r = m·a = {m} · {a} = {=m*a} N", "N = m·ω²·r = m·a = {m} · {a} = {=m*a} N", "N = m·ω²·r = m·a = {m} · {a} = {=m*a} N"),
      },
      {
        kind: "select", points: 1,
        text: T("Astronot, dönme eksenine uzaklığı {=r/2} m olan iç güverteye çıkarsa (istasyonun açısal hızı aynı kalır) zemine bastırılmasını sağlayan ivme nasıl değişir?", "If the astronaut climbs to an inner deck {=r/2} m from the rotation axis (the station's angular speed stays the same), how does the acceleration pressing them to the floor change?", "Wie ändert sich die Beschleunigung, die den Astronauten gegen den Boden drückt, wenn er auf ein inneres Deck {=r/2} m von der Drehachse steigt (die Winkelgeschwindigkeit der Station bleibt gleich)?"),
        change: { before: "w * w * r", after: "w * w * r / 2" },
        solution: T("a = ω²·r; ω aynı, r yarıya iner → a = {=a/2} m/s²: azalır.", "a = ω²·r; ω is the same and r is halved → a = {=a/2} m/s²: decreases.", "a = ω²·r; ω bleibt gleich, r halbiert sich → a = {=a/2} m/s²: nimmt ab."),
      },
      {
        kind: "text",
        text: T("Astronotun dönen istasyonda zemine bastırıldığını hissetmesini açıklayınız: Astronota hangi kuvvetler etki eder, merkezcil kuvveti hangisi sağlar ve istasyon dönmeseydi ne olurdu?", "Explain why the astronaut feels pressed against the floor in the turning station: which forces act on the astronaut, which provides the centripetal force, and what would happen if the station did not turn?", "Erkläre, warum sich der Astronaut in der drehenden Station gegen den Boden gedrückt fühlt: Welche Kräfte wirken auf ihn, welche liefert die Zentripetalkraft, und was wäre, wenn sich die Station nicht drehte?"),
        model: T(
          "Ağırlıksız ortamda astronota (ihmal edilebilir kütle çekimi dışında) yalnız zeminin tepki kuvveti etki eder; bu kuvvet dönme eksenine doğrudur ve merkezcil kuvveti sağlar: N = m·ω²·r. Zemin astronotu sürekli eksene doğru ittiği için astronot, Dünya'da zeminin onu yukarı itmesine benzer bir bastırılma hisseder (yapay ağırlık). Dışarı doğru gerçek bir kuvvet yoktur; astronot eylemsizliği nedeniyle düz gitmeye çalışır, zemin onu çembersel yola zorlar. İstasyon dönmeseydi zemin kuvvet uygulamaz, astronot ağırlıksız kalır ve zeminden uzaklaşabilirdi.",
          "In weightless conditions the only force on the astronaut (apart from negligible gravity) is the normal force of the floor; it points towards the rotation axis and provides the centripetal force: N = m·ω²·r. Because the floor keeps pushing the astronaut towards the axis, the astronaut feels pressed against it, like the floor pushing up on Earth (artificial gravity). There is no real outward force; the astronaut tends to move straight on by inertia and the floor forces them onto the circular path. If the station did not turn, the floor would exert no force, the astronaut would be weightless and could drift off the floor.",
          "In der Schwerelosigkeit wirkt auf den Astronauten (abgesehen von vernachlässigbarer Gravitation) nur die Normalkraft des Bodens; sie zeigt zur Drehachse und liefert die Zentripetalkraft: N = m·ω²·r. Da der Boden ihn ständig zur Achse hin drückt, fühlt sich der Astronaut gegen den Boden gedrückt, wie wenn auf der Erde der Boden nach oben drückt (künstliche Schwerkraft). Eine echte nach außen gerichtete Kraft gibt es nicht; der Astronaut will wegen seiner Trägheit geradeaus weiter, der Boden zwingt ihn auf die Kreisbahn. Drehte sich die Station nicht, übte der Boden keine Kraft aus; der Astronaut wäre schwerelos und könnte vom Boden wegtreiben.",
        ),
        rubric: [
          { points: 2, text: T("Merkezcil kuvveti zeminin tepki kuvvetinin sağladığını ve eksene doğru olduğunu belirtir.", "States that the normal force of the floor provides the centripetal force and points towards the axis.", "Gibt an, dass die Normalkraft des Bodens die Zentripetalkraft liefert und zur Achse zeigt.") },
          { points: 1, text: T("Dışarı doğru gerçek bir kuvvet olmadığını, hissin eylemsizlikten kaynaklandığını açıklar.", "Explains that there is no real outward force and the sensation comes from inertia.", "Erklärt, dass es keine echte Kraft nach außen gibt und das Gefühl von der Trägheit herrührt.") },
          { points: 1, text: T("İstasyon dönmezse tepki kuvvetinin olmayacağını, astronotun ağırlıksız kalacağını belirtir.", "States that without rotation there would be no normal force and the astronaut would be weightless.", "Gibt an, dass ohne Drehung keine Normalkraft wirkte und der Astronaut schwerelos wäre.") },
        ],
      },
    ],
    // Kurgular: dönen istasyonlarda yapay ağırlık; düzenek (periyot verilir, halatla bağlı kapsüller, Dünya ağırlığının yüzdesi, iki güverte) ve sorulan büyüklükler değişir.
    scenarios: [
      {}, // 1: halka istasyon, istenen ivmeden açısal hız (ana şablon)
      { // 2: periyot verilir, zemindeki ivme sorulur
        vars: { Tp: { values: [20, 30, 60] }, w: "6 / Tp", r: { values: [100, 200, 250, 400] }, a: "w * w * r", v: "w * r", m: { values: [50, 60, 70, 80] } },
        where: ["abs(a * 10 - round(a * 10)) < 0.000001", "a >= 1", "a <= 12"],
        text: T("Uzayda, ağırlıksız ortamda bulunan halka biçimli bir uzay istasyonu, merkezinden geçen eksen çevresinde sabit açısal hızla döndürülüyor ve bir turunu {Tp} s'de tamamlıyor. Astronotlar halkanın dış duvarını zemin olarak kullanıyor; zeminin dönme eksenine uzaklığı {r} m'dir. (π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
          "A ring-shaped space station far from any planet (weightless conditions) is spun at a constant angular speed about an axis through its centre and completes one revolution in {Tp} s. The astronauts use the outer wall of the ring as the floor; the floor is {r} m from the rotation axis. (π = 3) Answer the following questions.",
          "Eine ringförmige Raumstation in Schwerelosigkeit wird mit konstanter Winkelgeschwindigkeit um eine Achse durch ihren Mittelpunkt gedreht und braucht für eine Umdrehung {Tp} s. Die Astronauten nutzen die Außenwand des Rings als Boden; der Boden ist {r} m von der Drehachse entfernt. (π = 3) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "w", decimals: 2, text: T("İstasyonun açısal hızı kaç rad/s'dir?", "What is the angular speed of the station, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit der Station in rad/s?"), solution: T("ω = 2π / T = 2 · 3 / {Tp} = {w:2} rad/s", "ω = 2π / T = 2 · 3 / {Tp} = {w:2} rad/s", "ω = 2π / T = 2 · 3 / {Tp} = {w:2} rad/s") },
          { answer: "a", unit: "m/s²", decimals: 1, text: T("Zeminde duran astronotun merkezcil ivmesinin büyüklüğü (yapay yer çekimi ivmesi) kaç m/s²'dir?", "What is the magnitude of the centripetal acceleration of an astronaut standing on the floor (the artificial gravity), in m/s²?", "Wie groß ist der Betrag der Zentripetalbeschleunigung eines auf dem Boden stehenden Astronauten (die künstliche Schwerebeschleunigung) in m/s²?"), solution: T("a = ω²·r = {w:2}² · {r} = {a:1} m/s²", "a = ω²·r = {w:2}² · {r} = {a:1} m/s²", "a = ω²·r = {w:2}² · {r} = {a:1} m/s²") },
          { decimals: 1 },
          { answer: "m * a", decimals: 1, solution: T("N = m·ω²·r = m·a = {m} · {a:1} = {=m*a:1} N", "N = m·ω²·r = m·a = {m} · {a:1} = {=m*a:1} N", "N = m·ω²·r = m·a = {m} · {a:1} = {=m*a:1} N") },
          { text: T("İstasyonun dönme periyodu (yarıçap aynı kalmak üzere) iki katına çıkarılırsa zemindeki yapay yer çekimi ivmesi nasıl değişir?", "If the rotation period of the station is doubled (radius unchanged), how does the artificial gravity at the floor change?", "Wie ändert sich die künstliche Schwerebeschleunigung am Boden, wenn die Umlaufdauer der Station verdoppelt wird (Radius unverändert)?"),
            change: { before: "w * w * r", after: "w * w * r / 4" },
            solution: T("a = ω²·r ve ω = 2π / T: periyot iki katına çıkınca ω yarıya iner, a dörtte birine iner ({a:1} m/s² → {=a/4:2} m/s²): azalır.", "a = ω²·r and ω = 2π / T: when the period doubles, ω halves and a falls to a quarter ({a:1} m/s² → {=a/4:2} m/s²): decreases.", "a = ω²·r und ω = 2π / T: Bei doppelter Periode halbiert sich ω und a sinkt auf ein Viertel ({a:1} m/s² → {=a/4:2} m/s²): nimmt ab.") },
          {},
        ],
      },
      { // 3: halatla bağlı iki kapsül: halat gerilmesi
        vars: { w: { values: [0.1, 0.2, 0.25, 0.5] }, a: { values: [4, 5, 8, 10] }, r: "a / (w * w)", Tp: "6 / w", v: "w * r", mc: { values: [500, 800, 1000, 1200, 2000] } },
        where: ["r >= 64", "r <= 1000", "abs(r - round(r)) < 0.000001"],
        text: T("Uzayda, ağırlıksız ortamda iki özdeş kapsül, kütle merkezlerinin ortasından geçen düşey eksen çevresinde dönen {=2*r} m uzunluğunda hafif bir halatın iki ucuna bağlıdır; her kapsül dönme ekseninden {r} m uzaktadır. Kapsüllerin içindeki astronotların, kapsülün zeminine ivmesi {a} m/s² olan bir yer çekimindeymiş gibi bastırılması isteniyor; kapsüllerden birinin kütlesi {mc} kg'dır. (π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
          "In weightless conditions in space two identical capsules are attached to the two ends of a light cable of length {=2*r} m that turns about an axis through its midpoint; each capsule is {r} m from the rotation axis. The astronauts inside should be pressed against the capsule floor as if in a gravitational field of {a} m/s²; the mass of one capsule is {mc} kg. (π = 3) Answer the following questions.",
          "Im schwerelosen Weltraum sind zwei gleiche Kapseln an den Enden eines leichten Seils der Länge {=2*r} m befestigt, das sich um eine Achse durch seine Mitte dreht; jede Kapsel ist {r} m von der Drehachse entfernt. Die Astronauten in den Kapseln sollen so gegen den Kapselboden gedrückt werden, als befänden sie sich in einem Schwerefeld von {a} m/s²; die Masse einer Kapsel beträgt {mc} kg. (π = 3) Beantworte die folgenden Fragen."),
        parts: [
          { text: T("Kapsüllerin dönme açısal hızı kaç rad/s olmalıdır?", "What angular speed, in rad/s, must the capsules have?", "Welche Winkelgeschwindigkeit in rad/s müssen die Kapseln haben?") },
          { text: T("Sistem bir turunu kaç saniyede tamamlar?", "How many seconds does the system take for one revolution?", "Wie viele Sekunden braucht das System für eine Umdrehung?") },
          { text: T("Bir kapsülün çizgisel sürati kaç m/s'dir?", "What is the linear speed of one capsule, in m/s?", "Wie groß ist die Bahngeschwindigkeit einer Kapsel in m/s?") },
          { answer: "mc * a", text: T("Halattaki gerilme kuvveti kaç N'dir? (Her kapsül için halatın uyguladığı kuvvet, kapsülün merkezcil kuvvetidir.)", "What is the tension in the cable, in N? (For each capsule the force exerted by the cable is its centripetal force.)", "Wie groß ist die Seilkraft in N? (Für jede Kapsel ist die vom Seil ausgeübte Kraft ihre Zentripetalkraft.)"),
            solution: T("Halatın her kapsüle uyguladığı kuvvet merkezcil kuvvettir: T = m·ω²·r = m·a = {mc} · {a} = {=mc*a} N", "The force the cable exerts on each capsule is its centripetal force: T = m·ω²·r = m·a = {mc} · {a} = {=mc*a} N", "Die Kraft, die das Seil auf jede Kapsel ausübt, ist deren Zentripetalkraft: T = m·ω²·r = m·a = {mc} · {a} = {=mc*a} N") },
          { text: T("Halatın uzunluğu iki katına çıkarılır ve açısal hız aynı kalırsa halattaki gerilme nasıl değişir?", "If the cable length is doubled and the angular speed stays the same, how does the tension in the cable change?", "Wie ändert sich die Seilkraft, wenn die Seillänge verdoppelt wird und die Winkelgeschwindigkeit gleich bleibt?"),
            change: { before: "mc * w * w * r", after: "mc * w * w * 2 * r" },
            solution: T("T = m·ω²·r; ω aynı, r iki katına çıkar → T de iki katına çıkar ({=mc*a} N → {=2*mc*a} N): artar.", "T = m·ω²·r; ω is the same and r doubles → T doubles ({=mc*a} N → {=2*mc*a} N): increases.", "T = m·ω²·r; ω bleibt gleich, r verdoppelt sich → T verdoppelt sich ({=mc*a} N → {=2*mc*a} N): nimmt zu.") },
          { text: T("Kapsüldeki astronotun zemine bastırıldığını hissetmesini açıklayınız: Kapsüle ve astronota hangi kuvvetler etki eder, merkezcil kuvveti hangisi sağlar ve halat kopsaydı kapsül nasıl hareket ederdi?", "Explain why the astronaut in the capsule feels pressed against the floor: which forces act on the capsule and the astronaut, which provides the centripetal force, and how would the capsule move if the cable snapped?", "Erkläre, warum sich der Astronaut in der Kapsel gegen den Boden gedrückt fühlt: Welche Kräfte wirken auf Kapsel und Astronaut, welche liefert die Zentripetalkraft, und wie bewegte sich die Kapsel, wenn das Seil risse?"),
            model: T("Kapsüle ağırlıksız ortamda (kütle çekimi ihmal edilir) yalnız halatın gerilme kuvveti etki eder; bu kuvvet dönme eksenine doğrudur ve kapsülün merkezcil kuvvetidir: T = m·ω²·r. Kapsülün zemini de astronotu eksene doğru iter: N = m<sub>astronot</sub>·ω²·r; bu yüzden astronot zemine bastırılmış hisseder. Dışarı doğru gerçek bir kuvvet yoktur; his eylemsizlikten kaynaklanır. Halat kopsaydı kapsüle etki eden net kuvvet sıfır olurdu ve kapsül, koptuğu andaki hızıyla çembere teğet doğrultuda sabit hızla düz giderdi.",
              "In weightless conditions (gravity neglected) the only force on the capsule is the tension of the cable; it points towards the rotation axis and is the capsule's centripetal force: T = m·ω²·r. The capsule floor in turn pushes the astronaut towards the axis: N = m<sub>astronaut</sub>·ω²·r; this is why the astronaut feels pressed against the floor. There is no real outward force; the sensation comes from inertia. If the cable snapped, the net force on the capsule would be zero and it would move in a straight line, tangent to the circle, at constant speed.",
              "Im Schwerelosen (Gravitation vernachlässigt) wirkt auf die Kapsel nur die Seilkraft; sie zeigt zur Drehachse und ist die Zentripetalkraft der Kapsel: T = m·ω²·r. Der Kapselboden drückt seinerseits den Astronauten zur Achse hin: N = m<sub>Astronaut</sub>·ω²·r; deshalb fühlt er sich an den Boden gedrückt. Eine echte nach außen gerichtete Kraft gibt es nicht; das Gefühl stammt von der Trägheit. Risse das Seil, wäre die resultierende Kraft auf die Kapsel null und sie flöge geradlinig, tangential zum Kreis, mit konstanter Geschwindigkeit weiter."),
            rubric: [
              { points: 2, text: T("Merkezcil kuvveti halattaki gerilmenin sağladığını (eksene doğru) belirtir.", "States that the tension in the cable provides the centripetal force (towards the axis).", "Gibt an, dass die Seilkraft die Zentripetalkraft liefert (zur Achse hin).") },
              { points: 1, text: T("Astronotu iten kuvvetin zeminin tepkisi olduğunu, dışarı doğru gerçek bir kuvvet bulunmadığını açıklar.", "Explains that the force on the astronaut is the normal force of the floor and that there is no real outward force.", "Erklärt, dass die Kraft auf den Astronauten die Normalkraft des Bodens ist und es keine echte Kraft nach außen gibt.") },
              { points: 1, text: T("Halat kopunca kapsülün çembere teğet doğrultuda düz gideceğini belirtir.", "States that after the cable snaps the capsule moves straight along the tangent.", "Gibt an, dass die Kapsel nach dem Reißen des Seils tangential geradeaus fliegt.") },
            ] },
        ],
      },
      { // 4: yapay ağırlık, Dünya ağırlığının yüzdesi olarak istenir
        vars: { w: { values: [0.1, 0.2, 0.25, 0.5] }, f: { values: [0.4, 0.5, 0.6, 0.8] }, pct: "100 * f", a: "10 * f", r: "a / (w * w)", Tp: "6 / w", v: "w * r", m: { values: [50, 60, 70, 80] } },
        where: ["r >= 64", "r <= 1000", "abs(r - round(r)) < 0.000001"],
        text: T("Uzayda, ağırlıksız ortamda bulunan halka biçimli bir uzay istasyonu, merkezinden geçen eksen çevresinde sabit açısal hızla döndürülerek içinde “yapay ağırlık” oluşturuluyor. Astronotlar halkanın dış duvarını zemin olarak kullanıyor; zeminin dönme eksenine uzaklığı {r} m'dir. Astronotların zemine, Dünya'daki ağırlıklarının yüzde {pct} kadar bir kuvvetle bastırılması isteniyor. (g = 10 m/s², π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
          "A ring-shaped space station far from any planet (weightless conditions) is spun at a constant angular speed about an axis through its centre to create “artificial gravity” inside. The astronauts use the outer wall of the ring as the floor; the floor is {r} m from the rotation axis. The astronauts should be pressed against the floor with a force equal to {pct}% of their weight on Earth. (g = 10 m/s², π = 3) Answer the following questions.",
          "Eine ringförmige Raumstation in Schwerelosigkeit wird mit konstanter Winkelgeschwindigkeit um eine Achse durch ihren Mittelpunkt gedreht, um innen „künstliche Schwerkraft“ zu erzeugen. Die Astronauten nutzen die Außenwand des Rings als Boden; der Boden ist {r} m von der Drehachse entfernt. Die Astronauten sollen mit einer Kraft von {pct} % ihres Gewichts auf der Erde gegen den Boden gedrückt werden. (g = 10 m/s², π = 3) Beantworte die folgenden Fragen."),
        parts: [
          { solution: T("Gereken ivme a = {pct}/100 · g = {a} m/s². a = ω²·r → ω = √(a / r) = √({a} / {r}) = {w:2} rad/s", "Required acceleration a = {pct}/100 · g = {a} m/s². a = ω²·r → ω = √(a / r) = √({a} / {r}) = {w:2} rad/s", "Nötige Beschleunigung a = {pct}/100 · g = {a} m/s². a = ω²·r → ω = √(a / r) = √({a} / {r}) = {w:2} rad/s") },
          {}, {},
          { text: T("Kütlesi {m} kg olan astronotun Dünya'daki ağırlığı kaç N'dir ve istasyonda zemine uyguladığı kuvvet (zeminin tepkisi) kaç N olur? Zemine uygulanan kuvveti yazınız.", "What is the weight of an astronaut of mass {m} kg on Earth, and what force does the astronaut exert on the floor (normal force) in the station? Give the force on the floor.", "Wie groß ist das Gewicht eines Astronauten der Masse {m} kg auf der Erde und welche Kraft (Normalkraft) übt er in der Station auf den Boden aus? Gib die Kraft auf den Boden an."),
            solution: T("Dünya'daki ağırlık W = m·g = {m} · 10 = {=m*10} N. İstasyonda N = m·ω²·r = m·a = {m} · {a} = {=m*a} N; bu, W'nin yüzde {pct} kadarıdır.", "Weight on Earth W = m·g = {m} · 10 = {=m*10} N. In the station N = m·ω²·r = m·a = {m} · {a} = {=m*a} N, which is {pct}% of W.", "Gewicht auf der Erde W = m·g = {m} · 10 = {=m*10} N. In der Station N = m·ω²·r = m·a = {m} · {a} = {=m*a} N, das sind {pct} % von W.") },
          { text: T("Aynı yapay ağırlık için istasyonun yarıçapı iki katına çıkarılırsa gereken açısal hız nasıl değişir?", "For the same artificial gravity, if the radius of the station is doubled, how does the required angular speed change?", "Wie ändert sich die nötige Winkelgeschwindigkeit bei gleicher künstlicher Schwerkraft, wenn der Radius der Station verdoppelt wird?"),
            change: { before: "w", after: "w / sqrt(2)" },
            solution: T("ω = √(a / r): a aynı, r iki katına çıkarsa ω, √2 kat küçülür ({w:2} rad/s → {=w/1.41421356:2} rad/s): azalır.", "ω = √(a / r): with the same a and r doubled, ω becomes √2 times smaller ({w:2} rad/s → {=w/1.41421356:2} rad/s): decreases.", "ω = √(a / r): Bei gleichem a und doppeltem r wird ω um den Faktor √2 kleiner ({w:2} rad/s → {=w/1.41421356:2} rad/s): nimmt ab.") },
          {},
        ],
      },
      { // 5: iki güverteli istasyon: iç güvertedeki ivme ve kuvvet
        vars: { w: { values: [0.1, 0.2, 0.25, 0.5] }, a: { values: [4, 5, 8, 10] }, r: "a / (w * w)", kk: { values: [0.5, 0.8] }, rin: "kk * r", ain: "a * kk", vin: "w * r * kk", Tp: "6 / w", m: { values: [50, 60, 70, 80] } },
        where: ["r >= 64", "r <= 1000", "abs(r - round(r)) < 0.000001", "abs(rin - round(rin)) < 0.000001"],
        text: T("Uzayda, ağırlıksız ortamda bulunan halka biçimli bir uzay istasyonunun iki güvertesi vardır: dönme eksenine {r} m uzaklıktaki dış güverte ve {rin} m uzaklıktaki iç güverte. İstasyon, dış güvertede ivmesi {a} m/s² olan bir yer çekimi hissedilecek biçimde sabit açısal hızla döndürülüyor. (π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
          "A ring-shaped space station far from any planet (weightless conditions) has two decks: an outer deck {r} m from the rotation axis and an inner deck {rin} m from it. The station is spun at a constant angular speed so that a gravitational field of {a} m/s² is felt on the outer deck. (π = 3) Answer the following questions.",
          "Eine ringförmige Raumstation in Schwerelosigkeit hat zwei Decks: ein äußeres Deck im Abstand {r} m von der Drehachse und ein inneres Deck im Abstand {rin} m. Die Station wird mit konstanter Winkelgeschwindigkeit so gedreht, dass auf dem Außendeck ein Schwerefeld von {a} m/s² zu spüren ist. (π = 3) Beantworte die folgenden Fragen."),
        parts: [
          { text: T("İstasyonun açısal hızı kaç rad/s olmalıdır?", "What angular speed, in rad/s, must the station have?", "Welche Winkelgeschwindigkeit in rad/s muss die Station haben?") },
          { answer: "ain", unit: "m/s²", decimals: 1, text: T("İç güvertede duran astronotun merkezcil ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the centripetal acceleration of an astronaut standing on the inner deck, in m/s²?", "Wie groß ist der Betrag der Zentripetalbeschleunigung eines Astronauten auf dem Innendeck in m/s²?"),
            solution: T("a = ω²·r<sub>iç</sub> = {w:2}² · {rin} = {ain:1} m/s² (dış güverteyle oranı {kk})", "a = ω²·r<sub>inner</sub> = {w:2}² · {rin} = {ain:1} m/s² (ratio to the outer deck: {kk})", "a = ω²·r<sub>innen</sub> = {w:2}² · {rin} = {ain:1} m/s² (Verhältnis zum Außendeck: {kk})") },
          { answer: "vin", decimals: 1, text: T("İç güvertedeki bir noktanın çizgisel sürati kaç m/s'dir?", "What is the linear speed of a point on the inner deck, in m/s?", "Wie groß ist die Bahngeschwindigkeit eines Punkts auf dem Innendeck in m/s?"),
            solution: T("v = ω·r<sub>iç</sub> = {w:2} · {rin} = {vin:1} m/s", "v = ω·r<sub>inner</sub> = {w:2} · {rin} = {vin:1} m/s", "v = ω·r<sub>innen</sub> = {w:2} · {rin} = {vin:1} m/s") },
          { answer: "m * ain", decimals: 1, text: T("Kütlesi {m} kg olan astronot iç güvertedeyken zeminin ona uyguladığı tepki kuvveti kaç N'dir?", "What normal force, in N, does the floor exert on an astronaut of mass {m} kg standing on the inner deck?", "Welche Normalkraft in N übt der Boden auf einen Astronauten der Masse {m} kg auf dem Innendeck aus?"),
            solution: T("N = m·ω²·r<sub>iç</sub> = m·a<sub>iç</sub> = {m} · {ain:1} = {=m*ain:1} N", "N = m·ω²·r<sub>inner</sub> = m·a<sub>inner</sub> = {m} · {ain:1} = {=m*ain:1} N", "N = m·ω²·r<sub>innen</sub> = m·a<sub>innen</sub> = {m} · {ain:1} = {=m*ain:1} N") },
          { text: T("Astronot iç güverteden dış güverteye inerse (istasyonun açısal hızı aynı kalır) zemine uyguladığı kuvvet nasıl değişir?", "If the astronaut moves from the inner deck to the outer deck (the station's angular speed stays the same), how does the force on the floor change?", "Wie ändert sich die Kraft auf den Boden, wenn der Astronaut vom Innendeck zum Außendeck geht (die Winkelgeschwindigkeit der Station bleibt gleich)?"),
            change: { before: "m * ain", after: "m * a" },
            solution: T("N = m·ω²·r; ω aynı, r büyür → N artar ({=m*ain:1} N → {=m*a} N).", "N = m·ω²·r; ω is the same and r increases → N increases ({=m*ain:1} N → {=m*a} N).", "N = m·ω²·r; ω bleibt gleich, r wächst → N nimmt zu ({=m*ain:1} N → {=m*a} N).") },
          {},
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-cembersel-iki-cisim-ic-ip": {
      tr: [
        "Açısal hız: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. Cisimler aynı doğru üzerinde kaldığından ikisinin de açısal hızı aynıdır.",
        "Dış cisim L: ona yalnız K–L ipi etki eder ve merkezcil kuvveti sağlar: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "İç cisim K: O–K ipi içeri, K–L ipi dışarı çeker; farkları K'nin merkezcil kuvvetidir: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Sık hatalar: yalnız dış ipin gerilmesini bulmak; iki cismi aynı yarıçapta sanmak; ω'nın karesini almamak.)",
      ],
      en: [
        "Angular speed: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. The objects stay on one line, so both have the same angular speed.",
        "Outer object L: only string K–L acts on it and provides its centripetal force: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "Inner object K: string O–K pulls inwards, string K–L outwards; the difference is K's centripetal force: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Common mistakes: finding only the tension in the outer string; putting both objects at the same radius; not squaring ω.)",
      ],
      de: [
        "Winkelgeschwindigkeit: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s. Die Körper bleiben auf einer Geraden, haben also dieselbe Winkelgeschwindigkeit.",
        "Äußerer Körper L: Nur der Faden K–L wirkt auf ihn und liefert die Zentripetalkraft: F<sub>KL</sub> = m<sub>L</sub>·ω²·r<sub>L</sub> = {m2} · {w}² · {r2} = {=d1:2} N.",
        "Innerer Körper K: Faden O–K zieht nach innen, Faden K–L nach außen; die Differenz ist die Zentripetalkraft von K: F<sub>OK</sub> − F<sub>KL</sub> = m<sub>K</sub>·ω²·r<sub>K</sub> = {m1} · {w}² · {r1} = {=d4:2} N.",
        "F<sub>OK</sub> = {=d4:2} + {=d1:2} = {F:1} N. (Häufige Fehler: nur die Kraft im äußeren Faden bestimmen; beide Körper auf denselben Radius setzen; ω nicht quadrieren.)",
      ],
    },
    "fiz11-cembersel-masa-delik-asili-cisim": {
      tr: [
        "Asılı cisim hareketsiz, yani dengededir: ipteki gerilme kuvveti ağırlığına eşittir: F = M·g = {M} · 10 = {=M*10} N.",
        "Aynı ip masadaki cismi deliğe doğru çeker; masadaki cisim için merkezcil kuvveti bu gerilme sağlar (masa sürtünmesiz, cismin ağırlığı ile masanın tepkisi birbirini dengeler): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Sık hatalar: kütleleri ters yazmak; karekök almamak; masadaki cismin ağırlığını da merkezcil kuvvete katmak.)",
      ],
      en: [
        "The hanging object is at rest, i.e. in equilibrium: the tension equals its weight: F = M·g = {M} · 10 = {=M*10} N.",
        "The same string pulls the object on the table towards the hole; this tension provides its centripetal force (the table is frictionless; the weight of the object and the normal force of the table cancel): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Common mistakes: swapping the masses; not taking the square root; adding the weight of the object on the table to the centripetal force.)",
      ],
      de: [
        "Der hängende Körper ruht, ist also im Gleichgewicht: Die Fadenkraft ist gleich seiner Gewichtskraft: F = M·g = {M} · 10 = {=M*10} N.",
        "Derselbe Faden zieht den Körper auf dem Tisch zum Loch; diese Fadenkraft liefert seine Zentripetalkraft (der Tisch ist reibungsfrei; Gewichtskraft und Normalkraft des Tisches heben sich auf): F = m·v² / r.",
        "{=M*10} = {m} · v² / {r} → v² = {=M*10} · {r} / {m} = {=M*10*r/m:2} → v = {v:1} m/s. (Häufige Fehler: die Massen vertauschen; die Wurzel nicht ziehen; die Gewichtskraft des Körpers auf dem Tisch zur Zentripetalkraft addieren.)",
      ],
    },
    "fiz11-cembersel-dunya-enlem-yargi": {
      tr: [
        "Dünya'nın üzerindeki bütün noktalar bir turu aynı sürede (24 saatte) tamamlar; periyotları ve açısal hızları (ω = 2π / T) eşittir → I. yargı {if:s1|doğru|yanlış}.",
        "Noktalar dönme eksenine dik çemberler çizer. K'nin çemberinin yarıçapı R = 6400 km, L'ninki R·cos {phi}° = {cphi}·R'dir. ω aynı olduğundan v = ω·r ve a = ω²·r yarıçapla orantılıdır: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/sa → v<sub>L</sub> = {vc} km/sa. → II. yargı {if:s2|doğru|yanlış}. ({if:q == 2|{vs}|{sphi}} değeri, uzaklığı sinüsle hesaplamaktan gelir.)",
        "Merkezcil ivme, noktanın çizdiği çemberin merkezine, yani dönme eksenine dik olarak eksene doğrudur; L ekvatorda olmadığından bu yön Dünya'nın merkezine doğru değildir. Büyüklüğü a = ω²·r olduğundan L'ninki K'ninkinden küçüktür. → III. yargı {if:s3|yanlış|doğru}.",
      ],
      en: [
        "All points on the Earth complete one turn in the same time (24 hours); their periods and angular speeds (ω = 2π / T) are equal → statement I is {if:s1|true|false}.",
        "The points move on circles perpendicular to the rotation axis. K's circle has radius R = 6400 km, L's has R·cos {phi}° = {cphi}·R. Since ω is the same, v = ω·r and a = ω²·r are proportional to the radius: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/h → v<sub>L</sub> = {vc} km/h. → statement II is {if:s2|true|false}. (The value {if:q == 2|{vs}|{sphi}} comes from using the sine for the distance.)",
        "The centripetal acceleration points to the centre of the point's circle, i.e. perpendicular to the rotation axis towards the axis; since L is not on the equator, this is not towards the centre of the Earth. Its magnitude is a = ω²·r, so L's is smaller than K's. → statement III is {if:s3|false|true}.",
      ],
      de: [
        "Alle Punkte der Erde brauchen für eine Umdrehung dieselbe Zeit (24 Stunden); ihre Perioden und Winkelgeschwindigkeiten (ω = 2π / T) sind gleich → Aussage I ist {if:s1|richtig|falsch}.",
        "Die Punkte bewegen sich auf Kreisen senkrecht zur Drehachse. Der Kreis von K hat den Radius R = 6400 km, der von L den Radius R·cos {phi}° = {cphi}·R. Da ω gleich ist, sind v = ω·r und a = ω²·r proportional zum Radius: v<sub>L</sub> / v<sub>K</sub> = a<sub>L</sub> / a<sub>K</sub> = {cphi}. v<sub>K</sub> = 2πR / T = 2 · 3 · 6400 / 24 = 1600 km/h → v<sub>L</sub> = {vc} km/h. → Aussage II ist {if:s2|richtig|falsch}. (Der Wert {if:q == 2|{vs}|{sphi}} entsteht, wenn man den Abstand mit dem Sinus berechnet.)",
        "Die Zentripetalbeschleunigung zeigt zum Mittelpunkt des Kreises des Punktes, also senkrecht zur Drehachse zur Achse hin; da L nicht auf dem Äquator liegt, zeigt sie nicht zum Erdmittelpunkt. Ihr Betrag ist a = ω²·r, also ist sie bei L kleiner als bei K. → Aussage III ist {if:s3|falsch|richtig}.",
      ],
    },
    "fiz11-cembersel-yaricap-periyot-degisim": {
      tr: [
        "Bağıntılar (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "Açısal hız yalnız periyoda bağlıdır: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "Çizgisel sürat r / T ile orantılıdır: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "Merkezcil ivme r / T² ile orantılıdır: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Sık hata: yarıçap artınca açısal hızın da arttığını sanmak; ivmede T'nin karesini unutmak.)",
      ],
      en: [
        "Relations (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "The angular speed depends only on the period: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "The linear speed is proportional to r / T: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "The centripetal acceleration is proportional to r / T²: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Common mistakes: thinking a larger radius also increases the angular speed; forgetting to square T in the acceleration.)",
      ],
      de: [
        "Beziehungen (π = 3): ω = 2π / T, v = 2π·r / T, a = ω²·r = 4π²·r / T².",
        "Die Winkelgeschwindigkeit hängt nur von der Periode ab: {=6/T1:2} rad/s → {=6/T2:2} rad/s.",
        "Die Bahngeschwindigkeit ist proportional zu r / T: {=6*r1/T1:2} m/s → {=6*r2/T2:2} m/s.",
        "Die Zentripetalbeschleunigung ist proportional zu r / T²: {=36*r1/(T1*T1):2} m/s² → {=36*r2/(T2*T2):2} m/s². (Häufige Fehler: annehmen, ein größerer Radius erhöhe auch die Winkelgeschwindigkeit; T bei der Beschleunigung nicht quadrieren.)",
      ],
    },
  });
})();
