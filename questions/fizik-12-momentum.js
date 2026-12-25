// FİZİK · 12. sınıf momentum — yeni kalıplar (#225, dal gelistirme/225-12-fizik-2).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-fizik-12-momentum.js) yeniden hesaplar.
// Şekil yardımcıları bu dosyanın içindedir (figures.js'e dokunulmaz).
(function () {
  "use strict";
  const { FC } = QB.ORTAK;
  // Metin, çözüm ve alt soru yazılarında "E_k", "c_su" gibi yazımlar alt simgeye çevrilir ({…} yer tutucularına dokunulmaz)
  const altSimge = (o) => typeof o === "string" ? o.replace(/(\{[^{}]*\})|([A-Za-zΑ-Ωα-ωΔ])_([\p{L}\d]+)/gu, (m, b, h, i) => b || `${h}<sub>${i}</sub>`)
    : Array.isArray(o) ? o.map(altSimge) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, altSimge(v)]));
  const X = (fn) => altSimge(QB.ORTAK.X(fn)), L3 = (...a) => altSimge(QB.ORTAK.L3(...a));
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  void X; void FC; void L3; void H; void isInt; void dist;

  // ===== KALIPLAR BURAYA (aile başına bir blok) =====
  // Ortak sahne: zeminde yan yana cisimler (kütle büyüdükçe çizim büyür). o: {zemin, items: [{tur, m, mmax, et, v, yon, ok}], alt, H}
  const bw = (m, mx) => Math.round(38 + 22 * Math.sqrt(m / mx));
  const sahne = (f, o) => {
    const Hh = o.H || 138, s = f.svg(340, Hh), yz = o.yz || Hh - 42, n = o.items.length, xs = n === 1 ? [170] : n === 2 ? [84, 256] : [58, 170, 282];
    const norm = o.items.filter((it) => it.tur !== "kisi"), kis = o.items.filter((it) => it.tur === "kisi");
    s.add(f.arabaDizisi({ x1: 14, x2: 326, yz, zemin: o.zemin, araclar: o.items.map((it, i) => { if (it.tur === "kisi") return null; const w = bw(it.m, it.mmax || it.m), b = Object.assign({ x: xs[i], w, h: Math.round(w * 0.55) }, it); if (b.v && /\d/.test(b.v) && !/m\/s/.test(b.v)) b.v += " m/s"; if (b.tur === "ball") { b.r = Math.round(14 + 5 * Math.sqrt(it.m / (it.mmax || it.m))); } return b; }).filter(Boolean) }));
    void norm;
    o.items.forEach((it, i) => {
      if (it.tur !== "kisi") return;
      const h = Math.round(34 + 14 * Math.sqrt(it.m / (it.mmax || it.m))), x = xs[i], ya = yz - h - 18;
      s.add(f.kisi(x, yz, h, it.yon || 1), f.arrow(x - (it.yon || 1) * (it.ok || 30) / 2, ya, x + (it.yon || 1) * (it.ok || 30) / 2, ya, "acc", 8), H(f, x, ya - 11, it.v && /\d/.test(it.v) && !/m\/s/.test(it.v) ? it.v + " m/s" : it.v, { cls: "b" }), H(f, x, ya - 26, it.et, { cls: "mut", size: 11 }));
    });
    if (o.alt) s.add(H(f, 170, Hh - 8, o.alt, { cls: "mut" }));
    return s;
  };
  const kg = (n) => n + " kg";

  // =====================================================================================
  // Aile "m12b-km-hizi": kütle merkezinin hızı v_km = Σp / Σm (FİZ.12.1.4)
  // =====================================================================================
  QB.add({
    id: "fiz12-momentum-km-hizi-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
    aile: "m12b-km-hizi", outcome: "FİZ.12.1.4",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 hava rayı arabaları zıt yönde
        vars: { m1: { values: [1, 2, 3] }, m2: { values: [1, 2, 3, 4] }, v1: { values: [3, 4, 5, 6] }, u: { values: [1, 2, 3] }, y: "(m1 * v1 - m2 * u) / (m1 + m2)" },
        where: ["y > 0", isInt("y", 1), ...dist(["y", "(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"], 1)],
        answer: "y", distractors: ["(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"],
        figure: (v, f) => sahne(f, { items: [{ tur: "cart", m: v.m1, mmax: 4, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "cart", m: v.m2, mmax: 4, et: kg(v.m2), v: "v₂ = " + f.n(v.u), yon: -1 }], alt: FC(f, "hava rayı; hızlar m/s", "air track; speeds in m/s", "Luftkissenbahn; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Sürtünmesiz bir hava rayında kütleleri {m1} kg ve {m2} kg olan iki araba karşı karşıya, sırasıyla {v1} m/s ve {u} m/s hızla ilerliyor ({m1} kg'lık olan sağa gidiyor). İki arabadan oluşan sistemin kütle merkezi kaç m/s hızla hareket eder? (Sağ yönü pozitif alıp büyüklüğü bulun.)",
          "Two carts of mass {m1} kg and {m2} kg move towards each other on a frictionless air track at {v1} m/s and {u} m/s respectively (the {m1} kg cart goes to the right). How fast, in m/s, does the centre of mass of the two-cart system move? (Take right as positive and give the magnitude.)",
          "Auf einer reibungsfreien Luftkissenbahn fahren zwei Wagen der Massen {m1} kg und {m2} kg mit {v1} m/s bzw. {u} m/s aufeinander zu (der {m1}-kg-Wagen fährt nach rechts). Mit welcher Geschwindigkeit in m/s bewegt sich der Massenmittelpunkt des Systems? (Rechts positiv, Betrag angeben.)")),
        steps: X((w) => [w("v_km = Σp / Σm = (m₁v₁ + m₂v₂) / (m₁ + m₂); karşı yöndeki hız eksi alınır.", "v_cm = Σp / Σm = (m₁v₁ + m₂v₂) / (m₁ + m₂); the velocity in the opposite direction is negative.", "v_SP = Σp / Σm = (m₁v₁ + m₂v₂) / (m₁ + m₂); die Geschwindigkeit in Gegenrichtung ist negativ."),
          w("v_km = ({m1}·{v1} − {m2}·{u}) / ({m1} + {m2}) = {y} m/s.", "v_cm = ({m1}·{v1} − {m2}·{u}) / ({m1} + {m2}) = {y} m/s.", "v_SP = ({m1}·{v1} − {m2}·{u}) / ({m1} + {m2}) = {y} m/s.")]),
      },
      { // k2 buzda iki kızak aynı yönde
        vars: { m1: { values: [30, 40, 50, 60] }, m2: { values: [20, 30, 40, 60] }, v1: { values: [2, 3, 4, 5, 6] }, u: { values: [1, 2, 3] }, y: "(m1 * v1 + m2 * u) / (m1 + m2)" },
        where: ["u < v1", "m1 * v1 > m2 * u", isInt("y", 1), ...dist(["y", "(v1 + u) / 2", "(m1 * v1 - m2 * u) / (m1 + m2)", "(m1 * v1 + m2 * u) / m1", "(m1 * v1 + m2 * u) / m2"], 1)],
        answer: "y", distractors: ["(v1 + u) / 2", "(m1 * v1 - m2 * u) / (m1 + m2)", "(m1 * v1 + m2 * u) / m1", "(m1 * v1 + m2 * u) / m2"],
        figure: (v, f) => sahne(f, { zemin: "buz", items: [{ tur: "sled", m: v.m1, mmax: 60, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "sled", m: v.m2, mmax: 60, et: kg(v.m2), v: "v₂ = " + f.n(v.u), yon: 1 }], alt: FC(f, "donmuş göl; hızlar m/s", "frozen lake; speeds in m/s", "zugefrorener See; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Donmuş bir gölde, çocuklarla birlikte kütleleri {m1} kg ve {m2} kg olan iki kızak aynı yönde kayıyor; hızları sırasıyla {v1} m/s ve {u} m/s'dir (sürtünme ihmal). İki kızaktan oluşan sistemin kütle merkezinin hızı kaç m/s'dir?",
          "On a frozen lake, two sleds with their riders, of mass {m1} kg and {m2} kg, glide in the same direction at {v1} m/s and {u} m/s respectively (ignore friction). What is the speed, in m/s, of the centre of mass of the two-sled system?",
          "Auf einem zugefrorenen See gleiten zwei Schlitten samt Kindern der Massen {m1} kg und {m2} kg in dieselbe Richtung, mit {v1} m/s bzw. {u} m/s (Reibung vernachlässigt). Wie groß ist die Geschwindigkeit des Massenmittelpunkts des Systems in m/s?")),
        steps: X((w) => [w("Aynı yönde giden cisimlerde momentumlar toplanır: Σp = m₁v₁ + m₂v₂.", "For bodies moving the same way the momenta add: Σp = m₁v₁ + m₂v₂.", "Bei gleicher Richtung addieren sich die Impulse: Σp = m₁v₁ + m₂v₂."),
          w("v_km = ({m1}·{v1} + {m2}·{u}) / ({m1} + {m2}) = {y} m/s.", "v_cm = ({m1}·{v1} + {m2}·{u}) / ({m1} + {m2}) = {y} m/s.", "v_SP = ({m1}·{v1} + {m2}·{u}) / ({m1} + {m2}) = {y} m/s.")]),
      },
      { // k3 bilye ve blok (masa): zıt yönde
        vars: { m1: { values: [1, 2, 3] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [4, 6, 8, 10] }, u: { values: [1, 2, 3] }, y: "(m1 * v1 - m2 * u) / (m1 + m2)" },
        where: ["y > 0", isInt("y", 1), ...dist(["y", "(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"], 1)],
        answer: "y", distractors: ["(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"],
        figure: (v, f) => sahne(f, { zemin: "parke", items: [{ tur: "ball", m: v.m1, mmax: 6, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "block", m: v.m2, mmax: 6, et: kg(v.m2), v: "v₂ = " + f.n(v.u), yon: -1 }], alt: FC(f, "sürtünmesiz masa; hızlar m/s", "frictionless table; speeds in m/s", "reibungsfreier Tisch; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Sürtünmesiz bir masada {m1} kg'lık çelik bir bilye sağa {v1} m/s hızla, {m2} kg'lık bir blok ise sola {u} m/s hızla kayıyor. Bilye–blok sisteminin kütle merkezi hangi büyüklükte hızla (m/s) ve hangi yönde gider? Büyüklüğü bulun.",
          "On a frictionless table a {m1} kg steel ball rolls to the right at {v1} m/s and a {m2} kg block slides to the left at {u} m/s. What is the magnitude, in m/s, of the velocity of the centre of mass of the ball–block system?",
          "Auf einem reibungsfreien Tisch rollt eine {m1}-kg-Stahlkugel mit {v1} m/s nach rechts und ein {m2}-kg-Block gleitet mit {u} m/s nach links. Wie groß ist der Betrag der Geschwindigkeit des Massenmittelpunkts von Kugel und Block in m/s?")),
        steps: X((w) => [w("Sağa pozitif: Σp = {m1}·{v1} − {m2}·{u} = {=m1*v1-m2*u} kg·m/s; Σm = {=m1+m2} kg.", "Right positive: Σp = {m1}·{v1} − {m2}·{u} = {=m1*v1-m2*u} kg·m/s; Σm = {=m1+m2} kg.", "Rechts positiv: Σp = {m1}·{v1} − {m2}·{u} = {=m1*v1-m2*u} kg·m/s; Σm = {=m1+m2} kg."),
          w("v_km = {=m1*v1-m2*u} / {=m1+m2} = {y} m/s (sağa).", "v_cm = {=m1*v1-m2*u} / {=m1+m2} = {y} m/s (to the right).", "v_SP = {=m1*v1-m2*u} / {=m1+m2} = {y} m/s (nach rechts).")]),
      },
      { // k4 iki vagon (ton) rayda zıt yönde
        vars: { m1: { values: [10, 20, 30] }, m2: { values: [10, 20, 30, 40] }, v1: { values: [4, 6, 8] }, u: { values: [2, 3, 4] }, y: "(m1 * v1 - m2 * u) / (m1 + m2)" },
        where: ["y > 0", isInt("y", 1), ...dist(["y", "(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"], 1)],
        answer: "y", distractors: ["(v1 - u) / 2", "(m1 * v1 + m2 * u) / (m1 + m2)", "(m1 * v1 - m2 * u) / m2", "(m1 * v1 - m2 * u) / m1"],
        figure: (v, f) => sahne(f, { zemin: "ray", items: [{ tur: "cart", m: v.m1, mmax: 40, et: v.m1 + " t", v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "cart", m: v.m2, mmax: 40, et: v.m2 + " t", v: "v₂ = " + f.n(v.u), yon: -1 }], alt: FC(f, "manevra hattı; hızlar m/s", "shunting yard; speeds in m/s", "Rangiergleis; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Bir manevra hattında {m1} ton ve {m2} ton kütleli iki boş vagon aynı rayda birbirine doğru gidiyor; hızları {v1} m/s ve {u} m/s'dir. Vagonlar henüz çarpışmamıştır. İki vagonun kütle merkezinin hızı kaç m/s'dir?",
          "On a shunting line two empty wagons of {m1} t and {m2} t approach each other on the same track at {v1} m/s and {u} m/s. They have not collided yet. What is the speed, in m/s, of the centre of mass of the two wagons?",
          "Auf einem Rangiergleis fahren zwei leere Waggons der Massen {m1} t und {m2} t mit {v1} m/s und {u} m/s auf demselben Gleis aufeinander zu. Sie sind noch nicht zusammengestoßen. Wie groß ist die Geschwindigkeit des Massenmittelpunkts der beiden Waggons in m/s?")),
        steps: X((w) => [w("Kütleler aynı birimde (ton) alınabilir: v_km = (m₁v₁ − m₂v₂) / (m₁ + m₂).", "The masses can stay in the same unit (tonnes): v_cm = (m₁v₁ − m₂v₂) / (m₁ + m₂).", "Die Massen dürfen in derselben Einheit (t) bleiben: v_SP = (m₁v₁ − m₂v₂) / (m₁ + m₂)."),
          w("v_km = ({m1}·{v1} − {m2}·{u}) / {=m1+m2} = {y} m/s.", "v_cm = ({m1}·{v1} − {m2}·{u}) / {=m1+m2} = {y} m/s.", "v_SP = ({m1}·{v1} − {m2}·{u}) / {=m1+m2} = {y} m/s.")]),
      },
      { // k5 üç patenci buzda
        vars: { m1: { values: [40, 60] }, m2: { values: [50, 60, 80] }, m3: { values: [40, 50, 70] }, v1: { values: [2, 3, 4] }, v2: { values: [1, 2] }, v3: { values: [1, 2, 3] }, y: "(m1 * v1 + m2 * v2 - m3 * v3) / (m1 + m2 + m3)" },
        where: ["y > 0", isInt("y", 1), ...dist(["y", "(v1 + v2 - v3) / 3", "(m1 * v1 + m2 * v2 + m3 * v3) / (m1 + m2 + m3)", "(m1 * v1 + m2 * v2 - m3 * v3) / m3", "(m1 * v1 + m2 * v2 - m3 * v3) / (m1 + m2)"], 1)],
        answer: "y", distractors: ["(v1 + v2 - v3) / 3", "(m1 * v1 + m2 * v2 + m3 * v3) / (m1 + m2 + m3)", "(m1 * v1 + m2 * v2 - m3 * v3) / m3", "(m1 * v1 + m2 * v2 - m3 * v3) / (m1 + m2)"],
        figure: (v, f) => sahne(f, { zemin: "buz", H: 158, items: [{ tur: "kisi", m: v.m1, mmax: 80, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1, ok: 26 }, { tur: "kisi", m: v.m2, mmax: 80, et: kg(v.m2), v: "v₂ = " + f.n(v.v2), yon: 1, ok: 22 }, { tur: "kisi", m: v.m3, mmax: 80, et: kg(v.m3), v: "v₃ = " + f.n(v.v3), yon: -1, ok: 26 }], alt: FC(f, "buz pisti; hızlar m/s", "ice rink; speeds in m/s", "Eisbahn; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Buz pistinde kütleleri {m1} kg, {m2} kg ve {m3} kg olan üç patenci aynı doğru üzerinde kayıyor. İlk ikisi sağa {v1} m/s ve {v2} m/s, üçüncüsü sola {v3} m/s hızla gidiyor. Üç patencinin kütle merkezi kaç m/s hızla hareket eder? (Büyüklüğü bulun.)",
          "Three skaters of mass {m1} kg, {m2} kg and {m3} kg glide along one line on an ice rink. The first two move to the right at {v1} m/s and {v2} m/s, the third to the left at {v3} m/s. How fast, in m/s, does the centre of mass of the three skaters move? (Give the magnitude.)",
          "Auf einer Eisbahn gleiten drei Eisläufer der Massen {m1} kg, {m2} kg und {m3} kg auf einer Geraden. Die ersten beiden fahren mit {v1} m/s und {v2} m/s nach rechts, der dritte mit {v3} m/s nach links. Wie schnell in m/s bewegt sich der Massenmittelpunkt der drei? (Betrag angeben.)")),
        steps: X((w) => [w("Üç cisim için Σp = m₁v₁ + m₂v₂ − m₃v₃ (sola giden eksi) ve Σm = m₁ + m₂ + m₃.", "For three bodies Σp = m₁v₁ + m₂v₂ − m₃v₃ (leftwards negative) and Σm = m₁ + m₂ + m₃.", "Für drei Körper: Σp = m₁v₁ + m₂v₂ − m₃v₃ (nach links negativ), Σm = m₁ + m₂ + m₃."),
          w("v_km = {=m1*v1+m2*v2-m3*v3} / {=m1+m2+m3} = {y} m/s.", "v_cm = {=m1*v1+m2*v2-m3*v3} / {=m1+m2+m3} = {y} m/s.", "v_SP = {=m1*v1+m2*v2-m3*v3} / {=m1+m2+m3} = {y} m/s.")]),
      },
    ],
  });
  QB.add({
    id: "fiz12-momentum-km-hizi-ters-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
    aile: "m12b-km-hizi", outcome: "FİZ.12.1.4",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 hava rayı, zıt yön, bilinmeyen: ikinci arabanın hızı
        vars: { m1: { values: [1, 2, 3] }, m2: { values: [1, 2, 3, 4] }, v1: { values: [3, 4, 5, 6] }, u: { values: [1, 2, 3] }, vk: "(m1 * v1 - m2 * u) / (m1 + m2)" },
        where: ["vk > 0", "v1 > 2 * vk", isInt("vk", 1), ...dist(["u", "(m1 + m2) * vk / m2", "(m1 * v1 + (m1 + m2) * vk) / m2", "(m1 * v1 - (m1 + m2) * vk) / m1", "v1 - 2 * vk"], 1)],
        answer: "u", distractors: ["(m1 + m2) * vk / m2", "(m1 * v1 + (m1 + m2) * vk) / m2", "(m1 * v1 - (m1 + m2) * vk) / m1", "v1 - 2 * vk"],
        figure: (v, f) => sahne(f, { items: [{ tur: "cart", m: v.m1, mmax: 4, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "cart", m: v.m2, mmax: 4, et: kg(v.m2), v: "v₂ = ?", yon: -1 }], alt: FC(f, "hava rayı; hızlar m/s", "air track; speeds in m/s", "Luftkissenbahn; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Sürtünmesiz hava rayında {m1} kg'lık araba sağa {v1} m/s hızla, {m2} kg'lık araba ise sola gidiyor. İki arabanın kütle merkezi sağa {vk} m/s hızla hareket ettiğine göre ikinci arabanın hızı kaç m/s'dir?",
          "On a frictionless air track a {m1} kg cart moves right at {v1} m/s and a {m2} kg cart moves left. The centre of mass of the two carts moves right at {vk} m/s. What is the speed of the second cart, in m/s?",
          "Auf einer reibungsfreien Luftkissenbahn fährt ein {m1}-kg-Wagen mit {v1} m/s nach rechts und ein {m2}-kg-Wagen nach links. Der Massenmittelpunkt beider Wagen bewegt sich mit {vk} m/s nach rechts. Wie groß ist die Geschwindigkeit des zweiten Wagens in m/s?")),
        steps: X((w) => [w("Sağa pozitif: (m₁ + m₂)·v_km = m₁v₁ − m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} − {m2}·v₂.", "Right positive: (m₁ + m₂)·v_cm = m₁v₁ − m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} − {m2}·v₂.", "Rechts positiv: (m₁ + m₂)·v_SP = m₁v₁ − m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} − {m2}·v₂."),
          w("v₂ = ({=m1*v1} − {=(m1+m2)*vk:1}) / {m2} = {u} m/s.", "v₂ = ({=m1*v1} − {=(m1+m2)*vk:1}) / {m2} = {u} m/s.", "v₂ = ({=m1*v1} − {=(m1+m2)*vk:1}) / {m2} = {u} m/s.")]),
      },
      { // k2 kızaklar aynı yön, bilinmeyen: arkadaki/öndeki hızı
        vars: { m1: { values: [30, 40, 50, 60] }, m2: { values: [20, 30, 40, 60] }, v1: { values: [2, 3, 4, 5, 6] }, u: { values: [1, 2, 3, 4] }, vk: "(m1 * v1 + m2 * u) / (m1 + m2)" },
        where: ["2 * vk > v1", isInt("vk", 1), ...dist(["u", "((m1 + m2) * vk + m1 * v1) / m2", "(m1 + m2) * vk / m2", "((m1 + m2) * vk - m1 * v1) / m1", "2 * vk - v1"], 1)],
        answer: "u", distractors: ["((m1 + m2) * vk + m1 * v1) / m2", "(m1 + m2) * vk / m2", "((m1 + m2) * vk - m1 * v1) / m1", "2 * vk - v1"],
        figure: (v, f) => sahne(f, { zemin: "buz", items: [{ tur: "sled", m: v.m1, mmax: 60, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "sled", m: v.m2, mmax: 60, et: kg(v.m2), v: "v₂ = ?", yon: 1 }], alt: FC(f, "donmuş göl; hızlar m/s", "frozen lake; speeds in m/s", "zugefrorener See; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Donmuş gölde, çocuklarla birlikte {m1} kg ve {m2} kg olan iki kızak aynı yönde kayıyor. Birincisi {v1} m/s hızla gidiyor ve iki kızağın kütle merkezinin hızı {vk} m/s'dir. İkinci kızağın hızı kaç m/s'dir? (Sürtünme ihmal.)",
          "On a frozen lake two sleds with riders, {m1} kg and {m2} kg, glide in the same direction. The first moves at {v1} m/s and the centre of mass of the two sleds moves at {vk} m/s. What is the speed of the second sled, in m/s? (Ignore friction.)",
          "Auf einem zugefrorenen See gleiten zwei Schlitten samt Kindern, {m1} kg und {m2} kg, in dieselbe Richtung. Der erste fährt mit {v1} m/s, der Massenmittelpunkt beider Schlitten bewegt sich mit {vk} m/s. Wie groß ist die Geschwindigkeit des zweiten Schlittens in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [w("(m₁ + m₂)·v_km = m₁v₁ + m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} + {m2}·v₂.", "(m₁ + m₂)·v_cm = m₁v₁ + m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} + {m2}·v₂.", "(m₁ + m₂)·v_SP = m₁v₁ + m₂v₂ ⇒ {=(m1+m2)*vk:1} = {=m1*v1} + {m2}·v₂."),
          w("v₂ = ({=(m1+m2)*vk:1} − {=m1*v1}) / {m2} = {u} m/s.", "v₂ = ({=(m1+m2)*vk:1} − {=m1*v1}) / {m2} = {u} m/s.", "v₂ = ({=(m1+m2)*vk:1} − {=m1*v1}) / {m2} = {u} m/s.")]),
      },
      { // k3 bilye–blok, bilinmeyen: blok kütlesi
        vars: { m1: { values: [1, 2, 3] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [4, 6, 8, 10] }, u: { values: [1, 2, 3] }, vk: "(m1 * v1 - m2 * u) / (m1 + m2)" },
        where: ["vk > 0", isInt("vk", 1), ...dist(["m2", "m1 * (v1 + vk) / (vk + u)", "m1 * (v1 - vk) / u", "m1 * v1 / u", "m1 * (v1 - u) / (vk + u)"], 0)],
        answer: "m2", unit: "kg", decimals: 0, distractors: ["m1 * (v1 + vk) / (vk + u)", "m1 * (v1 - vk) / u", "m1 * v1 / u", "m1 * (v1 - u) / (vk + u)"],
        figure: (v, f) => sahne(f, { zemin: "parke", items: [{ tur: "ball", m: v.m1, mmax: 6, et: kg(v.m1), v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "block", m: v.m2, mmax: 6, et: "m₂ = ?", v: "v₂ = " + f.n(v.u), yon: -1 }], alt: FC(f, "sürtünmesiz masa; hızlar m/s", "frictionless table; speeds in m/s", "reibungsfreier Tisch; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Sürtünmesiz bir masada {m1} kg'lık bir bilye sağa {v1} m/s hızla, kütlesi bilinmeyen bir blok ise sola {u} m/s hızla kayıyor. Bilye–blok sisteminin kütle merkezi sağa {vk} m/s hızla gittiğine göre blokun kütlesi kaç kg'dır?",
          "On a frictionless table a {m1} kg ball moves right at {v1} m/s and a block of unknown mass slides left at {u} m/s. The centre of mass of the ball–block system moves right at {vk} m/s. What is the mass of the block, in kg?",
          "Auf einem reibungsfreien Tisch rollt eine {m1}-kg-Kugel mit {v1} m/s nach rechts und ein Block unbekannter Masse gleitet mit {u} m/s nach links. Der Massenmittelpunkt von Kugel und Block bewegt sich mit {vk} m/s nach rechts. Wie groß ist die Masse des Blocks in kg?")),
        steps: X((w) => [w("(m₁ + m₂)·v_km = m₁v₁ − m₂u ⇒ m₂·(v_km + u) = m₁·(v₁ − v_km).", "(m₁ + m₂)·v_cm = m₁v₁ − m₂u ⇒ m₂·(v_cm + u) = m₁·(v₁ − v_cm).", "(m₁ + m₂)·v_SP = m₁v₁ − m₂u ⇒ m₂·(v_SP + u) = m₁·(v₁ − v_SP)."),
          w("m₂ = {m1}·({v1} − {vk}) / ({vk} + {u}) = {m2} kg.", "m₂ = {m1}·({v1} − {vk}) / ({vk} + {u}) = {m2} kg.", "m₂ = {m1}·({v1} − {vk}) / ({vk} + {u}) = {m2} kg.")]),
      },
      { // k4 vagonlar, kütle merkezi duruyor
        vars: { m1: { values: [10, 20, 30] }, m2: { values: [20, 30, 40, 60] }, v1: { values: [4, 6, 8, 9] }, u: "m1 * v1 / m2" },
        where: ["m1 != m2", isInt("u", 1), ...dist(["u", "m2 * v1 / m1", "v1", "m1 * v1 / (m1 + m2)", "(m1 + m2) * v1 / m2"], 1)],
        answer: "u", distractors: ["m2 * v1 / m1", "v1", "m1 * v1 / (m1 + m2)", "(m1 + m2) * v1 / m2"],
        figure: (v, f) => sahne(f, { zemin: "ray", items: [{ tur: "cart", m: v.m1, mmax: 60, et: v.m1 + " t", v: "v₁ = " + f.n(v.v1), yon: 1 }, { tur: "cart", m: v.m2, mmax: 60, et: v.m2 + " t", v: "v₂ = ?", yon: -1 }], alt: FC(f, "manevra hattı; hızlar m/s", "shunting yard; speeds in m/s", "Rangiergleis; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Bir manevra hattında {m1} ton ve {m2} ton kütleli iki vagon karşılıklı yaklaşıyor. {m1} tonluk vagon {v1} m/s hızla gidiyor ve iki vagonun kütle merkezi duruyor (v_km = 0). Diğer vagonun hızı kaç m/s'dir?",
          "On a shunting line two wagons of {m1} t and {m2} t approach each other. The {m1} t wagon moves at {v1} m/s and the centre of mass of the two wagons is at rest (v_cm = 0). What is the speed of the other wagon, in m/s?",
          "Auf einem Rangiergleis nähern sich zwei Waggons der Massen {m1} t und {m2} t. Der {m1}-t-Waggon fährt mit {v1} m/s und der Massenmittelpunkt beider Waggons ruht (v_SP = 0). Wie groß ist die Geschwindigkeit des anderen Waggons in m/s?")),
        steps: X((w) => [w("v_km = 0 ⇒ Σp = 0 ⇒ m₁v₁ = m₂v₂ (karşı yönlü).", "v_cm = 0 ⇒ Σp = 0 ⇒ m₁v₁ = m₂v₂ (opposite directions).", "v_SP = 0 ⇒ Σp = 0 ⇒ m₁v₁ = m₂v₂ (entgegengesetzt)."),
          w("v₂ = {m1}·{v1} / {m2} = {u} m/s.", "v₂ = {m1}·{v1} / {m2} = {u} m/s.", "v₂ = {m1}·{v1} / {m2} = {u} m/s.")]),
      },
      { // k5 üç patenci, bilinmeyen: ilk patencinin hızı
        vars: { m1: { values: [40, 60] }, m2: { values: [50, 60, 80] }, m3: { values: [40, 50, 70] }, v1: { values: [2, 3, 4] }, v2: { values: [1, 2] }, v3: { values: [1, 2, 3] }, vk: "(m1 * v1 + m2 * v2 - m3 * v3) / (m1 + m2 + m3)" },
        where: ["vk > 0", "(m1 + m2 + m3) * vk > m2 * v2 + m3 * v3", isInt("vk", 1), ...dist(["v1", "((m1 + m2 + m3) * vk + m2 * v2 + m3 * v3) / m1", "((m1 + m2 + m3) * vk - m2 * v2 - m3 * v3) / m1", "(m1 + m2 + m3) * vk / m1", "((m1 + m2 + m3) * vk - m2 * v2 + m3 * v3) / (m1 + m2 + m3)"], 1)],
        answer: "v1", distractors: ["((m1 + m2 + m3) * vk + m2 * v2 + m3 * v3) / m1", "((m1 + m2 + m3) * vk - m2 * v2 - m3 * v3) / m1", "(m1 + m2 + m3) * vk / m1", "((m1 + m2 + m3) * vk - m2 * v2 + m3 * v3) / (m1 + m2 + m3)"],
        figure: (v, f) => sahne(f, { zemin: "buz", H: 158, items: [{ tur: "kisi", m: v.m1, mmax: 80, et: kg(v.m1), v: "v₁ = ?", yon: 1, ok: 26 }, { tur: "kisi", m: v.m2, mmax: 80, et: kg(v.m2), v: "v₂ = " + f.n(v.v2), yon: 1, ok: 22 }, { tur: "kisi", m: v.m3, mmax: 80, et: kg(v.m3), v: "v₃ = " + f.n(v.v3), yon: -1, ok: 26 }], alt: FC(f, "buz pisti; hızlar m/s", "ice rink; speeds in m/s", "Eisbahn; Geschwindigkeiten in m/s") }),
        text: X((w) => w("Buz pistinde kütleleri {m1} kg, {m2} kg ve {m3} kg olan üç patenci aynı doğru üzerinde kayıyor. İkinci patenci sağa {v2} m/s, üçüncüsü sola {v3} m/s hızla gidiyor; birinci patenci sağa gidiyor. Üçünün kütle merkezi sağa {vk} m/s hızla hareket ettiğine göre birinci patencinin hızı kaç m/s'dir?",
          "Three skaters of mass {m1} kg, {m2} kg and {m3} kg glide along one line on an ice rink. The second moves right at {v2} m/s, the third left at {v3} m/s; the first moves right. The centre of mass of the three moves right at {vk} m/s. What is the first skater's speed, in m/s?",
          "Drei Eisläufer der Massen {m1} kg, {m2} kg und {m3} kg gleiten auf einer Geraden. Der zweite fährt mit {v2} m/s nach rechts, der dritte mit {v3} m/s nach links; der erste fährt nach rechts. Der Massenmittelpunkt der drei bewegt sich mit {vk} m/s nach rechts. Wie groß ist die Geschwindigkeit des ersten Läufers in m/s?")),
        steps: X((w) => [w("Σp = (Σm)·v_km = {=(m1+m2+m3)*vk:1} kg·m/s = m₁v₁ + {m2}·{v2} − {m3}·{v3}.", "Σp = (Σm)·v_cm = {=(m1+m2+m3)*vk:1} kg·m/s = m₁v₁ + {m2}·{v2} − {m3}·{v3}.", "Σp = (Σm)·v_SP = {=(m1+m2+m3)*vk:1} kg·m/s = m₁v₁ + {m2}·{v2} − {m3}·{v3}."),
          w("v₁ = ({=(m1+m2+m3)*vk:1} − {=m2*v2} + {=m3*v3}) / {m1} = {v1} m/s.", "v₁ = ({=(m1+m2+m3)*vk:1} − {=m2*v2} + {=m3*v3}) / {m1} = {v1} m/s.", "v₁ = ({=(m1+m2+m3)*vk:1} − {=m2*v2} + {=m3*v3}) / {m1} = {v1} m/s.")]),
      },
    ],
  });
  // Önce–sonra: tek cisim v₀ ile ilerler; iç kuvvetle iki parçaya ayrılır (ikinci parçanın hızı bilinmez, ok çizilmez).
  const ayril = (f, v, o) => {
    const w1 = bw(v.m1, o.mx), w2 = bw(v.m2, o.mx), wt = bw(v.m1 + v.m2, o.mx * 1.4), h = (w) => Math.round(w * 0.55), t0 = o.tur;
    return f.onceSonra({ W: 340, ph: 112, yz: 92, zemin: o.zemin, etY: 14,
      once: [{ x: 170, tur: t0, w: wt, h: h(wt), et: o.etT(v.m1 + v.m2), v: "v₀ = " + f.n(v.v0) + " m/s", yon: 1 }],
      sonra: [{ x: 100, tur: t0, w: w2, h: h(w2), et: o.etT(v.m2), v: "v₂ = ?", yon: 0 }, { x: 252, tur: t0, w: w1, h: h(w1), et: o.etT(v.m1), v: "v₁ = " + f.n(v.v1) + " m/s", yon: 1 }],
      etOnce: FC(f, "Ayrılmadan önce", "Before separation", "Vor der Trennung"), etSonra: FC(f, "Ayrıldıktan sonra", "After separation", "Nach der Trennung") });
  };
  const ayrilVars = (a) => { const d = a.d; delete a.d; return Object.assign(a, { v0: "(m1 * v1 + m2 * v2) / (m1 + m2)", d }); };
  const ayrilKosul = (y, alt) => ["v1 > v0", "v0 > 0", isInt("v0", 1), isInt(y, 1), ...dist([y, ...alt], 1)];

  QB.add({
    id: "fiz12-momentum-km-patlama-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-km-hizi", outcome: "FİZ.12.1.4",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 yaylı araba çifti
        vars: ayrilVars({ m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [3, 4, 5, 6, 8] }, v2: { values: [-2, -1, 0, 1, 2] }, t: { values: [2, 3, 4, 5] }, d: "abs(v1 - v2) * t" }),
        where: ayrilKosul("d", ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"]),
        answer: "d", distractors: ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"],
        figure: (v, f) => ayril(f, v, { tur: "cart", mx: 6, etT: (m) => m + " kg" }),
        text: X((w) => w("Sürtünmesiz rayda {v0} m/s hızla giden, sıkıştırılmış bir yayla birbirine kenetlenmiş {m1} kg ve {m2} kg'lık iki araba var. Yay serbest bırakılıp arabalar ayrılınca {m1} kg'lık araba ileri yönde {v1} m/s hızla gidiyor. Ayrılmadan {t} s sonra arabalar arasındaki uzaklık kaç m'dir?",
          "Two carts of {m1} kg and {m2} kg are held together by a compressed spring and move at {v0} m/s on a frictionless track. When the spring is released and the carts separate, the {m1} kg cart moves forwards at {v1} m/s. How far apart, in m, are the carts {t} s after separation?",
          "Zwei Wagen von {m1} kg und {m2} kg, durch eine gespannte Feder verbunden, fahren mit {v0} m/s auf einer reibungsfreien Bahn. Nach dem Lösen der Feder trennen sie sich, und der {m1}-kg-Wagen fährt mit {v1} m/s vorwärts. Wie weit in m sind die Wagen {t} s nach der Trennung voneinander entfernt?")),
        steps: X((w) => [w("Adım 1: İç kuvvetlerle Σp korunur: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s (işaretli).", "Step 1: internal forces conserve Σp: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s (signed).", "Schritt 1: Innere Kräfte erhalten Σp: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s (mit Vorzeichen)."),
          w("Adım 2: Bağıl hız |v₁ − v₂| = {=abs(v1-v2)} m/s; d = {=abs(v1-v2)}·{t} = {d} m.", "Step 2: relative speed |v₁ − v₂| = {=abs(v1-v2)} m/s; d = {=abs(v1-v2)}·{t} = {d} m.", "Schritt 2: Relativgeschwindigkeit |v₁ − v₂| = {=abs(v1-v2)} m/s; d = {=abs(v1-v2)}·{t} = {d} m.")]),
      },
      { // k2 buzda kızak + sandık
        vars: ayrilVars({ m1: { values: [30, 40, 50] }, m2: { values: [20, 30, 40, 60] }, v1: { values: [3, 4, 5, 6, 8] }, v2: { values: [-2, -1, 0, 1, 2] }, t: { values: [2, 3, 4, 5] }, d: "abs(v1 - v2) * t" }),
        where: ayrilKosul("d", ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"]),
        answer: "d", distractors: ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"],
        figure: (v, f) => ayril(f, v, { tur: "sled", zemin: "buz", mx: 60, etT: (m) => m + " kg" }),
        text: X((w) => w("Buzda, birbirine yaylı mandalla kenetlenmiş iki kızak (çocuklarıyla birlikte kütleleri {m1} kg ve {m2} kg) {v0} m/s hızla kayıyor (sürtünme yok). Mandal açılınca yay kızakları ayırıyor; {m1} kg'lık kızak ileri yönde {v1} m/s hıza ulaşıyor. Ayrıldıktan {t} s sonra iki kızak arasındaki uzaklık kaç m'dir?",
          "On ice, two sleds joined by a spring latch (masses including the children: {m1} kg and {m2} kg) glide at {v0} m/s (no friction). When the latch opens the spring pushes the sleds apart; the {m1} kg sled reaches {v1} m/s forwards. How far apart, in m, are the sleds {t} s after separation?",
          "Auf Eis gleiten zwei durch eine Federklinke verbundene Schlitten (Massen samt Kindern: {m1} kg und {m2} kg) mit {v0} m/s (keine Reibung). Öffnet sich die Klinke, drückt die Feder die Schlitten auseinander; der {m1}-kg-Schlitten erreicht {v1} m/s vorwärts. Wie weit in m sind die Schlitten {t} s nach der Trennung voneinander entfernt?")),
        steps: X((w) => [w("Adım 1: Σp korunur: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Step 1: Σp is conserved: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Schritt 1: Σp bleibt erhalten: ({m1} + {m2})·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s."),
          w("Adım 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Step 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Schritt 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.")]),
      },
      { // k3 hava masası diski: iki yarıya ayrılır (parke)
        vars: ayrilVars({ m1: { values: [1, 2, 3] }, m2: { values: [1, 2, 3, 4] }, v1: { values: [4, 5, 6, 8, 10] }, v2: { values: [-3, -2, 0, 1, 2] }, t: { values: [2, 3, 4] }, d: "abs(v1 - v2) * t" }),
        where: ayrilKosul("d", ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"]),
        answer: "d", distractors: ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"],
        figure: (v, f) => ayril(f, v, { tur: "block", zemin: "parke", mx: 4, etT: (m) => m + " kg" }),
        text: X((w) => w("Sürtünmesiz bir masada {v0} m/s hızla kayan {=m1+m2} kg'lık bir blokun içindeki küçük bir yay, blokta iç kuvvet oluşturarak onu {m1} kg ve {m2} kg'lık iki parçaya ayırıyor. {m1} kg'lık parça ileri yönde {v1} m/s hızla gidiyor. Ayrılmadan {t} s sonra parçalar arası uzaklık kaç m'dir?",
          "A {=m1+m2} kg block slides on a frictionless table at {v0} m/s. A small internal spring splits it into pieces of {m1} kg and {m2} kg by internal forces. The {m1} kg piece moves forwards at {v1} m/s. How far apart, in m, are the pieces {t} s after the split?",
          "Ein {=m1+m2}-kg-Block gleitet mit {v0} m/s über einen reibungsfreien Tisch. Eine kleine innere Feder teilt ihn durch innere Kräfte in Stücke von {m1} kg und {m2} kg. Das {m1}-kg-Stück fährt mit {v1} m/s vorwärts. Wie weit in m sind die Stücke {t} s nach der Trennung voneinander entfernt?")),
        steps: X((w) => [w("Adım 1: Yay iç kuvvettir, momentum korunur: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Step 1: The spring is an internal force, momentum is conserved: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Schritt 1: Die Feder ist eine innere Kraft, der Impuls bleibt erhalten: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s."),
          w("Adım 2: Aradaki uzaklık d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Step 2: distance d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Schritt 2: Abstand d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.")]),
      },
      { // k4 hava masası diskleri: ikinci parçanın KM'ye uzaklığı
        vars: ayrilVars({ m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [3, 4, 5, 6, 8] }, v2: { values: [-2, -1, 0, 1, 2] }, t: { values: [2, 3, 4, 5] }, d: "abs(v0 - v2) * t" }),
        where: ayrilKosul("d", ["abs(v1 - v2) * t", "abs(v1 - v0) * t", "abs(v2) * t", "abs(v0 - v2)"]),
        answer: "d", distractors: ["abs(v1 - v2) * t", "abs(v1 - v0) * t", "abs(v2) * t", "abs(v0 - v2)"],
        figure: (v, f) => ayril(f, v, { tur: "puck", zemin: "cimen", mx: 6, etT: (m) => m + " kg" }),
        text: X((w) => w("Sürtünmesiz çimlik bir alanda {v0} m/s hızla giden {=m1+m2} kg'lık bir kauçuk disk, içindeki küçük patlayıcı yükle {m1} kg ve {m2} kg'lık iki parçaya ayrılıyor (yatay hareket). {m1} kg'lık parça ileri yönde {v1} m/s hızla gidiyor. Ayrılmadan {t} s sonra {m2} kg'lık parçanın, parçalardan oluşan sistemin kütle merkezine uzaklığı kaç m'dir?",
          "A {=m1+m2} kg rubber puck moving horizontally at {v0} m/s on a frictionless lawn splits by a small internal charge into pieces of {m1} kg and {m2} kg. The {m1} kg piece moves forwards at {v1} m/s. How far, in m, is the {m2} kg piece from the centre of mass of the two pieces {t} s after the split?",
          "Ein {=m1+m2}-kg-Gummipuck bewegt sich waagerecht mit {v0} m/s über eine reibungsfreie Wiese und zerfällt durch eine kleine innere Sprengladung in Stücke von {m1} kg und {m2} kg. Das {m1}-kg-Stück fliegt mit {v1} m/s vorwärts. Wie weit in m ist das {m2}-kg-Stück {t} s nach der Explosion vom Massenmittelpunkt beider Stücke entfernt?")),
        steps: X((w) => [w("Adım 1: Σp korunur: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s. Kütle merkezi patlamadan etkilenmez: v_km = {v0} m/s.", "Step 1: Σp is conserved: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s. The centre of mass is unaffected by the blast: v_cm = {v0} m/s.", "Schritt 1: Σp bleibt erhalten: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s. Der Massenmittelpunkt bleibt unbeeinflusst: v_SP = {v0} m/s."),
          w("Adım 2: Parça KM'ye göre |v₂ − v_km| hızıyla uzaklaşır: d = |{v2} − {v0}|·{t} = {d} m.", "Step 2: The piece moves away from the CM at |v₂ − v_cm|: d = |{v2} − {v0}|·{t} = {d} m.", "Schritt 2: Das Stück entfernt sich mit |v₂ − v_SP| vom Massenmittelpunkt: d = |{v2} − {v0}|·{t} = {d} m.")]),
      },
      { // k5 vagonlar rayda: tampon yayı, ikinci vagonun hızı hiç sorulmaz
        vars: ayrilVars({ m1: { values: [10, 20, 30] }, m2: { values: [10, 20, 30, 40] }, v1: { values: [4, 5, 6, 8] }, v2: { values: [-2, 0, 1, 2] }, t: { values: [5, 10, 20] }, d: "abs(v1 - v2) * t" }),
        where: ayrilKosul("d", ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"]),
        answer: "d", distractors: ["abs(v1 - v0) * t", "(v1 + v2) * t", "abs(v1 - v2)", "abs(v2) * t"],
        figure: (v, f) => ayril(f, v, { tur: "cart", zemin: "ray", mx: 40, etT: (m) => m + " t" }),
        text: X((w) => w("Düz bir rayda {v0} m/s ile giden, kenetli {m1} tonluk ve {m2} tonluk iki vagonun kenetleri açılıyor; vagonlar arasındaki yaylı tampon onları birbirinden iteriyor. {m1} tonluk vagon ileri yönde {v1} m/s hıza çıkıyor. Ayrıldıktan {t} s sonra vagonlar arasındaki uzaklık kaç m'dir? (Sürtünme ihmal.)",
          "Two coupled wagons of {m1} t and {m2} t move at {v0} m/s on a straight track. The coupling is released and a spring buffer between them pushes them apart. The {m1} t wagon reaches {v1} m/s forwards. How far apart, in m, are the wagons {t} s after separation? (Ignore friction.)",
          "Zwei gekuppelte Waggons von {m1} t und {m2} t fahren mit {v0} m/s auf geradem Gleis. Die Kupplung wird gelöst, und ein Federpuffer drückt sie auseinander. Der {m1}-t-Waggon erreicht {v1} m/s vorwärts. Wie weit in m sind die Waggons {t} s nach der Trennung voneinander entfernt? (Reibung vernachlässigt.)")),
        steps: X((w) => [w("Adım 1: Kütleler ton cinsinden kalabilir: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Step 1: the masses can stay in tonnes: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s.", "Schritt 1: Die Massen dürfen in t bleiben: {=m1+m2}·{v0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = {v2} m/s."),
          w("Adım 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Step 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.", "Schritt 2: d = |v₁ − v₂|·t = {=abs(v1-v2)}·{t} = {d} m.")]),
      },
    ],
  });
  // Açık uçlu için kısa parça üretici (her parça sayısal cevap).
  const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
  const kmAcikParts = () => [
    P("kg·m/s", "p0", 0, ["Ayrılmadan önce sistemin toplam momentumu kaç kg·m/s'dir?", "What is the total momentum of the system before the separation, in kg·m/s?", "Wie groß ist der Gesamtimpuls des Systems vor der Trennung in kg·m/s?"],
      ["p₀ = (m₁ + m₂)·v₀ = {=m1+m2} · {v0} = {p0:0} kg·m/s.", "p₀ = (m₁ + m₂)·v₀ = {=m1+m2} · {v0} = {p0:0} kg·m/s.", "p₀ = (m₁ + m₂)·v₀ = {=m1+m2} · {v0} = {p0:0} kg·m/s."]),
    P("m/s", "v2", 1, ["Ayrıldıktan sonra ikinci parçanın hızı kaç m/s'dir? (İleri yönü pozitif alın.)", "What is the velocity of the second piece after separation, in m/s? (Take forwards as positive.)", "Wie groß ist die Geschwindigkeit des zweiten Teils nach der Trennung in m/s? (Vorwärts positiv.)"],
      ["İç kuvvetler Σp'yi değiştirmez: {p0:0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = ({p0:0} − {=m1*v1}) / {m2} = {v2:1} m/s.", "Internal forces do not change Σp: {p0:0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = ({p0:0} − {=m1*v1}) / {m2} = {v2:1} m/s.", "Innere Kräfte ändern Σp nicht: {p0:0} = {m1}·{v1} + {m2}·v₂ ⇒ v₂ = ({p0:0} − {=m1*v1}) / {m2} = {v2:1} m/s."]),
    P("m", "d", 1, ["Ayrıldıktan {t} s sonra iki parça arasındaki uzaklık kaç m'dir?", "How far apart, in m, are the two pieces {t} s after the separation?", "Wie weit in m sind die beiden Teile {t} s nach der Trennung voneinander entfernt?"],
      ["Bağıl hız {=v1-v2:1} m/s; d = {=v1-v2:1} · {t} = {d:1} m. (Kütle merkezi bu sürede {=v0*t:1} m yol alır.)", "Relative speed {=v1-v2:1} m/s; d = {=v1-v2:1} · {t} = {d:1} m. (The centre of mass travels {=v0*t:1} m in this time.)", "Relativgeschwindigkeit {=v1-v2:1} m/s; d = {=v1-v2:1} · {t} = {d:1} m. (Der Massenmittelpunkt legt in dieser Zeit {=v0*t:1} m zurück.)"]),
  ];
  const acikVars = (a) => Object.assign(a, { v0: "(m1 * v1 + m2 * v2) / (m1 + m2)", p0: "(m1 + m2) * v0", d: "(v1 - v2) * t" });
  const acikW = ["v1 > v0", "v0 > v2", isInt("v0", 1), isInt("p0", 0), isInt("d", 1)];
  const acikSc = (vars, fig, tr, en, de) => ({ vars: acikVars(vars), where: acikW, figure: fig, text: X((w) => w(tr, en, de)) });

  QB.add({
    id: "fiz12-momentum-km-hizi-acik", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-km-hizi", outcome: "FİZ.12.1.4", type: "yazili",
    parts: kmAcikParts(),
    scenarios: [
      acikSc({ m1: { values: [10, 20, 30] }, m2: { values: [10, 20, 30, 40] }, v1: { values: [5, 6, 8] }, v2: { values: [1, 2, 3] }, t: { values: [5, 10, 20] } },
        (v, f) => ayril(f, v, { tur: "cart", zemin: "ray", mx: 40, etT: (m) => m + " t" }),
        "Düz bir rayda {v0} m/s ile giden iki vagon ({m1} t ve {m2} t) kenetliydi; kenet açılınca ön vagon ({m1} t) ileri yönde {v1} m/s hızla gidiyor, arkadaki ({m2} t) vagon da aynı yönde ilerliyor. Sürtünme ihmal edilir. Aşağıdaki soruları cevaplayınız.",
        "Two coupled wagons ({m1} t and {m2} t) move at {v0} m/s on a straight track. After the coupling is released the front wagon ({m1} t) moves forwards at {v1} m/s and the rear wagon ({m2} t) also keeps moving forwards. Ignore friction. Answer the questions below.",
        "Zwei gekuppelte Waggons ({m1} t und {m2} t) fahren mit {v0} m/s auf geradem Gleis. Nach dem Lösen der Kupplung fährt der vordere Waggon ({m1} t) mit {v1} m/s vorwärts, der hintere ({m2} t) fährt ebenfalls vorwärts. Reibung wird vernachlässigt. Beantworte die folgenden Fragen."),
      acikSc({ m1: { values: [30, 40, 50] }, m2: { values: [20, 30, 40, 60] }, v1: { values: [4, 5, 6, 8] }, v2: { values: [1, 2, 3] }, t: { values: [2, 3, 4, 5] } },
        (v, f) => ayril(f, v, { tur: "sled", zemin: "kar", mx: 60, etT: (m) => m + " kg" }),
        "Karlı düz bir alanda iki çocuk, {m1} kg ve {m2} kg kütleli (yükleriyle) iki kızakta birbirine bağlı olarak {v0} m/s hızla kayıyor. İpleri kesip bir yayı serbest bıraktıklarında {m1} kg'lık kızak ileri yönde {v1} m/s hıza ulaşıyor, diğeri de ileri gidiyor. Sürtünme ihmal edilir. Aşağıdaki soruları cevaplayınız.",
        "On level snow two children on sleds of mass {m1} kg and {m2} kg (with loads), tied together, glide at {v0} m/s. When they cut the rope and release a spring, the {m1} kg sled reaches {v1} m/s forwards and the other also moves forwards. Ignore friction. Answer the questions below.",
        "Auf ebenem Schnee gleiten zwei Kinder auf Schlitten der Massen {m1} kg und {m2} kg (mit Last), miteinander verbunden, mit {v0} m/s. Als sie das Seil durchschneiden und eine Feder lösen, erreicht der {m1}-kg-Schlitten {v1} m/s vorwärts, der andere fährt ebenfalls vorwärts. Reibung wird vernachlässigt. Beantworte die folgenden Fragen."),
      acikSc({ m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [5, 6, 8] }, v2: { values: [1, 2, 3] }, t: { values: [2, 3, 4, 5] } },
        (v, f) => ayril(f, v, { tur: "block", zemin: "buz", mx: 6, etT: (m) => m + " kg" }),
        "Hava hokeyi masasında kenetli iki disk ({m1} kg ve {m2} kg) {v0} m/s hızla kayarken içlerindeki yay serbest kalıyor. {m1} kg'lık disk ileri yönde {v1} m/s hızla gidiyor; diğeri de ileri gidiyor. Sürtünme yoktur. Aşağıdaki soruları cevaplayınız.",
        "Two attached pucks ({m1} kg and {m2} kg) slide at {v0} m/s on an air-hockey table when a spring between them is released. The {m1} kg puck moves forwards at {v1} m/s; the other also moves forwards. There is no friction. Answer the questions below.",
        "Zwei verbundene Pucks ({m1} kg und {m2} kg) gleiten mit {v0} m/s über einen Airhockey-Tisch, als eine Feder zwischen ihnen gelöst wird. Der {m1}-kg-Puck fährt mit {v1} m/s vorwärts; der andere ebenfalls. Es gibt keine Reibung. Beantworte die folgenden Fragen."),
      acikSc({ m1: { values: [3, 4, 6] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [5, 6, 8] }, v2: { values: [1, 2, 3] }, t: { values: [2, 3, 4] } },
        (v, f) => ayril(f, v, { tur: "block", zemin: "beton", mx: 6, etT: (m) => m + " kg" }),
        "Kaygan bir betonda {v0} m/s hızla kayan bir kutu iç yayı yüzünden {m1} kg ve {m2} kg'lık iki parçaya ayrılıyor; {m1} kg'lık parça ileri yönde {v1} m/s hızla gidiyor, diğer parça da ileri gidiyor. Sürtünme ihmal edilir. Aşağıdaki soruları cevaplayınız.",
        "A box sliding on slippery concrete at {v0} m/s splits because of an internal spring into pieces of {m1} kg and {m2} kg; the {m1} kg piece moves forwards at {v1} m/s and the other piece also moves forwards. Ignore friction. Answer the questions below.",
        "Eine auf glattem Beton mit {v0} m/s gleitende Kiste zerfällt durch eine innere Feder in Stücke von {m1} kg und {m2} kg; das {m1}-kg-Stück fährt mit {v1} m/s vorwärts, das andere ebenfalls. Reibung wird vernachlässigt. Beantworte die folgenden Fragen."),
      acikSc({ m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 6] }, v1: { values: [4, 5, 6, 8] }, v2: { values: [1, 2, 3] }, t: { values: [2, 3, 4, 5] } },
        (v, f) => ayril(f, v, { tur: "cart", zemin: "hali", mx: 6, etT: (m) => m + " kg" }),
        "Düz bir halı üzerinde {v0} m/s hızla giden oyuncak vagon çiftinin ({m1} kg ve {m2} kg) bağlantısı kopuyor; mıknatıslı iticiler vagonları ayırıyor. {m1} kg'lık vagon ileri yönde {v1} m/s hızla gidiyor, diğer vagon da ileri gidiyor. Sürtünme ihmal edilir. Aşağıdaki soruları cevaplayınız.",
        "A pair of toy wagons ({m1} kg and {m2} kg) moves at {v0} m/s on a flat carpet when the link breaks and magnetic repellers push them apart. The {m1} kg wagon moves forwards at {v1} m/s and the other also moves forwards. Ignore friction. Answer the questions below.",
        "Ein Paar Spielzeugwagen ({m1} kg und {m2} kg) fährt mit {v0} m/s über einen ebenen Teppich, als die Verbindung bricht und magnetische Abstoßer sie trennen. Der {m1}-kg-Wagen fährt mit {v1} m/s vorwärts, der andere ebenfalls. Reibung wird vernachlässigt. Beantworte die folgenden Fragen."),
    ],
  });
  // =====================================================================================
  // Aile "m12b-acisal-ip": merkezi kuvvetle dönen noktasal cisim, L = m·v·r ve r değişince L korunumu (FİZ.12.1.6)
  // =====================================================================================
  // Üstten görünüş. o: {bg (zemin dolgusu), tur (disk | kare | torba | top | kisi), m (kütle etiketi), r (m), rs (ölçek için en büyük r), rm (r etiketi), v (hız etiketi), r2 (m; kesikli son çember), r2m (etiket), th (derece), mer ("delik" | "direk"), alt}
  const donen = (f, o) => {
    const s = f.svg(340, 206), cx = 170, cy = 96, K = 58 / o.rs, R = o.r * K, th = (o.th || 35) * Math.PI / 180;
    const ox = cx + R * Math.cos(th), oy = cy - R * Math.sin(th), tx = -Math.sin(th), ty = -Math.cos(th);
    if (o.bg) s.add(f.rect(18, 8, 304, 176, o.bg));
    s.add(f.rect(18, 8, 304, 176, "thin"));
    s.add(f.circle(cx, cy, R, "dash"));
    if (o.r2) s.add(f.circle(cx, cy, o.r2 * K, "dash"));
    s.add(f.line(cx, cy, ox, oy, "ln"));
    s.add(o.mer === "direk" ? f.circle(cx, cy, 6, "obj") : f.circle(cx, cy, 3.5, "obj"));
    const rr = 8;
    if (o.tur === "kare") s.add(f.rect(ox - rr, oy - rr, 2 * rr, 2 * rr, "obj"));
    else if (o.tur === "torba") s.add(f.path(`M ${ox - 12} ${oy} Q ${ox - 12} ${oy - 11} ${ox} ${oy - 11} Q ${ox + 12} ${oy - 11} ${ox + 12} ${oy} Q ${ox + 12} ${oy + 11} ${ox} ${oy + 11} Q ${ox - 12} ${oy + 11} ${ox - 12} ${oy} Z`, "obj"));
    else if (o.tur === "top") s.add(f.circle(ox, oy, 9, "obj"), f.line(ox - 9, oy, ox + 9, oy, "thin"), f.line(ox, oy - 9, ox, oy + 9, "thin"));
    else if (o.tur === "kisi") s.add(f.circle(ox, oy, 9, "obj"), f.circle(ox, oy, 4, "obj"));
    else s.add(f.circle(ox, oy, 8, "obj"), f.circle(ox, oy, 4, "thin"));
    const ax = ox + tx * 14, ay = oy + ty * 14;
    s.add(f.arrow(ax, ay, ax + tx * 36, ay + ty * 36, "acc", 8), H(f, ax + tx * 36 + (tx > 0 ? 6 : -6), ay + ty * 36 - 4, o.v, { cls: "b", a: tx > 0 ? "start" : "end" }));
    s.add(o.r2 ? H(f, cx + R + 8, cy + 18, o.rm, { size: 12, a: "start" }) : H(f, (cx + ox) / 2 + 12, (cy + oy) / 2 + 26, o.rm, { size: 12, a: "end" }));
    s.add(H(f, 26, 26, o.m, { cls: "mut", size: 12, a: "start" }));
    if (o.r2 && o.r2m) s.add(H(f, cx - o.r2 * K - 6, cy + 4, o.r2m, { size: 11, a: "end" }));
    if (o.alt) s.add(H(f, 170, 200, o.alt, { cls: "mut" }));
    return s;
  };
  const nm = (f, x) => f.n(x);
  const dvars = { // gerçekçi değer kümeleri (disk: buzda; torba: masada; top: çekiç atma; kisi: koşucu)
    disk: { m: { values: [0.5, 1, 2] }, r: { values: [1, 1.5, 2] }, v: { values: [2, 3, 4, 5] } },
    kare: { m: { values: [0.5, 1, 2] }, r: { values: [0.6, 0.8, 1] }, v: { values: [1, 2, 3, 4] } },
    torba: { m: { values: [1, 2, 3] }, r: { values: [0.8, 1, 1.5] }, v: { values: [2, 3, 4, 6] } },
    top: { m: { values: [4, 5, 6, 7] }, r: { values: [1.2, 1.5, 2] }, v: { values: [6, 8, 10, 12] } },
    kisi: { m: { values: [30, 40, 50, 60] }, r: { values: [3, 4, 5] }, v: { values: [2, 3, 4] } },
  };
  const DS = [ // kurgu başına: [tür, zemin, rs, tr/en/de nesne adı ve ortam, alt yazı]
    ["disk", "liq", 2, "buz"], ["kare", "liq2", 1, "masa"], ["torba", "liq3", 1.5, "cam"], ["top", "", 2, "çim"], ["kisi", "liq2", 5, "pist"],
  ];
  const dfig = (k, ekle) => (v, f) => donen(f, Object.assign({ bg: DS[k][1], tur: DS[k][0], rs: DS[k][2], m: f.n(v.m) + " kg", r: v.r, rm: "r = " + f.n(v.r) + " m", v: "v = " + f.n(v.v) + " m/s" }, ekle ? ekle(v, f) : {}));
  const dTxt = {
    1: ["Buz pistinde {m} kg'lık bir disk, merkezdeki sabit bir çiviye bağlı ipin ucunda {r} m yarıçaplı çemberde {v} m/s hızla dönüyor.", "On an ice rink a {m} kg disc on a string tied to a fixed peg at the centre moves in a circle of radius {r} m at {v} m/s.", "Auf einer Eisbahn bewegt sich eine {m}-kg-Scheibe an einer Schnur, die an einem festen Pflock in der Mitte befestigt ist, auf einem Kreis mit Radius {r} m mit {v} m/s."],
    2: ["Sürtünmesiz bir masada {m} kg'lık bir blok, masadaki delikten geçen ipin ucunda {r} m yarıçaplı çemberde {v} m/s hızla dönüyor.", "On a frictionless table a {m} kg block on a string through a hole in the table moves in a circle of radius {r} m at {v} m/s.", "Auf einem reibungsfreien Tisch bewegt sich ein {m}-kg-Block an einer Schnur durch ein Loch im Tisch auf einem Kreis mit Radius {r} m mit {v} m/s."],
    3: ["Bir kum torbası ({m} kg) cam bir tezgâhta, tezgâhın ortasındaki delikten alta geçen ince bir iple tutulmaktadır; torba delik çevresinde {r} m yarıçaplı bir çember çizerek {v} m/s süratle dolanıyor.", "A sandbag ({m} kg) is held on a glass bench by a thin cord that passes down through a hole in the middle of the bench; the bag circles the hole on a circle of radius {r} m with a speed of {v} m/s.", "Ein Sandsack ({m} kg) wird auf einer Glasplatte von einer dünnen Schnur gehalten, die durch ein Loch in der Mitte nach unten läuft; der Sack umkreist das Loch auf einem Kreis mit Radius {r} m mit {v} m/s."],
    4: ["Bir atlet, {m} kg'lık atma çekicini {r} m yarıçaplı çemberde {v} m/s hızla çeviriyor.", "An athlete swings a {m} kg hammer in a circle of radius {r} m at {v} m/s.", "Eine Athletin schwingt einen {m}-kg-Hammer auf einem Kreis mit Radius {r} m mit {v} m/s."],
    5: ["Kütlesi {m} kg olan bir çocuk, {r} m yarıçaplı dairesel bir pistte {v} m/s hızla koşuyor.", "A child of mass {m} kg runs at {v} m/s along a circular track of radius {r} m.", "Ein Kind der Masse {m} kg läuft mit {v} m/s auf einer Kreisbahn mit Radius {r} m."],
  };
  const dT = (k, soru) => X((w) => w(dTxt[k][0] + " " + soru[0], dTxt[k][1] + " " + soru[1], dTxt[k][2] + " " + soru[2]));
  const S1 = ["Dönme merkezine göre açısal momentumunun büyüklüğü kaç kg·m²/s'dir?", "What is the magnitude of its angular momentum about the centre of rotation, in kg·m²/s?", "Wie groß ist der Betrag seines Drehimpulses bezüglich des Drehzentrums in kg·m²/s?"];
  const dsteps = (v, k) => X((w) => [w("Hız yarıçapa dik olduğu için L = m·v·r.", "The velocity is perpendicular to the radius, so L = m·v·r.", "Die Geschwindigkeit steht senkrecht zum Radius, also L = m·v·r."),
    w("L = {m}·{v}·{r} = {y} kg·m²/s.", "L = {m}·{v}·{r} = {y} kg·m²/s.", "L = {m}·{v}·{r} = {y} kg·m²/s.")]);
  void nm;
  const dkolay = (k) => Object.assign({ vars: Object.assign({}, dvars[DS[k - 1][0]], { y: "m * v * r" }),
    where: [isInt("y", 1), ...dist(["y", "m * v", "m * v * r * r", "m * v / r", "m * r"], 1)],
    answer: "y", distractors: ["m * v", "m * v * r * r", "m * v / r", "m * r"], figure: dfig(k - 1), text: dT(k, S1), steps: dsteps(null, k) });

  QB.add({
    id: "fiz12-momentum-acisal-mvr-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
    aile: "m12b-acisal-ip", outcome: "FİZ.12.1.6",
    unit: "kg·m²/s", decimals: 1,
    scenarios: [1, 2, 3, 4, 5].map(dkolay),
  });
  // Ters soru: L verilir, hız / yarıçap / kütle sorulur.
  const OI = {
    1: ["Buz pistinde bir disk, merkezdeki sabit bir çiviye bağlı ipin ucunda {r} m yarıçaplı çemberde dönüyor. Diskin kütlesi {m} kg ve çiviye göre açısal momentumu {L} kg·m²/s olduğuna göre hızı kaç m/s'dir?", "On an ice rink a disc moves in a circle of radius {r} m on a string tied to a fixed peg at the centre. Its mass is {m} kg and its angular momentum about the peg is {L} kg·m²/s. What is its speed, in m/s?", "Auf einer Eisbahn bewegt sich eine Scheibe an einer Schnur, die an einem festen Pflock in der Mitte befestigt ist, auf einem Kreis mit Radius {r} m. Ihre Masse beträgt {m} kg, ihr Drehimpuls bezüglich des Pflocks {L} kg·m²/s. Wie groß ist ihre Geschwindigkeit in m/s?"],
    2: ["Sürtünmesiz bir masada {m} kg'lık bir blok, masadaki delikten geçen ipin ucunda {r} m yarıçaplı çemberde dönüyor. Deliğe göre açısal momentumu {L} kg·m²/s ise bloğun hızı kaç m/s'dir?", "On a frictionless table a {m} kg block on a string through a hole moves in a circle of radius {r} m. Its angular momentum about the hole is {L} kg·m²/s. What is its speed, in m/s?", "Auf einem reibungsfreien Tisch bewegt sich ein {m}-kg-Block an einer Schnur durch ein Loch auf einem Kreis mit Radius {r} m. Sein Drehimpuls bezüglich des Lochs beträgt {L} kg·m²/s. Wie groß ist seine Geschwindigkeit in m/s?"],
    3: ["Cam bir tezgâhta {m} kg'lık bir kum torbası, delikten geçen ipin ucunda {v} m/s süratle dönüyor ve deliğe göre açısal momentumu {L} kg·m²/s'dir. Dönme yarıçapı kaç m'dir?", "On a glass bench a {m} kg sandbag on a cord through a hole moves at {v} m/s with an angular momentum of {L} kg·m²/s about the hole. What is the radius of its circle, in m?", "Auf einer Glasplatte bewegt sich ein {m}-kg-Sandsack an einer Schnur durch ein Loch mit {v} m/s und hat bezüglich des Lochs den Drehimpuls {L} kg·m²/s. Wie groß ist der Radius seiner Kreisbahn in m?"],
    4: ["Bir atlet, {r} m yarıçaplı çemberde {v} m/s hızla çevirdiği atma çekicinin açısal momentumunu {L} kg·m²/s ölçüyor. Çekicin kütlesi kaç kg'dır?", "An athlete swings a hammer on a circle of radius {r} m at {v} m/s and finds its angular momentum to be {L} kg·m²/s. What is the mass of the hammer, in kg?", "Eine Athletin schwingt einen Hammer auf einem Kreis mit Radius {r} m mit {v} m/s und ermittelt dessen Drehimpuls zu {L} kg·m²/s. Wie groß ist die Masse des Hammers in kg?"],
    5: ["Kütlesi {m} kg olan bir çocuk, {r} m yarıçaplı dairesel bir pistte koşuyor ve pist merkezine göre açısal momentumu {L} kg·m²/s'dir. Çocuğun hızı kaç m/s'dir?", "A child of mass {m} kg runs along a circular track of radius {r} m with an angular momentum of {L} kg·m²/s about the centre of the track. What is the child's speed, in m/s?", "Ein Kind der Masse {m} kg läuft auf einer Kreisbahn mit Radius {r} m und hat bezüglich des Bahnmittelpunkts den Drehimpuls {L} kg·m²/s. Wie groß ist die Geschwindigkeit des Kindes in m/s?"],
  };
  const OD = { // [bilinmeyen, çeldiriciler, birim, ondalık, şekil geçersiz kılma, çözüm]
    v: [["L / m", "L * r / m", "L / (m * r * r)", "L / r"], "m/s", 1, () => ({ v: "v = ?" })],
    r: [["L / m", "L / v", "L / (m * v * v)", "2 * L / (m * v)"], "m", 1, (v, f) => ({ rm: "r = ?" })],
    m: [["L / v", "L / r", "L / (v * r * r)", "L * r / v"], "kg", 0, (v, f) => ({ m: "m = ?" })],
  };
  const dters = (k, u) => { // u: "v" | "r" | "m"
    const [cel, unit, dec, ek] = OD[u];
    return { vars: Object.assign({}, dvars[DS[k - 1][0]], { L: "m * v * r" }), where: [isInt("L", 1), ...dist([u, ...cel], 1)], answer: u, unit, decimals: dec, distractors: cel,
      figure: (v, f) => donen(f, Object.assign({ bg: DS[k - 1][1], tur: DS[k - 1][0], rs: DS[k - 1][2], m: f.n(v.m) + " kg", r: v.r, rm: "r = " + f.n(v.r) + " m", v: "v = " + f.n(v.v) + " m/s", mer: k === 1 ? "direk" : "delik" }, ek(v, f))),
      text: X((w) => w(...OI[k])),
      steps: X((w) => [w("L = m·v·r olduğundan bilinmeyen: " + (u === "v" ? "v = L / (m·r)" : u === "r" ? "r = L / (m·v)" : "m = L / (v·r)") + ".", "Since L = m·v·r: " + (u === "v" ? "v = L / (m·r)" : u === "r" ? "r = L / (m·v)" : "m = L / (v·r)") + ".", "Wegen L = m·v·r gilt: " + (u === "v" ? "v = L / (m·r)" : u === "r" ? "r = L / (m·v)" : "m = L / (v·r)") + "."),
        w("Sayılar yerine konur: {" + u + "} " + (u === "m" ? "kg" : u === "v" ? "m/s" : "m") + ".", "Substituting: {" + u + "} " + (u === "m" ? "kg" : u === "v" ? "m/s" : "m") + ".", "Einsetzen: {" + u + "} " + (u === "m" ? "kg" : u === "v" ? "m/s" : "m") + ".")]) };
  };
  QB.add({
    id: "fiz12-momentum-acisal-mvr-ters-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
    aile: "m12b-acisal-ip", outcome: "FİZ.12.1.6",
    unit: "m/s", decimals: 1,
    scenarios: [dters(1, "v"), dters(2, "v"), dters(3, "r"), dters(4, "m"), dters(5, "v")],
  });
  // Zor: ip kısaltılır (merkezî kuvvet L'yi değiştirmez): önce L korunumundan v₂, sonra iş (W = ΔE_k) ya da ip gerilmesi (T = m·v²/r).
  const ZS = [ // [tür, zemin, rs, soru: "W" | "T"]
    ["disk", "liq", 2, "W"], ["kare", "liq2", 2, "T"], ["torba", "liq3", 2, "W"], ["top", "", 2, "T"], ["disk", "liq2", 2, "W"],
  ];
  const zvars = (a) => Object.assign(a, { v2: "v1 * r1 / r2", W: "0.5 * m * (v2 * v2 - v1 * v1)", T: "m * v2 * v2 / r2" });
  const zgenel = { m: { values: [0.5, 1, 2] }, r1: { values: [1, 1.5, 2] }, r2: { values: [0.5, 1] }, v1: { values: [1, 2, 3, 4] } };
  const zTxt = [
    ["Buz pistinde {m} kg'lık bir disk, merkezdeki delikten geçen ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s hızla dönüyor. İp deliğin altından yavaşça çekilerek yarıçap {r2} m'ye indiriliyor. İpi çeken kişinin diske yaptığı iş kaç J'dir? (Sürtünme yok.)",
      "On an ice rink a {m} kg disc on a string through a central hole moves in a circle of radius {r1} m at {v1} m/s. The string is pulled slowly from below the hole until the radius is {r2} m. How much work, in J, does the person pulling the string do on the disc? (No friction.)",
      "Auf einer Eisbahn bewegt sich eine {m}-kg-Scheibe an einer Schnur durch ein zentrales Loch auf einem Kreis mit Radius {r1} m mit {v1} m/s. Die Schnur wird unter dem Loch langsam gezogen, bis der Radius {r2} m beträgt. Wie viel Arbeit in J verrichtet die ziehende Person an der Scheibe? (Keine Reibung.)"],
    ["Sürtünmesiz bir masada {m} kg'lık bir blok, masadaki delikten geçen ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s hızla dönüyor. İp aşağıdan çekilerek blok {r2} m yarıçaplı çembere geçiriliyor. Bu yeni çemberde dönerken ipteki gerilme kuvveti kaç N'dur?",
      "On a frictionless table a {m} kg block on a string through a hole moves in a circle of radius {r1} m at {v1} m/s. The string is pulled from below so that the block moves on a circle of radius {r2} m. What is the tension in the string, in N, while the block moves on this new circle?",
      "Auf einem reibungsfreien Tisch bewegt sich ein {m}-kg-Block an einer Schnur durch ein Loch auf einem Kreis mit Radius {r1} m mit {v1} m/s. Die Schnur wird von unten gezogen, sodass der Block auf einem Kreis mit Radius {r2} m läuft. Wie groß ist die Schnurkraft in N, während der Block auf diesem neuen Kreis läuft?"],
    ["Cam bir tezgâhta {m} kg'lık bir kum torbası, delikten geçen ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s süratle dolanıyor. Tezgâhın altındaki kişi ipi çekip yarıçapı {r2} m'ye düşürüyor. Torbanın kinetik enerjisi kaç J artar?",
      "On a glass bench a {m} kg sandbag on a cord through a hole circles at {v1} m/s on a circle of radius {r1} m. A person under the bench pulls the cord until the radius is {r2} m. By how many J does the bag's kinetic energy increase?",
      "Auf einer Glasplatte umkreist ein {m}-kg-Sandsack an einer Schnur durch ein Loch einen Kreis mit Radius {r1} m mit {v1} m/s. Eine Person unter der Platte zieht die Schnur, bis der Radius {r2} m beträgt. Um wie viel J nimmt die kinetische Energie des Sacks zu?"],
    ["Oyuncak bir top ({m} kg), düz bir zeminde ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s hızla döndürülüyor; ip, zemindeki bir halkadan geçirilmiş ve alttan çekiliyor. Yarıçap {r2} m olduğunda ipteki gerilme kaç N'dur? (Sürtünme yok.)",
      "A toy ball ({m} kg) is whirled on a string at {v1} m/s on a circle of radius {r1} m on a level floor; the string passes through a ring in the floor and is pulled from below. What is the tension, in N, when the radius is {r2} m? (No friction.)",
      "Ein Spielzeugball ({m} kg) wird an einer Schnur mit {v1} m/s auf einem Kreis mit Radius {r1} m über einen ebenen Boden geschleudert; die Schnur läuft durch einen Ring im Boden und wird von unten gezogen. Wie groß ist die Schnurkraft in N, wenn der Radius {r2} m beträgt? (Keine Reibung.)"],
    ["Hava hokeyi masasında {m} kg'lık bir disk, merkezdeki delikten geçen ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s hızla dönüyor. İp alttan çekilerek yarıçap {r2} m yapılıyor. Çekme sırasında ipi çeken kişinin diske yaptığı iş kaç J'dir?",
      "On an air-hockey table a {m} kg disc on a string through a central hole moves in a circle of radius {r1} m at {v1} m/s. The string is pulled from below until the radius is {r2} m. How much work, in J, does the person pulling do on the disc?",
      "Auf einem Airhockey-Tisch bewegt sich eine {m}-kg-Scheibe an einer Schnur durch ein zentrales Loch auf einem Kreis mit Radius {r1} m mit {v1} m/s. Die Schnur wird von unten gezogen, bis der Radius {r2} m beträgt. Wie viel Arbeit in J verrichtet die ziehende Person an der Scheibe?"],
  ];
  const zsc = (k) => {
    const [tur, bg, rs, ne] = ZS[k - 1], W = ne === "W";
    const alt = W ? ["y", "0.5 * m * v2 * v2", "0.5 * m * pow(v2 - v1, 2)", "m * (v2 * v2 - v1 * v1)", "0.5 * m * v1 * v1"] : ["y", "m * v2 * v2 / r1", "m * v1 * v1 / r2", "m * v2 / r2", "m * v2 * v2 * r2"];
    const ys = W ? "W" : "T";
    return { vars: zvars(Object.assign({}, zgenel)), where: ["r2 < r1", isInt("v2", 1), "v2 <= 8", isInt(ys, 1), ...dist([ys, ...alt.slice(1)], 1)],
      answer: ys, unit: W ? "J" : "N", decimals: 1, distractors: alt.slice(1),
      figure: (v, f) => donen(f, { bg, tur, rs, m: f.n(v.m) + " kg", r: v.r1, rm: "r₁ = " + f.n(v.r1) + " m", v: "v₁ = " + f.n(v.v1) + " m/s", r2: v.r2, r2m: "r₂ = " + f.n(v.r2) + " m", mer: "delik" }),
      text: X((w) => w(...zTxt[k - 1])),
      steps: X((w) => [w("Adım 1: İpteki kuvvet merkeze yönelik olduğundan L korunur: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2} m/s.", "Step 1: the string force points to the centre, so L is conserved: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2} m/s.", "Schritt 1: Die Schnurkraft zeigt zum Zentrum, also bleibt L erhalten: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2} m/s."),
        W ? w("Adım 2: W = ΔE_k = ½·{m}·({v2}² − {v1}²) = {W} J.", "Step 2: W = ΔE_k = ½·{m}·({v2}² − {v1}²) = {W} J.", "Schritt 2: W = ΔE_kin = ½·{m}·({v2}² − {v1}²) = {W} J.") : w("Adım 2: Gerilme merkezcil kuvvettir: T = m·v₂² / r₂ = {m}·{v2}² / {r2} = {T} N.", "Step 2: the tension is the centripetal force: T = m·v₂² / r₂ = {m}·{v2}² / {r2} = {T} N.", "Schritt 2: Die Schnurkraft ist die Zentripetalkraft: T = m·v₂² / r₂ = {m}·{v2}² / {r2} = {T} N.")]) };
  };
  // ---- Yeni düzenekler: uzayda ip, iki patenci, dönen platform, dönen tabure ----
  const cerceve = (f, s, bg) => { if (bg) s.add(f.rect(18, 8, 304, 176, bg)); s.add(f.rect(18, 8, 304, 176, "thin")); };
  // Uzay: istasyon (ortada) + iple bağlı astronot. o: {r, r2, rs, m, v, rm, r2m}
  const uzay = (f, o) => {
    const s = f.svg(340, 196), cx = 170, cy = 96, K = 62 / o.rs, R = o.r * K, th = 35 * Math.PI / 180;
    const ox = cx + R * Math.cos(th), oy = cy - R * Math.sin(th), tx = -Math.sin(th), ty = -Math.cos(th);
    cerceve(f, s, "");
    for (const [x, y] of [[40, 30], [300, 40], [60, 160], [280, 150], [120, 20], [230, 176], [30, 100], [312, 110], [210, 24]]) s.add(f.dot(x, y, 1.4));
    s.add(f.circle(cx, cy, R, "dash"), f.circle(cx, cy, o.r2 * K, "dash"), f.line(cx, cy, ox, oy, "ln"));
    s.add(f.rect(cx - 8, cy - 6, 16, 12, "obj"), f.rect(cx - 22, cy - 2, 12, 4, "obj"), f.rect(cx + 10, cy - 2, 12, 4, "obj"));
    s.add(f.circle(ox, oy, 6, "obj"), f.circle(ox, oy, 2.5, "thin"), f.line(ox - 9, oy + 5, ox + 9, oy - 5, "thin"));
    const ax = ox + tx * 12, ay = oy + ty * 12;
    s.add(f.arrow(ax, ay, ax + tx * 34, ay + ty * 34, "acc", 8), H(f, ax + tx * 34 - 6, ay + ty * 34 - 6, o.v, { cls: "b", a: "end" }));
    s.add(H(f, cx + R + 8, cy + 18, o.rm, { size: 12, a: "start" }), H(f, cx - o.r2 * K - 6, cy + 26, o.r2m, { size: 11, a: "end" }));
    s.add(H(f, 26, 26, o.m, { cls: "mut", size: 12, a: "start" }), H(f, 26, 176, FC(f, "istasyon (kütlesi çok büyük)", "station (very massive)", "Station (sehr große Masse)"), { cls: "mut", size: 11, a: "start" }));
    return s;
  };
  // İki patenci: ortak merkez çevresinde, aralarındaki ipin ortasında. o: {r, r2, rs, m, v, rm, r2m}
  const iki = (f, o) => {
    const s = f.svg(340, 196), cx = 170, cy = 96, K = 60 / o.rs, R = o.r * K, th = 28 * Math.PI / 180;
    const p1 = [cx + R * Math.cos(th), cy - R * Math.sin(th)], p2 = [cx - R * Math.cos(th), cy + R * Math.sin(th)], tx = -Math.sin(th), ty = -Math.cos(th);
    cerceve(f, s, "liq");
    s.add(f.circle(cx, cy, R, "dash"), f.circle(cx, cy, o.r2 * K, "dash"), f.line(p1[0], p1[1], p2[0], p2[1], "ln"), f.dot(cx, cy, 2.5));
    for (const [p, sg] of [[p1, 1], [p2, -1]]) {
      s.add(f.circle(p[0], p[1], 8, "obj"), f.circle(p[0], p[1], 3, "thin"));
      const ax = p[0] + sg * tx * 12, ay = p[1] + sg * ty * 12;
      s.add(f.arrow(ax, ay, ax + sg * tx * 30, ay + sg * ty * 30, "acc", 8), H(f, ax + sg * tx * 30 + (sg > 0 ? -4 : 4), ay + sg * ty * 30 + (sg > 0 ? -6 : 14), o.v, { cls: "b", a: sg > 0 ? "end" : "start" }));
    }
    s.add(H(f, cx + 8, cy + 20, o.rm, { size: 11, a: "start" }), H(f, cx - o.r2 * K - 6, cy - 12, o.r2m, { size: 11, a: "end" }));
    s.add(H(f, 26, 178, o.m, { cls: "mut", size: 12, a: "start" }));
    return s;
  };
  // Dönen platform: çocuk kenardan merkeze yürür. o: {M, R, m, r2, w}
  const plat = (f, o) => {
    const s = f.svg(340, 206), cx = 170, cy = 108, Rp = 64, g = o.r2 / o.R * Rp, th = 30 * Math.PI / 180;
    s.add(f.circle(cx, cy, Rp, "obj"));
    for (let k = 0; k < 4; k++) s.add(f.line(cx, cy, cx + Rp * Math.cos(k * Math.PI / 2 + 0.3), cy - Rp * Math.sin(k * Math.PI / 2 + 0.3), "thin"));
    const c1 = [cx + (Rp - 9) * Math.cos(th), cy - (Rp - 9) * Math.sin(th)], c2 = [cx + g * Math.cos(th), cy - g * Math.sin(th)];
    s.add(f.circle(c2[0], c2[1], 6, "ghost"), f.dot(c1[0], c1[1], 6), f.dot(cx, cy, 3), f.arrow(c1[0] - 8 * Math.cos(th), c1[1] + 8 * Math.sin(th), c2[0] + 8 * Math.cos(th), c2[1] - 8 * Math.sin(th), "acc", 8));
    const e = 140 * Math.PI / 180, ex = cx + 78 * Math.cos(e), ey = cy - 78 * Math.sin(e), bx = cx + 78 * Math.cos(40 * Math.PI / 180), by = cy - 78 * Math.sin(40 * Math.PI / 180);
    s.add(f.path(`M ${bx} ${by} A 78 78 0 0 0 ${ex} ${ey}`, "ln"), f.arrow(ex + 0.64 * 12, ey - 0.77 * 12, ex, ey, "ln", 8));
    s.add(H(f, cx, 14, "ω₁ = " + f.n(o.w) + " rad/s", { cls: "b" }), H(f, cx + Rp + 8, cy + 18, "R = " + f.n(o.R) + " m", { size: 11, a: "start" }), f.line(cx, cy + 4, cx + Rp, cy + 4, "thin"));
    s.add(H(f, cx - 8, cy + 26, "r₂ = " + f.n(o.r2) + " m", { size: 11, a: "end" }));
    s.add(H(f, 22, 22, "M = " + f.n(o.M) + " kg", { cls: "mut", size: 12, a: "start" }), H(f, 22, 38, "m = " + f.n(o.m) + " kg", { cls: "mut", size: 12, a: "start" }));
    return s;
  };
  // Dönen tabure: iki ağırlık kolların ucunda (yandan görünüş). o: {I0, m, r1, r2, rs, w}
  const tabure = (f, o) => {
    const s = f.svg(340, 206), cx = 170, K = 104 / o.rs, a = o.r1 * K, b = o.r2 * K, wr = 5 + Math.round(3 * Math.sqrt(o.m / 4));
    s.add(f.line(cx, 52, cx, 184, "dash"), f.line(cx - 36, 184, cx + 36, 184, "ln thick"), f.rect(cx - 4, 154, 8, 30, "obj"), f.rect(cx - 28, 142, 56, 12, "obj"));
    s.add(f.line(cx, 142, cx, 100, "ln thick"), f.circle(cx, 90, 10, "obj"), f.line(cx - a, 104, cx + a, 104, "ln thick"));
    s.add(f.circle(cx - a, 104, wr, "obj"), f.circle(cx + a, 104, wr, "obj"), f.circle(cx - b, 104, wr, "ghost"), f.circle(cx + b, 104, wr, "ghost"));
    s.add(f.arrow(cx + a - wr - 4, 124, cx + b + wr + 4, 124, "acc", 8), f.arrow(cx - a + wr + 4, 124, cx - b - wr - 4, 124, "acc", 8));
    s.add(f.dimH(cx, cx + a, 66, "r₁ = " + f.n(o.r1) + " m", false, true), H(f, cx + b + wr + 8, 146, "r₂ = " + f.n(o.r2) + " m", { size: 11, a: "start" }));
    s.add(f.arrow(cx - 34, 196, cx + 34, 196, "ln", 8), H(f, cx + 42, 199, "ω₁ = " + f.n(o.w) + " rad/s", { cls: "b", a: "start", size: 12 }));
    s.add(H(f, 22, 22, FC(f, "her ağırlık: ", "each weight: ", "jedes Gewicht: ") + f.n(o.m) + " kg", { cls: "mut", size: 12, a: "start" }), H(f, 22, 38, "I₀ = " + f.n(o.I0) + " kg·m²", { cls: "mut", size: 12, a: "start" }));
    return s;
  };
  const zdist = (y, ...alt) => [...dist([y, ...alt], 1)];
  const zT = (a, b, c) => X((w) => w(a, b, c));
  const S2 = (a, b, c) => X((w) => [w(...a), w(...b)]);
  void S2;
  // ---- Zor: beş farklı düzenek ----
  const zorK2 = { // uzayda ip
    vars: { m: { values: [70, 80, 90] }, r1: { values: [12, 16] }, r2: { values: [6, 8] }, v1: { values: [0.4, 0.5, 0.6] }, v2: "v1 * r1 / r2", W: "0.5 * m * (v2 * v2 - v1 * v1)" },
    where: ["r2 < r1", isInt("v2", 2), isInt("W", 1), ...dist(["W", "0.5 * m * v2 * v2", "0.5 * m * pow(v2 - v1, 2)", "m * (v2 * v2 - v1 * v1)", "0.5 * m * v1 * v1"], 1)],
    answer: "W", unit: "J", decimals: 1, distractors: ["0.5 * m * v2 * v2", "0.5 * m * pow(v2 - v1, 2)", "m * (v2 * v2 - v1 * v1)", "0.5 * m * v1 * v1"],
    figure: (v, f) => uzay(f, { r: v.r1, r2: v.r2, rs: 16, m: "m = " + f.n(v.m) + " kg", v: "v₁ = " + f.n(v.v1) + " m/s", rm: "r₁ = " + f.n(v.r1) + " m", r2m: "r₂ = " + f.n(v.r2) + " m" }),
    text: zT("Uzayda, donanımıyla kütlesi {m} kg olan bir astronot, istasyona bağlı bir iple istasyon çevresinde {r1} m yarıçaplı çemberde {v1} m/s hızla dönüyor. Astronot ipi toplayarak yarıçapı {r2} m'ye indiriyor. Bu sırada astronotun yaptığı iş (kinetik enerjisindeki artış) kaç J'dir? (İstasyonun kütlesi çok büyüktür.)",
      "In space an astronaut of mass {m} kg (with equipment), tied to a station, moves around the station on a circle of radius {r1} m at {v1} m/s. The astronaut reels in the tether until the radius is {r2} m. How much work, in J, does the astronaut do (the increase in kinetic energy)? (The station is extremely massive.)",
      "Im Weltraum bewegt sich eine Astronautin der Masse {m} kg (mit Ausrüstung), an eine Station gebunden, mit {v1} m/s auf einem Kreis mit Radius {r1} m um die Station. Sie holt das Seil ein, bis der Radius {r2} m beträgt. Wie viel Arbeit in J verrichtet sie (Zunahme der kinetischen Energie)? (Die Station hat eine sehr große Masse.)"),
    steps: X((w) => [w("Adım 1: Halat kuvveti merkeze yönelik, L korunur: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Step 1: the tether force points to the centre, so L is conserved: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Schritt 1: Die Seilkraft zeigt zum Zentrum, L bleibt erhalten: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s."),
      w("Adım 2: W = ΔE_k = ½·{m}·({v2:2}² − {v1}²) = {W:1} J.", "Step 2: W = ΔE_k = ½·{m}·({v2:2}² − {v1}²) = {W:1} J.", "Schritt 2: W = ΔE_kin = ½·{m}·({v2:2}² − {v1}²) = {W:1} J.")]),
  };
  const zorK3 = { // iki patenci
    vars: { m: { values: [50, 60, 70] }, r1: { values: [2, 2.5, 3] }, r2: { values: [1, 1.5] }, v1: { values: [0.5, 1, 1.5] }, v2: "v1 * r1 / r2", T: "m * v2 * v2 / r2" },
    where: ["r2 < r1", "v2 <= 3.5", isInt("v2", 2), isInt("T", 1), ...dist(["T", "m * v2 * v2 / r1", "m * v1 * v1 / r2", "2 * m * v2 * v2 / r2", "m * v2 / r2"], 1)],
    answer: "T", unit: "N", decimals: 1, distractors: ["m * v2 * v2 / r1", "m * v1 * v1 / r2", "2 * m * v2 * v2 / r2", "m * v2 / r2"],
    figure: (v, f) => iki(f, { r: v.r1, r2: v.r2, rs: 3, m: FC(f, "her patenci: ", "each skater: ", "jeder Läufer: ") + f.n(v.m) + " kg", v: "v₁ = " + f.n(v.v1) + " m/s", rm: "r₁ = " + f.n(v.r1) + " m", r2m: "r₂ = " + f.n(v.r2) + " m" }),
    text: zT("Buzda kütleleri {m} kg olan iki patenci, aralarındaki gergin ipin orta noktası çevresinde, bu noktadan {r1} m uzakta ve zıt yönlerde {v1} m/s hızla dönüyor. İpi kısaltarak ipin orta noktasına uzaklıklarını {r2} m'ye indiriyorlar. Bu yeni uzaklıkta ipteki gerilme kuvveti kaç N'dur? (Sürtünme yok, ip hafif.)",
      "On ice two skaters of mass {m} kg each circle the midpoint of the taut rope between them, {r1} m from it, in opposite directions at {v1} m/s. They shorten the rope until each is {r2} m from the midpoint. What is the tension in the rope at this new distance, in N? (No friction, light rope.)",
      "Auf Eis kreisen zwei Eisläufer der Masse je {m} kg um den Mittelpunkt des gespannten Seils zwischen ihnen, {r1} m davon entfernt, in entgegengesetzten Richtungen mit {v1} m/s. Sie verkürzen das Seil, bis jeder {r2} m vom Mittelpunkt entfernt ist. Wie groß ist die Seilkraft bei diesem neuen Abstand in N? (Keine Reibung, leichtes Seil.)"),
    steps: X((w) => [w("Adım 1: İp kuvveti merkeze yönelik; her patenci için L korunur: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Step 1: the rope force points to the centre; L of each skater is conserved: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Schritt 1: Die Seilkraft zeigt zum Zentrum; L jedes Läufers bleibt erhalten: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s."),
      w("Adım 2: Gerilme merkezcil kuvvettir: T = m·v₂² / r₂ = {m}·{v2:2}² / {r2} = {T:1} N.", "Step 2: the tension is the centripetal force: T = m·v₂² / r₂ = {m}·{v2:2}² / {r2} = {T:1} N.", "Schritt 2: Die Seilkraft ist die Zentripetalkraft: T = m·v₂² / r₂ = {m}·{v2:2}² / {r2} = {T:1} N.")]),
  };
  const zorK4 = { // dönen platform (eylemsizlik momenti değişir)
    vars: { M: { values: [80, 100, 120] }, R: { values: [1.5, 2] }, m: { values: [30, 40, 50] }, r2: { values: [0.5, 1] }, w1: { values: [1, 1.5, 2] }, Ip: "0.5 * M * R * R", I1: "Ip + m * R * R", I2: "Ip + m * r2 * r2", w2: "I1 * w1 / I2" },
    where: [...dist(["w2", "w1 * I2 / I1", "w1 * R / r2", "w1 * R * R / (r2 * r2)", "w1 * Ip / I2"], 2)],
    answer: "w2", unit: "rad/s", decimals: 2, distractors: ["w1 * I2 / I1", "w1 * R / r2", "w1 * R * R / (r2 * r2)", "w1 * Ip / I2"],
    figure: (v, f) => plat(f, { M: v.M, R: v.R, m: v.m, r2: v.r2, w: v.w1 }),
    text: zT("Kütlesi {M} kg, yarıçapı {R} m olan düzgün bir disk biçimli platform, sürtünmesiz düşey eksen çevresinde {w1} rad/s ile dönüyor. Kütlesi {m} kg olan bir çocuk platformun kenarında duruyor ve eksene doğru yürüyüp eksenden {r2} m uzakta duruyor. Platformun yeni açısal hızı kaç rad/s olur? (Çocuk noktasal kabul edilir; I_disk = ½·M·R².)",
      "A uniform disc-shaped platform of mass {M} kg and radius {R} m rotates about a frictionless vertical axis at {w1} rad/s. A child of mass {m} kg stands at the rim, walks towards the axis and stops {r2} m from it. What is the new angular speed of the platform, in rad/s? (Treat the child as a point mass; I_disc = ½·M·R².)",
      "Eine gleichmäßige scheibenförmige Plattform der Masse {M} kg und mit dem Radius {R} m dreht sich mit {w1} rad/s um eine reibungsfreie senkrechte Achse. Ein Kind der Masse {m} kg steht am Rand, geht zur Achse und bleibt {r2} m davon entfernt stehen. Wie groß ist die neue Winkelgeschwindigkeit der Plattform in rad/s? (Das Kind als Punktmasse; I_Scheibe = ½·M·R².)"),
    steps: X((w) => [w("Adım 1: Eylemsizlik momentleri: I_disk = ½·{M}·{R}² = {Ip:2}; I₁ = {Ip:2} + {m}·{R}² = {I1:2}; I₂ = {Ip:2} + {m}·{r2}² = {I2:2} kg·m².", "Step 1: moments of inertia: I_disc = ½·{M}·{R}² = {Ip:2}; I₁ = {Ip:2} + {m}·{R}² = {I1:2}; I₂ = {Ip:2} + {m}·{r2}² = {I2:2} kg·m².", "Schritt 1: Trägheitsmomente: I_Scheibe = ½·{M}·{R}² = {Ip:2}; I₁ = {Ip:2} + {m}·{R}² = {I1:2}; I₂ = {Ip:2} + {m}·{r2}² = {I2:2} kg·m²."),
      w("Adım 2: Dış tork yok, L = I·ω korunur: ω₂ = I₁·ω₁ / I₂ = {I1:2}·{w1} / {I2:2} = {w2:2} rad/s.", "Step 2: no external torque, L = I·ω is conserved: ω₂ = I₁·ω₁ / I₂ = {I1:2}·{w1} / {I2:2} = {w2:2} rad/s.", "Schritt 2: Kein äußeres Drehmoment, L = I·ω bleibt erhalten: ω₂ = I₁·ω₁ / I₂ = {I1:2}·{w1} / {I2:2} = {w2:2} rad/s.")]),
  };
  const zorK5 = { // dönen tabure, ağırlıklar
    vars: { I0: { values: [2, 3, 4] }, m: { values: [2, 3, 4] }, r1: { values: [0.6, 0.8] }, r2: { values: [0.2, 0.3] }, w1: { values: [1, 1.5, 2] }, I1: "I0 + 2 * m * r1 * r1", I2: "I0 + 2 * m * r2 * r2", w2: "I1 * w1 / I2", dK: "0.5 * I2 * w2 * w2 - 0.5 * I1 * w1 * w1" },
    where: [...dist(["dK", "0.5 * I2 * w2 * w2", "0.5 * (I1 - I2) * w1 * w1", "0.5 * I1 * (w2 * w2 - w1 * w1)", "0.5 * I1 * w1 * w1"], 1)],
    answer: "dK", unit: "J", decimals: 1, distractors: ["0.5 * I2 * w2 * w2", "0.5 * (I1 - I2) * w1 * w1", "0.5 * I1 * (w2 * w2 - w1 * w1)", "0.5 * I1 * w1 * w1"],
    figure: (v, f) => tabure(f, { I0: v.I0, m: v.m, r1: v.r1, r2: v.r2, rs: 0.8, w: v.w1 }),
    text: zT("Sürtünmesiz dönen bir taburede duran öğrenci (ağırlıklar hariç, öğrenci + tabure için eylemsizlik momenti {I0} kg·m²) kollarını yana açmış, ellerinde {m} kg'lık iki ağırlık tutuyor; ağırlıklar eksenden {r1} m uzakta. {w1} rad/s ile dönerken kollarını çekip ağırlıkları eksenden {r2} m'ye getiriyor. Öğrencinin bu sırada yaptığı iş (kinetik enerji artışı) kaç J'dir? (Ağırlıklar noktasal.)",
      "A student on a frictionless rotating stool (moment of inertia of student + stool without the weights: {I0} kg·m²) holds two {m} kg weights with arms outstretched, {r1} m from the axis. While rotating at {w1} rad/s the student pulls the weights in to {r2} m from the axis. How much work, in J, does the student do (the increase in kinetic energy)? (Treat the weights as point masses.)",
      "Eine Schülerin auf einem reibungsfrei drehbaren Hocker (Trägheitsmoment von Schülerin + Hocker ohne Gewichte: {I0} kg·m²) hält mit ausgestreckten Armen zwei {m}-kg-Gewichte, {r1} m von der Achse entfernt. Während sie sich mit {w1} rad/s dreht, zieht sie die Gewichte auf {r2} m Abstand zur Achse heran. Wie viel Arbeit in J verrichtet sie (Zunahme der kinetischen Energie)? (Gewichte als Punktmassen.)"),
    steps: X((w) => [w("Adım 1: I₁ = {I0} + 2·{m}·{r1}² = {I1:2}; I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m². L korunur: ω₂ = I₁·ω₁ / I₂ = {w2:2} rad/s.", "Step 1: I₁ = {I0} + 2·{m}·{r1}² = {I1:2}; I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m². L is conserved: ω₂ = I₁·ω₁ / I₂ = {w2:2} rad/s.", "Schritt 1: I₁ = {I0} + 2·{m}·{r1}² = {I1:2}; I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m². L bleibt erhalten: ω₂ = I₁·ω₁ / I₂ = {w2:2} rad/s."),
      w("Adım 2: W = ΔE_k = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "Step 2: W = ΔE_k = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "Schritt 2: W = ΔE_kin = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.")]),
  };
  QB.add({
    id: "fiz12-momentum-acisal-ip-kisalt-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-acisal-ip", outcome: "FİZ.12.1.6",
    unit: "J", decimals: 1,
    scenarios: [zsc(1), zorK2, zorK3, zorK4, zorK5],
  });

  // ---- Açık uçlu: kurgu başına kendi alt soruları ----
  const aPar = {
    L: ["kg·m²/s", "L", 1, ["İp çekilmeden önce cismin dönme merkezine göre açısal momentumu kaç kg·m²/s'dir?", "What is the angular momentum of the object about the centre of rotation before the string is pulled, in kg·m²/s?", "Wie groß ist der Drehimpuls des Körpers bezüglich des Drehzentrums, bevor an der Schnur gezogen wird, in kg·m²/s?"],
      ["L = m·v₁·r₁ = {m} · {v1} · {r1} = {L:1} kg·m²/s.", "L = m·v₁·r₁ = {m} · {v1} · {r1} = {L:1} kg·m²/s.", "L = m·v₁·r₁ = {m} · {v1} · {r1} = {L:1} kg·m²/s."]],
    v2: ["m/s", "v2", 2, ["Yarıçap {r2} m olduğunda hızı kaç m/s olur?", "What is the speed when the radius is {r2} m, in m/s?", "Wie groß ist die Geschwindigkeit, wenn der Radius {r2} m beträgt, in m/s?"],
      ["Kuvvet merkeze yönelik, L değişmez: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "The force points to the centre, L does not change: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Die Kraft zeigt zum Zentrum, L ändert sich nicht: m·v₁·r₁ = m·v₂·r₂ ⇒ v₂ = {v1}·{r1} / {r2} = {v2:2} m/s."]],
    T1: ["N", "T1", 1, ["İp çekilmeden önce ipteki gerilme kaç N'dur?", "What is the tension in the string before it is pulled, in N?", "Wie groß ist die Schnurkraft, bevor an der Schnur gezogen wird, in N?"],
      ["T₁ = m·v₁² / r₁ = {m} · {v1}² / {r1} = {T1:1} N.", "T₁ = m·v₁² / r₁ = {m} · {v1}² / {r1} = {T1:1} N.", "T₁ = m·v₁² / r₁ = {m} · {v1}² / {r1} = {T1:1} N."]],
    T2: ["N", "T2", 1, ["Yarıçap {r2} m iken ip gerilmesi (ya da merkezcil kuvvet) kaç N'dur?", "What is the tension (the centripetal force), in N, when the radius is {r2} m?", "Wie groß ist die Schnurkraft (die Zentripetalkraft) in N, wenn der Radius {r2} m beträgt?"],
      ["T₂ = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T2:1} N.", "T₂ = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T2:1} N.", "T₂ = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T2:1} N."]],
    W: ["J", "W", 1, ["Çekme sırasında yapılan iş (kinetik enerji artışı) kaç J'dir?", "How much work, in J, is done in pulling in (the increase in kinetic energy)?", "Wie viel Arbeit in J wird beim Einholen verrichtet (Zunahme der kinetischen Energie)?"],
      ["W = ΔE_k = ½·{m}·({v2:2}² − {v1}²) = {W:1} J.", "W = ΔE_k = ½·{m}·({v2:2}² − {v1}²) = {W:1} J.", "W = ΔE_kin = ½·{m}·({v2:2}² − {v1}²) = {W:1} J."]],
  };
  const aP = (...k) => k.map((x) => P(...aPar[x]));
  const aIntro = (a, b, c) => X((w) => w(a, b, c));
  const aSc = (base, extra, parts, txt) => ({ vars: Object.assign({}, base.vars, extra), where: base.where.filter((x) => typeof x === "string" && !x.startsWith("abs(round(round") || true).slice(0, base.nw), figure: base.figure, text: aIntro(...txt), parts });
  void aSc;
  const z2 = zsc(2), zk = (b, ek, nw, parts, txt) => ({ vars: Object.assign({}, b.vars, ek), where: b.where.slice(0, nw), figure: b.figure, text: aIntro(...txt), parts });
  QB.add({
    id: "fiz12-momentum-acisal-ip-acik", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-acisal-ip", outcome: "FİZ.12.1.6", type: "yazili",
    parts: aP("L", "v2", "T1", "T2"),
    scenarios: [
      { // k1 masadaki delik, blok
        vars: Object.assign(zvars(Object.assign({}, zgenel)), { L: "m * v1 * r1", T1: "m * v1 * v1 / r1", T2: "m * v2 * v2 / r2" }),
        where: ["r2 < r1", isInt("v2", 1), "v2 <= 8", isInt("T2", 1)], figure: z2.figure,
        text: aIntro("Sürtünmesiz bir masada {m} kg'lık bir blok, masadaki delikten geçen ipin ucunda {r1} m yarıçaplı çemberde {v1} m/s hızla dönüyor. İp aşağıdan çekilerek blok {r2} m yarıçaplı çembere geçiriliyor. Aşağıdaki soruları cevaplayınız.",
          "On a frictionless table a {m} kg block on a string through a hole moves in a circle of radius {r1} m at {v1} m/s; the string is pulled from below so that the block moves on a circle of radius {r2} m. Answer the questions below.",
          "Auf einem reibungsfreien Tisch bewegt sich ein {m}-kg-Block an einer Schnur durch ein Loch auf einem Kreis mit Radius {r1} m mit {v1} m/s; die Schnur wird von unten gezogen, sodass der Block auf einem Kreis mit Radius {r2} m läuft. Beantworte die folgenden Fragen."),
        parts: aP("L", "v2", "T1", "T2") },
      { // k2 uzayda astronot
        vars: Object.assign({}, zorK2.vars, { L: "m * v1 * r1", T2: "m * v2 * v2 / r2" }),
        where: ["r2 < r1", isInt("v2", 2), isInt("W", 1)], figure: zorK2.figure,
        text: aIntro("Uzay yürüyüşündeki {m} kg kütleli (donanımlı) bir astronot, kendisini istasyona bağlayan halatla istasyon çevresinde {r1} m yarıçaplı çemberde {v1} m/s hızla dolanıyor. Halatı toplayarak yarıçapı {r2} m'ye indiriyor. İstasyonun kütlesi çok büyüktür. Aşağıdaki soruları cevaplayınız.",
          "An astronaut of mass {m} kg (with equipment) on a spacewalk circles the station on a circle of radius {r1} m at {v1} m/s, held by a tether. The astronaut reels in the tether until the radius is {r2} m. The station is extremely massive. Answer the questions below.",
          "Eine Astronautin der Masse {m} kg (mit Ausrüstung) umkreist bei einem Weltraumspaziergang, an ein Seil gebunden, die Station auf einem Kreis mit Radius {r1} m mit {v1} m/s. Sie holt das Seil ein, bis der Radius {r2} m beträgt. Die Station hat eine sehr große Masse. Beantworte die folgenden Fragen."),
        parts: aP("L", "v2", "W", "T2") },
      { // k3 iki patenci
        vars: Object.assign({}, zorK3.vars, { L: "2 * m * v1 * r1", W: "m * (v2 * v2 - v1 * v1)" }),
        where: ["r2 < r1", "v2 <= 3.5", isInt("v2", 2), isInt("T", 1)], figure: zorK3.figure,
        text: aIntro("Buzda {m} kg kütleli iki patenci, ellerindeki gergin ipin orta noktasından {r1} m uzakta, zıt yönlerde {v1} m/s hızla bu nokta çevresinde dönüyor. Sonra ipi kısaltıp her biri orta noktaya {r2} m uzaklığa geliyor. Sürtünme yoktur. Aşağıdaki soruları cevaplayınız.",
          "On ice two skaters of mass {m} kg each circle the midpoint of the taut rope they hold, {r1} m from it, in opposite directions at {v1} m/s. They then shorten the rope until each is {r2} m from the midpoint. There is no friction. Answer the questions below.",
          "Auf Eis kreisen zwei Eisläufer der Masse je {m} kg um den Mittelpunkt des gespannten Seils, das sie halten, {r1} m davon entfernt, in entgegengesetzten Richtungen mit {v1} m/s. Dann verkürzen sie das Seil, bis jeder {r2} m vom Mittelpunkt entfernt ist. Es gibt keine Reibung. Beantworte die folgenden Fragen."),
        parts: [
          P("kg·m²/s", "L", 1, ["İp kısaltılmadan önce iki patenciden oluşan sistemin ortak merkeze göre toplam açısal momentumu kaç kg·m²/s'dir?", "What is the total angular momentum of the two-skater system about the common centre before the rope is shortened, in kg·m²/s?", "Wie groß ist der Gesamtdrehimpuls des Systems beider Läufer bezüglich des gemeinsamen Zentrums vor dem Verkürzen des Seils in kg·m²/s?"],
            ["L = 2·m·v₁·r₁ = 2 · {m} · {v1} · {r1} = {L:1} kg·m²/s.", "L = 2·m·v₁·r₁ = 2 · {m} · {v1} · {r1} = {L:1} kg·m²/s.", "L = 2·m·v₁·r₁ = 2 · {m} · {v1} · {r1} = {L:1} kg·m²/s."]),
          P("m/s", "v2", 2, ["Her bir patencinin yeni hızı kaç m/s olur?", "What is the new speed of each skater, in m/s?", "Wie groß ist die neue Geschwindigkeit jedes Läufers in m/s?"],
            ["İp kuvveti merkeze yönelik, L korunur: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "The rope force points to the centre, L is conserved: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s.", "Die Seilkraft zeigt zum Zentrum, L bleibt erhalten: v₂ = v₁·r₁ / r₂ = {v1}·{r1} / {r2} = {v2:2} m/s."]),
          P("J", "W", 1, ["İki patencinin ipi kısaltırken yaptığı toplam iş kaç J'dir?", "How much total work, in J, do the two skaters do in shortening the rope?", "Wie viel Gesamtarbeit in J verrichten die beiden Läufer beim Verkürzen des Seils?"],
            ["İki patencinin kinetik enerji artışı: W = 2·½·m·(v₂² − v₁²) = {m}·({v2:2}² − {v1}²) = {W:1} J.", "Increase in the kinetic energy of the two skaters: W = 2·½·m·(v₂² − v₁²) = {m}·({v2:2}² − {v1}²) = {W:1} J.", "Zunahme der kinetischen Energie beider Läufer: W = 2·½·m·(v₂² − v₁²) = {m}·({v2:2}² − {v1}²) = {W:1} J."]),
          P("N", "T", 1, ["Yeni uzaklıkta ipteki gerilme kaç N'dur?", "What is the tension in the rope at the new distance, in N?", "Wie groß ist die Seilkraft bei dem neuen Abstand in N?"],
            ["T = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T:1} N.", "T = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T:1} N.", "T = m·v₂² / r₂ = {m} · {v2:2}² / {r2} = {T:1} N."]),
        ] },
      { // k4 dönen platform
        vars: Object.assign({}, zorK4.vars, { Lt: "I1 * w1", dK: "0.5 * I2 * w2 * w2 - 0.5 * I1 * w1 * w1" }),
        where: [], figure: zorK4.figure,
        text: aIntro("Kütlesi {M} kg, yarıçapı {R} m olan disk biçimli bir platform sürtünmesiz düşey eksen çevresinde {w1} rad/s ile dönüyor. Kütlesi {m} kg olan çocuk platformun kenarından eksene doğru yürüyüp eksenden {r2} m uzakta duruyor. Çocuk noktasal kabul edilir, I_disk = ½·M·R². Aşağıdaki soruları cevaplayınız.",
          "A disc-shaped platform of mass {M} kg and radius {R} m rotates about a frictionless vertical axis at {w1} rad/s. A child of mass {m} kg walks from the rim towards the axis and stops {r2} m from it. Treat the child as a point mass, I_disc = ½·M·R². Answer the questions below.",
          "Eine scheibenförmige Plattform der Masse {M} kg und mit dem Radius {R} m dreht sich mit {w1} rad/s um eine reibungsfreie senkrechte Achse. Ein Kind der Masse {m} kg geht vom Rand zur Achse und bleibt {r2} m davon entfernt stehen. Das Kind gilt als Punktmasse, I_Scheibe = ½·M·R². Beantworte die folgenden Fragen."),
        parts: [
          P("kg·m²/s", "Lt", 1, ["Çocuk yürümeye başlamadan önce sistemin açısal momentumu kaç kg·m²/s'dir?", "What is the angular momentum of the system before the child starts to walk, in kg·m²/s?", "Wie groß ist der Drehimpuls des Systems, bevor das Kind losgeht, in kg·m²/s?"],
            ["I₁ = ½·{M}·{R}² + {m}·{R}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s.", "I₁ = ½·{M}·{R}² + {m}·{R}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s.", "I₁ = ½·{M}·{R}² + {m}·{R}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s."]),
          P("kg·m²", "I2", 2, ["Çocuk eksenden {r2} m uzaktayken sistemin eylemsizlik momenti kaç kg·m²'dir?", "What is the moment of inertia of the system when the child is {r2} m from the axis, in kg·m²?", "Wie groß ist das Trägheitsmoment des Systems, wenn das Kind {r2} m von der Achse entfernt ist, in kg·m²?"],
            ["I₂ = ½·{M}·{R}² + {m}·{r2}² = {I2:2} kg·m².", "I₂ = ½·{M}·{R}² + {m}·{r2}² = {I2:2} kg·m².", "I₂ = ½·{M}·{R}² + {m}·{r2}² = {I2:2} kg·m²."]),
          P("rad/s", "w2", 2, ["Platformun yeni açısal hızı kaç rad/s'dir?", "What is the new angular speed of the platform, in rad/s?", "Wie groß ist die neue Winkelgeschwindigkeit der Plattform in rad/s?"],
            ["Dış tork yok: ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s.", "No external torque: ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s.", "Kein äußeres Drehmoment: ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s."]),
          P("J", "dK", 1, ["Sistemin kinetik enerjisi kaç J artar (çocuğun yaptığı iş)?", "By how many J does the kinetic energy of the system increase (the work done by the child)?", "Um wie viel J nimmt die kinetische Energie des Systems zu (Arbeit des Kindes)?"],
            ["ΔE_k = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "ΔE_k = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "ΔE_kin = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J."]),
        ] },
      { // k5 dönen tabure
        vars: Object.assign({}, zorK5.vars, { Lt: "I1 * w1" }),
        where: [], figure: zorK5.figure,
        text: aIntro("Sürtünmesiz dönen bir taburedeki öğrenci, kollarını yana açmış ve ellerinde {m} kg'lık iki ağırlık tutuyor; ağırlıklar eksenden {r1} m uzakta. Ağırlıklar hariç öğrenci + tabure sisteminin eylemsizlik momenti {I0} kg·m²'dir ve sistem {w1} rad/s ile dönüyor. Öğrenci kollarını çekip ağırlıkları eksenden {r2} m'ye getiriyor (ağırlıklar noktasaldır). Aşağıdaki soruları cevaplayınız.",
          "A student on a frictionless rotating stool holds two {m} kg weights with arms outstretched, {r1} m from the axis. The moment of inertia of student + stool without the weights is {I0} kg·m² and the system rotates at {w1} rad/s. The student pulls the weights in to {r2} m from the axis (point masses). Answer the questions below.",
          "Eine Schülerin auf einem reibungsfrei drehbaren Hocker hält mit ausgestreckten Armen zwei {m}-kg-Gewichte, {r1} m von der Achse entfernt. Das Trägheitsmoment von Schülerin + Hocker ohne Gewichte beträgt {I0} kg·m², das System dreht sich mit {w1} rad/s. Sie zieht die Gewichte auf {r2} m Abstand zur Achse heran (Punktmassen). Beantworte die folgenden Fragen."),
        parts: [
          P("kg·m²", "I1", 2, ["Kollar açıkken sistemin (ağırlıklar dahil) eylemsizlik momenti kaç kg·m²'dir?", "What is the moment of inertia of the system (weights included) with the arms outstretched, in kg·m²?", "Wie groß ist das Trägheitsmoment des Systems (mit Gewichten) bei ausgestreckten Armen in kg·m²?"],
            ["I₁ = {I0} + 2·{m}·{r1}² = {I1:2} kg·m².", "I₁ = {I0} + 2·{m}·{r1}² = {I1:2} kg·m².", "I₁ = {I0} + 2·{m}·{r1}² = {I1:2} kg·m²."]),
          P("kg·m²/s", "Lt", 1, ["Sistemin açısal momentumu kaç kg·m²/s'dir?", "What is the angular momentum of the system, in kg·m²/s?", "Wie groß ist der Drehimpuls des Systems in kg·m²/s?"],
            ["L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s (dış tork yok, sabit kalır).", "L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s (no external torque, it stays constant).", "L = I₁·ω₁ = {I1:2} · {w1} = {Lt:1} kg·m²/s (kein äußeres Drehmoment, bleibt konstant)."]),
          P("rad/s", "w2", 2, ["Ağırlıklar yaklaştırıldığında açısal hız kaç rad/s olur?", "What is the angular speed after the weights are drawn in, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit, nachdem die Gewichte herangezogen sind, in rad/s?"],
            ["I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s.", "I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s.", "I₂ = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; ω₂ = L / I₂ = {Lt:1} / {I2:2} = {w2:2} rad/s."]),
          P("J", "dK", 1, ["Öğrencinin yaptığı iş (kinetik enerji artışı) kaç J'dir?", "How much work, in J, does the student do (the increase in kinetic energy)?", "Wie viel Arbeit in J verrichtet die Schülerin (Zunahme der kinetischen Energie)?"],
            ["W = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "W = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J.", "W = ½·I₂·ω₂² − ½·I₁·ω₁² = ½·{I2:2}·{w2:2}² − ½·{I1:2}·{w1}² = {dK:1} J."]),
        ] },
    ],
  });
  // =====================================================================================
  // Aile "m12b-egik-itme": yüzeye açıyla çarpıp sekme; itme vektörü Δp ve ortalama kuvvet (FİZ.12.1.3)
  // =====================================================================================
  // Yandan görünüş. o: {mod ("zemin" | "duvar"), yuz (zemin türü ya da "duvar" | "bant" | "tahta"), a (yüzeyle gelme açısı, derece), e (sekme katsayısı), vl (hız etiketi), al (açı etiketi), ml (kütle/ad etiketi), vs ("v′" çıkış etiketi), alt}
  const egik = (f, o) => {
    const s = f.svg(340, 196), a = o.a * Math.PI / 180, e = o.e === undefined ? 1 : o.e, L = o.mod === "zemin" ? 104 : 86;
    const vr = Math.sqrt(Math.pow(Math.cos(a), 2) + Math.pow(e * Math.sin(a), 2)), b = Math.atan2(e * Math.sin(a), Math.cos(a)), Lo = L * vr;
    const zm = o.mod === "zemin", cx = zm ? 170 : 236, cy = zm ? 150 : 96;
    const map = (u, n) => zm ? [cx + u, cy - n] : [cx - n, cy - u];
    if (zm) { s.add(f.zemin(o.yuz, 24, 316, cy)); }
    else {
      const cls = o.yuz === "bant" ? "liq2" : o.yuz === "tahta" ? "liq3" : "obj";
      s.add(f.rect(cx, 18, 72, 150, cls), f.line(cx, 18, cx, 168, "ln thick"));
      for (let y = 30; y < 166; y += 16) s.add(o.yuz === "tahta" ? f.line(cx, y, cx + 72, y, "thin") : f.line(cx + 8, y, cx + 30, y - 12, "thin"));
    }
    const pin = map(-L * Math.cos(a), L * Math.sin(a)), pout = map(Lo * Math.cos(b), Lo * Math.sin(b)), c0 = map(0, 0);
    s.add(f.arrow(pin[0], pin[1], c0[0], c0[1], "acc", 9), f.arrow(c0[0], c0[1], pout[0], pout[1], "ln", 9));
    s.add(f.circle(pin[0], pin[1], 7, "ghost"), f.circle(pout[0], pout[1], 7, "ghost"), f.dot(c0[0], c0[1], 3));
    const ra = 36, p1 = map(-ra, 0), p2 = map(-ra * Math.cos(a), ra * Math.sin(a));
    s.add(f.path(`M ${p1[0]} ${p1[1]} A ${ra} ${ra} 0 0 ${zm ? 1 : 0} ${p2[0]} ${p2[1]}`, "thin"));
    const pa = map(-ra * 1.05 * Math.cos(a / 2) - 10, ra * 1.05 * Math.sin(a / 2) + (zm ? -2 : 0));
    const pv = map(-52 * Math.cos(a), 52 * Math.sin(a));
    s.add(H(f, zm ? pa[0] - 10 : pv[0] - 16, zm ? pa[1] - 6 : pv[1] + 6, o.al, { size: 12, a: "end" }));
    s.add(H(f, pin[0] - 10, pin[1] + (zm ? -10 : 8), o.vl, { cls: "b", a: "end" }));
    s.add(H(f, pout[0] + (zm ? 12 : -12), pout[1] - 10, o.vs || "v′", { cls: "b", a: zm ? "start" : "end" }));
    s.add(H(f, 24, 18, o.ml, { cls: "mut", size: 12, a: "start" }));
    if (o.alt) s.add(H(f, 170, 190, o.alt, { cls: "mut", size: 11 }));
    return s;
  };
  // [mod, yüzey, m değerleri, v değerleri, sekme katsayıları e]
  const ES = [
    { mod: "duvar", yuz: "duvar", ad: "tenis", m: [0.06, 0.058], v: [10, 15, 20, 25] },
    { mod: "zemin", yuz: "parke", ad: "basket", m: [0.6, 0.62], v: [5, 6, 8, 10] },
    { mod: "duvar", yuz: "bant", ad: "bilardo", m: [0.17, 0.16], v: [1, 2, 3] },
    { mod: "duvar", yuz: "tahta", ad: "hokey", m: [0.17, 0.16], v: [10, 15, 20, 25] },
    { mod: "zemin", yuz: "cimen", ad: "futbol", m: [0.43, 0.45], v: [8, 10, 12, 15] },
  ];
  const EAD = {
    tenis: ["tenis topu", "tennis ball", "Tennisball"], basket: ["basketbol topu", "basketball", "Basketball"], bilardo: ["bilardo topu", "billiard ball", "Billardkugel"], hokey: ["hokey pakı", "hockey puck", "Puck"], futbol: ["futbol topu", "football", "Fußball"],
  };
  const eVars = (k, ek) => Object.assign({ i: { values: [1, 2, 3] }, a: "pick(i, 30, 37, 53)", s: "pick(i, 0.5, 0.6, 0.8)", c: "pick(i, 0.87, 0.8, 0.6)", m: { values: ES[k].m }, v: { values: ES[k].v } }, ek);
  const eEt = (f, v, k) => f.n(v.m) + " kg";
  const eFig = (k, ek) => (v, f) => egik(f, Object.assign({ mod: ES[k].mod, yuz: ES[k].yuz, a: v.a, vl: "v = " + f.n(v.v) + " m/s", al: "α = " + v.a + "°", ml: FC(f, EAD[ES[k].ad][0], EAD[ES[k].ad][1], EAD[ES[k].ad][2]) + ": " + eEt(f, v, k) }, ek ? ek(v, f) : {}));
  const ETXT = { // sahne cümleleri (tr, en, de); {m} kg, {v} m/s, {a}° yüzeyle açı
    tenis: ["{m} kg'lık bir tenis topu, düşey bir duvara yüzeyle {a}° açı yaparak {v} m/s hızla çarpıyor", "A {m} kg tennis ball hits a vertical wall at {v} m/s, making an angle of {a}° with the wall surface", "Ein {m}-kg-Tennisball trifft mit {v} m/s unter einem Winkel von {a}° zur Wandfläche auf eine senkrechte Wand"],
    basket: ["{m} kg'lık bir basketbol topu, parke zemine zeminle {a}° açı yaparak {v} m/s hızla çarpıyor", "A {m} kg basketball hits a wooden floor at {v} m/s, making an angle of {a}° with the floor", "Ein {m}-kg-Basketball trifft mit {v} m/s unter einem Winkel von {a}° zum Boden auf den Parkettboden"],
    bilardo: ["{m} kg'lık bir bilardo topu, masanın kenar bandına band çizgisiyle {a}° açı yaparak {v} m/s hızla çarpıyor", "A {m} kg billiard ball hits the cushion of the table at {v} m/s, making an angle of {a}° with the cushion line", "Eine {m}-kg-Billardkugel trifft mit {v} m/s unter einem Winkel von {a}° zur Banden­linie auf die Bande des Tisches"],
    hokey: ["{m} kg'lık bir hokey pakı, buz pistinin tahta kenarına kenarla {a}° açı yaparak {v} m/s hızla çarpıyor", "A {m} kg hockey puck hits the boards of the rink at {v} m/s, making an angle of {a}° with the boards", "Ein {m}-kg-Puck trifft mit {v} m/s unter einem Winkel von {a}° zur Bande auf die Bande der Eisfläche"],
    futbol: ["{m} kg'lık bir futbol topu, çim zemine zeminle {a}° açı yaparak {v} m/s hızla çarpıyor", "A {m} kg football hits the grass at {v} m/s, making an angle of {a}° with the ground", "Ein {m}-kg-Fußball trifft mit {v} m/s unter einem Winkel von {a}° zum Boden auf den Rasen"],
  };
  const eTxt = (k, tail) => X((w) => w(ETXT[ES[k].ad][0] + " " + tail[0], ETXT[ES[k].ad][1] + " " + tail[1], ETXT[ES[k].ad][2] + " " + tail[2]));
  const T1 = ["ve aynı büyüklükte hızla esnek biçimde sekiyor (sürtünme yok). Top momentum değişiminin büyüklüğü kaç kg·m/s'dir?", "and rebounds elastically with the same speed (no friction). What is the magnitude of the change in momentum of the ball, in kg·m/s?", "und prallt elastisch mit gleichem Betrag der Geschwindigkeit ab (keine Reibung). Wie groß ist der Betrag der Impulsänderung in kg·m/s?"];
  const T1s = [
  ["Duvar sürtünmesizdir, çarpışma esnektir (hız büyüklüğü korunur). Topun momentum değişiminin büyüklüğü kaç kg·m/s olur?", "The wall is frictionless and the collision is elastic (speed is preserved). What is the magnitude of the ball's change in momentum, in kg·m/s?", "Die Wand ist reibungsfrei, der Stoß elastisch (der Betrag der Geschwindigkeit bleibt erhalten). Wie groß ist der Betrag der Impulsänderung des Balls in kg·m/s?"],
  ["Sekme esnektir ve zemin sürtünmesizdir. Zeminin topa uyguladığı itmenin büyüklüğü kaç kg·m/s (N·s) olur?", "The bounce is elastic and the floor is frictionless. What is the magnitude of the impulse the floor gives the ball, in kg·m/s (N·s)?", "Der Aufprall ist elastisch und der Boden reibungsfrei. Wie groß ist der Betrag des Kraftstoßes des Bodens auf den Ball in kg·m/s (N·s)?"],
  ["Band sürtünmesiz ve çarpışma esnek kabul edilirse, çarpışma boyunca topun momentumundaki değişimin büyüklüğü nedir (kg·m/s)?", "Taking the cushion as frictionless and the collision as elastic, what is the magnitude of the change in the ball's momentum during the collision (kg·m/s)?", "Wenn die Bande reibungsfrei und der Stoß elastisch ist: Wie groß ist der Betrag der Impulsänderung der Kugel beim Stoß (kg·m/s)?"],
  ["Pak, buzda sürtünmesiz kayar ve tahtadan esnek biçimde, hız büyüklüğünü koruyarak geri döner. Tahtanın pakın momentumunda oluşturduğu değişimin büyüklüğü kaç kg·m/s'dir?", "The puck slides without friction on the ice and rebounds elastically from the boards with unchanged speed. What is the magnitude of the change in the puck's momentum caused by the boards, in kg·m/s?", "Der Puck gleitet reibungsfrei über das Eis und prallt elastisch mit unverändertem Betrag der Geschwindigkeit von der Bande ab. Wie groß ist der Betrag der durch die Bande verursachten Impulsänderung in kg·m/s?"],
  ["Top çimden aynı hız büyüklüğüyle sekip uzaklaşıyor (sürtünme ihmal). Çarpışma sırasında topun momentumundaki değişim kaç kg·m/s'dir? (Büyüklüğü bulun.)", "The ball bounces off the grass with the same speed (ignore friction). By how much, in kg·m/s, does its momentum change in the collision? (Give the magnitude.)", "Der Ball springt mit gleichem Betrag der Geschwindigkeit vom Rasen ab (Reibung vernachlässigt). Um wie viel in kg·m/s ändert sich sein Impuls beim Stoß? (Betrag angeben.)"],
];
  const ETXT1 = (k) => X((w) => w(ETXT[ES[k].ad][0] + ". " + T1s[k][0], ETXT[ES[k].ad][1] + ". " + T1s[k][1], ETXT[ES[k].ad][2] + ". " + T1s[k][2]));
  const dkE = (k) => ({ vars: eVars(k, { y: "2 * m * v * s" }), where: [isInt("y", 2), ...dist(["y", "m * v * s", "2 * m * v * c", "2 * m * v", "m * v * (1 + s)"], 2)],
    answer: "y", distractors: ["m * v * s", "2 * m * v * c", "2 * m * v", "m * v * (1 + s)"], figure: eFig(k), text: ETXT1(k),
    steps: X((w) => [w("Yüzeye paralel bileşen (v·cos α) değişmez; dik bileşen (v·sin α) yön değiştirir: Δp = 2·m·v·sin α.", "The component parallel to the surface (v·cos α) is unchanged; the perpendicular component (v·sin α) reverses: Δp = 2·m·v·sin α.", "Die Komponente parallel zur Fläche (v·cos α) bleibt gleich; die senkrechte Komponente (v·sin α) kehrt sich um: Δp = 2·m·v·sin α."),
      w("Δp = 2·{m}·{v}·{s} = {y} kg·m/s (yüzeye dik).", "Δp = 2·{m}·{v}·{s} = {y} kg·m/s (perpendicular to the surface).", "Δp = 2·{m}·{v}·{s} = {y} kg·m/s (senkrecht zur Fläche).")]) });
  QB.add({
    id: "fiz12-momentum-egik-itme-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
    aile: "m12b-egik-itme", outcome: "FİZ.12.1.3",
    unit: "kg·m/s", decimals: 2,
    scenarios: [0, 1, 2, 3, 4].map(dkE),
  });
  // ---- Orta: ters soru (ortalama kuvvet ve temas süresi bilinir) ----
  const DT = [[4, 5, 8, 10], [10, 15, 20], [1, 2, 4], [2, 4, 5], [8, 10, 20]];
  const OT = [
    ["{m} kg'lık bir tenis topu, düşey duvara yüzeyle {a}° açı yaparak çarpıyor ve aynı hız büyüklüğüyle esnek biçimde sekiyor. Temas {dt} ms sürüyor ve duvarın topa uyguladığı ortalama kuvvet {F} N'dur. Topun çarpma hızı kaç m/s'dir?",
      "A {m} kg tennis ball hits a vertical wall, making an angle of {a}° with the wall, and rebounds elastically with the same speed. The contact lasts {dt} ms and the average force of the wall on the ball is {F} N. What is the ball's speed on impact, in m/s?",
      "Ein {m}-kg-Tennisball trifft unter {a}° zur Wand auf eine senkrechte Wand und prallt elastisch mit gleichem Betrag der Geschwindigkeit ab. Der Kontakt dauert {dt} ms, die mittlere Kraft der Wand auf den Ball beträgt {F} N. Wie groß ist die Aufprallgeschwindigkeit in m/s?"],
    ["Parke zemine zeminle {a}° açı yapan bir doğrultuda inen {m} kg'lık bir basketbol topu esnek biçimde sekiyor (sürtünme yok). Zeminin topa ortalama {F} N kuvvet uyguladığı temas süresi {dt} ms ise topun çarpma hızı kaç m/s'dir?",
      "A {m} kg basketball descends along a line at {a}° to a wooden floor and bounces elastically (no friction). The floor exerts an average force of {F} N on the ball during a contact of {dt} ms. What is the ball's speed on impact, in m/s?",
      "Ein {m}-kg-Basketball trifft unter {a}° zum Boden auf einen Parkettboden und prallt elastisch ab (keine Reibung). Der Boden übt während eines Kontakts von {dt} ms im Mittel {F} N auf den Ball aus. Wie groß ist die Aufprallgeschwindigkeit in m/s?"],
    ["Bilardo masasında {m} kg'lık bir top, bandın doğrultusuyla {a}° yaparak banda gelip esnek biçimde dönüyor. Band, topa {dt} ms boyunca ortalama {F} N'luk bir kuvvet uyguluyor. Topun banda gelme hızı kaç m/s'dir? (Sürtünme yok.)",
      "A {m} kg ball on a billiard table reaches the cushion at {a}° to the cushion line and rebounds elastically. The cushion exerts an average force of {F} N on it for {dt} ms. What is the ball's speed as it reaches the cushion, in m/s? (No friction.)",
      "Eine {m}-kg-Kugel auf einem Billardtisch erreicht die Bande unter {a}° zur Banden­linie und prallt elastisch zurück. Die Bande übt {dt} ms lang im Mittel {F} N auf sie aus. Wie groß ist die Geschwindigkeit der Kugel beim Erreichen der Bande in m/s? (Keine Reibung.)"],
    ["Buz pistinde {m} kg'lık bir hokey pakı tahta kenara {a}° açıyla çarpıp hız büyüklüğünü koruyarak geri dönüyor. Çarpma sırasında tahta, pakı {dt} ms boyunca ortalama {F} N kuvvetle itiyor. Pakın çarpma hızı kaç m/s'dir?",
      "On an ice rink a {m} kg hockey puck hits the boards at {a}° and rebounds keeping its speed. During the impact the boards push the puck with an average force of {F} N for {dt} ms. What is the puck's speed on impact, in m/s?",
      "Auf einer Eisfläche trifft ein {m}-kg-Puck unter {a}° auf die Bande und prallt mit unverändertem Betrag der Geschwindigkeit zurück. Beim Stoß drückt die Bande {dt} ms lang mit im Mittel {F} N auf den Puck. Wie groß ist die Aufprallgeschwindigkeit in m/s?"],
    ["{m} kg'lık bir futbol topu çim zemine zeminle {a}° açı yaparak {v} m/s hızla iniyor ve aynı hız büyüklüğüyle sekiyor. Zemin topa ortalama {F} N kuvvet uyguladığına göre temas süresi kaç ms'dir?",
      "A {m} kg football lands on grass at {v} m/s, making an angle of {a}° with the ground, and bounces off with the same speed. The ground exerts an average force of {F} N on the ball. How long does the contact last, in ms?",
      "Ein {m}-kg-Fußball landet mit {v} m/s unter {a}° zum Boden auf dem Rasen und springt mit gleichem Betrag der Geschwindigkeit ab. Der Boden übt im Mittel {F} N auf den Ball aus. Wie lange dauert der Kontakt in ms?"],
  ];
  const oEt = (k) => ["(v)", ""][0];
  void oEt;
  const dtE = (k) => {
    const D = "dt / 1000", u = k === 4 ? "dt" : "v";
    const cel = u === "v" ? ["F * " + D + " / (m * s)", "F * " + D + " / (2 * m)", "F * " + D + " / (2 * m * c)", "2 * F * " + D + " / (m * s)"] : ["dt / 2", "2 * dt", "dt * s / c", "dt * c / s"];
    return { vars: eVars(k, { dt: { values: DT[k] }, F: "2 * m * v * s / (dt / 1000)" }), where: [isInt("F", 0), ...dist([u, ...cel], 1)],
      answer: u, unit: u === "v" ? "m/s" : "ms", decimals: u === "v" ? 0 : 1, distractors: cel,
      figure: eFig(k, (v, f) => ({ vl: u === "v" ? "v = ?" : "v = " + f.n(v.v) + " m/s" })), text: X((w) => w(...OT[k])),
      steps: X((w) => [w("Ortalama kuvvet: F = Δp / Δt ve esnek sekmede Δp = 2·m·v·sin α (yüzeye dik).", "Average force: F = Δp / Δt, and for an elastic bounce Δp = 2·m·v·sin α (perpendicular to the surface).", "Mittlere Kraft: F = Δp / Δt, und beim elastischen Aufprall gilt Δp = 2·m·v·sin α (senkrecht zur Fläche)."),
        u === "v" ? w("F·Δt = 2·m·v·sin α ⇒ v = {F}·{=dt/1000:3} / (2·{m}·{s}) = {v} m/s.", "F·Δt = 2·m·v·sin α ⇒ v = {F}·{=dt/1000:3} / (2·{m}·{s}) = {v} m/s.", "F·Δt = 2·m·v·sin α ⇒ v = {F}·{=dt/1000:3} / (2·{m}·{s}) = {v} m/s.") : w("Δt = 2·m·v·sin α / F = 2·{m}·{v}·{s} / {F} = {=dt/1000:4} s = {dt} ms.", "Δt = 2·m·v·sin α / F = 2·{m}·{v}·{s} / {F} = {=dt/1000:4} s = {dt} ms.", "Δt = 2·m·v·sin α / F = 2·{m}·{v}·{s} / {F} = {=dt/1000:4} s = {dt} ms.")]) };
  };
  QB.add({
    id: "fiz12-momentum-egik-itme-ters-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
    aile: "m12b-egik-itme", outcome: "FİZ.12.1.3",
    unit: "m/s", decimals: 0,
    scenarios: [0, 1, 2, 3, 4].map(dtE),
  });
  // ---- Zor: kayıplı sekme (dik bileşen e katına iner, paralel bileşen değişmez) → itme, sonra ortalama kuvvet ----
  const ZT = [
    ["{m} kg'lık bir tenis topu, düşey duvara yüzeyle {a}° açı yaparak {v} m/s hızla çarpıyor. Çarpmada yüzeye dik hız bileşeni çarpmadan öncekinin {e} katına iniyor, yüzeye paralel bileşen değişmiyor. Temas {dt} ms sürdüğüne göre duvarın topa uyguladığı ortalama kuvvet kaç N'dur?",
      "A {m} kg tennis ball hits a vertical wall at {v} m/s, making an angle of {a}° with the wall. In the impact the velocity component perpendicular to the wall drops to {e} times its previous value, while the component parallel to the wall is unchanged. The contact lasts {dt} ms. What is the average force of the wall on the ball, in N?",
      "Ein {m}-kg-Tennisball trifft mit {v} m/s unter {a}° zur Wand auf eine senkrechte Wand. Beim Stoß sinkt die Geschwindigkeitskomponente senkrecht zur Wand auf das {e}-Fache, die Komponente parallel zur Wand bleibt gleich. Der Kontakt dauert {dt} ms. Wie groß ist die mittlere Kraft der Wand auf den Ball in N?"],
    ["Basketbol topu ({m} kg) parke zemine {v} m/s hızla ve zeminle {a}° açı yaparak iniyor. Sekmeden sonra düşey hız bileşeninin büyüklüğü, çarpmadan öncekinin {e} katıdır; yatay bileşen aynı kalır. Top zeminle {dt} ms temas ettiğine göre zeminin topa uyguladığı ortalama kuvvet kaç N'dur?",
      "A basketball ({m} kg) lands on a wooden floor at {v} m/s, making an angle of {a}° with the floor. After the bounce the magnitude of its vertical velocity component is {e} times its value before impact; the horizontal component stays the same. The ball is in contact with the floor for {dt} ms. What is the average force of the floor on the ball, in N?",
      "Ein Basketball ({m} kg) trifft mit {v} m/s unter {a}° zum Boden auf einen Parkettboden. Nach dem Aufprall ist der Betrag der senkrechten Geschwindigkeitskomponente das {e}-Fache des Werts vor dem Aufprall; die waagerechte Komponente bleibt gleich. Der Ball hat {dt} ms Kontakt mit dem Boden. Wie groß ist die mittlere Kraft des Bodens auf den Ball in N?"],
    ["Bilardo topu ({m} kg) banda {v} m/s hızla, bant doğrultusuyla {a}° yaparak geliyor. Bant, topun banda dik hız bileşenini {e} katına düşürüp yönünü çeviriyor; banda paralel bileşen değişmiyor. Etkileşim {dt} ms sürdüğüne göre bandın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
      "A billiard ball ({m} kg) reaches the cushion at {v} m/s, at {a}° to the cushion line. The cushion reduces the ball's velocity component perpendicular to it to {e} times its value and reverses it; the component along the cushion is unchanged. The interaction lasts {dt} ms. What is the magnitude of the average force of the cushion on the ball, in N?",
      "Eine Billardkugel ({m} kg) erreicht die Bande mit {v} m/s unter {a}° zur Banden­linie. Die Bande verringert die Geschwindigkeitskomponente senkrecht zu ihr auf das {e}-Fache und kehrt sie um; die Komponente längs der Bande bleibt gleich. Die Wechselwirkung dauert {dt} ms. Wie groß ist der Betrag der mittleren Kraft der Bande auf die Kugel in N?"],
    ["Hokey pakı ({m} kg) buzda {v} m/s hızla kenar tahtasına, tahtayla {a}° açı yaparak çarpıyor. Çarpmadan sonra pakın tahtaya dik hızı {e} katına iniyor, tahtaya paralel hızı sabit kalıyor. Tahta ile pak {dt} ms temas ettiğine göre tahtanın pakı iten ortalama kuvveti kaç N'dur?",
      "A hockey puck ({m} kg) hits the boards on the ice at {v} m/s, making an angle of {a}° with the boards. After the impact its speed perpendicular to the boards drops to {e} times its value, while its speed parallel to the boards stays constant. The boards and puck are in contact for {dt} ms. What is the average force with which the boards push the puck, in N?",
      "Ein Puck ({m} kg) trifft auf dem Eis mit {v} m/s unter {a}° zur Bande auf die Bande. Nach dem Stoß sinkt seine Geschwindigkeit senkrecht zur Bande auf das {e}-Fache, parallel zur Bande bleibt sie konstant. Bande und Puck berühren sich {dt} ms. Mit welcher mittleren Kraft in N drückt die Bande den Puck?"],
    ["Çim sahada {m} kg'lık bir futbol topu {v} m/s hızla ve zeminle {a}° açı yaparak yere düşüyor. Sekmede yere dik hız bileşeni {e} katına iniyor; yere paralel bileşen sabit. Yerle temas {dt} ms sürüyorsa yerin topa uyguladığı ortalama kuvvet kaç N'dur?",
      "On a grass pitch a {m} kg football lands at {v} m/s, making an angle of {a}° with the ground. In the bounce its velocity component perpendicular to the ground drops to {e} times its value; the parallel component is constant. If the contact with the ground lasts {dt} ms, what is the average force of the ground on the ball, in N?",
      "Auf einem Rasenplatz landet ein {m}-kg-Fußball mit {v} m/s unter {a}° zum Boden. Beim Aufprall sinkt die Geschwindigkeitskomponente senkrecht zum Boden auf das {e}-Fache; die parallele Komponente bleibt konstant. Dauert der Kontakt {dt} ms, wie groß ist dann die mittlere Kraft des Bodens auf den Ball in N?"],
  ];
  const ZDT = [[5, 8, 10], [10, 15, 20], [2, 4, 5], [2, 4, 5], [10, 20, 25]];
  const zE = (k) => {
    const D = "dt / 1000", cel = ["2 * m * v * s / (" + D + ")", "m * v * s * (1 - e) / (" + D + ")", "m * v * s * (1 + e)", "m * v * (1 + e) / (" + D + ")"];
    return { vars: eVars(k, { j: { values: [1, 2, 3] }, e: "pick(j, 0.5, 0.6, 0.8)", dt: { values: ZDT[k] }, F: "m * v * s * (1 + e) / (" + D + ")" }),
      where: [isInt("F", 0), ...dist(["F", ...cel], 0)], answer: "F", unit: "N", decimals: 0, distractors: cel,
      figure: eFig(k, (v, f) => ({ e: v.e, ml: FC(f, EAD[ES[k].ad][0], EAD[ES[k].ad][1], EAD[ES[k].ad][2]) + ": " + f.n(v.m) + " kg; e = " + f.n(v.e), vl: "v = " + f.n(v.v) + " m/s" })), text: X((w) => w(...ZT[k])),
      steps: X((w) => [w("Adım 1: Dik bileşen v·sin α = {=v*s:2} m/s, çarpmadan sonra e katına iner ve yön değiştirir: değişim v·sin α·(1 + e) = {=v*s*(1+e):2} m/s. Paralel bileşen değişmez. Δp = m·v·sin α·(1 + e) = {=m*v*s*(1+e):3} kg·m/s.", "Step 1: the perpendicular component v·sin α = {=v*s:2} m/s is multiplied by e and reversed: its change is v·sin α·(1 + e) = {=v*s*(1+e):2} m/s. The parallel component is unchanged. Δp = m·v·sin α·(1 + e) = {=m*v*s*(1+e):3} kg·m/s.", "Schritt 1: Die senkrechte Komponente v·sin α = {=v*s:2} m/s wird mit e multipliziert und umgekehrt: ihre Änderung ist v·sin α·(1 + e) = {=v*s*(1+e):2} m/s. Die parallele Komponente bleibt gleich. Δp = m·v·sin α·(1 + e) = {=m*v*s*(1+e):3} kg·m/s."),
        w("Adım 2: F = Δp / Δt = {=m*v*s*(1+e):3} / {=dt/1000:3} = {F} N.", "Step 2: F = Δp / Δt = {=m*v*s*(1+e):3} / {=dt/1000:3} = {F} N.", "Schritt 2: F = Δp / Δt = {=m*v*s*(1+e):3} / {=dt/1000:3} = {F} N.")]) };
  };
  QB.add({
    id: "fiz12-momentum-egik-itme-sekme-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-egik-itme", outcome: "FİZ.12.1.3",
    unit: "N", decimals: 0,
    scenarios: [0, 1, 2, 3, 4].map(zE),
  });
  // ---- Açık uçlu ----
  const AT = [
    ["Çarpmada duvara dik hız bileşeni {e} katına iniyor, duvara paralel bileşen değişmiyor; temas {dt} ms sürüyor. Aşağıdaki soruları cevaplayınız.", "In the impact the component perpendicular to the wall is reduced to {e} times its value while the parallel component is unchanged; the contact lasts {dt} ms. Answer the questions below.", "Beim Stoß sinkt die Komponente senkrecht zur Wand auf das {e}-Fache, die parallele Komponente bleibt gleich; der Kontakt dauert {dt} ms. Beantworte die folgenden Fragen."],
    ["Sekmede düşey bileşenin büyüklüğü {e} katına düşer; yatay bileşen aynı kalır. Top zeminle {dt} ms temas eder. Aşağıdaki soruları cevaplayınız.", "In the bounce the vertical component's magnitude falls to {e} times its value; the horizontal component stays the same. The ball touches the floor for {dt} ms. Answer the questions below.", "Beim Aufprall sinkt der Betrag der senkrechten Komponente auf das {e}-Fache; die waagerechte bleibt gleich. Der Ball berührt den Boden {dt} ms lang. Beantworte die folgenden Fragen."],
    ["Bant, topun banda dik bileşenini {e} katına düşürüp ters çeviriyor; bant boyunca olan bileşen sabit. Etkileşim {dt} ms sürüyor. Aşağıdaki soruları cevaplayınız.", "The cushion reduces the ball's component perpendicular to it to {e} times its value and reverses it; the component along the cushion is constant. The interaction lasts {dt} ms. Answer the questions below.", "Die Bande verringert die Komponente der Kugel senkrecht zu ihr auf das {e}-Fache und kehrt sie um; die Komponente längs der Bande bleibt konstant. Die Wechselwirkung dauert {dt} ms. Beantworte die folgenden Fragen."],
    ["Çarpmadan sonra pakın tahtaya dik hızı {e} katına iniyor, tahtaya paralel hızı sabit kalıyor; pak ile tahta {dt} ms temas ediyor. Aşağıdaki soruları cevaplayınız.", "After the impact the puck's speed perpendicular to the boards is {e} times its value, while its speed parallel to the boards stays constant; puck and boards touch for {dt} ms. Answer the questions below.", "Nach dem Stoß beträgt die Geschwindigkeit des Pucks senkrecht zur Bande das {e}-Fache, parallel zur Bande bleibt sie konstant; Puck und Bande berühren sich {dt} ms. Beantworte die folgenden Fragen."],
    ["Sekmede yere dik bileşen {e} katına iner, yere paralel bileşen sabittir; yerle temas {dt} ms sürer. Aşağıdaki soruları cevaplayınız.", "In the bounce the component perpendicular to the ground falls to {e} times its value and the parallel component is constant; the contact with the ground lasts {dt} ms. Answer the questions below.", "Beim Aufprall sinkt die Komponente senkrecht zum Boden auf das {e}-Fache, die parallele bleibt konstant; der Kontakt mit dem Boden dauert {dt} ms. Beantworte die folgenden Fragen."],
  ];
  const aE = (k) => ({
    vars: Object.assign(eVars(k, { j: { values: [1, 2, 3] }, e: "pick(j, 0.5, 0.6, 0.8)", dt: { values: ZDT[k] } }), { i: { values: [1, 2] }, a: "pick(i, 37, 53)", s: "pick(i, 0.6, 0.8)", c: "pick(i, 0.8, 0.6)" },
      { vn: "v * s", dp: "m * v * s * (1 + e)", F: "dp / (dt / 1000)", vo: "v * sqrt(c * c + e * e * s * s)" }),
    where: [isInt("F", 0)],
    figure: eFig(k, (v, f) => ({ e: v.e, ml: FC(f, EAD[ES[k].ad][0], EAD[ES[k].ad][1], EAD[ES[k].ad][2]) + ": " + f.n(v.m) + " kg; e = " + f.n(v.e) })),
    text: X((w) => w(ETXT[ES[k].ad][0] + ". " + AT[k][0], ETXT[ES[k].ad][1] + ". " + AT[k][1], ETXT[ES[k].ad][2] + ". " + AT[k][2])),
  });
  QB.add({
    id: "fiz12-momentum-egik-itme-acik", subject: "fizik", topic: "momentum", grade: 12, level: 3,
    aile: "m12b-egik-itme", outcome: "FİZ.12.1.3", type: "yazili",
    parts: [
      P("m/s", "vn", 2, ["Çarpmadan hemen önce hızın yüzeye dik bileşeni kaç m/s'dir?", "What is the component of the velocity perpendicular to the surface just before the impact, in m/s?", "Wie groß ist die Komponente der Geschwindigkeit senkrecht zur Fläche unmittelbar vor dem Stoß in m/s?"],
        ["Yüzeyle α açısı yapan hızın dik bileşeni v·sin α = {v} · {s} = {vn:2} m/s.", "The perpendicular component of a velocity at angle α to the surface is v·sin α = {v} · {s} = {vn:2} m/s.", "Die senkrechte Komponente einer Geschwindigkeit unter dem Winkel α zur Fläche ist v·sin α = {v} · {s} = {vn:2} m/s."]),
      P("kg·m/s", "dp", 2, ["Çarpma sırasında topun momentumundaki değişimin (itmenin) büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the ball's momentum (the impulse) in the impact, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung (des Kraftstoßes) des Balls beim Stoß in kg·m/s?"],
        ["Yalnız dik bileşen değişir: ondan önce +{vn:2}, sonra −{e}·{vn:2} m/s. Δp = m·v·sin α·(1 + e) = {m} · {vn:2} · {=1+e:1} = {dp:2} kg·m/s.", "Only the perpendicular component changes: before +{vn:2}, after −{e}·{vn:2} m/s. Δp = m·v·sin α·(1 + e) = {m} · {vn:2} · {=1+e:1} = {dp:2} kg·m/s.", "Nur die senkrechte Komponente ändert sich: vorher +{vn:2}, nachher −{e}·{vn:2} m/s. Δp = m·v·sin α·(1 + e) = {m} · {vn:2} · {=1+e:1} = {dp:2} kg·m/s."]),
      P("N", "F", 0, ["Temas süresince yüzeyin topa uyguladığı ortalama kuvvet kaç N'dur?", "What is the average force the surface exerts on the ball during the contact, in N?", "Wie groß ist die mittlere Kraft, die die Fläche während des Kontakts auf den Ball ausübt, in N?"],
        ["F = Δp / Δt = {dp:2} / {=dt/1000:3} = {F:0} N (yüzeye dik).", "F = Δp / Δt = {dp:2} / {=dt/1000:3} = {F:0} N (perpendicular to the surface).", "F = Δp / Δt = {dp:2} / {=dt/1000:3} = {F:0} N (senkrecht zur Fläche)."]),
      P("m/s", "vo", 2, ["Topun yüzeyden ayrıldığı andaki hızı (süratı) kaç m/s'dir?", "What is the speed of the ball just as it leaves the surface, in m/s?", "Wie groß ist die Geschwindigkeit des Balls, wenn er die Fläche verlässt, in m/s?"],
        ["Paralel bileşen v·cos α = {=v*c:2} m/s, dik bileşen e·v·sin α = {=e*vn:2} m/s: v′ = √({=v*c:2}² + {=e*vn:2}²) = {vo:2} m/s.", "Parallel component v·cos α = {=v*c:2} m/s, perpendicular component e·v·sin α = {=e*vn:2} m/s: v′ = √({=v*c:2}² + {=e*vn:2}²) = {vo:2} m/s.", "Parallele Komponente v·cos α = {=v*c:2} m/s, senkrechte Komponente e·v·sin α = {=e*vn:2} m/s: v′ = √({=v*c:2}² + {=e*vn:2}²) = {vo:2} m/s."]),
    ],
    scenarios: [0, 1, 2, 3, 4].map(aE),
  });
})();
