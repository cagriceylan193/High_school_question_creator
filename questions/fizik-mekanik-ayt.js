// FİZİK · AYT mekanik (4. tur kalıplar).
//   Sürtünmeli yüzeyde itilen üç blokta temas kuvveti (Maarif 2026, 11. sınıf FİZ.11.1.5; şekilli);
//   eğik düzlemde kayan blokta kütle/sürtünme/açı/gezegen değişince ivme, sürtünme ve tepki kuvveti
//   (artar/azalır/değişmez; FİZ.11.1.7); eğik atılan topun duvara çarptığı yükseklik (şekilli; FİZ.11.1.3).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (her blok için ayrı serbest cisim denklemi, adım adım atış benzetimi).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Üç blokta temas kuvveti (şekilli) ----------
  // a = F/M − μ·g ; j. arayüzdeki temas kuvveti N = m_ön·(a + μ·g) = F·m_ön / M (μ sadeleşir).
  QB.add({
    id: "fiz11-newton-uc-blok-temas-kuvveti",
    subject: "fizik", topic: "kuvvet", grade: 11, level: 3,
    outcome: "FİZ.11.1.5", beceri: ["KB2.14"],
    vars: {
      m1: { values: [1, 2, 3, 4, 5] }, m2: { values: [1, 2, 3, 4, 5] }, m3: { values: [1, 2, 3, 4, 5] },
      mu: { values: [0.1, 0.2, 0.3] },
      F: { values: [24, 30, 36, 48, 60, 72] },
      j: { values: [1, 2] },
      M: "m1 + m2 + m3",
      mf: "if(j == 1, m2 + m3, m3)",       // arayüzün önündeki (itilen) kütle
      mb: "M - mf",                        // arayüzün arkasındaki kütle
      a: "F / M - mu * 10",
      N: "F * mf / M",
      d1: "F * mb / M",                    // arkadaki kütleyle oran
      d2: "mf * a",                        // öndeki blokların sürtünmesi unutuldu
      d3: "F / 3",                         // eşit paylaşım
      d4: "mf * (a + 2 * mu * 10)",        // sürtünme iki kez eklendi
    },
    where: ["a >= 1", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
    answer: "N", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg olan üç blok yatay bir zeminde yan yana durmaktadır. Birinci bloğa yatay {F} N'luk kuvvet uygulanınca bloklar birlikte hızlanıyor. Her blok ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre {if:j == 1|1. ve 2.|2. ve 3.} bloklar arasındaki temas kuvveti kaç N'dur? (g = 10 m/s²)",
      "Three blocks with masses m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg stand side by side on a horizontal floor. When a horizontal force of {F} N is applied to the first block, the blocks accelerate together. If the coefficient of kinetic friction between each block and the floor is {mu}, what is the contact force between blocks {if:j == 1|1 and 2|2 and 3}, in N? (g = 10 m/s²)",
      "Drei Klötze mit den Massen m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg stehen nebeneinander auf einem waagerechten Boden. Wird auf den ersten Klotz eine waagerechte Kraft von {F} N ausgeübt, beschleunigen die Klötze gemeinsam. Die Gleitreibungszahl zwischen jedem Klotz und dem Boden beträgt {mu}. Wie groß ist die Kontaktkraft zwischen den Klötzen {if:j == 1|1 und 2|2 und 3} in N? (g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 130);
      const yg = 100, w = (m) => 34 + 8 * m, h = (m) => 26 + 6 * m;
      let x = 70;
      s.add(f.ground(10, 310, yg), f.arrow(16, yg - 22, x - 2, yg - 22, "acc", 9), f.text(f.dimHalo ? 10 : 30, yg - 38, "F = " + f.n(v.F) + " N", { cls: "mut", a: "start" }));
      [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
        s.add(f.box(x, yg - h(m), w(m), h(m), m + " kg"), f.text(x + w(m) / 2, yg + 14, n, { cls: "b" }));
        x += w(m);
      });
      s.add(f.text(306, yg + 26, "μ = " + f.n(v.mu), { cls: "mut", a: "end" }));
      return s;
    },
    // Kurgular (yalnız v2): k1 = ana kalıp; k2 rampada yukarı itilen koliler (37°, sürtünmeli); k3 forkliftin düşey kaldırdığı
    // üst üste sandıklar; k4 sürtünmesiz rayda dinamik arabaları; k5 karda kayarken önden yavaşlatılan kızaklar (N = F·m_arka/M).
    scenarios: [
      {},
      { // k2: yükleme rampası, koliler yukarı itiliyor — a = F/M − g(sin37° + μ·cos37°), N = F·m_ön/M
        vars: {
          m1: { values: [2, 3, 4, 5, 6] }, m2: { values: [2, 3, 4, 5, 6] }, m3: { values: [2, 3, 4, 5, 6] },
          mu: { values: [0.25, 0.5] },
          F: { values: [120, 150, 180, 240] },
          j: { values: [1, 2] },
          M: "m1 + m2 + m3", mf: "if(j == 1, m2 + m3, m3)", mb: "M - mf",
          a: "F / M - 6 - 8 * mu",
          N: "F * mf / M",
          d1: "F * mb / M",                    // alttaki kütleyle oran
          d2: "mf * a",                        // ağırlık bileşeni ve sürtünme unutuldu
          d3: "F / 3",                         // eşit paylaşım
          d4: "mf * (a + 6)",                  // sürtünme unutuldu
        },
        where: ["a >= 1", "a <= 8", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Eğim açısı 37° olan bir yükleme rampasında kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg olan üç koli, rampa boyunca birbirine değecek biçimde art arda dizilmiştir. Bir işçi en alttaki 1. koliyi rampaya paralel {F} N'luk kuvvetle iterek kolileri birlikte yukarı doğru hızlandırıyor. Her koli ile rampa arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre {if:j == 1|1. ve 2.|2. ve 3.} koliler arasındaki temas kuvveti kaç N'dur? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8)",
          "On a loading ramp inclined at 37°, three parcels with masses m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg are lined up along the ramp, touching each other. A worker pushes the lowest parcel 1 with a force of {F} N parallel to the ramp, so the parcels speed up together up the ramp. If the coefficient of kinetic friction between each parcel and the ramp is {mu}, what is the contact force between parcels {if:j == 1|1 and 2|2 and 3}, in N? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8)",
          "Auf einer um 37° geneigten Laderampe liegen drei Pakete mit den Massen m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg hintereinander entlang der Rampe und berühren sich. Ein Arbeiter schiebt das unterste Paket 1 mit einer Kraft von {F} N parallel zur Rampe, sodass die Pakete gemeinsam rampenaufwärts beschleunigen. Die Gleitreibungszahl zwischen jedem Paket und der Rampe beträgt {mu}. Wie groß ist die Kontaktkraft zwischen den Paketen {if:j == 1|1 und 2|2 und 3} in N? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8)",
        ),
        steps: {
          tr: [
            "Tüm sistem (rampa boyunca): F − M·g·sin37° − μ·M·g·cos37° = M·a → a = {F} / {M} − 6 − {=8*mu} = {a} m/s².",
            "Arayüzün üstündeki kütle {mf} kg; onu yalnız temas kuvveti iter: N − {mf} · 6 − {=8*mu} · {mf} = {mf} · a.",
            "N = {mf} · ({a} + {=6+8*mu}) = {N:1} N (= F · {mf} / {M}; eğim ve sürtünme terimleri sadeleşir).",
          ],
          en: [
            "Whole system (along the ramp): F − M·g·sin37° − μ·M·g·cos37° = M·a → a = {F} / {M} − 6 − {=8*mu} = {a} m/s².",
            "The mass above the interface is {mf} kg; only the contact force pushes it: N − {mf} · 6 − {=8*mu} · {mf} = {mf} · a.",
            "N = {mf} · ({a} + {=6+8*mu}) = {N:1} N (= F · {mf} / {M}; the slope and friction terms cancel).",
          ],
          de: [
            "Gesamtsystem (entlang der Rampe): F − M·g·sin37° − μ·M·g·cos37° = M·a → a = {F} / {M} − 6 − {=8*mu} = {a} m/s².",
            "Oberhalb der Kontaktfläche liegen {mf} kg; nur die Kontaktkraft schiebt sie: N − {mf} · 6 − {=8*mu} · {mf} = {mf} · a.",
            "N = {mf} · ({a} + {=6+8*mu}) = {N:1} N (= F · {mf} / {M}; Hangabtrieb und Reibung kürzen sich).",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(340, 196), o = { x: 64, yb: 172, L: 210, aci: 37, aciEt: "37°", zemin: true };
          const A = (37 * Math.PI) / 180, ux = Math.cos(A), uy = -Math.sin(A), nx = -Math.sin(A), ny = -Math.cos(A);
          s.add(f.egikDuzlem(o));
          const w = (m) => 24 + 5 * m, h = (m) => 16 + 3 * m;
          let d = 78;                                           // eğik yüzeyde dipten px
          const P = (p, u, q) => [p[0] + u * ux + q * nx, p[1] + u * uy + q * ny];
          const B = f.egikNokta(o, 0);
          const a0 = P(B, 18, 12), a1 = P(B, d - 3, 12);
          s.add(f.arrow(a0[0], a0[1], a1[0], a1[1], "acc", 8));
          const t0 = P(B, 30, 32);
          s.add(f.text(t0[0], t0[1], "F = " + f.n(v.F) + " N", { cls: "mut", halo: true, a: "end" }));
          [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
            const c = [P(B, d, 0), P(B, d + w(m), 0), P(B, d + w(m), h(m)), P(B, d, h(m))];
            const mid = P(B, d + w(m) / 2, h(m) / 2), top = P(B, d + w(m) / 2, h(m) + 11);
            s.add(f.poly(c), f.text(mid[0], mid[1], m + " kg"), f.text(top[0], top[1], n, { cls: "b" }));
            d += w(m);
          });
          s.add(f.text(o.x + o.L - 8, o.yb - 12, "μ = " + f.n(v.mu), { cls: "mut", a: "end" }));
          return s;
        },
      },
      { // k3: forklift üst üste üç sandığı düşey kaldırıyor — a = F/M − g, N = F·m_üst/M
        vars: {
          m1: { values: [10, 15, 20, 25, 30] }, m2: { values: [10, 15, 20, 25, 30] }, m3: { values: [10, 15, 20, 25, 30] },
          F: { values: [900, 1000, 1200, 1500, 1800] },
          j: { values: [1, 2] },
          M: "m1 + m2 + m3", mf: "if(j == 1, m2 + m3, m3)", mb: "M - mf",
          a: "F / M - 10",
          N: "F * mf / M",
          d1: "F * mb / M",                    // alttaki kütleyle oran
          d2: "mf * a",                        // ağırlık unutuldu
          d3: "mf * 10",                       // yalnız üstteki ağırlık (ivme unutuldu)
          d4: "F / 3",                         // eşit paylaşım
        },
        where: ["a >= 0.5", "a <= 5", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Bir forklift, üst üste konmuş üç sandığı çatalıyla en alttakinin altından tutarak kaldırıyor. Alttan üste doğru sandıkların kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg'dır. Çatal en alttaki 1. sandığa düşey yukarı {F} N'luk kuvvet uyguladığında sandıklar birlikte yukarı doğru hızlanıyor. Buna göre {if:j == 1|1. ve 2.|2. ve 3.} sandıklar arasındaki temas kuvveti kaç N'dur? (g = 10 m/s²)",
          "A forklift lifts three crates stacked on top of each other, holding them with its fork under the lowest one. From bottom to top the masses of the crates are m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg. When the fork exerts a vertical upward force of {F} N on the lowest crate 1, the crates speed up upwards together. What is the contact force between crates {if:j == 1|1 and 2|2 and 3}, in N? (g = 10 m/s²)",
          "Ein Gabelstapler hebt drei übereinander gestapelte Kisten an, indem er sie mit der Gabel unter der untersten hält. Von unten nach oben haben die Kisten die Massen m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg. Übt die Gabel auf die unterste Kiste 1 eine senkrecht nach oben gerichtete Kraft von {F} N aus, beschleunigen die Kisten gemeinsam nach oben. Wie groß ist die Kontaktkraft zwischen den Kisten {if:j == 1|1 und 2|2 und 3} in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: [
            "Tüm sistem (düşey): F − M·g = M·a → a = {F} / {M} − 10 = {a} m/s².",
            "Arayüzün üstündeki kütle {mf} kg; onu yalnız temas kuvveti taşır: N − {mf} · 10 = {mf} · a.",
            "N = {mf} · ({a} + 10) = {N:1} N (= F · {mf} / {M}).",
          ],
          en: [
            "Whole system (vertical): F − M·g = M·a → a = {F} / {M} − 10 = {a} m/s².",
            "The mass above the interface is {mf} kg; only the contact force holds it up: N − {mf} · 10 = {mf} · a.",
            "N = {mf} · ({a} + 10) = {N:1} N (= F · {mf} / {M}).",
          ],
          de: [
            "Gesamtsystem (senkrecht): F − M·g = M·a → a = {F} / {M} − 10 = {a} m/s².",
            "Oberhalb der Kontaktfläche liegen {mf} kg; nur die Kontaktkraft trägt sie: N − {mf} · 10 = {mf} · a.",
            "N = {mf} · ({a} + 10) = {N:1} N (= F · {mf} / {M}).",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(320, 230), yg = 214, yf = 176, xm = 96, cx = 168;
          const w = (m) => 56 + 1.2 * m, h = (m) => 20 + 0.8 * m;
          s.add(f.ground(10, 310, yg), f.line(xm, yg, xm, 24, "ln thick"), f.line(xm, yf, cx + 60, yf, "ln thick"));
          s.add(f.arrow(cx, yg - 2, cx, yf + 3, "acc", 8), f.text(cx + 10, (yg + yf) / 2, "F = " + f.n(v.F) + " N", { cls: "mut", halo: true, a: "start" }));
          let y = yf;
          [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
            y -= h(m);
            s.add(f.box(cx - w(m) / 2, y, w(m), h(m), m + " kg"), f.text(cx + w(m) / 2 + 12, y + h(m) / 2, n, { cls: "b" }));
          });
          return s;
        },
      },
      { // k4: sürtünmesiz rayda üç dinamik arabası — a = F/M, N = F·m_ön/M
        vars: {
          m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, m3: { values: [0.5, 1, 1.5, 2] },
          F: { values: [3, 4.5, 6, 9] },
          j: { values: [1, 2] },
          M: "m1 + m2 + m3", mf: "if(j == 1, m2 + m3, m3)", mb: "M - mf", mo: "if(j == 1, m3, m2 + m3)",
          a: "F / M",
          N: "F * mf / M",
          d1: "F * mb / M",                    // arkadaki kütleyle oran
          d2: "F",                             // kuvvetin tamamı iletilir sanıldı
          d3: "F / 3",                         // eşit paylaşım
          d4: "F * mo / M",                    // diğer arayüz
        },
        where: ["a >= 0.5", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Sürtünmesi önemsiz yatay bir rayda kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg olan üç dinamik arabası birbirine değecek biçimde durmaktadır. Bir öğrenci 1. arabayı yatay {F} N'luk kuvvetle iterek arabaları birlikte hızlandırıyor. Buna göre {if:j == 1|1. ve 2.|2. ve 3.} arabalar arasındaki temas kuvveti kaç N'dur?",
          "Three dynamics carts with masses m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg stand touching each other on a horizontal track with negligible friction. A student pushes cart 1 with a horizontal force of {F} N, so the carts speed up together. What is the contact force between carts {if:j == 1|1 and 2|2 and 3}, in N?",
          "Auf einer waagerechten Schiene mit vernachlässigbarer Reibung stehen drei Fahrbahnwagen mit den Massen m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg und berühren sich. Eine Schülerin schiebt Wagen 1 mit einer waagerechten Kraft von {F} N, sodass die Wagen gemeinsam beschleunigen. Wie groß ist die Kontaktkraft zwischen den Wagen {if:j == 1|1 und 2|2 und 3} in N?",
        ),
        steps: {
          tr: [
            "Sürtünme yok; tüm sistem: F = M·a → a = {F} / {M} = {a} m/s².",
            "Arayüzün önündeki kütle {mf} kg; onu yalnız temas kuvveti iter: N = {mf} · a.",
            "N = {mf} · {a} = {N:1} N (= F · {mf} / {M}).",
          ],
          en: [
            "No friction; whole system: F = M·a → a = {F} / {M} = {a} m/s².",
            "The mass in front of the interface is {mf} kg; only the contact force pushes it: N = {mf} · a.",
            "N = {mf} · {a} = {N:1} N (= F · {mf} / {M}).",
          ],
          de: [
            "Keine Reibung; Gesamtsystem: F = M·a → a = {F} / {M} = {a} m/s².",
            "Vor der Kontaktfläche liegen {mf} kg; nur die Kontaktkraft schiebt sie: N = {mf} · a.",
            "N = {mf} · {a} = {N:1} N (= F · {mf} / {M}).",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(340, 128), yg = 100, hc = 38, w = (m) => 52 + 10 * m;
          let x = 76;
          s.add(f.line(10, yg, 330, yg, "ln thick"), f.arrow(20, yg - 23, x - 2, yg - 23, "acc", 8), f.text(20, yg - 42, "F = " + f.n(v.F) + " N", { cls: "mut", a: "start" }));
          [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
            s.add(f.nesne("cart", x, yg - hc, w(m), hc, f.n(m) + " kg"), f.text(x + w(m) / 2, yg - hc - 12, n, { cls: "b" }));
            x += w(m);
          });
          return s;
        },
      },
      { // k5: karda kayan üç kızak, öndeki önden yavaşlatılıyor — a = F/M + μg (yavaşlama), N = F·m_arka/M
        vars: {
          m1: { values: [4, 5, 6, 8, 10] }, m2: { values: [4, 5, 6, 8, 10] }, m3: { values: [4, 5, 6, 8, 10] },
          mu: { values: [0.05, 0.1] },
          F: { values: [24, 30, 36, 48, 60] },
          j: { values: [1, 2] },
          M: "m1 + m2 + m3", mb: "if(j == 1, m1, m1 + m2)", mf: "M - mb",
          a: "F / M + mu * 10",
          N: "F * mb / M",
          d1: "F * mf / M",                    // itilen sistemdeki gibi öndeki kütleyle oran
          d2: "mb * a",                        // arkadakilerin sürtünmesi unutuldu
          d3: "F / 3",                         // eşit paylaşım
          d4: "mb * (a + mu * 10)",            // sürtünme yanlış yönde
        },
        where: ["a <= 6", exact("N", 1), exact("a", 2), ...distinct(["N", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Karla kaplı yatay bir zeminde, arkadan öne doğru 1, 2 ve 3 numaralı üç yük kızağı birbirine değerek sağa doğru birlikte kaymaktadır; kızakların kütleleri m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg ve m<sub>3</sub> = {m3} kg'dır. Öndeki 3. kızağa, karşısında duran bir kişi hareket yönüne zıt yatay {F} N'luk kuvvet uygulayarak kızakları birlikte yavaşlatıyor. Her kızak ile kar arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre {if:j == 1|1. ve 2.|2. ve 3.} kızaklar arasındaki temas kuvveti kaç N'dur? (g = 10 m/s²)",
          "On a horizontal snow-covered ground, three cargo sleds numbered 1, 2 and 3 from back to front slide together to the right, touching each other; their masses are m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg and m<sub>3</sub> = {m3} kg. A person standing in front exerts a horizontal force of {F} N opposite to the motion on the front sled 3, so the sleds slow down together. If the coefficient of kinetic friction between each sled and the snow is {mu}, what is the contact force between sleds {if:j == 1|1 and 2|2 and 3}, in N? (g = 10 m/s²)",
          "Auf einem waagerechten, schneebedeckten Boden gleiten drei Lastschlitten, von hinten nach vorn mit 1, 2 und 3 nummeriert, einander berührend gemeinsam nach rechts; ihre Massen sind m<sub>1</sub> = {m1} kg, m<sub>2</sub> = {m2} kg und m<sub>3</sub> = {m3} kg. Eine vorn stehende Person übt auf den vorderen Schlitten 3 eine waagerechte Kraft von {F} N entgegen der Bewegung aus, sodass die Schlitten gemeinsam langsamer werden. Die Gleitreibungszahl zwischen jedem Schlitten und dem Schnee beträgt {mu}. Wie groß ist die Kontaktkraft zwischen den Schlitten {if:j == 1|1 und 2|2 und 3} in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: [
            "Tüm sistem yavaşlıyor: F + μ·M·g = M·a → a = {F} / {M} + {=mu*10} = {a} m/s² (yavaşlama).",
            "Arayüzün arkasındaki kütle {mb} kg; onu temas kuvveti (geriye) ve kendi sürtünmesi yavaşlatır: N + μ · {mb} · 10 = {mb} · a.",
            "N = {mb} · ({a} − {=mu*10}) = {N:1} N (= F · {mb} / {M}; bu kez arkadaki kütleyle orantılı).",
          ],
          en: [
            "The whole system slows down: F + μ·M·g = M·a → a = {F} / {M} + {=mu*10} = {a} m/s² (deceleration).",
            "The mass behind the interface is {mb} kg; the contact force (backwards) and its own friction slow it down: N + μ · {mb} · 10 = {mb} · a.",
            "N = {mb} · ({a} − {=mu*10}) = {N:1} N (= F · {mb} / {M}; this time proportional to the mass behind).",
          ],
          de: [
            "Das Gesamtsystem wird langsamer: F + μ·M·g = M·a → a = {F} / {M} + {=mu*10} = {a} m/s² (Verzögerung).",
            "Hinter der Kontaktfläche liegen {mb} kg; Kontaktkraft (nach hinten) und eigene Reibung bremsen sie: N + μ · {mb} · 10 = {mb} · a.",
            "N = {mb} · ({a} − {=mu*10}) = {N:1} N (= F · {mb} / {M}; diesmal proportional zur hinteren Masse).",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(340, 150), yg = 108, w = (m) => 36 + 3 * m, h = (m) => 30 + m;
          let x = 34;
          s.add(f.zemin("kar", 10, 330, yg));
          const top = yg - h(Math.max(v.m1, v.m2, v.m3));
          s.add(f.arrow(110, top - 30, 180, top - 30, "ln", 8), f.text(188, top - 30, "υ", { cls: "mut", a: "start" }));
          [["1", v.m1], ["2", v.m2], ["3", v.m3]].forEach(([n, m]) => {
            s.add(f.nesne("sled", x, yg - h(m), w(m), h(m), m + " kg"), f.text(x + w(m) / 2, yg - h(m) - 10, n, { cls: "b" }));
            x += w(m);
          });
          const ym = yg - 10 - 12;
          s.add(f.arrow(328, ym, x + 10, ym, "acc", 8), f.text(328, ym - 18, "F = " + f.n(v.F) + " N", { cls: "mut", a: "end" }));
          s.add(f.text(330, yg + 30, "μ = " + f.n(v.mu), { cls: "mut", a: "end" }));
          return s;
        },
      },
    ],
  });

  // Kalıp 2 kurgu sahnesi: eğik düzlem (ölçekli açı) + kayan nesne (blok, kızak, koli, kayakçı, simit) + kütle ve μ etiketi.
  //   c: {aci, yon (1: tepe sağda), obj, kat (yüzeyde kar/su tabakası kalınlığı, px; 0: yok)}
  const egikSahne = (v, f, c) => {
    const s = f.svg(340, 200), A = (c.aci * Math.PI) / 180, L = Math.min(230, 150 / Math.tan(A)), yon = c.yon, kat = c.kat || 0;
    const o = { x: yon > 0 ? 40 : 300 - L, yb: 178, L, aci: c.aci, yon, aciEt: c.aci + "°", zemin: true };
    if (c.obj === "blok") o.blok = { s: 0.55, w: 50, h: 28, et: "" };
    s.add(f.egikDuzlem(o));
    const [px, py] = f.egikNokta(o, 0.55), ux = yon * Math.cos(A), uy = -Math.sin(A), nx = yon > 0 ? -Math.sin(A) : Math.sin(A), ny = -Math.cos(A);
    const P = (u, q) => [px + u * ux + q * nx, py + u * uy + q * ny], rot = -yon * c.aci;
    if (kat) { const a0 = f.egikNokta(o, 0.03), a1 = f.egikNokta(o, 0.97); s.add(f.poly([a0, a1, [a1[0] + kat * nx, a1[1] + kat * ny], [a0[0] + kat * nx, a0[1] + kat * ny]], "liq")); }
    let et = c.obj === "blok" ? P(0, kat + 28 + 18) : null;
    if (c.obj === "kizak") {   // yandan kızak; ön ucu (kıvrık) aşağı yöne bakar
      const B = P(0, kat), w = 50, h = 30;
      s.add(`<g transform="rotate(${rot} ${B[0]} ${B[1]}) translate(${B[0]} 0) scale(${-yon} 1) translate(${-B[0]} 0)">` + f.nesne("sled", B[0] - w / 2, B[1] - h, w, h, "") + "</g>");
      et = P(0, kat + h + 16);
    }
    if (c.obj === "koli") { const C = P(0, 12 * 1.4); s.add(f.simgeBuyuk("crate", C[0], C[1], 1.4, rot)); et = P(0, 62); }
    if (c.obj === "simit") { const C = P(0, 9 * 1.5 + kat); s.add(f.simgeBuyuk("body", C[0], C[1], 1.5, rot)); et = P(0, kat + 27 + 18); }
    if (c.obj === "kayakci") {
      const k0 = P(-26, kat + 2), k1 = P(26, kat + 2), F = P(0, kat + 4);
      s.add(f.line(k0[0], k0[1], k1[0], k1[1], "ln thick"), f.kisi(F[0], F[1], 50, -yon));
      s.add(f.text(F[0] + yon * 16, F[1] - 44, f.n(v.m) + " kg", { halo: true, a: yon > 0 ? "start" : "end" }));
    }
    if (et) s.add(f.text(et[0], et[1], f.n(v.m) + " kg", { halo: true }));
    s.add(f.text(yon > 0 ? o.x + L - 8 : o.x + 8, o.yb - 12, "μ = " + f.n(v.mu), { cls: "mut", a: yon > 0 ? "end" : "start" }));
    return s;
  };

  // ---------- 2) Eğik düzlemde kayan blok: ivme, sürtünme, tepki kuvveti ----------
  // a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ
  // sc 1: kütle 2 katı ; 2: daha pürüzlü yüzey (μ₂) ; 3: eğim 37° → 53° ; 4: aynı düzenek Ay'da (g/6) ; 5: daha kaygan yüzey (μ₂ < μ)
  QB.add({
    id: "fiz11-newton-egik-duzlem-kayan-blok-degisim",
    subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
    outcome: "FİZ.11.1.7", beceri: ["FBAB10"],
    vars: {
      sc: { min: 1, max: 5 },
      m: { values: [2, 4, 5, 10] },
      mu: { values: [0.2, 0.25, 0.3, 0.4] },
      mu2: "pick(sc, mu, mu + 0.2, mu, mu, mu - 0.1)",
      s1: 0.6, c1: 0.8,
      s2: "if(sc == 3, 0.8, 0.6)", c2: "if(sc == 3, 0.6, 0.8)",
      g2: "if(sc == 4, 10 / 6, 10)", m2: "if(sc == 1, 2 * m, m)",
      a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
      f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
      N1: "m * 10 * c1", N2: "m2 * g2 * c2",
    },
    where: ["a2 > 0", "mu2 > 0"],
    changes: [
      { label: T("Bloğun ivmesi", "Acceleration of the block", "Beschleunigung des Klotzes"), before: "a1", after: "a2" },
      { label: T("Bloğa etki eden sürtünme kuvveti", "Friction force on the block", "Reibungskraft auf den Klotz"), before: "f1", after: "f2" },
      { label: T("Yüzeyin bloğa uyguladığı tepki kuvveti", "Normal force of the surface on the block", "Normalkraft der Fläche auf den Klotz"), before: "N1", after: "N2" },
    ],
    text: T(
      "Eğim açısı 37° olan bir eğik düzlemde {m} kg kütleli bir blok aşağı doğru kayarak hızlanıyor; blok ile düzlem arasındaki kinetik sürtünme katsayısı {mu}'{if:mu == 0.2|dir|{if:mu == 0.25|tir|{if:mu == 0.3|dur|tür}}}. " +
        "{if:sc == 1|Bloğun üstüne, kütlesi {m} kg olan ikinci bir blok yapıştırılıyor.|}{if:sc == 2|Düzlemin yüzeyi, sürtünme katsayısı {=mu+0.2} olan daha pürüzlü bir malzemeyle kaplanıyor.|}{if:sc == 3|Aynı yüzeyli düzlemin eğim açısı 53°'ye çıkarılıyor.|}{if:sc == 4|Aynı düzenek Ay'da kuruluyor (Ay'da g, Dünya'dakinin 1/6'sıdır).|}{if:sc == 5|Düzlemin yüzeyi, sürtünme katsayısı {=mu-0.1} olan daha kaygan bir malzemeyle kaplanıyor.|}" +
        " Blok yine aşağı kaydığına göre bloğun ivmesi, bloğa etki eden sürtünme kuvveti ve yüzeyin bloğa uyguladığı tepki kuvveti nasıl değişir? (sin 37° = 0,6; cos 37° = 0,8)",
      "A block of mass {m} kg slides down an incline of 37° and speeds up; the coefficient of kinetic friction between block and incline is {mu}. " +
        "{if:sc == 1|A second block of mass {m} kg is glued on top of the block.|}{if:sc == 2|The surface of the incline is covered with a rougher material with a coefficient of friction of {=mu+0.2}.|}{if:sc == 3|The angle of the same incline is increased to 53°.|}{if:sc == 4|The same setup is built on the Moon (g on the Moon is 1/6 of that on the Earth).|}{if:sc == 5|The surface of the incline is covered with a smoother material with a coefficient of friction of {=mu-0.1}.|}" +
        " The block still slides down. How do its acceleration, the friction force on it and the normal force of the surface on it change? (sin 37° = 0.6; cos 37° = 0.8)",
      "Ein Klotz der Masse {m} kg gleitet eine schiefe Ebene mit 37° Neigung beschleunigt hinab; die Gleitreibungszahl zwischen Klotz und Ebene beträgt {mu}. " +
        "{if:sc == 1|Auf den Klotz wird ein zweiter Klotz der Masse {m} kg geklebt.|}{if:sc == 2|Die Oberfläche der Ebene wird mit einem raueren Material der Reibungszahl {=mu+0.2} belegt.|}{if:sc == 3|Die Neigung derselben Ebene wird auf 53° erhöht.|}{if:sc == 4|Derselbe Aufbau wird auf dem Mond errichtet (g auf dem Mond ist 1/6 des Wertes auf der Erde).|}{if:sc == 5|Die Oberfläche der Ebene wird mit einem glatteren Material der Reibungszahl {=mu-0.1} belegt.|}" +
        " Der Klotz gleitet weiterhin hinab. Wie ändern sich seine Beschleunigung, die Reibungskraft auf ihn und die Normalkraft der Fläche? (sin 37° = 0,6; cos 37° = 0,8)",
    ),
    // Kurgular (yalnız v2): k1 = ana kalıp (şekli eklendi); k2 karlı yamaçta malzeme kızağı; k3 depoda 53° eğimli oluktan kayan paket
    // (kütle yarıya, eğim 37°'ye iner); k4 pistte kayakçı (sırt çantası, mumlanmış kayak); k5 su kaydırağında simit (pompa kapanır).
    scenarios: [
      { figure: (v, f) => egikSahne(v, f, { aci: 37, yon: 1, obj: "blok" }) },
      { // k2: kurtarma ekibinin malzeme kızağı, karlı yamaç (sc: 1 yük 2 katı, 2 sulu kar, 3 yamaç 53°, 5 buzlanma)
        vars: {
          sc: { values: [1, 2, 3, 5] },
          m: { values: [20, 25, 30, 40] },
          mu: { values: [0.15, 0.2, 0.25] },
          mu2: "pick(sc, mu, mu + 0.2, mu, mu, mu - 0.1)",
          s1: 0.6, c1: 0.8,
          s2: "if(sc == 3, 0.8, 0.6)", c2: "if(sc == 3, 0.6, 0.8)",
          g2: 10, m2: "if(sc == 1, 2 * m, m)",
          a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
          f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
          N1: "m * 10 * c1", N2: "m2 * g2 * c2",
        },
        where: ["a2 > 0", "mu2 > 0"],
        changes: [
          { label: T("Kızağın ivmesi", "Acceleration of the sled", "Beschleunigung des Schlittens"), before: "a1", after: "a2" },
          { label: T("Kızağa etki eden sürtünme kuvveti", "Friction force on the sled", "Reibungskraft auf den Schlitten"), before: "f1", after: "f2" },
          { label: T("Yamacın kızağa uyguladığı tepki kuvveti", "Normal force of the slope on the sled", "Normalkraft des Hangs auf den Schlitten"), before: "N1", after: "N2" },
        ],
        text: T(
          "Bir kurtarma ekibi, karla kaplı ve eğim açısı 37° olan bir yamaçta {m} kg kütleli malzeme kızağını kendi hâlinde aşağı bırakıyor ve kızak hızlanarak kayıyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı {mu} değerindedir. " +
            "{if:sc == 1|Kızağa aynı kütlede ek malzeme yükleniyor; kızağın kütlesi {=2*m} kg oluyor.|}{if:sc == 2|Öğleye doğru kar eriyip sulu kara dönüşüyor; sürtünme katsayısı {=mu+0.2} oluyor.|}{if:sc == 3|Kızak, aynı karla kaplı ama eğim açısı 53° olan daha dik bir yamaçtan bırakılıyor.|}{if:sc == 5|Gece kar donup buzlanıyor; sürtünme katsayısı {=mu-0.1} oluyor.|}" +
            " Kızak yine aşağı doğru kaydığına göre kızağın ivmesi, kızağa etki eden sürtünme kuvveti ve yamacın kızağa uyguladığı tepki kuvveti nasıl değişir? (sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
          "A rescue team lets a supply sled of mass {m} kg slide freely down a snow-covered slope inclined at 37°, and the sled speeds up. The coefficient of kinetic friction between sled and snow is {mu}. " +
            "{if:sc == 1|The same mass of extra supplies is loaded onto the sled; its mass becomes {=2*m} kg.|}{if:sc == 2|Towards noon the snow melts into slush; the coefficient of friction becomes {=mu+0.2}.|}{if:sc == 3|The sled is released on a steeper slope inclined at 53°, covered with the same snow.|}{if:sc == 5|Overnight the snow freezes to ice; the coefficient of friction becomes {=mu-0.1}.|}" +
            " The sled still slides down. How do its acceleration, the friction force on it and the normal force of the slope on it change? (sin 37° = 0.6; cos 37° = 0.8{if:sc == 3|; sin 53° = 0.8; cos 53° = 0.6|})",
          "Ein Rettungsteam lässt einen Materialschlitten der Masse {m} kg einen schneebedeckten, um 37° geneigten Hang frei hinabgleiten; der Schlitten wird dabei schneller. Die Gleitreibungszahl zwischen Schlitten und Schnee beträgt {mu}. " +
            "{if:sc == 1|Auf den Schlitten wird zusätzliches Material gleicher Masse geladen; seine Masse beträgt nun {=2*m} kg.|}{if:sc == 2|Gegen Mittag schmilzt der Schnee zu Matsch; die Reibungszahl beträgt nun {=mu+0.2}.|}{if:sc == 3|Der Schlitten wird an einem steileren, gleich verschneiten Hang mit 53° Neigung losgelassen.|}{if:sc == 5|Über Nacht gefriert der Schnee zu Eis; die Reibungszahl beträgt nun {=mu-0.1}.|}" +
            " Der Schlitten gleitet weiterhin hinab. Wie ändern sich seine Beschleunigung, die Reibungskraft auf ihn und die Normalkraft des Hangs auf ihn? (sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
        ),
        steps: {
          tr: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Önce: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Kütle 2 katına çıkınca f ve N 2 katına çıkar; ivme kütleye bağlı değildir.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 3|Eğim artınca cosθ azalır: tepki ve sürtünme azalır, ivme artar.|}{if:sc == 5|μ azalınca sürtünme azalır, ivme artar; tepki μ'ye bağlı değildir.|}",
          ],
          en: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Before: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Doubling the mass doubles f and N; the acceleration does not depend on the mass.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 3|A steeper slope lowers cosθ: normal force and friction decrease, the acceleration increases.|}{if:sc == 5|A smaller μ lowers friction and increases the acceleration; the normal force does not depend on μ.|}",
          ],
          de: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Vorher: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Doppelte Masse verdoppelt f und N; die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 3|Ein steilerer Hang senkt cosθ: Normalkraft und Reibung sinken, die Beschleunigung steigt.|}{if:sc == 5|Kleineres μ senkt die Reibung und erhöht die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}",
          ],
        },
        figure: (v, f) => egikSahne(v, f, { aci: 37, yon: 1, kat: 6, obj: "kizak" }),
      },
      { // k3: depoda 53° eğimli kayma oluğu, paket (sc: 1 kütle yarıya, 2 lastik şerit, 3 eğim 37°'ye iner, 5 parlatma)
        vars: {
          sc: { values: [1, 2, 3, 5] },
          m: { values: [8, 10, 12, 16, 20] },
          mu: { values: [0.2, 0.3, 0.4, 0.5] },
          mu2: "pick(sc, mu, mu + 0.2, mu, mu, mu - 0.1)",
          s1: 0.8, c1: 0.6,
          s2: "if(sc == 3, 0.6, 0.8)", c2: "if(sc == 3, 0.8, 0.6)",
          g2: 10, m2: "if(sc == 1, m / 2, m)",
          a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
          f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
          N1: "m * 10 * c1", N2: "m2 * g2 * c2",
        },
        where: ["a2 > 0", "mu2 > 0"],
        changes: [
          { label: T("Paketin ivmesi", "Acceleration of the package", "Beschleunigung des Pakets"), before: "a1", after: "a2" },
          { label: T("Pakete etki eden sürtünme kuvveti", "Friction force on the package", "Reibungskraft auf das Paket"), before: "f1", after: "f2" },
          { label: T("Oluğun pakete uyguladığı tepki kuvveti", "Normal force of the chute on the package", "Normalkraft der Rutsche auf das Paket"), before: "N1", after: "N2" },
        ],
        text: T(
          "Bir kargo deposunda {m} kg kütleli bir paket, eğim açısı 53° olan metal bir kayma oluğundan aşağı doğru hızlanarak kayıyor. Paket ile oluk arasındaki kinetik sürtünme katsayısı {mu} değerindedir. " +
            "{if:sc == 1|Paketin içindekilerin yarısı çıkarılıyor; paketin kütlesi {=m/2} kg oluyor.|}{if:sc == 2|Oluğun yüzeyi, sürtünme katsayısı {=mu+0.2} olan lastik bir şeritle kaplanıyor.|}{if:sc == 3|Oluk alçaltılarak eğim açısı 37°'ye indiriliyor; yüzey aynı kalıyor.|}{if:sc == 5|Oluğun yüzeyi parlatılıyor; sürtünme katsayısı {=mu-0.1} oluyor.|}" +
            " Paket yine aşağı doğru kaydığına göre paketin ivmesi, pakete etki eden sürtünme kuvveti ve oluğun pakete uyguladığı tepki kuvveti nasıl değişir? (sin 53° = 0,8; cos 53° = 0,6{if:sc == 3|; sin 37° = 0,6; cos 37° = 0,8|})",
          "In a cargo warehouse a package of mass {m} kg slides down a metal chute inclined at 53° and speeds up. The coefficient of kinetic friction between package and chute is {mu}. " +
            "{if:sc == 1|Half of the contents are taken out of the package; its mass becomes {=m/2} kg.|}{if:sc == 2|The surface of the chute is covered with a rubber strip with a coefficient of friction of {=mu+0.2}.|}{if:sc == 3|The chute is lowered so that its angle becomes 37°; the surface stays the same.|}{if:sc == 5|The surface of the chute is polished; the coefficient of friction becomes {=mu-0.1}.|}" +
            " The package still slides down. How do its acceleration, the friction force on it and the normal force of the chute on it change? (sin 53° = 0.8; cos 53° = 0.6{if:sc == 3|; sin 37° = 0.6; cos 37° = 0.8|})",
          "In einem Frachtlager gleitet ein Paket der Masse {m} kg eine um 53° geneigte Metallrutsche beschleunigt hinab. Die Gleitreibungszahl zwischen Paket und Rutsche beträgt {mu}. " +
            "{if:sc == 1|Die Hälfte des Inhalts wird aus dem Paket genommen; seine Masse beträgt nun {=m/2} kg.|}{if:sc == 2|Die Oberfläche der Rutsche wird mit einem Gummistreifen der Reibungszahl {=mu+0.2} belegt.|}{if:sc == 3|Die Rutsche wird abgesenkt, sodass ihre Neigung 37° beträgt; die Oberfläche bleibt gleich.|}{if:sc == 5|Die Oberfläche der Rutsche wird poliert; die Reibungszahl beträgt nun {=mu-0.1}.|}" +
            " Das Paket gleitet weiterhin hinab. Wie ändern sich seine Beschleunigung, die Reibungskraft auf es und die Normalkraft der Rutsche? (sin 53° = 0,8; cos 53° = 0,6{if:sc == 3|; sin 37° = 0,6; cos 37° = 0,8|})",
        ),
        steps: {
          tr: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Önce: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Kütle yarıya inince f ve N yarıya iner; ivme kütleye bağlı değildir.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 3|Eğim azalınca cosθ artar, sinθ azalır: tepki ve sürtünme artar, ivme azalır.|}{if:sc == 5|μ azalınca sürtünme azalır, ivme artar; tepki μ'ye bağlı değildir.|}",
          ],
          en: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Before: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Halving the mass halves f and N; the acceleration does not depend on the mass.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 3|A smaller angle raises cosθ and lowers sinθ: normal force and friction increase, the acceleration decreases.|}{if:sc == 5|A smaller μ lowers friction and increases the acceleration; the normal force does not depend on μ.|}",
          ],
          de: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Vorher: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Halbe Masse halbiert f und N; die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 3|Kleinere Neigung erhöht cosθ und senkt sinθ: Normalkraft und Reibung steigen, die Beschleunigung sinkt.|}{if:sc == 5|Kleineres μ senkt die Reibung und erhöht die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}",
          ],
        },
        figure: (v, f) => egikSahne(v, f, { aci: 53, yon: -1, obj: "koli" }),
      },
      { // k4: pistte kayakçı (sc: 1 sırt çantası m/4, 2 yumuşak kar μ+0,1, 3 pist 53°, 5 mumlanmış kayak μ−0,05)
        vars: {
          sc: { values: [1, 2, 3, 5] },
          m: { values: [60, 64, 72, 80] },
          mu: { values: [0.1, 0.15, 0.2] },
          mu2: "pick(sc, mu, mu + 0.1, mu, mu, mu - 0.05)",
          s1: 0.6, c1: 0.8,
          s2: "if(sc == 3, 0.8, 0.6)", c2: "if(sc == 3, 0.6, 0.8)",
          g2: 10, m2: "if(sc == 1, 1.25 * m, m)",
          a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
          f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
          N1: "m * 10 * c1", N2: "m2 * g2 * c2",
        },
        where: ["a2 > 0", "mu2 > 0"],
        changes: [
          { label: T("Kayakçının ivmesi", "Acceleration of the skier", "Beschleunigung des Skifahrers"), before: "a1", after: "a2" },
          { label: T("Kayakçıya etki eden sürtünme kuvveti", "Friction force on the skier", "Reibungskraft auf den Skifahrer"), before: "f1", after: "f2" },
          { label: T("Pistin kayakçıya uyguladığı tepki kuvveti", "Normal force of the piste on the skier", "Normalkraft der Piste auf den Skifahrer"), before: "N1", after: "N2" },
        ],
        text: T(
          "{m} kg kütleli bir kayakçı, eğim açısı 37° olan bir pistte kayaklarıyla dümdüz aşağı doğru hızlanarak kayıyor. Kayaklar ile kar arasındaki kinetik sürtünme katsayısı {mu} değerindedir. " +
            "{if:sc == 1|Kayakçı sırtına {=m/4} kg'lık bir çanta alıyor.|}{if:sc == 2|Kayakçı, karı güneşte yumuşamış bir bölüme geçiyor; orada sürtünme katsayısı {=mu+0.1} oluyor.|}{if:sc == 3|Kayakçı, aynı karla kaplı ama eğim açısı 53° olan dik bir pistten iniyor.|}{if:sc == 5|Kayakların tabanı mumlanıyor; sürtünme katsayısı {=mu-0.05} oluyor.|}" +
            " Kayakçı yine aşağı doğru kaydığına göre kayakçının ivmesi, kayakçıya etki eden sürtünme kuvveti ve pistin kayakçıya uyguladığı tepki kuvveti nasıl değişir? (Kayakçıyı eşyalarıyla tek cisim sayın; hava direnci önemsizdir. sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
          "A skier of mass {m} kg skis straight down a piste inclined at 37° and speeds up. The coefficient of kinetic friction between skis and snow is {mu}. " +
            "{if:sc == 1|The skier puts on a backpack of {=m/4} kg.|}{if:sc == 2|The skier moves onto a part where the snow has softened in the sun; there the coefficient of friction is {=mu+0.1}.|}{if:sc == 3|The skier goes down a steep piste inclined at 53°, covered with the same snow.|}{if:sc == 5|The bases of the skis are waxed; the coefficient of friction becomes {=mu-0.05}.|}" +
            " The skier still slides down. How do the acceleration of the skier, the friction force on the skier and the normal force of the piste on the skier change? (Treat the skier with the equipment as one body; air resistance is negligible. sin 37° = 0.6; cos 37° = 0.8{if:sc == 3|; sin 53° = 0.8; cos 53° = 0.6|})",
          "Ein Skifahrer der Masse {m} kg fährt eine um 37° geneigte Piste geradeaus hinab und wird dabei schneller. Die Gleitreibungszahl zwischen Skiern und Schnee beträgt {mu}. " +
            "{if:sc == 1|Der Skifahrer setzt einen Rucksack von {=m/4} kg auf.|}{if:sc == 2|Der Skifahrer wechselt auf einen Abschnitt, in dem der Schnee in der Sonne weich geworden ist; dort beträgt die Reibungszahl {=mu+0.1}.|}{if:sc == 3|Der Skifahrer fährt eine gleich verschneite, steile Piste mit 53° Neigung hinab.|}{if:sc == 5|Die Laufflächen der Skier werden gewachst; die Reibungszahl beträgt nun {=mu-0.05}.|}" +
            " Der Skifahrer gleitet weiterhin hinab. Wie ändern sich seine Beschleunigung, die Reibungskraft auf ihn und die Normalkraft der Piste auf ihn? (Skifahrer mit Ausrüstung als ein Körper; Luftwiderstand vernachlässigbar. sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
        ),
        steps: {
          tr: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Önce: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Çantayla kütle {=1.25*m} kg olur: f ve N artar; ivme kütleye bağlı değildir.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 3|Eğim artınca cosθ azalır: tepki ve sürtünme azalır, ivme artar.|}{if:sc == 5|μ azalınca sürtünme azalır, ivme artar; tepki μ'ye bağlı değildir.|}",
          ],
          en: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Before: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|With the backpack the mass is {=1.25*m} kg: f and N increase; the acceleration does not depend on the mass.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 3|A steeper piste lowers cosθ: normal force and friction decrease, the acceleration increases.|}{if:sc == 5|A smaller μ lowers friction and increases the acceleration; the normal force does not depend on μ.|}",
          ],
          de: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Vorher: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Mit Rucksack beträgt die Masse {=1.25*m} kg: f und N steigen; die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 3|Eine steilere Piste senkt cosθ: Normalkraft und Reibung sinken, die Beschleunigung steigt.|}{if:sc == 5|Kleineres μ senkt die Reibung und erhöht die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}",
          ],
        },
        figure: (v, f) => egikSahne(v, f, { aci: 37, yon: -1, kat: 6, obj: "kayakci" }),
      },
      { // k5: su parkında kaydırakta şişme simit (sc: 1 ikili simit 2 katı kütle, 2 pompa kapanır μ+0,2, 3 kaydırak 53°)
        vars: {
          sc: { values: [1, 2, 3] },
          m: { values: [50, 60, 70, 80] },
          mu: { values: [0.05, 0.1] },
          mu2: "pick(sc, mu, mu + 0.2, mu)",
          s1: 0.6, c1: 0.8,
          s2: "if(sc == 3, 0.8, 0.6)", c2: "if(sc == 3, 0.6, 0.8)",
          g2: 10, m2: "if(sc == 1, 2 * m, m)",
          a1: "10 * (s1 - mu * c1)", a2: "g2 * (s2 - mu2 * c2)",
          f1: "mu * m * 10 * c1", f2: "mu2 * m2 * g2 * c2",
          N1: "m * 10 * c1", N2: "m2 * g2 * c2",
        },
        where: ["a2 > 0", "mu2 > 0"],
        changes: [
          { label: T("Simidin ivmesi", "Acceleration of the tube", "Beschleunigung des Reifens"), before: "a1", after: "a2" },
          { label: T("Simide etki eden sürtünme kuvveti", "Friction force on the tube", "Reibungskraft auf den Reifen"), before: "f1", after: "f2" },
          { label: T("Kaydırağın simide uyguladığı tepki kuvveti", "Normal force of the slide on the tube", "Normalkraft der Rutsche auf den Reifen"), before: "N1", after: "N2" },
        ],
        text: T(
          "Bir su parkında bir kişi, şişme simidine oturmuş hâlde eğim açısı 37° olan bir kaydıraktan aşağı doğru hızlanarak kayıyor; kişi ile simidin toplam kütlesi {m} kg'dır. Kaydırağın üzerinden su aktığı için simit ile kaydırak arasındaki kinetik sürtünme katsayısı yalnızca {mu} değerindedir. " +
            "{if:sc == 1|Kişi, aynı kütlede bir arkadaşıyla ikili bir simide biniyor; toplam kütle {=2*m} kg oluyor.|}{if:sc == 2|Kaydırağın su pompası kapanıyor; kuruyan yüzeyde sürtünme katsayısı {=mu+0.2} oluyor.|}{if:sc == 3|Kişi, aynı ıslak yüzeyli ama eğim açısı 53° olan daha dik bir kaydıraktan kayıyor.|}" +
            " Simit yine aşağı doğru kaydığına göre simidin ivmesi, simide etki eden sürtünme kuvveti ve kaydırağın simide uyguladığı tepki kuvveti nasıl değişir? (Kişiyi simitle tek cisim sayın; sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
          "At a water park a person sitting on an inflatable tube slides down a water slide inclined at 37° and speeds up; the total mass of person and tube is {m} kg. Because water flows over the slide, the coefficient of kinetic friction between tube and slide is only {mu}. " +
            "{if:sc == 1|The person gets on a double tube with a friend of the same mass; the total mass becomes {=2*m} kg.|}{if:sc == 2|The water pump of the slide is switched off; on the drying surface the coefficient of friction becomes {=mu+0.2}.|}{if:sc == 3|The person slides down a steeper slide inclined at 53° with the same wet surface.|}" +
            " The tube still slides down. How do the acceleration of the tube, the friction force on the tube and the normal force of the slide on the tube change? (Treat the person and the tube as one body; sin 37° = 0.6; cos 37° = 0.8{if:sc == 3|; sin 53° = 0.8; cos 53° = 0.6|})",
          "In einem Wasserpark rutscht eine Person, auf einem Schwimmreifen sitzend, eine um 37° geneigte Wasserrutsche hinab und wird dabei schneller; Person und Reifen haben zusammen die Masse {m} kg. Weil Wasser über die Rutsche fließt, beträgt die Gleitreibungszahl zwischen Reifen und Rutsche nur {mu}. " +
            "{if:sc == 1|Die Person setzt sich mit einer gleich schweren Freundin auf einen Doppelreifen; die Gesamtmasse beträgt nun {=2*m} kg.|}{if:sc == 2|Die Wasserpumpe der Rutsche wird abgeschaltet; auf der trocknenden Fläche beträgt die Reibungszahl nun {=mu+0.2}.|}{if:sc == 3|Die Person rutscht eine steilere Rutsche mit 53° Neigung und gleich nasser Oberfläche hinab.|}" +
            " Der Reifen gleitet weiterhin hinab. Wie ändern sich die Beschleunigung des Reifens, die Reibungskraft auf ihn und die Normalkraft der Rutsche auf ihn? (Person und Reifen als ein Körper; sin 37° = 0,6; cos 37° = 0,8{if:sc == 3|; sin 53° = 0,8; cos 53° = 0,6|})",
        ),
        steps: {
          tr: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Önce: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Kütle 2 katına çıkınca f ve N 2 katına çıkar; ivme kütleye bağlı değildir.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 3|Eğim artınca cosθ azalır: tepki ve sürtünme azalır, ivme artar.|}",
          ],
          en: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Before: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Doubling the mass doubles f and N; the acceleration does not depend on the mass.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 3|A steeper slide lowers cosθ: normal force and friction decrease, the acceleration increases.|}",
          ],
          de: [
            "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
            "Vorher: a = {a1:2} m/s², f = {f1:2} N, N = {N1:2} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
            "{if:sc == 1|Doppelte Masse verdoppelt f und N; die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 3|Eine steilere Rutsche senkt cosθ: Normalkraft und Reibung sinken, die Beschleunigung steigt.|}",
          ],
        },
        figure: (v, f) => egikSahne(v, f, { aci: 37, yon: 1, kat: 4, obj: "simit" }),
      },
    ],
  });

  // Kalıp 3 kurgu yardımcıları: y₀ (atış yüksekliği, yoksa 0) ile yörünge, tepe (duvara kadar en yüksek nokta), atış oku, ortak çözüm.
  const atisYol = (v, x0, yg, k) => {
    const y0 = v.y0 || 0, p = [];
    for (let i = 0; i <= 60; i++) { const t = (v.t * i) / 60; p.push([x0 + v.v0 * v.cs * t * k, yg - (y0 + v.v0 * v.sn * t - 5 * t * t) * k]); }
    return p;
  };
  const atisTepe = (v) => { const y0 = v.y0 || 0, tt = Math.min(v.t, (v.v0 * v.sn) / 10); return y0 + v.v0 * v.sn * tt - 5 * tt * tt; };
  const atisOk = (f, s, X, Y, v) => {
    s.add(f.arrow(X, Y, X + 40 * v.cs, Y - 40 * v.sn, "acc", 8), f.text(X + 30, Y - 9, v.th + "°", { cls: "mut", a: "start", halo: true }));
    s.add(f.text(X + 40 * v.cs - 8, Y - 40 * v.sn - 6, f.n(v.v0) + " m/s", { cls: "mut", a: "end", halo: true }));   // okun sol üstü: yörünge okun altında kalır
  };
  const atisAdim = {
    tr: [
      "Yatay hız sabittir: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → duvara varış süresi t = {d} / {=v0*cs} = {t:3} s.",
      "Düşey yer değiştirme: Δy = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² = {=h-y0:2} m.",
      "Atış yerden {y0} m yüksekte başladığı için h = {y0} + ({=h-y0:2}) = {h:2} m.",
    ],
    en: [
      "The horizontal velocity is constant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → time to reach the wall t = {d} / {=v0*cs} = {t:3} s.",
      "Vertical displacement: Δy = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² = {=h-y0:2} m.",
      "The launch point is {y0} m above the ground, so h = {y0} + ({=h-y0:2}) = {h:2} m.",
    ],
    de: [
      "Die waagerechte Geschwindigkeit ist konstant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → Zeit bis zur Wand t = {d} / {=v0*cs} = {t:3} s.",
      "Senkrechte Verschiebung: Δy = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² = {=h-y0:2} m.",
      "Der Abwurfpunkt liegt {y0} m über dem Boden, also h = {y0} + ({=h-y0:2}) = {h:2} m.",
    ],
  };

  // ---------- 3) Eğik atılan top duvara hangi yükseklikte çarpar? (şekilli) ----------
  // t = d / (υ₀·cosθ) ; h = υ₀·sinθ·t − ½·g·t²
  QB.add({
    id: "fiz11-atis-egik-duvar-carpma-yuksekligi",
    subject: "fizik", topic: "atis", grade: 11, level: 3,
    outcome: "FİZ.11.1.3", beceri: ["FBAB10"],
    vars: {
      v0: { values: [20, 25, 30, 40, 50] },
      th: { values: [37, 53] },
      sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
      d: { values: [10, 12, 15, 16, 20, 24, 30, 40] },
      t: "d / (v0 * cs)",
      h: "v0 * sn * t - 5 * t * t",
      tf: "2 * v0 * sn / 10",
      d1: "v0 * sn * t",                              // yer çekimi unutuldu
      d2: "v0 * v0 * sn * sn / 20",                   // tepe yüksekliği
      d3: "v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
      d4: "v0 * sn * (d / v0) - 5 * (d / v0) ^ 2",    // süre d/υ₀ ile bulundu
    },
    where: ["t < tf", "h >= 1", exact("h", 2), "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
    answer: "h", decimals: 2, unit: "m",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yatay zeminden bir top, yatayla {th}° açı yapacak biçimde {v0} m/s süratle, {d} m uzaklıktaki düşey bir duvara doğru atılıyor. Buna göre top duvara yerden kaç m yükseklikte çarpar? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
      "A ball is thrown from level ground at {v0} m/s at an angle of {th}° above the horizontal towards a vertical wall {d} m away. At what height above the ground does the ball hit the wall, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
      "Ein Ball wird vom waagerechten Boden mit {v0} m/s unter {th}° zur Waagerechten auf eine {d} m entfernte senkrechte Wand geworfen. In welcher Höhe in m trifft der Ball die Wand? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 200);
      const yg = 160, x0 = 30, xw = 270, k = (xw - x0) / v.d;
      const hmax = (v.v0 * v.sn) ** 2 / 20, ky = Math.min(k, 120 / Math.max(hmax, v.h));
      const pts = [];
      for (let i = 0; i <= 60; i++) { const t = (v.t * i) / 60, x = v.v0 * v.cs * t, y = v.v0 * v.sn * t - 5 * t * t; pts.push([x0 + x * k, yg - y * ky]); }
      s.add(f.ground(10, xw, yg), f.line(xw, yg, xw, 14, "ln thick"), f.polyline(pts, "dash"));
      s.add(f.arrow(x0, yg, x0 + 42 * v.cs, yg - 42 * v.sn, "acc", 8), f.text(f.dimHalo ? x0 - 5 : x0 + 40, f.dimHalo ? yg - 8 : yg - 12, v.th + "°", { cls: "mut", a: f.dimHalo ? "end" : "start" }));
      s.add(f.dimHalo ? f.text(x0 - 6, yg - 64, f.n(v.v0) + " m/s", { cls: "mut", a: "start" }) : f.text(x0 + 46 * v.cs, yg - 52 * v.sn - 6, f.n(v.v0) + " m/s", { cls: "mut", a: "start" }));
      s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 8, yg - v.h * ky, "?", { cls: "b", a: "start" }));
      return s;
    },
    // Kurgular (yalnız v2): k1 = ana kalıp; k2 ragbide kale vuruşu (top direk hizasından hangi yükseklikte geçer);
    // k3 çatı terasından karşı binanın duvarına atılan top (y₀ = bina yüksekliği); k4 itfaiye hortumunun suyu (y₀ = 1 m);
    // k5 basketbolda panyaya çarpan top (y₀ = 2 m). Model aynı: t = d/(υ₀·cosθ), h = y₀ + υ₀·sinθ·t − ½·g·t².
    scenarios: [
      {},
      { // k2: ragbi kale vuruşu — top 3 m'lik yatay direğin üzerinden geçer
        vars: {
          v0: { values: [20, 25, 30] },
          th: { values: [37, 53] },
          sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
          d: { values: [16, 18, 20, 24, 27, 30, 32, 36, 40] },
          t: "d / (v0 * cs)",
          h: "v0 * sn * t - 5 * t * t",
          tf: "2 * v0 * sn / 10",
          d1: "v0 * sn * t",                              // yer çekimi unutuldu
          d2: "v0 * v0 * sn * sn / 20",                   // tepe yüksekliği
          d3: "v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
          d4: "v0 * sn * (d / v0) - 5 * (d / v0) ^ 2",    // süre d/υ₀ ile bulundu
        },
        where: ["t < tf", "h >= 3.5", exact("h", 2), "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
        text: T(
          "Bir ragbi oyuncusu yerdeki topu, yatayla {th}° açı yapacak biçimde {v0} m/s süratle, {d} m uzaklıktaki kale direklerine doğru vuruyor. Top, iki dikey direğin arasından ve yerden 3 m yükseklikteki yatay direğin üzerinden geçerek sayı oluyor. Buna göre top, direklerin hizasından geçerken yerden kaç m yüksektedir? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
          "A rugby player kicks the ball from the ground at {v0} m/s at an angle of {th}° above the horizontal towards the goal posts {d} m away. The ball passes between the two uprights and over the crossbar, which is 3 m above the ground, and the kick scores. At what height above the ground is the ball when it passes the line of the posts, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
          "Ein Rugbyspieler schießt den Ball vom Boden mit {v0} m/s unter {th}° zur Waagerechten auf die {d} m entfernten Torstangen. Der Ball fliegt zwischen den beiden senkrechten Stangen hindurch und über die 3 m hohe Querlatte; der Kick zählt. In welcher Höhe in m über dem Boden befindet sich der Ball, wenn er die Linie der Stangen passiert? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
        ),
        steps: {
          tr: [
            "Yatay hız sabittir: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → direklere varış süresi t = {d} / {=v0*cs} = {t:3} s.",
            "Düşey: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
            "h = {h:2} m (3 m'lik yatay direğin üzerinden geçer).",
          ],
          en: [
            "The horizontal velocity is constant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → time to reach the posts t = {d} / {=v0*cs} = {t:3} s.",
            "Vertical: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
            "h = {h:2} m (it passes over the 3 m crossbar).",
          ],
          de: [
            "Die waagerechte Geschwindigkeit ist konstant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → Zeit bis zu den Stangen t = {d} / {=v0*cs} = {t:3} s.",
            "Senkrecht: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
            "h = {h:2} m (der Ball fliegt über die 3 m hohe Querlatte).",
          ],
        },
        figure: (v, f) => {
          const s = f.svg(340, 206), yg = 172, x0 = 64, k = Math.min(230 / v.d, 130 / atisTepe(v)), xw = x0 + v.d * k;
          s.add(f.ground(10, 330, yg), f.polyline(atisYol(v, x0, yg, k), "dash"), f.circle(x0, yg - 4, 4));
          s.add(f.line(xw, yg, xw, yg - Math.max(v.h, 3) * k - 16, "ln thick"), f.line(xw - 7, yg - 3 * k, xw + 7, yg - 3 * k, "ln thick"));
          s.add(f.dimV(xw - 14, yg, yg - 3 * k, "3 m", true));
          atisOk(f, s, x0, yg, v);
          s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 8, yg - v.h * k, "?", { cls: "b", a: "start" }));
          return s;
        },
      },
      { // k3: çatı terasından karşı binanın duvarına atılan top
        vars: {
          y0: { values: [15, 20, 25, 30] },
          v0: { values: [10, 15, 20] },
          th: { values: [37, 53] },
          sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
          d: { values: [12, 15, 16, 20, 24, 30] },
          t: "d / (v0 * cs)",
          h: "y0 + v0 * sn * t - 5 * t * t",
          d1: "y0 + v0 * sn * t",                         // yer çekimi unutuldu
          d2: "y0 + v0 * v0 * sn * sn / 20",              // tepe yüksekliği
          d3: "y0 + v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
          d4: "y0 + v0 * sn * (d / v0) - 5 * (d / v0) ^ 2", // süre d/υ₀ ile bulundu
        },
        where: ["h >= 1", exact("h", 2), "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
        text: T(
          "Bir çocuk, yüksekliği {y0} m olan bir binanın düz çatı terasının kenarından tenis topunu, yatayla yukarı doğru {th}° açı yapacak biçimde {v0} m/s süratle, {d} m ötedeki daha yüksek bir binanın düşey duvarına doğru atıyor. Buna göre top karşı binanın duvarına yerden kaç m yükseklikte çarpar? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
          "From the edge of the flat roof terrace of a building {y0} m high, a child throws a tennis ball at {v0} m/s at an angle of {th}° above the horizontal towards the vertical wall of a taller building {d} m away. At what height above the ground does the ball hit the wall of the opposite building, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
          "Ein Kind wirft vom Rand der flachen Dachterrasse eines {y0} m hohen Gebäudes einen Tennisball mit {v0} m/s unter {th}° schräg nach oben auf die senkrechte Wand eines {d} m entfernten, höheren Gebäudes. In welcher Höhe in m über dem Boden trifft der Ball die Wand des gegenüberliegenden Gebäudes? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
        ),
        steps: atisAdim,
        figure: (v, f) => {
          const s = f.svg(340, 238), yg = 204, x0 = 64, k = Math.min(230 / v.d, 176 / atisTepe(v)), xw = x0 + v.d * k, yr = yg - v.y0 * k;
          s.add(f.ground(10, 330, yg), f.rect(22, yr, x0 - 22, v.y0 * k), f.duvar(xw, yg - atisTepe(v) * k - 10, yg, 1));
          s.add(f.polyline(atisYol(v, x0, yg, k), "dash"), f.dimV(x0 + 10, yg, yr, f.n(v.y0) + " m"));
          atisOk(f, s, x0, yr, v);
          s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 16, yg - v.h * k, "?", { cls: "b", a: "start" }));
          return s;
        },
      },
      { // k4: itfaiye hortumundan duvara püskürtülen su (y₀ = 1 m)
        vars: {
          y0: 1,
          v0: { values: [10, 15, 20] },
          th: { values: [37, 53] },
          sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
          d: { values: [4, 6, 8, 9, 12, 16, 18] },
          t: "d / (v0 * cs)",
          h: "y0 + v0 * sn * t - 5 * t * t",
          d1: "y0 + v0 * sn * t",                         // yer çekimi unutuldu
          d2: "h - y0",                                   // çıkış yüksekliği unutuldu
          d3: "y0 + v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
          d4: "y0 + v0 * sn * (d / v0) - 5 * (d / v0) ^ 2", // süre d/υ₀ ile bulundu
        },
        where: ["h >= 2", exact("h", 2), "d2 > 0", "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
        text: T(
          "Bir itfaiye eri, yangın hortumunun ucunu yerden 1 m yükseklikte tutarak suyu yatayla {th}° açı yapacak biçimde {v0} m/s süratle, {d} m ötedeki bir binanın düşey duvarına doğru püskürtüyor. Su damlacıklarının hareketini eğik atış kabul ederek suyun duvara yerden kaç m yükseklikte çarptığını bulunuz. (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
          "A firefighter holds the nozzle of a fire hose 1 m above the ground and sprays water at {v0} m/s at an angle of {th}° above the horizontal towards the vertical wall of a building {d} m away. Treating the motion of the water drops as projectile motion, at what height above the ground does the water hit the wall, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
          "Eine Feuerwehrfrau hält die Düse eines Löschschlauchs 1 m über dem Boden und spritzt Wasser mit {v0} m/s unter {th}° zur Waagerechten auf die senkrechte Wand eines {d} m entfernten Gebäudes. Die Bewegung der Wassertropfen wird als schiefer Wurf betrachtet. In welcher Höhe in m über dem Boden trifft das Wasser die Wand? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
        ),
        steps: atisAdim,
        figure: (v, f) => {
          const s = f.svg(340, 210), yg = 176, x0 = 90, k = Math.min(212 / v.d, 140 / atisTepe(v)), xw = x0 + v.d * k, hp = k / 0.68, cx = x0 - 0.35 * hp;
          s.add(f.ground(10, 330, yg), f.kisi(cx, yg, hp, 1), f.duvar(xw, yg - atisTepe(v) * k - 12, yg, 1));
          s.add(f.polyline(atisYol(v, x0, yg, k), "dash"), f.dimV(cx - 0.3 * hp - 8, yg, yg - k, "1 m", true));
          atisOk(f, s, x0, yg - k, v);
          s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 16, yg - v.h * k, "?", { cls: "b", a: "start" }));
          return s;
        },
      },
      { // k5: basketbol, top 2 m yükseklikten atılıp panyaya çarpıyor
        vars: {
          y0: 2,
          v0: { values: [7.5, 8, 9, 10] },
          th: { values: [37, 53] },
          sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
          d: { values: [3, 3.2, 3.6, 4.5, 4.8, 6.4, 7.2] },
          t: "d / (v0 * cs)",
          h: "y0 + v0 * sn * t - 5 * t * t",
          d1: "y0 + v0 * sn * t",                         // yer çekimi unutuldu
          d2: "h - y0",                                   // atış yüksekliği unutuldu
          d3: "y0 + v0 * cs * (d / (v0 * sn)) - 5 * (d / (v0 * sn)) ^ 2", // sin–cos karıştırıldı
          d4: "y0 + v0 * sn * (d / v0) - 5 * (d / v0) ^ 2", // süre d/υ₀ ile bulundu
        },
        where: ["h >= 2.95", "h <= 3.6", exact("h", 2), "d2 > 0", "d3 > 0", "d4 > 0", ...distinct(["h", "d1", "d2", "d3", "d4"], 2)],
        text: T(
          "Bir basketbolcu topu yerden 2 m yükseklikten, yatayla {th}° açı yapacak biçimde {v0} m/s süratle atıyor. Top, atış noktasından yatayda {d} m uzaktaki düşey panyaya çarpıyor. Buna göre top panyaya yerden kaç m yükseklikte çarpar? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; hava direnci önemsizdir.)",
          "A basketball player releases the ball 2 m above the floor at {v0} m/s at an angle of {th}° above the horizontal. The ball hits the vertical backboard, which is {d} m from the release point horizontally. At what height above the floor does the ball hit the backboard, in m? (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8; air resistance is negligible.)",
          "Eine Basketballspielerin wirft den Ball aus 2 m Höhe über dem Boden mit {v0} m/s unter {th}° zur Waagerechten. Der Ball trifft das senkrechte Spielbrett, das waagerecht {d} m vom Abwurfpunkt entfernt ist. In welcher Höhe in m über dem Boden trifft der Ball das Brett? (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8; Luftwiderstand vernachlässigbar.)",
        ),
        steps: atisAdim,
        figure: (v, f) => {
          const s = f.svg(340, 214), yg = 180, x0 = 72, k = Math.min(200 / v.d, 150 / Math.max(4.3, atisTepe(v))), xw = x0 + v.d * k, xp = xw + 34;
          const Y = (m) => yg - m * k;
          s.add(f.ground(10, 330, yg), f.polyline(atisYol(v, x0, yg, k), "dash"), f.circle(x0, Y(2), 4));
          s.add(f.line(xw, Y(2.9), xw, Y(3.95), "ln thick"), f.line(xw - 0.45 * k, Y(3.05), xw, Y(3.05)), f.line(xp, yg, xp, Y(4.3)), f.line(xp, Y(4.3), xw, Y(3.95)));
          s.add(f.dimV(x0 - 14, yg, Y(2), "2 m", true));
          atisOk(f, s, x0, Y(2), v);
          s.add(f.dimH(x0, xw, yg + 12, f.n(v.d) + " m", true), f.text(xw + 8, Y(v.h), "?", { cls: "b", a: "start" }));
          return s;
        },
      },
    ],
  });

  QB.solve({
    "fiz11-newton-uc-blok-temas-kuvveti": {
      tr: [
        "Tüm sistem: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "Arayüzün önündeki kütle {mf} kg; bu kısmı yalnız temas kuvveti iter: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; sürtünme katsayısı sadeleşir).",
      ],
      en: [
        "Whole system: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "The mass in front of the interface is {mf} kg; only the contact force pushes it: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; the friction coefficient cancels).",
      ],
      de: [
        "Gesamtsystem: F − μ·M·g = M·a → a = {F} / {M} − {mu} · 10 = {a} m/s².",
        "Vor der Kontaktfläche liegen {mf} kg; nur die Kontaktkraft schiebt sie: N − μ·{mf}·10 = {mf} · a.",
        "N = {mf} · ({a} + {=mu*10}) = {N:1} N (= F · {mf} / {M}; die Reibungszahl kürzt sich).",
      ],
    },
    "fiz11-newton-egik-duzlem-kayan-blok-degisim": {
      tr: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Önce: a = {a1} m/s², f = {f1} N, N = {N1} N. Sonra: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|İvme kütleye bağlı değildir.|}{if:sc == 3|Eğim artınca cosθ azalır: tepki ve sürtünme azalır, ivme artar.|}{if:sc == 4|g azalınca üç büyüklük de g ile orantılı olarak azalır.|}{if:sc == 2|μ artınca sürtünme artar, ivme azalır; tepki μ'ye bağlı değildir.|}{if:sc == 5|μ azalınca sürtünme azalır, ivme artar; tepki μ'ye bağlı değildir.|}",
      ],
      en: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Before: a = {a1} m/s², f = {f1} N, N = {N1} N. After: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|The acceleration does not depend on the mass.|}{if:sc == 3|A steeper incline lowers cosθ: normal force and friction decrease, the acceleration increases.|}{if:sc == 4|With a smaller g all three quantities decrease in proportion to g.|}{if:sc == 2|A larger μ increases friction and lowers the acceleration; the normal force does not depend on μ.|}{if:sc == 5|A smaller μ lowers friction and increases the acceleration; the normal force does not depend on μ.|}",
      ],
      de: [
        "a = g·(sinθ − μ·cosθ), f = μ·m·g·cosθ, N = m·g·cosθ.",
        "Vorher: a = {a1} m/s², f = {f1} N, N = {N1} N. Nachher: a = {a2:2} m/s², f = {f2:2} N, N = {N2:2} N.",
        "{if:sc == 1|Die Beschleunigung hängt nicht von der Masse ab.|}{if:sc == 3|Bei größerer Neigung sinkt cosθ: Normalkraft und Reibung sinken, die Beschleunigung steigt.|}{if:sc == 4|Bei kleinerem g sinken alle drei Größen proportional zu g.|}{if:sc == 2|Größeres μ erhöht die Reibung und senkt die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}{if:sc == 5|Kleineres μ senkt die Reibung und erhöht die Beschleunigung; die Normalkraft hängt nicht von μ ab.|}",
      ],
    },
    "fiz11-atis-egik-duvar-carpma-yuksekligi": {
      tr: [
        "Yatay hız sabittir: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → duvara varış süresi t = {d} / {=v0*cs} = {t:3} s.",
        "Düşey: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (Top {if:abs(t - tf / 2) < 0.000001|tam tepe noktasında|{if:t < tf / 2|henüz yükselirken|tepe noktasını geçmiş, inerken}} çarpar.)",
      ],
      en: [
        "The horizontal velocity is constant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → time to reach the wall t = {d} / {=v0*cs} = {t:3} s.",
        "Vertical: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (The ball hits the wall {if:abs(t - tf / 2) < 0.000001|exactly at the top|{if:t < tf / 2|while still rising|after passing the top, on the way down}}.)",
      ],
      de: [
        "Die waagerechte Geschwindigkeit ist konstant: υ<sub>x</sub> = {v0} · {cs} = {=v0*cs} m/s → Zeit bis zur Wand t = {d} / {=v0*cs} = {t:3} s.",
        "Senkrecht: h = υ₀·sinθ·t − ½·g·t² = {=v0*sn} · {t:3} − 5 · {t:3}² .",
        "h = {h:2} m. (Der Ball trifft die Wand {if:abs(t - tf / 2) < 0.000001|genau im höchsten Punkt|{if:t < tf / 2|noch im Steigen|nach dem höchsten Punkt im Fallen}}.)",
      ],
    },
  });
})();
