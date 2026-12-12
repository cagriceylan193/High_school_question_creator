// FİZİK · kuvvet ve hareket (TYT bankası, 9. sınıf alanı) — aile-23 (#30): 3 orta + 3 zor kalıp.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile23.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const G10 = X((w) => [w("(g = 10 m/s²)", "(g = 10 m/s²)", "(g = 10 m/s²)")]);

  // blokF: zeminde tek cisim, sağa çekme kuvveti oku (F), isteğe bağlı sola sürtünme oku (fs), üstte hız/durum yazısı.
  //   o: {zemin, tur, w, h, et, F (etiket), fs (etiket), ust (sol üst yazı), sag (sağ üst yazı)}
  function blokF(f, o) {
    const s = f.svg(340, 150), yz = 112, w = o.w || 70, h = o.h || 40, x0 = 150 - w / 2, x1 = 150 + w / 2, ym = yz - h / 2;
    s.add(f.zemin(o.zemin || "plain", 20, 320, yz), f.nesne(o.tur || "crate", x0, yz - h, w, h, ""));
    if (o.et) s.add(f.text(150, yz - h - 12, o.et, { halo: true }));
    if (o.F) s.add(f.arrow(x1, ym, x1 + 64, ym, "acc", 8), f.text(x1 + 6, ym - 14, o.F, { a: "start", cls: "b", halo: true }));
    if (o.fs) s.add(f.arrow(x0, yz - 6, x0 - 46, yz - 6, "ln", 7), f.text(x0 - 6, yz - 20, o.fs, { a: "end", halo: true }));
    if (o.ust) s.add(f.text(20, 18, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.sag) s.add(f.text(320, 18, o.sag, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "kuvvet-hiz-degisim" (9 | kuvvet | orta): hız değişiminden net kuvvet, sürtünmeyle birlikte uygulanan kuvvet ----------
  const hdSteps = (kim) => X((w) => [
    w("İvme: a = Δv / Δt = ({v1} − {v0}) / {t} = {=(v1-v0)/t:2} m/s².", "Acceleration: a = Δv / Δt = ({v1} − {v0}) / {t} = {=(v1-v0)/t:2} m/s².", "Beschleunigung: a = Δv / Δt = ({v1} − {v0}) / {t} = {=(v1-v0)/t:2} m/s²."),
    w("Net kuvvet: F_net = m·a = {m}·{=(v1-v0)/t:2} = {=m*(v1-v0)/t:1} N.", "Net force: F_net = m·a = {m}·{=(v1-v0)/t:2} = {=m*(v1-v0)/t:1} N.", "Resultierende Kraft: F_res = m·a = {m}·{=(v1-v0)/t:2} = {=m*(v1-v0)/t:1} N."),
    kim === "mu"
      ? w("Sürtünme: f = k·m·g = {mu}·{m}·10 = {=mu*m*10:1} N. Uygulanan kuvvet: F = F_net + f = {=m*(v1-v0)/t + mu*m*10:1} N.", "Friction: f = k·m·g = {mu}·{m}·10 = {=mu*m*10:1} N. Applied force: F = F_net + f = {=m*(v1-v0)/t + mu*m*10:1} N.", "Reibung: f = μ·m·g = {mu}·{m}·10 = {=mu*m*10:1} N. Angewandte Kraft: F = F_res + f = {=m*(v1-v0)/t + mu*m*10:1} N.")
      : w("Dirençler toplamı f = {fr} N. Motor kuvveti: F = F_net + f = {=m*(v1-v0)/t + fr:1} N.", "Total resistance f = {fr} N. Driving force: F = F_net + f = {=m*(v1-v0)/t + fr:1} N.", "Gesamtwiderstand f = {fr} N. Antriebskraft: F = F_res + f = {=m*(v1-v0)/t + fr:1} N.")]);
  QB.add({
    id: "fiz9-kuvvet-hiz-degisim-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "kuvvet-hiz-degisim",
    unit: "N",
    scenarios: [
      { // k1 durgun sandık yatay kuvvetle hızlandırılır
        vars: { m: { values: [20, 25, 30, 40, 50] }, mu: { values: [0.2, 0.25, 0.3] }, v0: "0", v1: { values: [2, 3, 4, 6] }, t: { values: [2, 4, 5] } },
        where: [E1("m * v1 / t + mu * m * 10")],
        answer: "m * (v1 - v0) / t + mu * m * 10", decimals: 1,
        distractors: ["m * (v1 - v0) / t", "mu * m * 10", "m * (v1 - v0) * t + mu * m * 10", "mu * m * 10 - m * (v1 - v0) / t"],
        figure: (v, f) => blokF(f, { tur: "crate", w: 62, h: 46, et: f.n(v.m) + " kg", F: "F = ?", fs: "f", ust: FC(f, "t = 0: durgun", "t = 0: at rest", "t = 0: in Ruhe"), sag: "t = " + f.n(v.t) + " s: v = " + f.n(v.v1) + " m/s" }),
        text: X((w) => w("Yatay zeminde durgun duran {m} kg kütleli bir sandık, sabit büyüklükteki yatay bir F kuvvetiyle çekiliyor ve {t} s sonra süratı {v1} m/s oluyor. Sandık ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre F kuvvetinin büyüklüğü kaç N'dur? (g = 10 m/s²)",
          "A crate of mass {m} kg at rest on a horizontal floor is pulled by a constant horizontal force F, and after {t} s its speed is {v1} m/s. The coefficient of kinetic friction between crate and floor is {mu}. What is the magnitude of F, in N? (g = 10 m/s²)",
          "Eine Kiste der Masse {m} kg ruht auf waagerechtem Boden und wird mit einer konstanten waagerechten Kraft F gezogen; nach {t} s beträgt ihr Geschwindigkeitsbetrag {v1} m/s. Die Gleitreibungszahl zwischen Kiste und Boden ist {mu}. Wie groß ist F, in N? (g = 10 m/s²)")),
        steps: hdSteps("mu"),
      },
      { // k2 karda kızak: hareket hâlindeyken hızlandırılır
        vars: { m: { values: [10, 15, 20, 30] }, mu: { values: [0.05, 0.1] }, v0: { values: [1, 2] }, v1: { values: [3, 4, 5, 6] }, t: { values: [2, 4] } },
        where: ["v1 > v0", E1("m * (v1 - v0) / t + mu * m * 10")],
        answer: "m * (v1 - v0) / t + mu * m * 10", decimals: 1,
        distractors: ["m * (v1 - v0) / t", "m * v1 / t + mu * m * 10", "m * (v1 - v0) / t - mu * m * 10", "mu * m * 10"],
        figure: (v, f) => blokF(f, { zemin: "kar", tur: "sled", w: 76, h: 30, et: f.n(v.m) + " kg", F: "F = ?", fs: "f", ust: "v₀ = " + f.n(v.v0) + " m/s", sag: f.n(v.t) + FC(f, " s sonra: ", " s later: ", " s später: ") + "v = " + f.n(v.v1) + " m/s" }),
        text: X((w) => w("Karlı yatay bir yolda {v0} m/s süratle giden, yüküyle birlikte {m} kg kütleli bir kızak, ipe uygulanan sabit yatay bir F kuvvetiyle çekiliyor. Kızağın süratı {t} s içinde {v1} m/s'ye çıkıyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre F kaç N'dur? (g = 10 m/s²)",
          "A sled of total mass {m} kg moving at {v0} m/s on a level snowy path is pulled by a constant horizontal force F on its rope. Its speed rises to {v1} m/s in {t} s. The coefficient of kinetic friction between sled and snow is {mu}. What is F, in N? (g = 10 m/s²)",
          "Ein Schlitten mit Ladung (zusammen {m} kg) fährt mit {v0} m/s auf einem ebenen verschneiten Weg und wird mit einer konstanten waagerechten Seilkraft F gezogen. Sein Geschwindigkeitsbetrag steigt in {t} s auf {v1} m/s. Die Gleitreibungszahl zwischen Schlitten und Schnee ist {mu}. Wie groß ist F, in N? (g = 10 m/s²)")),
        steps: hdSteps("mu"),
      },
      { // k3 hava rayında sürtünmesiz araba (küçük kütle)
        vars: { m: { values: [0.2, 0.4, 0.5, 0.8] }, mu: "0", v0: "0", v1: { values: [0.6, 0.8, 1.2, 1.5] }, t: { values: [0.5, 1, 1.5, 2] } },
        where: [E2("m * v1 / t")],
        answer: "m * (v1 - v0) / t", decimals: 2,
        distractors: ["m * v1 * t", "v1 / t", "m * v1", "v1 / (m * t)"],
        figure: (v, f) => blokF(f, { zemin: "ray", tur: "cart", w: 64, h: 30, et: f.n(v.m) + " kg", F: "F = ?", ust: FC(f, "t = 0: durgun", "t = 0: at rest", "t = 0: in Ruhe"), sag: "t = " + f.n(v.t) + " s: v = " + f.n(v.v1) + " m/s" }),
        text: X((w) => w("Sürtünmesiz bir hava rayındaki {m} kg kütleli durgun bir araba, sabit yatay bir F kuvvetiyle çekiliyor. Araba {t} s sonra {v1} m/s süratle ilerliyor. F kuvvetinin büyüklüğü kaç N'dur?",
          "A glider of mass {m} kg at rest on a frictionless air track is pulled by a constant horizontal force F. After {t} s it moves at {v1} m/s. What is the magnitude of F, in N?",
          "Ein ruhender Gleiter der Masse {m} kg auf einer reibungsfreien Luftkissenbahn wird mit einer konstanten waagerechten Kraft F gezogen. Nach {t} s bewegt er sich mit {v1} m/s. Wie groß ist F, in N?")),
        steps: X((w) => [
          w("Sürtünme yok; net kuvvet uygulanan kuvvettir.", "There is no friction, so the net force is the applied force.", "Es gibt keine Reibung; die resultierende Kraft ist die angewandte Kraft."),
          w("a = Δv / Δt = {v1} / {t} = {=v1/t:2} m/s².", "a = Δv / Δt = {v1} / {t} = {=v1/t:2} m/s².", "a = Δv / Δt = {v1} / {t} = {=v1/t:2} m/s²."),
          w("F = m·a = {m}·{=v1/t:2} = {=m*v1/t:2} N.", "F = m·a = {m}·{=v1/t:2} = {=m*v1/t:2} N.", "F = m·a = {m}·{=v1/t:2} = {=m*v1/t:2} N.")]),
      },
      { // k4 otomobil: hava ve yol direnci toplamı verilir
        vars: { m: { values: [800, 1000, 1200, 1500] }, v0: "0", v1: { values: [10, 15, 20, 25] }, t: { values: [5, 8, 10, 12] }, fr: { values: [300, 400, 500, 600] } },
        where: [E1("m * v1 / t"), "m * v1 / t <= 4000"],
        answer: "m * (v1 - v0) / t + fr", decimals: 1,
        distractors: ["m * (v1 - v0) / t", "m * (v1 - v0) / t - fr", "m * (v1 - v0) * t + fr", "m * (v1 - v0) / (2 * t) + fr"],
        figure: (v, f) => blokF(f, { tur: "cart", w: 90, h: 38, et: f.n(v.m) + " kg", F: "F = ?", fs: "f = " + f.n(v.fr) + " N", ust: FC(f, "t = 0: durgun", "t = 0: at rest", "t = 0: in Ruhe"), sag: "t = " + f.n(v.t) + " s: v = " + f.n(v.v1) + " m/s" }),
        text: X((w) => w("{m} kg kütleli bir otomobil düz ve yatay bir yolda durgun hâlden harekete geçiyor ve {t} s'de {v1} m/s süratine ulaşıyor. Bu sürede otomobile etki eden yol ve hava dirençlerinin toplamı sabit {fr} N'dur. Tekerlekler aracılığıyla sağlanan ileri yönlü sabit F kuvveti kaç N'dur?",
          "A car of mass {m} kg starts from rest on a straight level road and reaches {v1} m/s in {t} s. During this time the total road and air resistance on it is a constant {fr} N. What is the constant forward force F provided through the wheels, in N?",
          "Ein Auto der Masse {m} kg fährt auf gerader, ebener Straße aus der Ruhe an und erreicht in {t} s den Geschwindigkeitsbetrag {v1} m/s. Dabei wirken insgesamt konstant {fr} N Roll- und Luftwiderstand. Wie groß ist die konstante Vortriebskraft F über die Räder, in N?")),
        steps: hdSteps("fr"),
      },
      { // k5 ters: kuvvet bilinir, belirli süre sonraki sürat sorulur
        vars: { m: { values: [10, 20, 25] }, mu: { values: [0.1, 0.2] }, F: { values: [40, 50, 60, 80, 100] }, t: { values: [2, 3, 4, 5] } },
        where: ["F > mu * m * 10", E1("(F - mu * m * 10) * t / m"), "(F - mu * m * 10) * t / m <= 30"],
        answer: "(F - mu * m * 10) * t / m", decimals: 1, unit: "m/s",
        distractors: ["F * t / m", "(F - mu * m * 10) / m", "(F + mu * m * 10) * t / m", "(F - mu * m * 10) * t / (2 * m)"],
        figure: (v, f) => blokF(f, { tur: "wardrobe", w: 56, h: 62, et: f.n(v.m) + " kg", F: "F = " + f.n(v.F) + " N", fs: "f", ust: FC(f, "t = 0: durgun", "t = 0: at rest", "t = 0: in Ruhe"), sag: "t = " + f.n(v.t) + " s: v = ?" }),
        text: X((w) => w("Parke zeminde durgun duran {m} kg kütleli tekerleksiz bir dolap, büyüklüğü {F} N olan yatay bir kuvvetle itilmeye başlanıyor. Dolap ile zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre dolabın {t} s sonraki süratı kaç m/s'dir? (g = 10 m/s²)",
          "A wardrobe of mass {m} kg without wheels is at rest on a wooden floor and is pushed with a horizontal force of magnitude {F} N. The coefficient of kinetic friction between wardrobe and floor is {mu}. What is its speed after {t} s, in m/s? (g = 10 m/s²)",
          "Ein Schrank ohne Rollen (Masse {m} kg) steht auf Parkett und wird mit einer waagerechten Kraft vom Betrag {F} N geschoben. Die Gleitreibungszahl zwischen Schrank und Boden ist {mu}. Wie groß ist sein Geschwindigkeitsbetrag nach {t} s, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sürtünme: f = k·m·g = {mu}·{m}·10 = {=mu*m*10:1} N; F > f olduğundan dolap kayar.", "Friction: f = k·m·g = {mu}·{m}·10 = {=mu*m*10:1} N; since F > f, the wardrobe slides.", "Reibung: f = μ·m·g = {mu}·{m}·10 = {=mu*m*10:1} N; wegen F > f rutscht der Schrank."),
          w("a = (F − f) / m = ({F} − {=mu*m*10:1}) / {m} = {=(F-mu*m*10)/m:2} m/s².", "a = (F − f) / m = ({F} − {=mu*m*10:1}) / {m} = {=(F-mu*m*10)/m:2} m/s².", "a = (F − f) / m = ({F} − {=mu*m*10:1}) / {m} = {=(F-mu*m*10)/m:2} m/s²."),
          w("v = a·t = {=(F-mu*m*10)/m:2}·{t} = {=(F-mu*m*10)*t/m:1} m/s.", "v = a·t = {=(F-mu*m*10)/m:2}·{t} = {=(F-mu*m*10)*t/m:1} m/s.", "v = a·t = {=(F-mu*m*10)/m:2}·{t} = {=(F-mu*m*10)*t/m:1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-birlesik-kutle" (9 | kuvvet | orta): aynı kuvvet farklı kütlelere; a = F/m ilişkisinden birleşik ivme ----------
  // ucSatir: üst üste üç küçük sahne; her satır [cisimler (et, w), ivme yazısı]
  function ucSatir(f, satirlar, Fet, zemin, ek) {
    const s = f.svg(340, 66 * satirlar.length + 6 + (ek || 0));
    satirlar.forEach((sat, i) => {
      const yz = 56 + 66 * i;
      let x = 150 - sat.cisim.reduce((a, c) => a + c.w, 0);
      s.add(f.zemin(zemin || "plain", 30, 310, yz));
      sat.cisim.forEach((c) => { s.add(f.rect(x, yz - 30, c.w, 30, c.cls || "obj"), f.text(x + c.w / 2, yz - 15, c.et, { halo: true })); x += c.w; });
      s.add(f.arrow(150, yz - 15, 204, yz - 15, "acc", 8), f.text(178, yz - 36, Fet, { cls: "b", halo: true }), f.text(222, yz - 15, sat.a, { a: "start", halo: true }));
    });
    return s;
  }
  const BK = { i: { values: [0, 1, 2, 3, 4, 5, 6, 7] }, a1: "pick(i + 1, 2, 3, 4, 2, 4, 6, 5, 10)", a2: "pick(i + 1, 3, 6, 4, 6, 12, 3, 20, 15)" };
  const bkSteps = X((w) => [
    w("Aynı F için m = F / a: m_K = F / {a1}, m_L = F / {a2}.", "For the same F, m = F / a: m_K = F / {a1}, m_L = F / {a2}.", "Bei gleichem F gilt m = F / a: m_K = F / {a1}, m_L = F / {a2}."),
    w("Birlikte: a = F / (m_K + m_L) = 1 / (1/{a1} + 1/{a2}) = {a1}·{a2} / ({a1} + {a2}).", "Together: a = F / (m_K + m_L) = 1 / (1/{a1} + 1/{a2}) = {a1}·{a2} / ({a1} + {a2}).", "Zusammen: a = F / (m_K + m_L) = 1 / (1/{a1} + 1/{a2}) = {a1}·{a2} / ({a1} + {a2})."),
    w("a = {=a1*a2/(a1+a2):2} m/s²; birleşik cisim, hafif olanın tek başına aldığı ivmeden daha yavaş hızlanır.", "a = {=a1*a2/(a1+a2):2} m/s²; the combined body accelerates less than either one alone.", "a = {=a1*a2/(a1+a2):2} m/s²; der verbundene Körper beschleunigt schwächer als jeder einzeln.")]);
  const BK_D = ["(a1 + a2) / 2", "a1 + a2", "abs(a2 - a1)", "sqrt(a1 * a2)"];
  QB.add({
    id: "fiz9-kuvvet-birlesik-kutle-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "kuvvet-birlesik-kutle",
    unit: "m/s²",
    scenarios: [
      { // k1 iki oyuncak araba aynı yay itişiyle
        vars: { ...BK },
        answer: "a1 * a2 / (a1 + a2)", decimals: 2,
        distractors: BK_D,
        figure: (v, f) => ucSatir(f, [{ cisim: [{ et: "K", w: 50 }], a: "a = " + f.n(v.a1) + " m/s²" }, { cisim: [{ et: "L", w: 50 }], a: "a = " + f.n(v.a2) + " m/s²" }, { cisim: [{ et: "L", w: 50 }, { et: "K", w: 50 }], a: "a = ?" }], "F"),
        text: X((w) => w("Sürtünmesiz yatay bir düzlemde K arabasına yatay F kuvveti uygulandığında araba {a1} m/s², aynı F kuvveti yalnız L arabasına uygulandığında L arabası {a2} m/s² ivme kazanıyor. K ve L birbirine bağlanıp aynı F kuvvetiyle çekilirse ivmeleri kaç m/s² olur?",
          "On a frictionless horizontal surface a horizontal force F gives cart K an acceleration of {a1} m/s²; the same force F applied to cart L alone gives it {a2} m/s². If K and L are joined and pulled with the same F, what is their acceleration, in m/s²?",
          "Auf einer reibungsfreien waagerechten Fläche erteilt eine waagerechte Kraft F dem Wagen K die Beschleunigung {a1} m/s², dieselbe Kraft allein am Wagen L ergibt {a2} m/s². Wie groß ist die Beschleunigung, wenn K und L verbunden mit derselben Kraft F gezogen werden, in m/s²?")),
        steps: bkSteps,
      },
      { // k2 buz pistinde iki patenci aynı kişi tarafından itilir
        vars: { ...BK },
        answer: "a1 * a2 / (a1 + a2)", decimals: 2,
        distractors: BK_D,
        figure: (v, f) => ucSatir(f, [{ cisim: [{ et: "K", w: 44 }], a: "a = " + f.n(v.a1) + " m/s²" }, { cisim: [{ et: "L", w: 44 }], a: "a = " + f.n(v.a2) + " m/s²" }, { cisim: [{ et: "L", w: 44 }, { et: "K", w: 44 }], a: "a = ?" }], "F", "buz"),
        text: X((w) => w("Buz pistinde antrenör, durgun duran K patencisini sabit yatay bir kuvvetle ittiğinde K {a1} m/s², aynı kuvvetle L patencisini ittiğinde L {a2} m/s² ivme kazanıyor. K ve L el ele tutuşup birlikte hareket ederken antrenör aynı kuvvetle iterse ivmeleri kaç m/s² olur? (Sürtünme ihmal edilir.)",
          "On an ice rink a coach pushes skater K, at rest, with a constant horizontal force and K accelerates at {a1} m/s²; pushing skater L with the same force gives L {a2} m/s². If K and L hold hands and move together and the coach pushes with the same force, what is their acceleration, in m/s²? (Ignore friction.)",
          "Auf der Eisbahn schiebt ein Trainer die ruhende Eisläuferin K mit einer konstanten waagerechten Kraft; K beschleunigt mit {a1} m/s². Mit derselben Kraft erhält L {a2} m/s². Wie groß ist die Beschleunigung, wenn K und L sich an den Händen halten und der Trainer mit derselben Kraft schiebt, in m/s²? (Reibung vernachlässigt.)")),
        steps: bkSteps,
      },
      { // k3 hava rayı: araba tek başına a1, üstüne yük konunca a; yük tek başına kaç ivme alırdı
        vars: { ...BK, a: "a1 * a2 / (a1 + a2)" },
        answer: "a2", decimals: 2,
        distractors: ["a1 - a", "a1 * a / (a1 + a)", "a1 + a", "a1 / a"],
        figure: (v, f) => ucSatir(f, [{ cisim: [{ et: FC(f, "araba", "glider", "Gleiter"), w: 60 }], a: "a = " + f.n(v.a1) + " m/s²" }, { cisim: [{ et: FC(f, "yük", "load", "Last"), w: 40, cls: "liq2" }, { et: FC(f, "araba", "glider", "Gleiter"), w: 60 }], a: "a = " + f.n(v.a) + " m/s²" }, { cisim: [{ et: FC(f, "yük", "load", "Last"), w: 40, cls: "liq2" }], a: "a = ?" }], "F", "ray"),
        text: X((w) => w("Sürtünmesiz bir hava rayında bir arabaya yatay F kuvveti uygulandığında araba {a1} m/s² ivme kazanıyor. Arabaya bir yük sabitlenip aynı F kuvveti uygulandığında ivme {=a:2} m/s²'ye düşüyor. Aynı F kuvveti yalnız yüke uygulansaydı yük kaç m/s² ivme kazanırdı?",
          "On a frictionless air track a horizontal force F gives a glider an acceleration of {a1} m/s². When a load is fixed to the glider and the same F is applied, the acceleration drops to {=a:2} m/s². What acceleration would the same F give the load alone, in m/s²?",
          "Auf einer reibungsfreien Luftkissenbahn erteilt eine waagerechte Kraft F einem Gleiter {a1} m/s². Wird eine Last auf dem Gleiter befestigt und dieselbe Kraft angewandt, sinkt die Beschleunigung auf {=a:2} m/s². Welche Beschleunigung erhielte die Last allein durch dasselbe F, in m/s²?")),
        steps: X((w) => [
          w("m = F / a: m_araba = F / {a1}, m_toplam = F / {=a:2}.", "m = F / a: m_glider = F / {a1}, m_total = F / {=a:2}.", "m = F / a: m_Gleiter = F / {a1}, m_gesamt = F / {=a:2}."),
          w("m_yük = F/{=a:2} − F/{a1}; yükün tek başına ivmesi a_yük = F / m_yük = 1 / (1/{=a:2} − 1/{a1}).", "m_load = F/{=a:2} − F/{a1}; the load alone: a_load = F / m_load = 1 / (1/{=a:2} − 1/{a1}).", "m_Last = F/{=a:2} − F/{a1}; die Last allein: a_Last = F / m_Last = 1 / (1/{=a:2} − 1/{a1})."),
          w("a_yük = {a2} m/s².", "a_load = {a2} m/s².", "a_Last = {a2} m/s².")]),
      },
      { // k4 roket arabası: itme kuvveti bilinir, yükün kütlesi sorulur
        vars: { ...BK, F: { values: [6, 12, 24, 30, 60] }, a: "a1 * a2 / (a1 + a2)" },
        where: [E2("F / a2"), E2("a1 * a2 / (a1 + a2)")],
        answer: "F / a2", decimals: 2, unit: "kg",
        distractors: ["F / a", "F / a1", "F / a - F / a1 + F / a2", "F / (a1 - a)"],
        figure: (v, f) => ucSatir(f, [{ cisim: [{ et: FC(f, "araba", "car", "Wagen"), w: 60 }], a: "a = " + f.n(v.a1) + " m/s²" }, { cisim: [{ et: FC(f, "yük", "load", "Last"), w: 40, cls: "liq2" }, { et: FC(f, "araba", "car", "Wagen"), w: 60 }], a: "a = " + f.n(v.a) + " m/s²" }], "F = " + v.F + " N"),
        text: X((w) => w("Oyuncak bir roket arabasının motoru sabit {F} N itme kuvveti üretiyor. Sürtünmesiz yatay bir yolda araba boşken {a1} m/s², üzerine bir yük konunca {=a:2} m/s² ivmeyle hızlanıyor. Yükün kütlesi kaç kg'dır?",
          "A toy rocket car's motor produces a constant thrust of {F} N. On a frictionless level track the empty car accelerates at {a1} m/s², and with a load on top at {=a:2} m/s². What is the mass of the load, in kg?",
          "Der Motor eines Spielzeug-Raketenwagens erzeugt konstant {F} N Schub. Auf einer reibungsfreien ebenen Bahn beschleunigt der leere Wagen mit {a1} m/s², mit einer Last darauf mit {=a:2} m/s². Wie groß ist die Masse der Last, in kg?")),
        steps: X((w) => [
          w("m_araba = F / a = {F} / {a1} = {=F/a1:2} kg.", "m_car = F / a = {F} / {a1} = {=F/a1:2} kg.", "m_Wagen = F / a = {F} / {a1} = {=F/a1:2} kg."),
          w("m_toplam = {F} / {=a:2} = {=F/a:2} kg.", "m_total = {F} / {=a:2} = {=F/a:2} kg.", "m_gesamt = {F} / {=a:2} = {=F/a:2} kg."),
          w("m_yük = {=F/a:2} − {=F/a1:2} = {=F/a2:2} kg.", "m_load = {=F/a:2} − {=F/a1:2} = {=F/a2:2} kg.", "m_Last = {=F/a:2} − {=F/a1:2} = {=F/a2:2} kg.")]),
      },
      { // k5 kuvvet ve kütle birlikte katlanır: ivmenin yeni değeri
        vars: { a0: { values: [2, 3, 4, 6, 8] }, k: { values: [2, 3, 4] }, n: { values: [2, 3, 4, 6] } },
        where: ["k != n", E2("a0 * k / n")],
        answer: "a0 * k / n", decimals: 2,
        distractors: ["a0 * n / k", "a0 * k * n", "a0 * (k + n) / 2", "a0 / (k * n)"],
        figure: (v, f) => ucSatir(f, [{ cisim: [{ et: "m", w: 50 }], a: "a = " + f.n(v.a0) + " m/s²" }], "F", "plain", 34).add(f.text(170, 90, "→  " + f.n(v.n) + "m , " + f.n(v.k) + "F :  a = ?", { cls: "b", halo: true })),
        text: X((w) => w("Sürtünmesiz yatay düzlemdeki bir kutuya yatay F kuvveti uygulandığında kutu {a0} m/s² ivme kazanıyor. Kutunun kütlesi {n} katına çıkarılır ve uygulanan kuvvet {k} katına çıkarılırsa kutunun ivmesi kaç m/s² olur?",
          "A horizontal force F gives a box on a frictionless horizontal surface an acceleration of {a0} m/s². If the box's mass is made {n} times as large and the force {k} times as large, what is the box's acceleration, in m/s²?",
          "Eine waagerechte Kraft F erteilt einer Kiste auf einer reibungsfreien waagerechten Fläche {a0} m/s². Wie groß ist die Beschleunigung, wenn die Masse der Kiste ver-{n}-facht und die Kraft ver-{k}-facht wird, in m/s²?")),
        steps: X((w) => [
          w("a = F / m; kuvvet {k} katına, kütle {n} katına çıkar.", "a = F / m; the force becomes {k} times and the mass {n} times as large.", "a = F / m; die Kraft wird {k}-mal, die Masse {n}-mal so groß."),
          w("a' = ({k}·F) / ({n}·m) = ({k}/{n})·a = ({k}/{n})·{a0} = {=a0*k/n:2} m/s².", "a' = ({k}·F) / ({n}·m) = ({k}/{n})·a = ({k}/{n})·{a0} = {=a0*k/n:2} m/s².", "a' = ({k}·F) / ({n}·m) = ({k}/{n})·a = ({k}/{n})·{a0} = {=a0*k/n:2} m/s².")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-sabit-hiz" (9 | kuvvet | orta): sabit hızda F = f; kuvvet değişince ivme ----------
  QB.add({
    id: "fiz9-kuvvet-sabit-hiz-orta", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    aile: "kuvvet-sabit-hiz",
    unit: "m/s²",
    scenarios: [
      { // k1 sandık sabit hızla çekiliyor, sonra kuvvet artırılıyor
        vars: { m: { values: [10, 20, 25, 40, 50] }, F0: { values: [30, 40, 50, 60, 80] }, dF: { values: [10, 20, 25, 40, 50] } },
        where: ["F0 <= 6 * m", E2("dF / m")],
        answer: "dF / m", decimals: 2,
        distractors: ["(F0 + dF) / m", "F0 / m", "dF / (2 * m)", "(F0 + dF) / m - 10"],
        figure: (v, f) => blokF(f, { tur: "crate", w: 60, h: 44, et: f.n(v.m) + " kg", F: "F₁ = " + f.n(v.F0) + " N", fs: "f", ust: FC(f, "sabit hız", "constant velocity", "konstante Geschwindigkeit"), sag: "F₂ = " + f.n(v.F0 + v.dF) + " N → a = ?" }),
        text: X((w) => w("Yatay zeminde {m} kg kütleli bir sandık, büyüklüğü {F0} N olan yatay bir kuvvetle sabit hızla çekiliyor. Kuvvet {=F0+dF} N'a çıkarılırsa sandığın ivmesi kaç m/s² olur? (Sürtünme kuvveti değişmiyor.)",
          "A crate of mass {m} kg is pulled across a horizontal floor at constant velocity by a horizontal force of {F0} N. If the force is increased to {=F0+dF} N, what is the crate's acceleration, in m/s²? (The friction force does not change.)",
          "Eine Kiste der Masse {m} kg wird mit einer waagerechten Kraft von {F0} N mit konstanter Geschwindigkeit über waagerechten Boden gezogen. Wie groß ist ihre Beschleunigung, wenn die Kraft auf {=F0+dF} N erhöht wird, in m/s²? (Die Reibungskraft ändert sich nicht.)")),
        steps: X((w) => [
          w("Sabit hız → net kuvvet sıfır: f = {F0} N.", "Constant velocity → zero net force: f = {F0} N.", "Konstante Geschwindigkeit → resultierende Kraft null: f = {F0} N."),
          w("Yeni net kuvvet: {=F0+dF} − {F0} = {dF} N; a = {dF} / {m} = {=dF/m:2} m/s².", "New net force: {=F0+dF} − {F0} = {dF} N; a = {dF} / {m} = {=dF/m:2} m/s².", "Neue resultierende Kraft: {=F0+dF} − {F0} = {dF} N; a = {dF} / {m} = {=dF/m:2} m/s².")]),
      },
      { // k2 kızak sabit hızla çekiliyor: kinetik sürtünme katsayısı
        vars: { m: { values: [20, 25, 40, 50, 80] }, F0: { values: [10, 15, 20, 30, 40] } },
        where: ["F0 / (10 * m) <= 0.2", E2("F0 / (10 * m)")],
        answer: "F0 / (10 * m)", decimals: 2, unit: "",
        distractors: ["F0 / m", "10 * m / F0 / 100", "F0 / (20 * m)", "2 * F0 / (10 * m)"],
        figure: (v, f) => blokF(f, { zemin: "kar", tur: "sled", w: 76, h: 30, et: f.n(v.m) + " kg", F: "F = " + f.n(v.F0) + " N", fs: "f", ust: FC(f, "sabit hız", "constant velocity", "konstante Geschwindigkeit"), sag: "k = ?" }),
        text: X((w) => w("Yükü ile birlikte {m} kg kütleli bir kızak, karlı yatay bir yolda ipine uygulanan {F0} N'luk yatay bir kuvvetle sabit hızla çekiliyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          "A sled with its load (total {m} kg) is pulled at constant velocity along a level snowy path by a horizontal force of {F0} N on its rope. What is the coefficient of kinetic friction between sled and snow? (g = 10 m/s²)",
          "Ein Schlitten mit Ladung (zusammen {m} kg) wird mit einer waagerechten Seilkraft von {F0} N mit konstanter Geschwindigkeit über einen ebenen verschneiten Weg gezogen. Wie groß ist die Gleitreibungszahl zwischen Schlitten und Schnee? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sabit hız → f = F = {F0} N.", "Constant velocity → f = F = {F0} N.", "Konstante Geschwindigkeit → f = F = {F0} N."),
          w("Yatay zeminde N = m·g = {=10*m} N; k = f / N = {F0} / {=10*m} = {=F0/(10*m):2}.", "On level ground N = m·g = {=10*m} N; μ = f / N = {F0} / {=10*m} = {=F0/(10*m):2}.", "Auf ebenem Boden N = m·g = {=10*m} N; μ = f / N = {F0} / {=10*m} = {=F0/(10*m):2}.")]),
      },
      { // k3 tekne: motor kuvveti artırılınca ivme
        vars: { m: { values: [200, 250, 400, 500] }, F0: { values: [600, 800, 1000, 1200] }, dF: { values: [100, 200, 250, 400, 500] } },
        where: [E2("dF / m")],
        answer: "dF / m", decimals: 2,
        distractors: ["(F0 + dF) / m", "F0 / m", "dF / (2 * m)", "(F0 - dF) / m"],
        figure: (v, f) => {
          const s = f.svg(340, 150), yz = 104;
          s.add(f.rect(20, yz, 300, 30, "liq"), f.line(20, yz, 320, yz, "liq-edge"), f.poly([[110, yz - 26], [190, yz - 26], [178, yz + 8], [122, yz + 8]], "obj"), f.text(150, yz - 12, f.n(v.m) + " kg", { halo: true }),
            f.arrow(190, yz - 14, 252, yz - 14, "acc", 8), f.text(222, yz - 28, "F", { cls: "b", halo: true }), f.arrow(110, yz + 2, 64, yz + 2, "ln", 7), f.text(58, yz - 10, FC(f, "direnç", "drag", "Widerstand"), { a: "end", halo: true }),
            f.text(20, 18, FC(f, "F = " + f.n(v.F0) + " N: sabit hız", "F = " + f.n(v.F0) + " N: constant velocity", "F = " + f.n(v.F0) + " N: konstante Geschw."), { a: "start", cls: "mut", halo: true }),
            f.text(320, 38, "F = " + f.n(v.F0 + v.dF) + " N → a = ?", { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("{m} kg kütleli bir tekne, motorunun sağladığı {F0} N'luk itme kuvvetiyle durgun bir gölde sabit hızla ilerliyor. Motorun itme kuvveti {=F0+dF} N'a çıkarıldığı anda teknenin ivmesi kaç m/s² olur? (O anda suyun direnç kuvveti değişmemiştir.)",
          "A boat of mass {m} kg moves at constant velocity across a still lake with a thrust of {F0} N from its engine. At the moment the thrust is raised to {=F0+dF} N, what is the boat's acceleration, in m/s²? (At that moment the water's drag has not changed.)",
          "Ein Boot der Masse {m} kg fährt mit {F0} N Schub seines Motors mit konstanter Geschwindigkeit über einen ruhigen See. Wie groß ist seine Beschleunigung in dem Moment, in dem der Schub auf {=F0+dF} N erhöht wird, in m/s²? (Der Wasserwiderstand hat sich in diesem Moment nicht geändert.)")),
        steps: X((w) => [
          w("Sabit hızda direnç kuvveti itme kuvvetine eşittir: {F0} N.", "At constant velocity the drag equals the thrust: {F0} N.", "Bei konstanter Geschwindigkeit ist der Widerstand gleich dem Schub: {F0} N."),
          w("Net kuvvet {dF} N → a = {dF} / {m} = {=dF/m:2} m/s².", "Net force {dF} N → a = {dF} / {m} = {=dF/m:2} m/s².", "Resultierende Kraft {dF} N → a = {dF} / {m} = {=dF/m:2} m/s².")]),
      },
      { // k4 ters: istenen ivme için gereken kuvvet
        vars: { m: { values: [20, 30, 40, 50] }, F0: { values: [40, 60, 80, 100] }, a: { values: [0.5, 1, 1.5, 2] } },
        where: ["F0 <= 6 * m"],
        answer: "F0 + m * a", decimals: 1, unit: "N",
        distractors: ["m * a", "F0 - m * a", "F0 + m * a + 10 * m", "F0 * a"],
        figure: (v, f) => blokF(f, { tur: "parcel", w: 56, h: 44, et: f.n(v.m) + " kg", F: "F = ?", fs: "f", ust: "F = " + f.n(v.F0) + FC(f, " N: sabit hız", " N: constant velocity", " N: konst. Geschw."), sag: "a = " + f.n(v.a) + " m/s²" }),
        text: X((w) => w("Yatay bir depo zemininde {m} kg kütleli bir koli, büyüklüğü {F0} N olan yatay bir kuvvetle sabit hızla itiliyor. Kolinin {a} m/s² ivmeyle hızlanması için yatay itme kuvveti kaç N olmalıdır? (Sürtünme kuvveti değişmiyor.)",
          "A parcel of mass {m} kg is pushed at constant velocity across a horizontal warehouse floor with a horizontal force of {F0} N. What horizontal push is needed for the parcel to speed up at {a} m/s², in N? (The friction force does not change.)",
          "Ein Paket der Masse {m} kg wird mit einer waagerechten Kraft von {F0} N mit konstanter Geschwindigkeit über einen waagerechten Lagerboden geschoben. Welche waagerechte Schubkraft ist nötig, damit es mit {a} m/s² schneller wird, in N? (Die Reibungskraft ändert sich nicht.)")),
        steps: X((w) => [
          w("Sabit hız → f = {F0} N.", "Constant velocity → f = {F0} N.", "Konstante Geschwindigkeit → f = {F0} N."),
          w("F − f = m·a → F = {F0} + {m}·{a} = {=F0+m*a:1} N.", "F − f = m·a → F = {F0} + {m}·{a} = {=F0+m*a:1} N.", "F − f = m·a → F = {F0} + {m}·{a} = {=F0+m*a:1} N.")]),
      },
      { // k5 iki kişi birlikte iterken biri bırakır: yavaşlama ivmesi
        vars: { m: { values: [40, 50, 60, 80] }, FA: { values: [60, 80, 100, 120] }, FB: { values: [20, 30, 40, 50] } },
        where: ["FA > FB", "FA + FB <= 3 * m", E2("FA / m")],
        answer: "FA / m", decimals: 2,
        distractors: ["FB / m", "(FA + FB) / m", "(FA - FB) / m", "FA / (2 * m)"],
        figure: (v, f) => {
          const s = blokF(f, { tur: "crate", w: 60, h: 50, et: f.n(v.m) + " kg", ust: FC(f, "birlikte: sabit hız", "together: constant velocity", "zusammen: konst. Geschw.") });
          s.add(f.kisi(103, 112, 50, 1), f.text(103, 50, "K", { cls: "b", halo: true }), f.arrow(184, 86, 236, 86, "acc", 8), f.text(210, 72, "L: " + f.n(v.FB) + " N", { cls: "b", halo: true }), f.text(320, 38, "K: " + f.n(v.FA) + FC(f, " N (bırakıyor)", " N (lets go)", " N (lässt los)"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("{m} kg kütleli bir sandığı K kişisi {FA} N'luk kuvvetle arkadan itiyor, L kişisi de {FB} N'luk kuvvetle önden çekiyor; iki kuvvet de yatay ve hareket yönündedir. Sandık bu hâlde yatay zeminde sabit hızla ilerliyor. K sandığı bırakırsa (L çekmeye devam ederken) sandığın yavaşlama ivmesinin büyüklüğü kaç m/s² olur?",
          "Person K pushes a crate of mass {m} kg from behind with {FA} N while person L pulls it from the front with {FB} N; both forces are horizontal and in the direction of motion. The crate then moves across the level floor at constant velocity. If K lets go (while L keeps pulling), what is the magnitude of the crate's deceleration, in m/s²?",
          "Person K schiebt eine Kiste der Masse {m} kg von hinten mit {FA} N, Person L zieht sie vorne mit {FB} N; beide Kräfte sind waagerecht in Bewegungsrichtung. Die Kiste gleitet so mit konstanter Geschwindigkeit über den ebenen Boden. Wie groß ist der Betrag ihrer Verzögerung, wenn K loslässt (L zieht weiter), in m/s²?")),
        steps: X((w) => [
          w("Sabit hız → f = {FA} + {FB} = {=FA+FB} N.", "Constant velocity → f = {FA} + {FB} = {=FA+FB} N.", "Konstante Geschwindigkeit → f = {FA} + {FB} = {=FA+FB} N."),
          w("K bırakınca net kuvvet hareketin tersine: {=FA+FB} − {FB} = {FA} N.", "When K lets go the net force is against the motion: {=FA+FB} − {FB} = {FA} N.", "Lässt K los, wirkt die resultierende Kraft gegen die Bewegung: {=FA+FB} − {FB} = {FA} N."),
          w("a = {FA} / {m} = {=FA/m:2} m/s² (yavaşlama).", "a = {FA} / {m} = {=FA/m:2} m/s² (deceleration).", "a = {FA} / {m} = {=FA/m:2} m/s² (Verzögerung).")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-ust-uste" (9 | kuvvet | zor): üst üste bloklar, birlikte hareketin sınırı (statik sürtünme) ----------
  // ustUste: altta büyük blok, üstte küçük blok; F oku alta ya da üste
  function ustUste(f, o) {
    const s = f.svg(340, 150), yz = 116, W = 120, H = 30, w = 56, h = 28, x0 = 150 - W / 2;
    s.add(f.zemin(o.zemin || "buz", 20, 320, yz), f.rect(x0, yz - H, W, H, o.altCls || "obj"), f.text(150, yz - H / 2, o.alt, { halo: true }),
      f.rect(150 - w / 2 - 14, yz - H - h, w, h, o.ustCls || "liq2"), f.text(150 - 14, yz - H - h / 2, o.ust, { halo: true }));
    const yF = o.Fust ? yz - H - h / 2 : yz - H / 2, xF = o.Fust ? 150 - 14 + w / 2 : x0 + W;
    if (o.F) s.add(f.arrow(xF, yF, xF + 60, yF, "acc", 8), f.text(xF + 6, yF - 14, o.F, { a: "start", cls: "b", halo: true }));
    if (o.not) s.add(f.text(20, 18, o.not, { a: "start", cls: "mut", halo: true }));
    if (o.not2) s.add(f.text(20, 38, o.not2, { a: "start", cls: "mut", halo: true }));
    return s;
  }
  const ZEMIN_YOK = (f) => FC(f, "alt zemin sürtünmesiz", "frictionless floor", "Boden reibungsfrei");
  QB.add({
    id: "fiz9-kuvvet-ust-uste-blok-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "kuvvet-ust-uste",
    unit: "N",
    scenarios: [
      { // k1 alttaki bloğa kuvvet: birlikte hareket için en büyük F
        vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [2, 3, 4, 6, 8] }, mu: { values: [0.2, 0.3, 0.4, 0.5] } },
        answer: "(m1 + m2) * mu * 10", decimals: 1,
        distractors: ["mu * m1 * 10", "mu * m2 * 10", "(m1 + m2) * mu * 10 * m1 / m2", "mu * (m2 - m1) * 10"],
        figure: (v, f) => ustUste(f, { alt: "L · " + f.n(v.m2) + " kg", ust: "K · " + f.n(v.m1) + " kg", F: "F", not: ZEMIN_YOK(f), not2: FC(f, "K–L arası: k_s = ", "K–L: μs = ", "K–L: μH = ") + f.n(v.mu) }),
        text: X((w) => w("Sürtünmesiz yatay bir zeminde duran {m2} kg kütleli L bloğunun üstüne {m1} kg kütleli K bloğu konmuştur. K ile L arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. L bloğuna yatay F kuvveti uygulanıyor. K'nin L üzerinde kaymadan birlikte hareket etmeleri için F en fazla kaç N olabilir? (g = 10 m/s²)",
          "Block K of mass {m1} kg rests on block L of mass {m2} kg, which stands on a frictionless horizontal floor. The coefficient of static friction between K and L is {mu}. A horizontal force F is applied to L. What is the largest F for which the blocks move together without K slipping, in N? (g = 10 m/s²)",
          "Auf dem Block L (Masse {m2} kg), der auf reibungsfreiem waagerechtem Boden steht, liegt Block K (Masse {m1} kg). Die Haftreibungszahl zwischen K und L ist {mu}. An L greift eine waagerechte Kraft F an. Wie groß darf F höchstens sein, damit beide gemeinsam beschleunigen, ohne dass K rutscht, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("K'yi yalnız sürtünme hızlandırır: en büyük ivme a = k_s·g = {mu}·10 = {=mu*10:1} m/s².", "Only friction accelerates K: the largest acceleration is a = μs·g = {mu}·10 = {=mu*10:1} m/s².", "Nur die Reibung beschleunigt K: größte Beschleunigung a = μH·g = {mu}·10 = {=mu*10:1} m/s²."),
          w("İkisi birlikte: F = (m_K + m_L)·a = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:1} N.", "Both together: F = (m_K + m_L)·a = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:1} N.", "Beide zusammen: F = (m_K + m_L)·a = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:1} N.")]),
      },
      { // k2 kamyon kasasındaki sandık: kaymadan en kısa sürede ulaşılacak sürat
        vars: { mu: { values: [0.2, 0.25, 0.4, 0.5] }, v: { values: [10, 15, 20] }, m: { values: [100, 150, 200] } },
        where: [E1("v / (mu * 10)")],
        answer: "v / (mu * 10)", decimals: 1, unit: "s",
        distractors: ["v * mu * 10", "v / 10", "2 * v / (mu * 10)", "v / (mu * 10) / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), yz = 150;
          s.add(f.zemin("plain", 20, 320, yz), f.rect(90, yz - 46, 150, 30, "obj"), f.rect(240, yz - 64, 54, 48, "obj", 4), f.rect(252, yz - 58, 30, 18, "liq"),
            f.circle(120, yz - 9, 9, "obj"), f.circle(210, yz - 9, 9, "obj"), f.circle(270, yz - 9, 9, "obj"), f.nesne("crate", 120, yz - 80, 40, 34, ""),
            f.text(140, yz - 90, f.n(v.m) + " kg", { halo: true }), f.arrow(250, 62, 310, 62, "acc", 8), f.text(280, 48, "a", { cls: "b", halo: true }),
            f.text(20, 18, FC(f, "kasa–sandık: k_s = ", "bed–crate: μs = ", "Ladefläche–Kiste: μH = ") + f.n(v.mu), { a: "start", cls: "mut", halo: true }),
            f.text(20, 38, FC(f, "0 → ", "0 → ", "0 → ") + f.n(v.v) + " m/s : t = ?", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kamyonun düz kasasında {m} kg kütleli bir sandık duruyor; kasa ile sandık arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. Kamyon durgun hâlden sabit ivmeyle hızlanarak {v} m/s süratine çıkacaktır. Sandığın kasada kaymaması için bu hızlanma en az kaç saniye sürmelidir? (g = 10 m/s²)",
          "A crate of mass {m} kg rests on the flat bed of a truck; the coefficient of static friction between bed and crate is {mu}. The truck will speed up from rest with constant acceleration to {v} m/s. What is the shortest time this can take without the crate slipping, in s? (g = 10 m/s²)",
          "Auf der ebenen Ladefläche eines Lkw steht eine Kiste der Masse {m} kg; die Haftreibungszahl zwischen Ladefläche und Kiste ist {mu}. Der Lkw soll aus der Ruhe gleichmäßig beschleunigt auf {v} m/s kommen. Wie lange muss das mindestens dauern, damit die Kiste nicht rutscht, in s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sandığı yalnız statik sürtünme hızlandırır: a_en büyük = k_s·g = {=mu*10:1} m/s² (sandığın kütlesi sonucu etkilemez).", "Only static friction accelerates the crate: a_max = μs·g = {=mu*10:1} m/s² (the crate's mass does not matter).", "Nur die Haftreibung beschleunigt die Kiste: a_max = μH·g = {=mu*10:1} m/s² (die Masse der Kiste spielt keine Rolle)."),
          w("t_en kısa = v / a_en büyük = {v} / {=mu*10:1} = {=v/(mu*10):1} s.", "t_min = v / a_max = {v} / {=mu*10:1} = {=v/(mu*10):1} s.", "t_min = v / a_max = {v} / {=mu*10:1} = {=v/(mu*10):1} s.")]),
      },
      { // k3 garson tepsisi: bardak kaymadan tepsiye uygulanacak en büyük yatay kuvvet
        vars: { m1: { values: [0.2, 0.3, 0.4, 0.5] }, m2: { values: [0.5, 0.6, 0.8, 1] }, mu: { values: [0.3, 0.4, 0.5] } },
        where: [E2("(m1 + m2) * mu * 10")],
        answer: "(m1 + m2) * mu * 10", decimals: 2,
        distractors: ["mu * m1 * 10", "mu * m2 * 10", "(m1 + m2) * 10", "mu * (m1 + m2)"],
        figure: (v, f) => {
          const s = f.svg(340, 150), yt = 110;
          s.add(f.nesne("tray", 90, yt, 120, 10, ""), f.rect(130, yt - 40, 26, 40, "liq"), f.polyline([[130, yt - 40], [130, yt], [156, yt], [156, yt - 40]]), f.text(143, yt - 54, f.n(v.m1) + " kg", { halo: true }),
            f.text(150, yt + 26, FC(f, "tepsi ", "tray ", "Tablett ") + f.n(v.m2) + " kg", { halo: true }), f.arrow(212, yt + 5, 270, yt + 5, "acc", 8), f.text(242, yt - 8, "F", { cls: "b", halo: true }),
            f.text(20, 18, FC(f, "bardak–tepsi: k_s = ", "glass–tray: μs = ", "Glas–Tablett: μH = ") + f.n(v.mu), { a: "start", cls: "mut", halo: true }),
            f.text(20, 38, FC(f, "tepsinin ağırlığını el taşır", "the hand holds the tray up", "die Hand trägt das Tablett"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir garson, {m2} kg kütleli tepsinin üzerinde {m1} kg kütleli dolu bir bardak taşıyor. Bardak ile tepsi arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. Garson tepsiyi yatay olarak hızlandırırken tepsiye uyguladığı yatay kuvvet en fazla kaç N olursa bardak tepsi üzerinde kaymaz? (Tepsinin düşey dengesini el sağlar; g = 10 m/s²)",
          "A waiter carries a full glass of mass {m1} kg on a tray of mass {m2} kg. The coefficient of static friction between glass and tray is {mu}. While speeding the tray up horizontally, what is the largest horizontal force the waiter can apply to the tray without the glass slipping, in N? (The hand supports the tray vertically; g = 10 m/s²)",
          "Ein Kellner trägt ein volles Glas (Masse {m1} kg) auf einem Tablett (Masse {m2} kg). Die Haftreibungszahl zwischen Glas und Tablett ist {mu}. Welche waagerechte Kraft darf er beim waagerechten Beschleunigen höchstens auf das Tablett ausüben, ohne dass das Glas rutscht, in N? (Die Hand trägt das Tablett senkrecht; g = 10 m/s²)")),
        steps: X((w) => [
          w("Bardağın en büyük ivmesi: a = k_s·g = {mu}·10 = {=mu*10:1} m/s².", "The glass's largest acceleration: a = μs·g = {mu}·10 = {=mu*10:1} m/s².", "Größte Beschleunigung des Glases: a = μH·g = {mu}·10 = {=mu*10:1} m/s²."),
          w("Tepsi ve bardak birlikte: F = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:2} N.", "Tray and glass together: F = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:2} N.", "Tablett und Glas zusammen: F = ({m1} + {m2})·{=mu*10:1} = {=(m1+m2)*mu*10:2} N.")]),
      },
      { // k4 kuvvet üstteki bloğa: birlikte hareket için en büyük F
        vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [2, 4, 5, 6, 8] }, mu: { values: [0.2, 0.3, 0.4, 0.5] } },
        where: [E1("mu * m1 * 10 * (m1 + m2) / m2")],
        answer: "mu * m1 * 10 * (m1 + m2) / m2", decimals: 1,
        distractors: ["mu * m1 * 10", "(m1 + m2) * mu * 10", "mu * m1 * 10 * m2 / (m1 + m2)", "mu * m2 * 10"],
        figure: (v, f) => ustUste(f, { alt: "L · " + f.n(v.m2) + " kg", ust: "K · " + f.n(v.m1) + " kg", F: "F", Fust: true, not: FC(f, "F üstteki K bloğuna; zemin sürtünmesiz", "F on the upper block K; frictionless floor", "F am oberen Block K; Boden reibungsfrei"), not2: FC(f, "K–L arası: k_s = ", "K–L: μs = ", "K–L: μH = ") + f.n(v.mu) }),
        text: X((w) => w("Sürtünmesiz yatay zemindeki {m2} kg kütleli L bloğunun üstünde {m1} kg kütleli K bloğu duruyor; K ile L arasındaki statik sürtünme katsayısı {mu} olarak verilmiştir. Bu kez yatay F kuvveti üstteki K bloğuna uygulanıyor. Blokların birlikte (K kaymadan) hareket etmesi için F en fazla kaç N olabilir? (g = 10 m/s²)",
          "Block K of mass {m1} kg rests on block L of mass {m2} kg on a frictionless horizontal floor; the coefficient of static friction between K and L is {mu}. This time the horizontal force F is applied to the upper block K. What is the largest F for which the blocks move together (K not slipping), in N? (g = 10 m/s²)",
          "Auf Block L (Masse {m2} kg) auf reibungsfreiem waagerechtem Boden liegt Block K (Masse {m1} kg); die Haftreibungszahl zwischen K und L ist {mu}. Diesmal greift die waagerechte Kraft F am oberen Block K an. Wie groß darf F höchstens sein, damit beide gemeinsam (ohne Rutschen von K) beschleunigen, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Bu kez L'yi yalnız sürtünme hızlandırır: f_en büyük = k_s·m_K·g = {=mu*m1*10:1} N → a_en büyük = {=mu*m1*10:1} / {m2} = {=mu*m1*10/m2:2} m/s².", "Now only friction accelerates L: f_max = μs·m_K·g = {=mu*m1*10:1} N → a_max = {=mu*m1*10:1} / {m2} = {=mu*m1*10/m2:2} m/s².", "Jetzt beschleunigt nur die Reibung L: f_max = μH·m_K·g = {=mu*m1*10:1} N → a_max = {=mu*m1*10:1} / {m2} = {=mu*m1*10/m2:2} m/s²."),
          w("İkisi birlikte: F = ({m1} + {m2})·{=mu*m1*10/m2:2} = {=mu*m1*10*(m1+m2)/m2:1} N.", "Both together: F = ({m1} + {m2})·{=mu*m1*10/m2:2} = {=mu*m1*10*(m1+m2)/m2:1} N.", "Beide zusammen: F = ({m1} + {m2})·{=mu*m1*10/m2:2} = {=mu*m1*10*(m1+m2)/m2:1} N.")]),
      },
      { // k5 F sınırı aşar: alttaki bloğun ivmesi
        vars: { m1: { values: [1, 2] }, m2: { values: [2, 3, 4, 5] }, mu: { values: [0.2, 0.3, 0.4] }, F: { values: [20, 24, 30, 36, 40] } },
        where: ["F > (m1 + m2) * mu * 10", E2("(F - mu * m1 * 10) / m2")],
        answer: "(F - mu * m1 * 10) / m2", decimals: 2, unit: "m/s²",
        distractors: ["F / (m1 + m2)", "F / m2", "mu * 10", "(F + mu * m1 * 10) / m2"],
        figure: (v, f) => ustUste(f, { alt: "L · " + f.n(v.m2) + " kg", ust: "K · " + f.n(v.m1) + " kg", F: "F = " + f.n(v.F) + " N", not: ZEMIN_YOK(f), not2: FC(f, "K–L arası: k = ", "K–L: μ = ", "K–L: μ = ") + f.n(v.mu) }),
        text: X((w) => w("Sürtünmesiz yatay zemindeki {m2} kg kütleli L bloğunun üstünde {m1} kg kütleli K bloğu var; K ile L arasındaki statik ve kinetik sürtünme katsayıları {mu} kabul ediliyor. L bloğuna büyüklüğü {F} N olan yatay bir kuvvet uygulanıyor. L bloğunun ivmesi kaç m/s²'dir? (g = 10 m/s²)",
          "Block K of mass {m1} kg rests on block L of mass {m2} kg on a frictionless horizontal floor; both the static and kinetic friction coefficients between K and L are taken as {mu}. A horizontal force of magnitude {F} N is applied to L. What is the acceleration of L, in m/s²? (g = 10 m/s²)",
          "Auf Block L (Masse {m2} kg) auf reibungsfreiem waagerechtem Boden liegt Block K (Masse {m1} kg); Haft- und Gleitreibungszahl zwischen K und L werden zu {mu} angenommen. An L greift eine waagerechte Kraft vom Betrag {F} N an. Wie groß ist die Beschleunigung von L, in m/s²? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Birlikte hareket sınırı: ({m1} + {m2})·{mu}·10 = {=(m1+m2)*mu*10:1} N < {F} N → K, L üzerinde kayar.", "Limit for moving together: ({m1} + {m2})·{mu}·10 = {=(m1+m2)*mu*10:1} N < {F} N → K slips on L.", "Grenze für gemeinsames Bewegen: ({m1} + {m2})·{mu}·10 = {=(m1+m2)*mu*10:1} N < {F} N → K rutscht auf L."),
          w("L'ye geriye doğru kinetik sürtünme: f = {mu}·{m1}·10 = {=mu*m1*10:1} N.", "Kinetic friction on L, backwards: f = {mu}·{m1}·10 = {=mu*m1*10:1} N.", "Gleitreibung auf L, nach hinten: f = {mu}·{m1}·10 = {=mu*m1*10:1} N."),
          w("a_L = (F − f) / m_L = ({F} − {=mu*m1*10:1}) / {m2} = {=(F-mu*m1*10)/m2:2} m/s².", "a_L = (F − f) / m_L = ({F} − {=mu*m1*10:1}) / {m2} = {=(F-mu*m1*10)/m2:2} m/s².", "a_L = (F − f) / m_L = ({F} − {=mu*m1*10:1}) / {m2} = {=(F-mu*m1*10)/m2:2} m/s².")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-iki-deney" (9 | kuvvet | zor): iki ölçümden (F, a) kütle ve sürtünme; a–F grafiği ----------
  // aFgraf: a–F doğrusu iki işaretli noktayla; doğru F = f'de yatay ekseni keser
  function aFgraf(f, v, ust) {
    const s = f.svg(340, 180), fr = v.F1 - v.m * v.a1;
    s.add(f.graph({ x: 70, y: 30, w: 210, h: 110, xmax: v.F2 * 1.25, ymax: v.a2 * 1.3, xticks: [v.F1, v.F2], yticks: [v.a1, v.a2],
      pts: [[fr, 0], [v.F2 * 1.15, (v.F2 * 1.15 - fr) / v.m]], fx: (t) => f.n(t), fy: (t) => f.n(t), xLabel: "F (N)", yLabel: "a (m/s²)" }));
    if (ust) s.add(f.text(330, 16, ust, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  const IKD = { m: { values: [2, 4, 5, 8, 10] }, mu: { values: [0.1, 0.2, 0.25, 0.3] }, a1: { values: [1, 2] }, da: { values: [1, 2, 3] }, a2: "a1 + da", F1: "m * a1 + mu * m * 10", F2: "m * a2 + mu * m * 10" };
  const ikdSteps = X((w) => [
    w("Her ölçümde F − f = m·a. İki ölçümü çıkar: m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "In each run F − f = m·a. Subtract the runs: m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "In jeder Messung gilt F − f = m·a. Differenz: m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg."),
    w("Sürtünme: f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N; k = f / (m·g) = {=mu*m*10:1} / {=m*10} = {mu}.", "Friction: f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N; μ = f / (m·g) = {=mu*m*10:1} / {=m*10} = {mu}.", "Reibung: f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N; μ = f / (m·g) = {=mu*m*10:1} / {=m*10} = {mu}.")]);
  QB.add({
    id: "fiz9-kuvvet-iki-deney-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "kuvvet-iki-deney",
    unit: "",
    scenarios: [
      { // k1 a–F grafiği: kinetik sürtünme katsayısı
        vars: { ...IKD },
        answer: "mu", decimals: 2,
        distractors: ["F1 / (m * 10)", "(F2 - F1) / (10 * m)", "F1 / (a1 * m * 10)", "mu * 2"],
        figure: (v, f) => aFgraf(f, v, FC(f, "yatay zemin, aynı blok", "level floor, same block", "ebener Boden, gleicher Block")),
        text: X((w) => w("Yatay bir zeminde duran bir bloğa farklı büyüklüklerde yatay kuvvetler uygulanıp bloğun ivmesi ölçülüyor; sonuçlar a–F grafiğinde verilmiştir. Blok ile zemin arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          "Horizontal forces of different sizes are applied to a block on a level floor and its acceleration is measured; the results are shown in the a–F graph. What is the coefficient of kinetic friction between block and floor? (g = 10 m/s²)",
          "Auf einen Block auf waagerechtem Boden werden verschieden große waagerechte Kräfte ausgeübt und seine Beschleunigung gemessen; die Ergebnisse zeigt das a–F-Diagramm. Wie groß ist die Gleitreibungszahl zwischen Block und Boden? (g = 10 m/s²)")),
        steps: ikdSteps,
      },
      { // k2 iki deney tablo hâlinde: kütle
        vars: { ...IKD },
        answer: "m", decimals: 1, unit: "kg",
        distractors: ["F2 / a2", "F1 / a1", "(F1 + F2) / (a1 + a2)", "F2 / a2 - F1 / a1 + m"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.rect(60, 20, 220, 90, "liq3"), f.line(60, 50, 280, 50), f.line(60, 80, 280, 80), f.line(130, 20, 130, 110), f.line(205, 20, 205, 110),
            f.text(95, 35, FC(f, "deney", "run", "Versuch"), { cls: "b" }), f.text(167, 35, "F (N)", { cls: "b" }), f.text(242, 35, "a (m/s²)", { cls: "b" }),
            f.text(95, 65, "1"), f.text(167, 65, f.n(v.F1)), f.text(242, 65, f.n(v.a1)), f.text(95, 95, "2"), f.text(167, 95, f.n(v.F2)), f.text(242, 95, f.n(v.a2)),
            f.text(170, 132, FC(f, "aynı blok, aynı yatay zemin", "same block, same level floor", "gleicher Block, gleicher Boden"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir öğrenci, yatay bir masada duran bir bloğu dinamometreyle yatay olarak çekiyor. İlk denemede {=F1} N'luk kuvvetle blok {a1} m/s², ikinci denemede {=F2} N'luk kuvvetle {a2} m/s² ivme kazanıyor. Sürtünme kuvveti iki denemede aynı olduğuna göre bloğun kütlesi kaç kg'dır?",
          "A student pulls a block on a level table horizontally with a spring balance. In the first run a force of {=F1} N gives an acceleration of {a1} m/s², in the second a force of {=F2} N gives {a2} m/s². The friction force is the same in both runs. What is the block's mass, in kg?",
          "Eine Schülerin zieht einen Block auf einem waagerechten Tisch mit einem Kraftmesser waagerecht. Im ersten Versuch ergibt eine Kraft von {=F1} N die Beschleunigung {a1} m/s², im zweiten {=F2} N die Beschleunigung {a2} m/s². Die Reibungskraft ist in beiden Versuchen gleich. Wie groß ist die Masse des Blocks, in kg?")),
        steps: X((w) => [
          w("F − f = m·a her iki denemede geçerli; f aynı olduğundan farkı al.", "F − f = m·a holds in both runs; f is the same, so take the difference.", "F − f = m·a gilt in beiden Versuchen; f ist gleich, also Differenz bilden."),
          w("m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "m = (F₂ − F₁) / (a₂ − a₁) = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.")]),
      },
      { // k3 grafikten sürtünme kuvveti
        vars: { ...IKD },
        answer: "mu * m * 10", decimals: 1, unit: "N",
        distractors: ["F1", "F2 - F1", "F1 - m * a2", "F1 / 2"],
        figure: (v, f) => aFgraf(f, v, FC(f, "sandık, yatay depo zemini", "crate, level warehouse floor", "Kiste, ebener Lagerboden")),
        text: X((w) => w("Yatay depo zemininde bir sandığa farklı yatay kuvvetler uygulanıyor ve ivmesi ölçülüyor. Ölçümler a–F grafiğindeki doğru üzerindedir. Sandık hareket ederken etki eden kinetik sürtünme kuvveti kaç N'dur?",
          "Different horizontal forces are applied to a crate on a level warehouse floor and its acceleration is measured. The measurements lie on the line in the a–F graph. What is the kinetic friction force on the crate while it moves, in N?",
          "Auf eine Kiste auf ebenem Lagerboden werden verschiedene waagerechte Kräfte ausgeübt und ihre Beschleunigung gemessen. Die Messwerte liegen auf der Geraden im a–F-Diagramm. Wie groß ist die Gleitreibungskraft auf die bewegte Kiste, in N?")),
        steps: X((w) => [
          w("Grafikteki iki noktadan kütle: m = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "Mass from the two points: m = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg.", "Masse aus den zwei Punkten: m = ({=F2:1} − {=F1:1}) / ({a2} − {a1}) = {m} kg."),
          w("f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N (doğrunun yatay ekseni kestiği değer).", "f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N (where the line meets the F-axis).", "f = F₁ − m·a₁ = {=F1:1} − {m}·{a1} = {=mu*m*10:1} N (Schnittpunkt der Geraden mit der F-Achse).")]),
      },
      { // k4 üçüncü kuvvet için ivme
        vars: { ...IKD, F3: "F2 + m * da" },
        answer: "(F3 - mu * m * 10) / m", decimals: 2, unit: "m/s²",
        distractors: ["F3 / m", "a2 * F3 / F2", "(F3 - F1) / m", "a2 + 1"],
        figure: (v, f) => aFgraf(f, v, "F₃ = " + f.n(v.F3) + " N → a = ?"),
        text: X((w) => w("Yatay zemindeki bir bloğa uygulanan yatay kuvvet ile bloğun ivmesi arasındaki ilişki a–F grafiğinde verilmiştir. Bloğa {=F3} N'luk yatay kuvvet uygulanırsa ivmesi kaç m/s² olur?",
          "The relation between the horizontal force on a block on a level floor and its acceleration is shown in the a–F graph. If a horizontal force of {=F3} N is applied, what is the block's acceleration, in m/s²?",
          "Den Zusammenhang zwischen der waagerechten Kraft auf einen Block auf ebenem Boden und seiner Beschleunigung zeigt das a–F-Diagramm. Wie groß ist die Beschleunigung bei einer waagerechten Kraft von {=F3} N, in m/s²?")),
        steps: X((w) => [
          w("İki noktadan: m = {m} kg, f = {=mu*m*10:1} N.", "From the two points: m = {m} kg, f = {=mu*m*10:1} N.", "Aus den zwei Punkten: m = {m} kg, f = {=mu*m*10:1} N."),
          w("a = (F₃ − f) / m = ({=F3:1} − {=mu*m*10:1}) / {m} = {=(F3-mu*m*10)/m:2} m/s² (grafik orantılı değildir: başlangıç noktasından geçmez).", "a = (F₃ − f) / m = ({=F3:1} − {=mu*m*10:1}) / {m} = {=(F3-mu*m*10)/m:2} m/s² (the graph is not proportional: it misses the origin).", "a = (F₃ − f) / m = ({=F3:1} − {=mu*m*10:1}) / {m} = {=(F3-mu*m*10)/m:2} m/s² (keine Proportionalität: die Gerade geht nicht durch den Ursprung).")]),
      },
      { // k5 üstüne ek kütle konur: aynı zeminde yeni ivme
        vars: { ...IKD, dm: { values: [1, 2, 4, 5] }, F3: "F2 + 10" },
        where: ["F3 > mu * (m + dm) * 10", E2("(F3 - mu * (m + dm) * 10) / (m + dm)")],
        answer: "(F3 - mu * (m + dm) * 10) / (m + dm)", decimals: 2, unit: "m/s²",
        distractors: ["(F3 - mu * m * 10) / (m + dm)", "(F3 - mu * m * 10) / m", "F3 / (m + dm)", "(F3 - mu * (m + dm) * 10) / m"],
        figure: (v, f) => aFgraf(f, v, "+" + f.n(v.dm) + " kg, F = " + f.n(v.F3) + " N → a = ?"),
        text: X((w) => w("Yatay zemindeki bir blok için ölçülen a–F grafiği verilmiştir. Bloğun üstüne {dm} kg kütleli bir ağırlık sabitlenip blok aynı zeminde {=F3} N'luk yatay kuvvetle çekiliyor. Bloğun yeni ivmesi kaç m/s² olur? (Sürtünme katsayısı değişmez; g = 10 m/s²)",
          "The measured a–F graph for a block on a level floor is given. A weight of {dm} kg is fixed on top of the block and it is pulled across the same floor with a horizontal force of {=F3} N. What is the block's new acceleration, in m/s²? (The friction coefficient is unchanged; g = 10 m/s²)",
          "Gegeben ist das gemessene a–F-Diagramm eines Blocks auf ebenem Boden. Auf dem Block wird ein Gewicht von {dm} kg befestigt und er wird auf demselben Boden mit {=F3} N waagerecht gezogen. Wie groß ist seine neue Beschleunigung, in m/s²? (Die Reibungszahl bleibt gleich; g = 10 m/s²)")),
        steps: X((w) => [
          w("Grafikten m = {m} kg ve f = {=mu*m*10:1} N → k = {mu}.", "From the graph m = {m} kg and f = {=mu*m*10:1} N → μ = {mu}.", "Aus dem Diagramm m = {m} kg und f = {=mu*m*10:1} N → μ = {mu}."),
          w("Ek kütleyle sürtünme de artar: f' = {mu}·({m} + {dm})·10 = {=mu*(m+dm)*10:1} N.", "With the extra mass the friction grows too: f' = {mu}·({m} + {dm})·10 = {=mu*(m+dm)*10:1} N.", "Mit der Zusatzmasse wächst auch die Reibung: f' = {mu}·({m} + {dm})·10 = {=mu*(m+dm)*10:1} N."),
          w("a = ({=F3:1} − {=mu*(m+dm)*10:1}) / {=m+dm} = {=(F3-mu*(m+dm)*10)/(m+dm):2} m/s².", "a = ({=F3:1} − {=mu*(m+dm)*10:1}) / {=m+dm} = {=(F3-mu*(m+dm)*10)/(m+dm):2} m/s².", "a = ({=F3:1} − {=mu*(m+dm)*10:1}) / {=m+dm} = {=(F3-mu*(m+dm)*10)/(m+dm):2} m/s².")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-ip-kopma" (9 | kuvvet | zor): iple bağlı bloklar; ip gerilmesi ve ipin kopma sınırı ----------
  // ipDizi: soldan sağa bloklar, aralarında ip; F en sağdaki bloğa sağa doğru
  function ipDizi(f, o) {
    const s = f.svg(340, 150), yz = 112, n = o.bloklar.length, bw = o.bw || 54, gap = 34, top = n * bw + (n - 1) * gap, x0 = 140 - top / 2;
    s.add(f.zemin(o.zemin || "plain", 10, 330, yz));
    o.bloklar.forEach((b, i) => {
      const x = x0 + i * (bw + gap);
      s.add(f.nesne(b.tur || "crate", x, yz - (b.h || 36), bw, b.h || 36, ""), f.text(x + bw / 2, yz - (b.h || 36) - 12, b.et, { halo: true }));
      if (i < n - 1) { const iy = yz - 16; s.add(f.line(x + bw, iy, x + bw + gap, iy, o.ipler && o.ipler[i] && o.ipler[i].cls || "ln")); if (o.ipler && o.ipler[i] && o.ipler[i].et) s.add(f.text(x + bw + gap / 2, yz + 26, o.ipler[i].et, { cls: "b", halo: true }), f.dashed(x + bw + gap / 2, iy + 4, x + bw + gap / 2, yz + 14)); }
    });
    const xr = x0 + top, ym = yz - 18;
    s.add(f.arrow(xr, ym, xr + 56, ym, "acc", 8), f.text(xr + 6, ym - 14, o.F, { a: "start", cls: "b", halo: true }));
    if (o.not) s.add(f.text(10, 18, o.not, { a: "start", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "fiz9-kuvvet-ip-kopma-zor", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
    aile: "kuvvet-ip-kopma",
    unit: "N",
    scenarios: [
      { // k1 sürtünmesiz: ip en fazla T taşır, en büyük F
        vars: { m1: { values: [2, 3, 4, 5, 6] }, m2: { values: [2, 3, 4, 6, 8] }, T: { values: [12, 18, 24, 30, 36] } },
        where: [E1("T * (m1 + m2) / m2")],
        answer: "T * (m1 + m2) / m2", decimals: 1,
        distractors: ["T", "T * (m1 + m2) / m1", "T * m2 / (m1 + m2)", "2 * T"],
        figure: (v, f) => ipDizi(f, { zemin: "buz", bloklar: [{ et: "L · " + f.n(v.m2) + " kg" }, { et: "K · " + f.n(v.m1) + " kg" }], ipler: [{ et: "T ≤ " + f.n(v.T) + " N" }], F: "F", not: FC(f, "sürtünmesiz", "frictionless", "reibungsfrei") }),
        text: X((w) => w("Sürtünmesiz yatay bir düzlemde {m1} kg kütleli K bloğu ile {m2} kg kütleli L bloğu bir iple birbirine bağlanmıştır. İp en fazla {T} N'luk gerilmeye dayanabiliyor. K bloğu yatay F kuvvetiyle çekilip L arkadan sürükleniyor. İp kopmadan uygulanabilecek en büyük F kaç N'dur?",
          "On a frictionless horizontal surface block K ({m1} kg) and block L ({m2} kg) are joined by a string that can withstand at most {T} N of tension. K is pulled by a horizontal force F and L is dragged behind. What is the largest F that can be applied without the string breaking, in N?",
          "Auf einer reibungsfreien waagerechten Fläche sind Block K ({m1} kg) und Block L ({m2} kg) durch eine Schnur verbunden, die höchstens {T} N aushält. K wird mit einer waagerechten Kraft F gezogen, L wird hinterhergezogen. Wie groß darf F höchstens sein, ohne dass die Schnur reißt, in N?")),
        steps: X((w) => [
          w("İp yalnız L'yi hızlandırır: T = m_L·a → a_en büyük = {T} / {m2} = {=T/m2:2} m/s².", "The string accelerates only L: T = m_L·a → a_max = {T} / {m2} = {=T/m2:2} m/s².", "Die Schnur beschleunigt nur L: T = m_L·a → a_max = {T} / {m2} = {=T/m2:2} m/s²."),
          w("F = (m_K + m_L)·a = ({m1} + {m2})·{=T/m2:2} = {=T*(m1+m2)/m2:1} N.", "F = (m_K + m_L)·a = ({m1} + {m2})·{=T/m2:2} = {=T*(m1+m2)/m2:1} N.", "F = (m_K + m_L)·a = ({m1} + {m2})·{=T/m2:2} = {=T*(m1+m2)/m2:1} N.")]),
      },
      { // k2 sürtünmeli zemin, iki blokta aynı katsayı: sonuç k'den bağımsız
        vars: { m1: { values: [10, 20, 30] }, m2: { values: [10, 15, 20, 30] }, T: { values: [60, 90, 120, 150] }, mu: { values: [0.1, 0.2, 0.3] } },
        where: [E1("T * (m1 + m2) / m2"), "T > mu * m2 * 10"],
        answer: "T * (m1 + m2) / m2", decimals: 1,
        distractors: ["T * (m1 + m2) / m2 + mu * (m1 + m2) * 10", "T + mu * m1 * 10", "T * (m1 + m2) / m1", "T"],
        figure: (v, f) => ipDizi(f, { bloklar: [{ et: "L · " + f.n(v.m2) + " kg", tur: "crate" }, { et: "K · " + f.n(v.m1) + " kg", tur: "crate" }], ipler: [{ et: "T ≤ " + f.n(v.T) + " N" }], F: "F", not: FC(f, "iki blokta da k = ", "both blocks: μ = ", "beide Blöcke: μ = ") + f.n(v.mu) }),
        text: X((w) => w("Yatay bir zeminde {m1} kg kütleli K sandığı ile {m2} kg kütleli L sandığı, en fazla {T} N gerilmeye dayanan bir halatla birbirine bağlıdır. İki sandık ile zemin arasındaki kinetik sürtünme katsayısı {mu} olarak verilmiştir. K sandığı yatay F kuvvetiyle çekiliyor ve iki sandık birlikte hızlanıyor. Halat kopmadan uygulanabilecek en büyük F kaç N'dur? (g = 10 m/s²)",
          "On a horizontal floor crate K ({m1} kg) and crate L ({m2} kg) are joined by a rope that withstands at most {T} N. The coefficient of kinetic friction between each crate and the floor is {mu}. K is pulled by a horizontal force F and both crates speed up together. What is the largest F possible without the rope breaking, in N? (g = 10 m/s²)",
          "Auf waagerechtem Boden sind Kiste K ({m1} kg) und Kiste L ({m2} kg) durch ein Seil verbunden, das höchstens {T} N aushält. Die Gleitreibungszahl zwischen jeder Kiste und dem Boden ist {mu}. K wird mit einer waagerechten Kraft F gezogen, beide werden gemeinsam schneller. Wie groß darf F höchstens sein, ohne dass das Seil reißt, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Tüm sistem: F − k·(m_K + m_L)·g = (m_K + m_L)·a. Yalnız L: T − k·m_L·g = m_L·a.", "Whole system: F − μ·(m_K + m_L)·g = (m_K + m_L)·a. L alone: T − μ·m_L·g = m_L·a.", "Gesamtsystem: F − μ·(m_K + m_L)·g = (m_K + m_L)·a. Nur L: T − μ·m_L·g = m_L·a."),
          w("İki denklemden T = F·m_L / (m_K + m_L): sürtünme katsayısı sadeleşir.", "From the two equations T = F·m_L / (m_K + m_L): the friction coefficient cancels.", "Aus beiden Gleichungen T = F·m_L / (m_K + m_L): die Reibungszahl kürzt sich heraus."),
          w("F_en büyük = {T}·({m1} + {m2}) / {m2} = {=T*(m1+m2)/m2:1} N.", "F_max = {T}·({m1} + {m2}) / {m2} = {=T*(m1+m2)/m2:1} N.", "F_max = {T}·({m1} + {m2}) / {m2} = {=T*(m1+m2)/m2:1} N.")]),
      },
      { // k3 üç blok: öndeki ip (K–L) için en büyük F
        vars: { m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4] }, m3: { values: [1, 2, 3] }, T: { values: [20, 30, 40, 50] } },
        where: [E1("T * (m1 + m2 + m3) / (m2 + m3)")],
        answer: "T * (m1 + m2 + m3) / (m2 + m3)", decimals: 1,
        distractors: ["T * (m1 + m2 + m3) / m3", "T * (m1 + m2 + m3) / m1", "T", "T * (m2 + m3) / (m1 + m2 + m3)"],
        figure: (v, f) => ipDizi(f, { zemin: "buz", bw: 50, bloklar: [{ et: "M · " + f.n(v.m3) + " kg" }, { et: "L · " + f.n(v.m2) + " kg" }, { et: "K · " + f.n(v.m1) + " kg" }], ipler: [{ et: "" }, { et: "≤ " + f.n(v.T) + " N", cls: "acc" }], F: "F", not: FC(f, "sürtünmesiz", "frictionless", "reibungsfrei") }),
        text: X((w) => w("Sürtünmesiz yatay düzlemde K ({m1} kg), L ({m2} kg) ve M ({m3} kg) blokları iplerle sıra hâlinde bağlanmıştır; K öndedir ve yatay F kuvvetiyle çekilmektedir. K ile L arasındaki ip en fazla {T} N gerilmeye dayanabiliyor (L–M ipi daha sağlamdır). Bu ip kopmadan uygulanabilecek en büyük F kaç N'dur?",
          "On a frictionless horizontal surface blocks K ({m1} kg), L ({m2} kg) and M ({m3} kg) are tied in a row; K is in front and is pulled by a horizontal force F. The string between K and L withstands at most {T} N (the L–M string is stronger). What is the largest F that can be applied without that string breaking, in N?",
          "Auf einer reibungsfreien waagerechten Fläche sind die Blöcke K ({m1} kg), L ({m2} kg) und M ({m3} kg) hintereinander mit Schnüren verbunden; K ist vorn und wird mit einer waagerechten Kraft F gezogen. Die Schnur zwischen K und L hält höchstens {T} N aus (die L–M-Schnur ist stärker). Wie groß darf F höchstens sein, ohne dass diese Schnur reißt, in N?")),
        steps: X((w) => [
          w("K–L ipi, L ve M'yi birlikte çeker: T = (m_L + m_M)·a → a_en büyük = {T} / {=m2+m3} = {=T/(m2+m3):2} m/s².", "The K–L string pulls L and M together: T = (m_L + m_M)·a → a_max = {T} / {=m2+m3} = {=T/(m2+m3):2} m/s².", "Die K–L-Schnur zieht L und M gemeinsam: T = (m_L + m_M)·a → a_max = {T} / {=m2+m3} = {=T/(m2+m3):2} m/s²."),
          w("F = (m_K + m_L + m_M)·a = {=m1+m2+m3}·{=T/(m2+m3):2} = {=T*(m1+m2+m3)/(m2+m3):1} N.", "F = (m_K + m_L + m_M)·a = {=m1+m2+m3}·{=T/(m2+m3):2} = {=T*(m1+m2+m3)/(m2+m3):1} N.", "F = (m_K + m_L + m_M)·a = {=m1+m2+m3}·{=T/(m2+m3):2} = {=T*(m1+m2+m3)/(m2+m3):1} N.")]),
      },
      { // k4 traktör iki römork: römorklar arasındaki bağlantı kuvveti
        vars: { m1: { values: [2000, 3000, 4000] }, m2: { values: [1000, 1500, 2000, 3000] }, F: { values: [3000, 4500, 6000, 9000] } },
        where: [E1("F * m2 / (m1 + m2)")],
        answer: "F * m2 / (m1 + m2)", decimals: 1,
        distractors: ["F * m1 / (m1 + m2)", "F / 2", "F", "F * m2 / m1"],
        figure: (v, f) => ipDizi(f, { bw: 64, bloklar: [{ et: "2. · " + f.n(v.m2) + " kg", tur: "wagon", h: 34 }, { et: "1. · " + f.n(v.m1) + " kg", tur: "wagon", h: 34 }], ipler: [{ et: "T = ?" }], F: "F = " + f.n(v.F) + " N", not: FC(f, "sürtünmeler ihmal", "friction neglected", "Reibung vernachlässigt") }),
        text: X((w) => w("Bir traktör, arka arkaya bağlı iki römorkü düz ve yatay bir yolda çekiyor. Traktörün öndeki römorka uyguladığı yatay kuvvet {F} N'dur. Öndeki römorkun kütlesi {m1} kg, arkadakinin {m2} kg'dır. Sürtünmeler ihmal edildiğine göre iki römork arasındaki bağlantının gerilme kuvveti kaç N'dur?",
          "A tractor pulls two trailers coupled one behind the other along a straight level road. The tractor exerts a horizontal force of {F} N on the front trailer. The front trailer has a mass of {m1} kg and the rear one {m2} kg. Neglecting friction, what is the tension in the coupling between the two trailers, in N?",
          "Ein Traktor zieht zwei hintereinander gekoppelte Anhänger auf gerader, ebener Straße. Er übt auf den vorderen Anhänger eine waagerechte Kraft von {F} N aus. Der vordere Anhänger hat {m1} kg, der hintere {m2} kg. Wie groß ist bei vernachlässigter Reibung die Kraft in der Kupplung zwischen den Anhängern, in N?")),
        steps: X((w) => [
          w("a = F / (m₁ + m₂) = {F} / {=m1+m2} = {=F/(m1+m2):2} m/s².", "a = F / (m₁ + m₂) = {F} / {=m1+m2} = {=F/(m1+m2):2} m/s².", "a = F / (m₁ + m₂) = {F} / {=m1+m2} = {=F/(m1+m2):2} m/s²."),
          w("Bağlantı yalnız arka römorku hızlandırır: T = m₂·a = {m2}·{=F/(m1+m2):2} = {=F*m2/(m1+m2):1} N.", "The coupling accelerates only the rear trailer: T = m₂·a = {m2}·{=F/(m1+m2):2} = {=F*m2/(m1+m2):1} N.", "Die Kupplung beschleunigt nur den hinteren Anhänger: T = m₂·a = {m2}·{=F/(m1+m2):2} = {=F*m2/(m1+m2):1} N.")]),
      },
      { // k5 ters: F ve ip gerilmesi ölçülür, arkadaki bloğun kütlesi
        vars: { m1: { values: [2, 3, 4, 6] }, m2: { values: [1, 2, 3, 4, 6] }, F: { values: [12, 18, 24, 30] } },
        where: [E1("F * m2 / (m1 + m2)")],
        answer: "m2", decimals: 1, unit: "kg",
        distractors: ["m1", "F * m2 / (m1 + m2) / 10", "m1 * F / (F * m2 / (m1 + m2)) - m1", "(m1 + m2) / 2"],
        figure: (v, f) => ipDizi(f, { zemin: "buz", bloklar: [{ et: "L · ?" }, { et: "K · " + f.n(v.m1) + " kg" }], ipler: [{ et: "T = " + f.n(v.F * v.m2 / (v.m1 + v.m2)) + " N" }], F: "F = " + f.n(v.F) + " N", not: FC(f, "sürtünmesiz", "frictionless", "reibungsfrei") }),
        text: X((w) => w("Sürtünmesiz yatay düzlemde {m1} kg kütleli K bloğu, arkasına iple bağlı L bloğuyla birlikte {F} N'luk yatay kuvvetle çekiliyor. İpe bağlı küçük bir dinamometre {=F*m2/(m1+m2)} N gösteriyor. L bloğunun kütlesi kaç kg'dır?",
          "On a frictionless horizontal surface block K ({m1} kg) is pulled by a horizontal force of {F} N together with block L tied behind it. A small spring balance in the string reads {=F*m2/(m1+m2)} N. What is the mass of L, in kg?",
          "Auf einer reibungsfreien waagerechten Fläche wird Block K ({m1} kg) zusammen mit dem dahinter angebundenen Block L mit {F} N waagerecht gezogen. Ein kleiner Kraftmesser in der Schnur zeigt {=F*m2/(m1+m2)} N. Wie groß ist die Masse von L, in kg?")),
        steps: X((w) => [
          w("K'ye net kuvvet: F − T = {F} − {=F*m2/(m1+m2)} = {=F*m1/(m1+m2)} N → a = {=F*m1/(m1+m2)} / {m1} = {=F/(m1+m2):2} m/s².", "Net force on K: F − T = {F} − {=F*m2/(m1+m2)} = {=F*m1/(m1+m2)} N → a = {=F*m1/(m1+m2)} / {m1} = {=F/(m1+m2):2} m/s².", "Resultierende Kraft auf K: F − T = {F} − {=F*m2/(m1+m2)} = {=F*m1/(m1+m2)} N → a = {=F*m1/(m1+m2)} / {m1} = {=F/(m1+m2):2} m/s²."),
          w("L'yi yalnız ip hızlandırır: m_L = T / a = {=F*m2/(m1+m2)} / {=F/(m1+m2):2} = {m2} kg.", "Only the string accelerates L: m_L = T / a = {=F*m2/(m1+m2)} / {=F/(m1+m2):2} = {m2} kg.", "Nur die Schnur beschleunigt L: m_L = T / a = {=F*m2/(m1+m2)} / {=F/(m1+m2):2} = {m2} kg.")]),
      },
    ],
  });

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
