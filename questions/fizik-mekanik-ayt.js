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
  });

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
