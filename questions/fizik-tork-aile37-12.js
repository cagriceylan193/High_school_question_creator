// FİZİK · tork (12. sınıf) — yeni kalıplar (#62, aile37-12; 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37-12.js) yeniden hesaplar. g = 10 m/s² (metinde belirtilir).
(function () {
  "use strict";

  // ---------- fiz12-tork-devrilme-siniri-acik: devrilme sınırı — forklift, itilen dolap, yan eğimde kamyon, taşan kalas, frenleyen kamyonda sandık ----------
  { // aile tork-devrilme-siniri
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const figs = {
      1: (v, f) => { // forklift: arka teker, ön aks, yük
        const s = f.svg(340, 226), yz = 165;
        s.add(f.ground(20, 320, yz), f.poly([[55, 140], [55, 95], [110, 95], [120, 60], [175, 60], [185, 95], [215, 95], [215, 140]]),
          f.circle(85, 150, 15), f.circle(205, 150, 15), f.rect(222, 30, 8, 132, "obj"), f.line(230, 160, 304, 160, "ln thick"),
          f.nesne("crate", 240, 110, 58, 48, ""), f.text(269, 98, "m", { halo: true, cls: "b" }),
          f.dot(130, 110, 4), f.line(130, 110, 130, 186, "dash"), f.line(205, 150, 205, 186, "dash"), f.line(269, 134, 269, 186, "dash"), f.line(85, 150, 85, 208, "dash"),
          f.text(172, 120, "M = " + f.n(v.M) + " kg", { halo: true, size: 11 }),
          f.dimH(130, 205, 182, "d_1", true, true), f.dimH(205, 269, 182, "d_2", true, true), f.dimH(85, 205, 206, "b", true, true));
        return s;
      },
      2: (v, f) => { // itilen dolap
        const s = f.svg(340, 216), yz = 180, yh = yz - v.h * 70;
        s.add(f.ground(20, 320, yz), f.nesne("wardrobe", 150, 40, 80, 140, ""), f.text(190, 156, "m = " + f.n(v.m) + " kg", { halo: true }),
          f.arrow(70, yh, 148, yh, "acc", 10), f.text(92, yh - 12, "F", { halo: true, cls: "b" }), f.line(232, yh, 254, yh, "dash"),
          f.dimV(250, yh, yz, "h = " + f.n(v.h) + " m", false, true), f.dimH(150, 230, 196, "w = " + f.n(v.w) + " m", true, true), f.dot(230, yz, 4));
        return s;
      },
      3: (v, f) => { // yan eğimli yolda kamyon (arkadan görünüş)
        const s = f.svg(340, 214), P0 = [90, 170], fi = 14 * Math.PI / 180, B = 120;
        const Q = (a, b) => [P0[0] + a * Math.cos(fi) - b * Math.sin(fi), P0[1] - a * Math.sin(fi) - b * Math.cos(fi)];
        const [g1, g2, g3, g4] = [Q(-12, 28), Q(B + 12, 28), Q(B + 12, 130), Q(-12, 130)], km = Q(B / 2, 76), ay = Q(B / 2, 0), w1 = Q(0, 14), w2 = Q(B, 14);
        const e1 = Q(-70, 0), e2 = Q(250, 0);
        s.add(f.line(e1[0], e1[1], e2[0], e2[1], "ln thick"), f.line(20, P0[1], 330, P0[1], "dash"), f.poly([g1, g2, g3, g4]), f.circle(w1[0], w1[1], 14), f.circle(w2[0], w2[1], 14),
          f.dot(km[0], km[1], 4), f.line(ay[0], ay[1], km[0], km[1], "thin"), f.text(km[0] + 12, km[1] - 10, FC(f, "KM", "CM", "SP"), { a: "start", halo: true, cls: "b" }),
          f.text(Q(B / 2 - 8, 46)[0], Q(B / 2 - 8, 46)[1], "H = " + f.n(v.H) + " m", { a: "end", halo: true }),
          f.text(Q(B / 2 - 14, -30)[0], Q(B / 2 - 14, -30)[1], "b = " + f.n(v.b) + " m", { halo: true }),
          f.path(`M ${P0[0] + 60} ${P0[1]} A 60 60 0 0 0 ${P0[0] + 60 * Math.cos(fi)} ${P0[1] - 60 * Math.sin(fi)}`, "thin"), f.text(P0[0] + 72, P0[1] - 5, "θ", { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // kenardan taşan kalas, üzerinde yürüyen kişi
        const s = f.svg(340, 212), sc = 280 / v.L, xe = 30 + (v.L - v.o) * sc, xp = xe + 0.6 * v.o * sc;
        s.add(f.rect(20, 120, xe - 20, 60, "obj"), f.rect(30, 112, 280, 8, "obj"), f.dot(xe, 120, 4), f.kisi(xp, 112, 46, 1),
          f.text(xp, 54, "M = " + f.n(v.M) + " kg", { halo: true }), f.text((30 + xe) / 2 + 20, 102, "m = " + f.n(v.mp) + " kg", { halo: true }),
          f.rect(32, 96, 22, 16, "ghost"), f.text(43, 86, "?", { halo: true, cls: "b" }),
          f.dimH(xe, 310, 140, "o = " + f.n(v.o) + " m", true, true), f.dimH(30, 310, 192, "L = " + f.n(v.L) + " m", true, true));
        return s;
      },
      5: (v, f) => { // frenleyen kamyon kasasında sandık
        const s = f.svg(340, 200), yz = 180, Hp = v.H * 40, wp = v.w * 40;
        s.add(f.ground(20, 320, yz), f.rect(40, 130, 220, 14, "obj"), f.rect(262, 90, 58, 54, "obj", 4), f.rect(284, 98, 28, 18, "thin"),
          f.circle(80, 162, 18), f.circle(280, 162, 18), f.nesne("crate", 140, 130 - Hp, wp, Hp, ""),
          f.dimV(130, 130 - Hp, 130, "H = " + f.n(v.H) + " m", true, true), f.dimH(140, 140 + wp, 122 - Hp, "w = " + f.n(v.w) + " m", false, true),
          f.arrow(236, 34, 300, 34, "ln", 9), f.text(268, 24, "v = " + f.n(v.vk) + " km/h", { halo: true }),
          f.arrow(266, 62, 210, 62, "acc", 9), f.text(238, 80, FC(f, "fren", "braking", "Bremsen"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-devrilme-siniri-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-devrilme-siniri", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [
        P("N·m", "tM", 0, ["Forkliftin ağırlığının ön aksa göre torku kaç N·m'dir?", "What is the torque of the forklift's weight about the front axle, in N·m?", "Wie groß ist das Drehmoment der Gewichtskraft des Gabelstaplers um die Vorderachse in N·m?"],
          ["Devrilme ön aks çevresinde olur. τ = M·g·d<sub>1</sub> = {M} · 10 · {d1} = {tM} N·m (geriye doğru, devrilmeyi önler).", "Tipping happens about the front axle. τ = M·g·d<sub>1</sub> = {M} · 10 · {d1} = {tM} N·m (backwards, it resists tipping).", "Gekippt wird um die Vorderachse. τ = M·g·d<sub>1</sub> = {M} · 10 · {d1} = {tM} N·m (nach hinten, es wirkt dem Kippen entgegen)."]),
        P("kg", "mmax", 0, ["Forklift öne devrilmeden en çok kaç kg'lık yük kaldırabilir?", "What is the largest load mass, in kg, the forklift can lift without tipping forward?", "Welche größte Lastmasse in kg kann der Gabelstapler heben, ohne nach vorn zu kippen?"],
          ["Devrilme sınırında arka tekerler yerden kesilir (N<sub>arka</sub> = 0); ön aksa göre torklar eşit: m·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ m<sub>maks</sub> = {M} · {d1} / {d2} = {mmax} kg.", "At the tipping limit the rear wheels leave the ground (N<sub>rear</sub> = 0); torques about the front axle balance: m·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ m<sub>max</sub> = {M} · {d1} / {d2} = {mmax} kg.", "An der Kippgrenze heben die Hinterräder ab (N<sub>hinten</sub> = 0); die Drehmomente um die Vorderachse sind gleich: m·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ m<sub>max</sub> = {M} · {d1} / {d2} = {mmax} kg."]),
        P("kN", "Nr", 2, ["Forklift m<sub>y</sub> = {mL} kg'lık yükü kaldırırken arka tekerlere yerin uyguladığı tepki kuvveti kaç kN'dir?", "While the forklift lifts a load of m<sub>L</sub> = {mL} kg, what is the normal force of the ground on the rear wheels, in kN?", "Welche Normalkraft in kN übt der Boden auf die Hinterräder aus, während der Gabelstapler eine Last von m<sub>L</sub> = {mL} kg hebt?"],
          ["Ön aksa göre denge: N<sub>arka</sub>·b + m<sub>y</sub>·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ N<sub>arka</sub> = ({tM} − {mL} · 10 · {d2}) / {b} = {=Nr*1000:0} N = {Nr:2} kN.", "Equilibrium about the front axle: N<sub>rear</sub>·b + m<sub>L</sub>·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ N<sub>rear</sub> = ({tM} − {mL} · 10 · {d2}) / {b} = {=Nr*1000:0} N = {Nr:2} kN.", "Gleichgewicht um die Vorderachse: N<sub>hinten</sub>·b + m<sub>L</sub>·g·d<sub>2</sub> = M·g·d<sub>1</sub> ⇒ N<sub>hinten</sub> = ({tM} − {mL} · 10 · {d2}) / {b} = {=Nr*1000:0} N = {Nr:2} kN."]),
      ],
      scenarios: [
        { // k1: forklift — kendi ağırlığı, en büyük yük, arka teker tepkisi
          vars: { M: { values: [2000, 2500, 3000] }, d1: { values: [0.8, 1, 1.2] }, d2: { values: [0.5, 0.6, 0.8] }, b: { values: [1.6, 1.8, 2] }, mL: { values: [500, 800, 1000, 1500] },
            tM: "M * 10 * d1", mmax: "M * d1 / d2", Nr: "(tM - mL * 10 * d2) / b / 1000" },
          where: ["mL <= 0.85 * mmax"], figure: figs[1],
          text: X((w) => w("Kütlesi M = {M} kg olan bir forkliftin kütle merkezi ön aksın d<sub>1</sub> = {d1} m gerisindedir; arka aks ön aksın b = {b} m gerisindedir. Çatala konan yükün kütle merkezi ön aksın d<sub>2</sub> = {d2} m önündedir. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "The centre of mass of a forklift of mass M = {M} kg is d<sub>1</sub> = {d1} m behind the front axle; the rear axle is b = {b} m behind the front axle. The centre of mass of a load on the forks is d<sub>2</sub> = {d2} m in front of the front axle. (g = 10 m/s²) Answer the questions below.",
            "Der Schwerpunkt eines Gabelstaplers der Masse M = {M} kg liegt d<sub>1</sub> = {d1} m hinter der Vorderachse; die Hinterachse liegt b = {b} m hinter der Vorderachse. Der Schwerpunkt einer Last auf der Gabel liegt d<sub>2</sub> = {d2} m vor der Vorderachse. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k2: dolap belirli yükseklikten itiliyor — devirme kuvveti, gereken sürtünme, kaydırmak için en büyük yükseklik
          vars: { m: { values: [40, 50, 60, 80] }, w: { values: [0.6, 0.8, 1] }, h: { values: [1.2, 1.5, 1.8] }, mu: { values: [0.3, 0.4, 0.5] },
            F: "m * 10 * w / (2 * h)", mumin: "w / (2 * h)", hmax: "w / (2 * mu)" },
          figure: figs[2],
          text: X((w) => w("Kütlesi m = {m} kg, taban genişliği w = {w} m, yüksekliği 2 m olan dolu bir dolap (kütle merkezi tam ortada) yatay zemindedir. Dolap, zeminden h = {h} m yükseklikten yatay bir F kuvvetiyle itiliyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A full cabinet of mass m = {m} kg, base width w = {w} m and height 2 m (centre of mass exactly in the middle) stands on a horizontal floor. It is pushed with a horizontal force F applied at height h = {h} m above the floor. (g = 10 m/s²) Answer the questions below.",
            "Ein voller Schrank der Masse m = {m} kg mit der Grundbreite w = {w} m und der Höhe 2 m (Schwerpunkt genau in der Mitte) steht auf waagerechtem Boden. Er wird in der Höhe h = {h} m über dem Boden mit einer waagerechten Kraft F geschoben. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("N", "F", 1, ["Dolabın kaymadığını varsayarak, dolabı devrilmeye başlatan en küçük F kaç N'dur?", "Assuming the cabinet does not slide, what is the smallest F, in N, that starts to tip it over?", "Wie groß ist die kleinste Kraft F in N, die den Schrank zu kippen beginnt, wenn er nicht rutscht?"],
              ["Devrilme ön alt kenar çevresinde olur; sınırda ağırlığın torku F'nin torkuna eşittir: F·h = m·g·(w/2) ⇒ F = {m} · 10 · {=w/2} / {h} = {F:1} N.", "Tipping happens about the front bottom edge; at the limit the torque of F equals the torque of the weight: F·h = m·g·(w/2) ⇒ F = {m} · 10 · {=w/2} / {h} = {F:1} N.", "Gekippt wird um die vordere untere Kante; an der Grenze ist das Drehmoment von F gleich dem der Gewichtskraft: F·h = m·g·(w/2) ⇒ F = {m} · 10 · {=w/2} / {h} = {F:1} N."]),
            P("", "mumin", 2, ["Dolabın kaymadan devrilebilmesi için zemin ile dolap arasındaki statik sürtünme katsayısı en az kaç olmalıdır?", "For the cabinet to tip without sliding, what is the minimum coefficient of static friction between the floor and the cabinet?", "Wie groß muss die Haftreibungszahl zwischen Boden und Schrank mindestens sein, damit er kippt, ohne zu rutschen?"],
              ["Devrilme anında sürtünme F'yi dengelemelidir: μ·m·g ≥ F ⇒ μ<sub>min</sub> = F / (m·g) = {F:1} / {=m*10} = w / (2h) ≈ {mumin:2}.", "At the moment of tipping friction must balance F: μ·m·g ≥ F ⇒ μ<sub>min</sub> = F / (m·g) = {F:1} / {=m*10} = w / (2h) ≈ {mumin:2}.", "Beim Kippen muss die Reibung F ausgleichen: μ·m·g ≥ F ⇒ μ<sub>min</sub> = F / (m·g) = {F:1} / {=m*10} = w / (2h) ≈ {mumin:2}."]),
            P("m", "hmax", 2, ["Zeminin statik sürtünme katsayısı μ = {mu} ise dolabın devrilmeden kayması için kuvvet en fazla kaç m yükseklikten uygulanmalıdır?", "If the coefficient of static friction of the floor is μ = {mu}, at what maximum height, in m, should the force be applied so that the cabinet slides without tipping?", "Wenn die Haftreibungszahl des Bodens μ = {mu} beträgt, in welcher größten Höhe in m muss die Kraft angreifen, damit der Schrank rutscht, ohne zu kippen?"],
              ["Kayma F = μ·m·g'de başlar. Bu kuvvet devirmemeli: μ·m·g·h ≤ m·g·(w/2) ⇒ h<sub>maks</sub> = w / (2μ) = {w} / (2 · {mu}) = {hmax:2} m.", "Sliding starts at F = μ·m·g. This force must not tip it: μ·m·g·h ≤ m·g·(w/2) ⇒ h<sub>max</sub> = w / (2μ) = {w} / (2 · {mu}) = {hmax:2} m.", "Das Rutschen beginnt bei F = μ·m·g. Diese Kraft darf ihn nicht kippen: μ·m·g·h ≤ m·g·(w/2) ⇒ h<sub>max</sub> = w / (2μ) = {w} / (2 · {mu}) = {hmax:2} m."]),
          ],
        },
        { // k3: yan eğimli yolda kamyon — devrilme açısı, yük yükseltilince yeni açı, eğime göre en büyük KM yüksekliği
          vars: { b: { values: [1.8, 2, 2.2] }, H: { values: [1.2, 1.5, 1.8] }, dH: { values: [0.3, 0.5, 0.6] }, ts: { values: [20, 25, 30] },
            t1: "atan(b / (2 * H))", t2: "atan(b / (2 * (H + dH)))", Hmax: "b / (2 * tan(ts))" },
          figure: figs[3],
          text: X((w) => w("Tekerlek izleri arası b = {b} m olan bir kamyonun kütle merkezi iki izin tam ortasında ve yol yüzeyinden H = {H} m yüksektedir. Kamyon, yana doğru θ açısıyla eğimli bir yolda (yandan kaymadan) durmaktadır. Aşağıdaki soruları cevaplayınız.",
            "A lorry with a track width (distance between the wheel tracks) of b = {b} m has its centre of mass exactly midway between the tracks and H = {H} m above the road surface. It stands on a road that slopes sideways by an angle θ (without sliding). Answer the questions below.",
            "Ein Lkw mit der Spurweite b = {b} m hat seinen Schwerpunkt genau in der Mitte zwischen den Spuren und H = {H} m über der Fahrbahn. Er steht (ohne seitlich zu rutschen) auf einer Straße mit der seitlichen Neigung θ. Beantworte die folgenden Fragen.")),
          parts: [
            P("°", "t1", 1, ["Kamyonun devrilmeden durabileceği en büyük yan eğim açısı kaç derecedir?", "What is the largest sideways slope angle, in degrees, at which the lorry can stand without tipping over?", "Bei welchem größten seitlichen Neigungswinkel in Grad kann der Lkw stehen, ohne umzukippen?"],
              ["Devrilme alttaki tekerlek izi çevresinde olur; sınırda kütle merkezinden inen düşey doğru tam bu izden geçer: tan θ<sub>c</sub> = (b/2) / H = {=b/2} / {H} ⇒ θ<sub>c</sub> = {t1:1}°.", "Tipping happens about the lower wheel track; at the limit the vertical line through the centre of mass passes exactly through it: tan θ<sub>c</sub> = (b/2) / H = {=b/2} / {H} ⇒ θ<sub>c</sub> = {t1:1}°.", "Gekippt wird um die untere Radspur; an der Grenze geht die Senkrechte durch den Schwerpunkt genau durch diese Spur: tan θ<sub>c</sub> = (b/2) / H = {=b/2} / {H} ⇒ θ<sub>c</sub> = {t1:1}°."]),
            P("°", "t2", 1, ["Kamyon üst katlara yüklenince kütle merkezi {dH} m yükseliyor. Devrilme açısı kaç derece olur?", "When the lorry is loaded up high, its centre of mass rises by {dH} m. What does the tipping angle become, in degrees?", "Wird der Lkw hoch beladen, steigt sein Schwerpunkt um {dH} m. Wie groß wird der Kippwinkel in Grad?"],
              ["Yeni yükseklik H′ = {H} + {dH} = {=H+dH} m. tan θ<sub>c</sub>′ = {=b/2} / {=H+dH} ⇒ θ<sub>c</sub>′ = {t2:1}° (kütle merkezi yükselince kamyon daha kolay devrilir).", "New height H′ = {H} + {dH} = {=H+dH} m. tan θ<sub>c</sub>′ = {=b/2} / {=H+dH} ⇒ θ<sub>c</sub>′ = {t2:1}° (a higher centre of mass makes the lorry tip more easily).", "Neue Höhe H′ = {H} + {dH} = {=H+dH} m. tan θ<sub>c</sub>′ = {=b/2} / {=H+dH} ⇒ θ<sub>c</sub>′ = {t2:1}° (ein höherer Schwerpunkt lässt den Lkw leichter kippen)."]),
            P("m", "Hmax", 2, ["Yan eğimi {ts}° olan bir yolda kamyonun devrilmemesi için kütle merkezi yoldan en çok kaç m yüksekte olabilir?", "On a road with a sideways slope of {ts}°, what is the greatest height, in m, of the centre of mass above the road so that the lorry does not tip?", "Wie hoch in m darf der Schwerpunkt über der Fahrbahn höchstens liegen, damit der Lkw auf einer Straße mit {ts}° Seitenneigung nicht kippt?"],
              ["Koşul tan {ts}° ≤ (b/2) / H ⇒ H<sub>maks</sub> = (b/2) / tan {ts}° = {=b/2} / {=tan(ts):3} = {Hmax:2} m.", "Condition tan {ts}° ≤ (b/2) / H ⇒ H<sub>max</sub> = (b/2) / tan {ts}° = {=b/2} / {=tan(ts):3} = {Hmax:2} m.", "Bedingung tan {ts}° ≤ (b/2) / H ⇒ H<sub>max</sub> = (b/2) / tan {ts}° = {=b/2} / {=tan(ts):3} = {Hmax:2} m."]),
          ],
        },
        { // k4: masadan taşan kalas — kalasın torku, kişinin yürüyebileceği en uzak nokta, gereken karşı ağırlık
          vars: { mp: { values: [20, 30, 40] }, L: { values: [3, 4, 5] }, o: { values: [1, 1.2, 1.5] }, M: { values: [50, 60, 70, 80] },
            tp: "mp * 10 * (L / 2 - o)", xm: "mp * (L / 2 - o) / M", mb: "(M * o - mp * (L / 2 - o)) / (L - o)" },
          where: ["L / 2 - o >= 0.3", "xm <= 0.9 * o", "xm >= 0.1"], figure: figs[4],
          text: X((w) => w("Kütlesi m = {mp} kg, uzunluğu L = {L} m olan düzgün bir kalas, bir çatı kenarından o = {o} m dışarı taşacak biçimde konmuştur. Kütlesi M = {M} kg olan bir işçi, kalasın üzerinde çatı kenarından dışarı doğru yürüyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A uniform plank of mass m = {mp} kg and length L = {L} m is placed so that it sticks out o = {o} m beyond the edge of a roof. A worker of mass M = {M} kg walks along the plank outwards from the edge of the roof. (g = 10 m/s²) Answer the questions below.",
            "Ein gleichmäßiges Brett der Masse m = {mp} kg und der Länge L = {L} m liegt so, dass es o = {o} m über die Dachkante hinausragt. Ein Arbeiter der Masse M = {M} kg geht auf dem Brett von der Dachkante nach außen. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("N·m", "tp", 0, ["Kalasın ağırlığının çatı kenarına göre torku kaç N·m'dir?", "What is the torque of the plank's weight about the roof edge, in N·m?", "Wie groß ist das Drehmoment der Gewichtskraft des Bretts um die Dachkante in N·m?"],
              ["Kalasın ağırlık merkezi ortasındadır, kenardan içeriye uzaklığı L/2 − o = {=L/2} − {o} = {=L/2-o} m. τ = m·g·(L/2 − o) = {mp} · 10 · {=L/2-o} = {tp} N·m.", "The plank's centre of mass is at its middle, at L/2 − o = {=L/2} − {o} = {=L/2-o} m inside the edge. τ = m·g·(L/2 − o) = {mp} · 10 · {=L/2-o} = {tp} N·m.", "Der Schwerpunkt des Bretts liegt in der Mitte, L/2 − o = {=L/2} − {o} = {=L/2-o} m innerhalb der Kante. τ = m·g·(L/2 − o) = {mp} · 10 · {=L/2-o} = {tp} N·m."]),
            P("m", "xm", 2, ["İşçi kalas devrilmeden çatı kenarından en fazla kaç m dışarı yürüyebilir?", "How far beyond the roof edge, in m, can the worker walk before the plank tips?", "Wie weit in m kann der Arbeiter über die Dachkante hinausgehen, bevor das Brett kippt?"],
              ["Devrilme sınırında kalas yalnız kenara dayanır; kenara göre torklar eşit: M·g·x = {tp} ⇒ x<sub>maks</sub> = {tp} / ({M} · 10) = {xm:2} m (< o = {o} m, ucuna ulaşamaz).", "At the tipping limit the plank rests only on the edge; torques about the edge balance: M·g·x = {tp} ⇒ x<sub>max</sub> = {tp} / ({M} · 10) = {xm:2} m (< o = {o} m, the end cannot be reached).", "An der Kippgrenze liegt das Brett nur noch auf der Kante; die Drehmomente um die Kante sind gleich: M·g·x = {tp} ⇒ x<sub>max</sub> = {tp} / ({M} · 10) = {xm:2} m (< o = {o} m, das Ende ist nicht erreichbar)."]),
            P("kg", "mb", 1, ["İşçinin kalasın dış ucuna kadar güvenle yürüyebilmesi için kalasın iç ucuna en az kaç kg'lık bir yük konmalıdır?", "What is the minimum mass, in kg, that must be placed on the inner end of the plank so that the worker can walk safely to the outer end?", "Welche Masse in kg muss mindestens auf das innere Ende des Bretts gelegt werden, damit der Arbeiter gefahrlos bis zum äußeren Ende gehen kann?"],
              ["İç uç kenardan L − o = {=L-o} m içeridedir. Sınırda (işçi dış uçta): m<sub>y</sub>·g·(L − o) + {tp} = M·g·o ⇒ m<sub>y</sub> = ({M} · {o} − {mp} · {=L/2-o}) / {=L-o} = {mb:1} kg.", "The inner end is L − o = {=L-o} m inside the edge. At the limit (worker at the outer end): m<sub>w</sub>·g·(L − o) + {tp} = M·g·o ⇒ m<sub>w</sub> = ({M} · {o} − {mp} · {=L/2-o}) / {=L-o} = {mb:1} kg.", "Das innere Ende liegt L − o = {=L-o} m innerhalb der Kante. An der Grenze (Arbeiter am äußeren Ende): m<sub>G</sub>·g·(L − o) + {tp} = M·g·o ⇒ m<sub>G</sub> = ({M} · {o} − {mp} · {=L/2-o}) / {=L-o} = {mb:1} kg."]),
          ],
        },
        { // k5: frenleyen kamyonda kaymayan sandık — devrilmeden en büyük yavaşlama, en kısa duruş yolu ve süresi
          vars: { H: { values: [1.6, 1.8, 2] }, w: { values: [0.6, 0.8, 1] }, vk: { values: [36, 54, 72] },
            a: "10 * w / H", v: "vk / 3.6", d: "v * v / (2 * a)", t: "v / a" },
          figure: figs[5],
          text: X((w) => w("Bir kamyonun kasasında yüksekliği H = {H} m, (hareket doğrultusundaki) taban genişliği w = {w} m olan düzgün bir sandık dik durmaktadır; sandığın tabanı kasaya takozlarla tutturulmuştur, kayamaz ama devrilebilir. Kamyon v = {vk} km/h süratle giderken sabit ivmeyle yavaşlayarak duruyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A uniform crate of height H = {H} m and base width w = {w} m (along the direction of motion) stands upright on the bed of a lorry; its base is held by chocks, so it cannot slide but it can tip. The lorry travels at v = {vk} km/h and stops with constant deceleration. (g = 10 m/s²) Answer the questions below.",
            "Auf der Ladefläche eines Lkw steht eine gleichmäßige Kiste der Höhe H = {H} m und der Grundbreite w = {w} m (in Fahrtrichtung); ihr Boden ist durch Keile gesichert, sie kann nicht rutschen, aber kippen. Der Lkw fährt mit v = {vk} km/h und bremst mit konstanter Verzögerung bis zum Stillstand. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("m/s²", "a", 2, ["Sandık devrilmeden kamyonun yavaşlama ivmesi en çok kaç m/s² olabilir?", "What is the largest deceleration of the lorry, in m/s², without the crate tipping over?", "Wie groß darf die Verzögerung des Lkw in m/s² höchstens sein, ohne dass die Kiste kippt?"],
              ["Sandık ön alt kenarı çevresinde devrilmek ister. Bu kenara göre: ivmeyi sağlayan kuvvetin (m·a, kütle merkezinde) torku m·a·(H/2), ağırlığın torku m·g·(w/2). Sınır: a·H/2 = g·w/2 ⇒ a<sub>maks</sub> = g·w / H = 10 · {w} / {H} = {a:2} m/s².", "The crate tends to tip about its front bottom edge. About this edge the decelerating effect (m·a at the centre of mass) gives torque m·a·(H/2), the weight m·g·(w/2). Limit: a·H/2 = g·w/2 ⇒ a<sub>max</sub> = g·w / H = 10 · {w} / {H} = {a:2} m/s².", "Die Kiste will um ihre vordere untere Kante kippen. Um diese Kante liefert die Verzögerung (m·a im Schwerpunkt) das Drehmoment m·a·(H/2), die Gewichtskraft m·g·(w/2). Grenze: a·H/2 = g·w/2 ⇒ a<sub>max</sub> = g·w / H = 10 · {w} / {H} = {a:2} m/s²."]),
            P("m", "d", 1, ["Kamyon sandığı devirmeden en az kaç metrede durabilir?", "What is the shortest distance, in m, in which the lorry can stop without tipping the crate?", "Auf welcher kürzesten Strecke in m kann der Lkw anhalten, ohne die Kiste zu kippen?"],
              ["v = {vk} / 3,6 = {v:0} m/s. v² = 2·a·d ⇒ d<sub>min</sub> = {v:0}² / (2 · {a:2}) = {d:1} m.", "v = {vk} / 3.6 = {v:0} m/s. v² = 2·a·d ⇒ d<sub>min</sub> = {v:0}² / (2 · {a:2}) = {d:1} m.", "v = {vk} / 3,6 = {v:0} m/s. v² = 2·a·d ⇒ d<sub>min</sub> = {v:0}² / (2 · {a:2}) = {d:1} m."]),
            P("s", "t", 2, ["Bu en kısa duruşta frenleme kaç saniye sürer?", "How many seconds does braking last in this shortest stop?", "Wie viele Sekunden dauert das Bremsen bei diesem kürzesten Halt?"],
              ["v = a·t ⇒ t = {v:0} / {a:2} = {t:2} s.", "v = a·t ⇒ t = {v:0} / {a:2} = {t:2} s.", "v = a·t ⇒ t = {v:0} / {a:2} = {t:2} s."]),
          ],
        },
      ],
    });
  }

  // ---------- fiz12-tork-serbest-cubuk-acik: bir ucundan menteşeli serbest dönen cisimler — τ, I, α, ω ----------
  { // aile tork-serbest-cubuk
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const figs = {
      1: (v, f) => { // duvara menteşeli kalas, uçtaki destek çekiliyor
        const s = f.svg(340, 200);
        s.add(f.duvar(40, 20, 190, -1), f.rect(40, 56, 240, 8, "obj"), f.dot(40, 60, 4), f.line(276, 64, 276, 120, "dash"), f.line(268, 120, 284, 120, "dash"),
          f.text(276, 138, FC(f, "destek çekiliyor", "support removed", "Stütze entfernt"), { halo: true, cls: "mut", size: 11 }),
          f.dimH(40, 280, 36, "L = " + f.n(v.L) + " m", false, true), f.text(150, 84, "m = " + f.n(v.m) + " kg", { halo: true }),
          f.path("M 230 74 Q 210 150 140 176", "acc"), f.text(214, 168, "ω", { halo: true, cls: "b" }), f.line(44, 64, 44, 196, "ghost"));
        return s;
      },
      2: (v, f) => { // kapı (üstten görünüş)
        const s = f.svg(340, 200), hx = 90, hy = 150, a = 20 * Math.PI / 180, Dp = 200, ux = Math.cos(a), uy = -Math.sin(a);
        const ex = hx + Dp * ux, ey = hy + Dp * uy, rp = Dp * v.r / v.d, kx = hx + rp * ux, ky = hy + rp * uy, nx = -Math.sin(a), ny = -Math.cos(a);
        s.add(f.line(20, hy, hx, hy, "ln thick"), f.line(hx + Dp, hy, 330, hy, "ln thick"), f.line(hx, hy, ex, ey, "ln thick"), f.dot(hx, hy, 4), f.line(hx, hy, hx + Dp, hy, "ghost"),
          f.arrow(kx - 40 * nx, ky - 40 * ny, kx, ky, "acc", 10), f.text(kx - 40 * nx + 10, ky - 40 * ny - 4, "F = " + f.n(v.F) + " N", { a: "start", halo: true }),
          f.text(hx, hy + 18, FC(f, "menteşe", "hinge", "Scharnier"), { halo: true, cls: "mut", size: 11 }), f.text(ex - 10, ey - 14, "d = " + f.n(v.d) + " m", { halo: true }),
          f.text((hx + kx) / 2 - 14, (hy + ky) / 2 - 20, "r = " + f.n(v.r) + " m", { halo: true }), f.text(200, 30, "m = " + f.n(v.m) + " kg", { halo: true }),
          f.text(260, 186, FC(f, "üstten görünüş", "top view", "Draufsicht"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // devrilen baca
        const s = f.svg(340, 220), px = 80, py = 200, a = 8 * Math.PI / 180, Hp = 170, wd = 18;
        const T = (al, bl) => [px + al * Math.sin(a) + bl * Math.cos(a), py - al * Math.cos(a) + bl * Math.sin(a)];
        s.add(f.ground(20, 330, py), f.poly([T(0, -wd / 2), T(0, wd / 2), T(Hp, wd / 2 - 3), T(Hp, -wd / 2 + 3)]), f.dot(px, py, 4),
          f.rect(px, py - 16, Hp, 16, "ghost"), f.path(`M ${T(Hp, 0)[0] + 8} ${T(Hp, 0)[1]} Q ${px + Hp * 0.9} ${py - Hp * 0.75} ${px + Hp - 4} ${py - 26}`, "acc"),
          f.text(T(Hp * 0.55, 0)[0] + 18, T(Hp * 0.55, 0)[1], "H = " + f.n(v.H) + " m", { a: "start", halo: true }), f.text(T(Hp * 0.3, 0)[0] + 18, T(Hp * 0.3, 0)[1], "m = " + f.n(v.mt) + " t", { a: "start", halo: true }),
          f.text(px + Hp, py - 36, "v = ?", { halo: true }));
        return s;
      },
      4: (v, f) => { // otopark bariyeri ve uçtaki lamba
        const s = f.svg(340, 190), yz = 180;
        let st = ""; for (let x = 80; x < 300; x += 40) st += f.rect(x, 92, 20, 8, "liq2");
        s.add(f.ground(20, 330, yz), f.rect(30, 86, 30, 94, "obj", 3), f.rect(50, 92, 260, 8, "obj"), st, f.dot(50, 96, 4), f.circle(312, 85, 7, "obj"),
          f.text(290, 66, "M = " + f.n(v.M) + " kg", { halo: true }), f.text(180, 76, "m = " + f.n(v.m) + " kg", { halo: true }), f.dimH(50, 312, 124, "L = " + f.n(v.L) + " m", true, true),
          f.text(45, 166, FC(f, "motor", "motor", "Motor"), { halo: true, cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // kalkan köprü, kablo kopuyor
        const s = f.svg(340, 210), hx = 70, hy = 150, a = v.th * Math.PI / 180, Lp = 150, ex = hx + Lp * Math.cos(a), ey = hy - Lp * Math.sin(a);
        s.add(f.rect(70, 168, 210, 32, "liq"), f.rect(14, 150, 56, 50, "obj"), f.rect(280, 150, 46, 50, "obj"), f.rect(20, 24, 14, 126, "obj"),
          f.line(hx, hy, ex, ey, "ln thick"), f.dot(hx, hy, 4), f.line(27, 30, (27 + ex) / 2 - 6, (30 + ey) / 2, "dash"), f.line((27 + ex) / 2 + 6, (30 + ey) / 2, ex, ey, "dash"),
          f.text((27 + ex) / 2, (30 + ey) / 2 + 18, FC(f, "kablo koptu", "cable snaps", "Seil reißt"), { halo: true, cls: "mut", size: 11 }),
          f.path(`M ${hx + 44} ${hy} A 44 44 0 0 0 ${hx + 44 * Math.cos(a)} ${hy - 44 * Math.sin(a)}`, "thin"), f.text(hx + 56, hy - 8, "θ = " + f.n(v.th) + "°", { a: "start", halo: true }),
          f.line(hx, hy, hx + 70, hy, "dash"), f.text(hx + Lp * 0.55 * Math.cos(a) + 16, hy - Lp * 0.55 * Math.sin(a) + 10, "m = " + f.n(v.mt) + " t", { a: "start", halo: true }),
          f.text(230, 40, "L = " + f.n(v.L) + " m", { halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-serbest-cubuk-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-serbest-cubuk", outcome: "FİZ.12.1.5",
      type: "yazili",
      parts: [
        P("N·m", "tau", 1, ["Destek çekildiği anda kalasın ağırlığının menteşeye göre torku kaç N·m'dir?", "At the moment the support is removed, what is the torque of the plank's weight about the hinge, in N·m?", "Wie groß ist im Moment, in dem die Stütze entfernt wird, das Drehmoment der Gewichtskraft des Bretts um das Scharnier in N·m?"],
          ["Ağırlık kalasın ortasından etki eder; kalas yatayken kuvvet kolu L/2'dir: τ = m·g·L/2 = {m} · 10 · {=L/2} = {tau:1} N·m.", "The weight acts at the middle of the plank; while it is horizontal the lever arm is L/2: τ = m·g·L/2 = {m} · 10 · {=L/2} = {tau:1} N·m.", "Die Gewichtskraft greift in der Brettmitte an; solange das Brett waagerecht ist, beträgt der Hebelarm L/2: τ = m·g·L/2 = {m} · 10 · {=L/2} = {tau:1} N·m."]),
        P("rad/s²", "al", 2, ["Kalasın ilk açısal ivmesi kaç rad/s²'dir? (Bir ucundan geçen eksene göre I = mL²/3)", "What is the initial angular acceleration of the plank, in rad/s²? (About an axis through one end I = mL²/3)", "Wie groß ist die anfängliche Winkelbeschleunigung des Bretts in rad/s²? (Um eine Achse durch ein Ende gilt I = mL²/3)"],
          ["I = m·L²/3 = {m} · {L}² / 3 = {=m*L*L/3:3} kg·m². α = τ / I = {tau:1} / {=m*L*L/3:3} = 3g / (2L) = {al:2} rad/s².", "I = m·L²/3 = {m} · {L}² / 3 = {=m*L*L/3:3} kg·m². α = τ / I = {tau:1} / {=m*L*L/3:3} = 3g / (2L) = {al:2} rad/s².", "I = m·L²/3 = {m} · {L}² / 3 = {=m*L*L/3:3} kg·m². α = τ / I = {tau:1} / {=m*L*L/3:3} = 3g / (2L) = {al:2} rad/s²."]),
        P("rad/s", "om", 2, ["Kalas düşey konumdan geçerken açısal hızı kaç rad/s'dir?", "What is the angular speed of the plank as it passes the vertical position, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Bretts beim Durchgang durch die senkrechte Lage in rad/s?"],
          ["Ağırlık merkezi L/2 = {=L/2} m alçalır. Enerji: m·g·L/2 = ½·I·ω² = ½·(mL²/3)·ω² ⇒ ω = √(3g / L) = √(30 / {L}) = {om:2} rad/s.", "The centre of mass drops by L/2 = {=L/2} m. Energy: m·g·L/2 = ½·I·ω² = ½·(mL²/3)·ω² ⇒ ω = √(3g / L) = √(30 / {L}) = {om:2} rad/s.", "Der Schwerpunkt sinkt um L/2 = {=L/2} m. Energie: m·g·L/2 = ½·I·ω² = ½·(mL²/3)·ω² ⇒ ω = √(3g / L) = √(30 / {L}) = {om:2} rad/s."]),
      ],
      scenarios: [
        { // k1: duvara menteşeli kalas yatayken serbest bırakılıyor
          vars: { m: { values: [4, 6, 8, 10] }, L: { values: [1.2, 1.5, 2, 2.4] }, tau: "m * 10 * L / 2", al: "tau / (m * L * L / 3)", om: "sqrt(3 * 10 / L)" },
          figure: figs[1],
          text: X((w) => w("Kütlesi m = {m} kg, uzunluğu L = {L} m olan düzgün bir iskele kalası bir ucundan duvara menteşelenmiş, diğer ucu bir destekle yatay tutulmaktadır. Destek aniden çekiliyor ve kalas menteşe çevresinde sürtünmesiz dönerek aşağı sallanıyor. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A uniform scaffold plank of mass m = {m} kg and length L = {L} m is hinged to a wall at one end, and its other end is held horizontal by a support. The support is suddenly removed and the plank swings down, rotating about the hinge without friction. (g = 10 m/s²) Answer the questions below.",
            "Ein gleichmäßiges Gerüstbrett der Masse m = {m} kg und der Länge L = {L} m ist an einem Ende an einer Wand angelenkt; das andere Ende wird von einer Stütze waagerecht gehalten. Die Stütze wird plötzlich entfernt, und das Brett schwingt reibungsfrei um das Scharnier nach unten. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
        },
        { // k2: duvara menteşeli kapı kolundan dik itiliyor
          vars: { m: { values: [20, 25, 30, 40] }, d: { values: [0.8, 0.9, 1] }, r: { values: [0.7, 0.75] }, F: { values: [20, 30, 40] }, t: { values: [0.5, 1] },
            tau: "F * r", I: "m * d * d / 3", al: "tau / I", ve: "al * t * d" },
          figure: figs[2],
          text: X((w) => w("Kütlesi m = {m} kg, genişliği d = {d} m olan düzgün bir kapı (düşey menteşe ekseni bir kenarında) duruyorken, menteşeden r = {r} m uzaktaki kolundan kapıya dik ve sabit F = {F} N'luk bir kuvvetle itiliyor. Sürtünmeyi ihmal ediniz; kapının menteşe eksenine göre eylemsizlik momenti I = m·d²/3'tür. Aşağıdaki soruları cevaplayınız.",
            "A uniform door of mass m = {m} kg and width d = {d} m (vertical hinge axis along one edge) is at rest; it is pushed at its handle, r = {r} m from the hinge, with a constant force F = {F} N perpendicular to the door. Neglect friction; the moment of inertia of the door about the hinge axis is I = m·d²/3. Answer the questions below.",
            "Eine gleichmäßige Tür der Masse m = {m} kg und der Breite d = {d} m (senkrechte Scharnierachse an einer Kante) ist in Ruhe; sie wird am Griff, r = {r} m vom Scharnier entfernt, mit der konstanten Kraft F = {F} N senkrecht zur Tür geschoben. Reibung vernachlässigen; das Trägheitsmoment der Tür um die Scharnierachse beträgt I = m·d²/3. Beantworte die folgenden Fragen.")),
          parts: [
            P("N·m", "tau", 2, ["Kuvvetin menteşe eksenine göre torku kaç N·m'dir?", "What is the torque of the force about the hinge axis, in N·m?", "Wie groß ist das Drehmoment der Kraft um die Scharnierachse in N·m?"],
              ["Kuvvet kapıya dik: τ = F·r = {F} · {r} = {tau:2} N·m.", "The force is perpendicular to the door: τ = F·r = {F} · {r} = {tau:2} N·m.", "Die Kraft steht senkrecht zur Tür: τ = F·r = {F} · {r} = {tau:2} N·m."]),
            P("rad/s²", "al", 2, ["Kapının açısal ivmesi kaç rad/s²'dir?", "What is the angular acceleration of the door, in rad/s²?", "Wie groß ist die Winkelbeschleunigung der Tür in rad/s²?"],
              ["I = m·d²/3 = {m} · {d}² / 3 = {I:3} kg·m². α = τ / I = {tau:2} / {I:3} = {al:2} rad/s².", "I = m·d²/3 = {m} · {d}² / 3 = {I:3} kg·m². α = τ / I = {tau:2} / {I:3} = {al:2} rad/s².", "I = m·d²/3 = {m} · {d}² / 3 = {I:3} kg·m². α = τ / I = {tau:2} / {I:3} = {al:2} rad/s²."]),
            P("m/s", "ve", 2, ["İtme başladıktan {t} s sonra kapının dış kenarının sürati kaç m/s'dir?", "What is the speed of the outer edge of the door {t} s after the push begins, in m/s?", "Wie groß ist die Geschwindigkeit der äußeren Türkante {t} s nach Beginn des Schiebens in m/s?"],
              ["Durgun başlar, α sabit: ω = α·t = {al:2} · {t} = {=al*t:3} rad/s. Dış kenar menteşeden d uzakta: v = ω·d = {=al*t:3} · {d} = {ve:2} m/s.", "It starts from rest with constant α: ω = α·t = {al:2} · {t} = {=al*t:3} rad/s. The outer edge is d from the hinge: v = ω·d = {=al*t:3} · {d} = {ve:2} m/s.", "Sie startet aus der Ruhe mit konstantem α: ω = α·t = {al:2} · {t} = {=al*t:3} rad/s. Die äußere Kante ist d vom Scharnier entfernt: v = ω·d = {=al*t:3} · {d} = {ve:2} m/s."]),
          ],
        },
        { // k3: yıkılan fabrika bacası tabanı çevresinde dönerek düşüyor
          vars: { H: { values: [20, 30, 40, 50] }, mt: { values: [40, 60, 80] }, dU: "mt * 1000 * 10 * H / 2 / 1e6", om: "sqrt(3 * 10 / H)", vt: "sqrt(3 * 10 * H)" },
          figure: figs[3],
          text: X((w) => w("Yıkım için tabanından kesilen H = {H} m yüksekliğinde, m = {mt} t kütleli bir fabrika bacası (düzgün çubuk sayınız) düşey konumdan çok az eğilip tabanı çevresinde dönerek yere düşüyor. Tabanın kaymadığını ve hava direncini ihmal ediniz; tabandan geçen eksene göre I = m·H²/3. (g = 10 m/s²) Aşağıdaki soruları cevaplayınız.",
            "A factory chimney of height H = {H} m and mass m = {mt} t (treat it as a uniform rod), cut at its base for demolition, tilts very slightly from the vertical and falls, rotating about its base. Assume the base does not slip and neglect air resistance; about an axis through the base I = m·H²/3. (g = 10 m/s²) Answer the questions below.",
            "Ein Fabrikschornstein der Höhe H = {H} m und der Masse m = {mt} t (als gleichmäßiger Stab betrachten) wird zum Abriss am Fuß eingeschnitten, neigt sich ganz leicht aus der Senkrechten und fällt, wobei er sich um seinen Fuß dreht. Der Fuß rutscht nicht, Luftwiderstand vernachlässigen; um eine Achse durch den Fuß gilt I = m·H²/3. (g = 10 m/s²) Beantworte die folgenden Fragen.")),
          parts: [
            P("MJ", "dU", 1, ["Baca yere yatana kadar potansiyel enerjisi kaç MJ azalır?", "By how many MJ does the potential energy of the chimney decrease until it lies on the ground?", "Um wie viele MJ nimmt die potentielle Energie des Schornsteins ab, bis er am Boden liegt?"],
              ["Kütle merkezi H/2 = {=H/2} m'den yere iner: ΔU = m·g·H/2 = {=mt*1000} · 10 · {=H/2} = {=dU*1e6:0} J = {dU:1} MJ.", "The centre of mass falls from H/2 = {=H/2} m to the ground: ΔU = m·g·H/2 = {=mt*1000} · 10 · {=H/2} = {=dU*1e6:0} J = {dU:1} MJ.", "Der Schwerpunkt sinkt von H/2 = {=H/2} m auf den Boden: ΔU = m·g·H/2 = {=mt*1000} · 10 · {=H/2} = {=dU*1e6:0} J = {dU:1} MJ."]),
            P("rad/s", "om", 3, ["Baca yere çarptığı anda açısal hızı kaç rad/s'dir?", "What is the angular speed of the chimney just as it hits the ground, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit des Schornsteins beim Aufprall auf den Boden in rad/s?"],
              ["ΔU tamamen dönme kinetik enerjisine dönüşür: m·g·H/2 = ½·(m·H²/3)·ω² ⇒ ω = √(3g / H) = √(30 / {H}) = {om:3} rad/s.", "ΔU becomes rotational kinetic energy: m·g·H/2 = ½·(m·H²/3)·ω² ⇒ ω = √(3g / H) = √(30 / {H}) = {om:3} rad/s.", "ΔU wird ganz zu Rotationsenergie: m·g·H/2 = ½·(m·H²/3)·ω² ⇒ ω = √(3g / H) = √(30 / {H}) = {om:3} rad/s."]),
            P("m/s", "vt", 1, ["Bacanın tepesi yere kaç m/s süratle çarpar?", "With what speed, in m/s, does the top of the chimney hit the ground?", "Mit welcher Geschwindigkeit in m/s trifft die Spitze des Schornsteins auf den Boden?"],
              ["Tepe dönme ekseninden H uzakta: v = ω·H = {om:3} · {H} = √(3gH) = {vt:1} m/s (serbest düşmedeki √(2gH)'den büyük).", "The top is H from the axis: v = ω·H = {om:3} · {H} = √(3gH) = {vt:1} m/s (more than √(2gH) of free fall).", "Die Spitze ist H von der Achse entfernt: v = ω·H = {om:3} · {H} = √(3gH) = {vt:1} m/s (mehr als √(2gH) beim freien Fall)."]),
          ],
        },
        { // k4: otopark bariyer kolu, ucunda lamba; motor bozulunca yatay konumdan düşüyor
          vars: { m: { values: [4, 5, 6] }, L: { values: [3, 4, 5] }, M: { values: [0.5, 1, 1.5] }, tau: "(m * L / 2 + M * L) * 10", I: "m * L * L / 3 + M * L * L", al: "tau / I" },
          figure: figs[4],
          text: X((w) => w("Bir otopark bariyerinin m = {m} kg kütleli, L = {L} m uzunluğundaki düzgün kolu bir ucundan menteşelidir; kolun dış ucunda M = {M} kg kütleli bir uyarı lambası (noktasal sayınız) vardır. Kol yatay dururken motor arızalanıyor ve kol serbestçe aşağı dönmeye başlıyor. (g = 10 m/s²; düzgün çubuğun ucundan geçen eksene göre I = mL²/3) Aşağıdaki soruları cevaplayınız.",
            "The uniform arm of a car-park barrier, of mass m = {m} kg and length L = {L} m, is hinged at one end; at its outer end there is a warning lamp of mass M = {M} kg (treat it as a point mass). While the arm is horizontal, the motor fails and the arm starts to rotate freely downwards. (g = 10 m/s²; for a uniform rod about an axis through its end I = mL²/3) Answer the questions below.",
            "Der gleichmäßige Arm einer Parkplatzschranke (Masse m = {m} kg, Länge L = {L} m) ist an einem Ende gelagert; an seinem äußeren Ende sitzt eine Warnleuchte der Masse M = {M} kg (als Punktmasse betrachten). Während der Arm waagerecht steht, fällt der Motor aus, und der Arm beginnt frei nach unten zu drehen. (g = 10 m/s²; für einen gleichmäßigen Stab um eine Achse durch sein Ende gilt I = mL²/3) Beantworte die folgenden Fragen.")),
          parts: [
            P("N·m", "tau", 1, ["Kola ve lambaya etki eden ağırlıkların menteşeye göre toplam torku kaç N·m'dir?", "What is the total torque of the weights of the arm and the lamp about the hinge, in N·m?", "Wie groß ist das gesamte Drehmoment der Gewichtskräfte von Arm und Leuchte um das Lager in N·m?"],
              ["Kolun ağırlığı L/2'de, lambanınki L'de: τ = m·g·L/2 + M·g·L = {m} · 10 · {=L/2} + {M} · 10 · {L} = {tau:1} N·m.", "The arm's weight acts at L/2, the lamp's at L: τ = m·g·L/2 + M·g·L = {m} · 10 · {=L/2} + {M} · 10 · {L} = {tau:1} N·m.", "Die Gewichtskraft des Arms greift bei L/2 an, die der Leuchte bei L: τ = m·g·L/2 + M·g·L = {m} · 10 · {=L/2} + {M} · 10 · {L} = {tau:1} N·m."]),
            P("kg·m²", "I", 2, ["Kol ile lambanın menteşe eksenine göre toplam eylemsizlik momenti kaç kg·m²'dir?", "What is the total moment of inertia of the arm and the lamp about the hinge axis, in kg·m²?", "Wie groß ist das gesamte Trägheitsmoment von Arm und Leuchte um die Lagerachse in kg·m²?"],
              ["I = m·L²/3 + M·L² = {m} · {L}² / 3 + {M} · {L}² = {=m*L*L/3:3} + {=M*L*L:2} = {I:2} kg·m².", "I = m·L²/3 + M·L² = {m} · {L}² / 3 + {M} · {L}² = {=m*L*L/3:3} + {=M*L*L:2} = {I:2} kg·m².", "I = m·L²/3 + M·L² = {m} · {L}² / 3 + {M} · {L}² = {=m*L*L/3:3} + {=M*L*L:2} = {I:2} kg·m²."]),
            P("rad/s²", "al", 2, ["Kolun ilk açısal ivmesi kaç rad/s²'dir?", "What is the initial angular acceleration of the arm, in rad/s²?", "Wie groß ist die anfängliche Winkelbeschleunigung des Arms in rad/s²?"],
              ["α = τ / I = {tau:1} / {I:2} = {al:2} rad/s².", "α = τ / I = {tau:1} / {I:2} = {al:2} rad/s².", "α = τ / I = {tau:1} / {I:2} = {al:2} rad/s²."]),
          ],
        },
        { // k5: kalkık köprü kablo kopunca açılı konumdan düşüyor
          vars: { mt: { values: [2, 3, 4] }, L: { values: [8, 10, 12] }, k: { values: [1, 2, 3] }, th: "pick(k, 30, 37, 53)", sn: "pick(k, 0.5, 0.6, 0.8)", cs: "pick(k, 0.87, 0.8, 0.6)",
            tau: "mt * 1000 * 10 * L / 2 * cs / 1000", al: "tau * 1000 / (mt * 1000 * L * L / 3)", om: "sqrt(3 * 10 * sn / L)" },
          figure: figs[5],
          text: X((w) => w("Bir kanal üzerindeki kalkan köprünün m = {mt} t kütleli, L = {L} m uzunluğundaki düzgün tabliyesi kıyıdaki menteşesi çevresinde dönebilmektedir. Tabliye yatayla θ = {th}° açı yaparken kendisini tutan kablo kopuyor ve tabliye serbestçe aşağı dönmeye başlıyor. (sin {th}° = {sn}; cos {th}° = {cs}; g = 10 m/s²; I = mL²/3) Aşağıdaki soruları cevaplayınız.",
            "The uniform deck of a bascule bridge over a canal, of mass m = {mt} t and length L = {L} m, can rotate about its hinge on the bank. While the deck makes an angle θ = {th}° with the horizontal, the cable holding it snaps and the deck starts to rotate freely downwards. (sin {th}° = {sn}; cos {th}° = {cs}; g = 10 m/s²; I = mL²/3) Answer the questions below.",
            "Die gleichmäßige Fahrbahn einer Klappbrücke über einem Kanal (Masse m = {mt} t, Länge L = {L} m) kann sich um ihr Lager am Ufer drehen. Während die Fahrbahn mit der Waagerechten den Winkel θ = {th}° bildet, reißt das haltende Seil, und die Fahrbahn beginnt frei nach unten zu drehen. (sin {th}° = {sn}; cos {th}° = {cs}; g = 10 m/s²; I = mL²/3) Beantworte die folgenden Fragen.")),
          parts: [
            P("kN·m", "tau", 1, ["Kablo koptuğu anda tabliyenin ağırlığının menteşeye göre torku kaç kN·m'dir?", "At the moment the cable snaps, what is the torque of the deck's weight about the hinge, in kN·m?", "Wie groß ist im Moment des Seilrisses das Drehmoment der Gewichtskraft der Fahrbahn um das Lager in kN·m?"],
              ["Ağırlık ortadan, düşey etki eder; kuvvet kolu yatay uzaklıktır: (L/2)·cos θ = {=L/2} · {cs} = {=L/2*cs:2} m. τ = m·g·(L/2)·cos θ = {=mt*1000} · 10 · {=L/2*cs:2} = {=tau*1000:0} N·m = {tau:1} kN·m.", "The weight acts vertically at the middle; the lever arm is the horizontal distance (L/2)·cos θ = {=L/2} · {cs} = {=L/2*cs:2} m. τ = m·g·(L/2)·cos θ = {=mt*1000} · 10 · {=L/2*cs:2} = {=tau*1000:0} N·m = {tau:1} kN·m.", "Die Gewichtskraft greift senkrecht in der Mitte an; der Hebelarm ist der waagerechte Abstand (L/2)·cos θ = {=L/2} · {cs} = {=L/2*cs:2} m. τ = m·g·(L/2)·cos θ = {=mt*1000} · 10 · {=L/2*cs:2} = {=tau*1000:0} N·m = {tau:1} kN·m."]),
            P("rad/s²", "al", 3, ["Tabliyenin ilk açısal ivmesi kaç rad/s²'dir?", "What is the initial angular acceleration of the deck, in rad/s²?", "Wie groß ist die anfängliche Winkelbeschleunigung der Fahrbahn in rad/s²?"],
              ["I = m·L²/3 = {=mt*1000} · {L}² / 3 = {=mt*1000*L*L/3:0} kg·m². α = τ / I = {=tau*1000:0} / {=mt*1000*L*L/3:0} = {al:3} rad/s².", "I = m·L²/3 = {=mt*1000} · {L}² / 3 = {=mt*1000*L*L/3:0} kg·m². α = τ / I = {=tau*1000:0} / {=mt*1000*L*L/3:0} = {al:3} rad/s².", "I = m·L²/3 = {=mt*1000} · {L}² / 3 = {=mt*1000*L*L/3:0} kg·m². α = τ / I = {=tau*1000:0} / {=mt*1000*L*L/3:0} = {al:3} rad/s²."]),
            P("rad/s", "om", 2, ["Tabliye yatay konuma geldiğinde açısal hızı kaç rad/s olur?", "What is the angular speed of the deck when it reaches the horizontal position, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit der Fahrbahn, wenn sie die waagerechte Lage erreicht, in rad/s?"],
              ["Ağırlık merkezi (L/2)·sin θ = {=L/2*sn:2} m alçalır: m·g·(L/2)·sin θ = ½·(mL²/3)·ω² ⇒ ω = √(3g·sin θ / L) = √(30 · {sn} / {L}) = {om:2} rad/s.", "The centre of mass drops by (L/2)·sin θ = {=L/2*sn:2} m: m·g·(L/2)·sin θ = ½·(mL²/3)·ω² ⇒ ω = √(3g·sin θ / L) = √(30 · {sn} / {L}) = {om:2} rad/s.", "Der Schwerpunkt sinkt um (L/2)·sin θ = {=L/2*sn:2} m: m·g·(L/2)·sin θ = ½·(mL²/3)·ω² ⇒ ω = √(3g·sin θ / L) = √(30 · {sn} / {L}) = {om:2} rad/s."]),
          ],
        },
      ],
    });
  }
})();
