// FİZİK · momentum (11. sınıf, açık uçlu) — aile-28 (#40): birbirini iterek ayrılan cisimler (momentumun korunumu)
// ve yüzeyden sekme / yüzeyi delip geçme (itme, ortalama kuvvet, enerji kaybı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  // yatay hız oku + etiket (uzunluk hızla orantılı: px = k·v, en az 18 px)
  const hizOk = (f, x, y, yon, px, et, ust) => [f.arrow(x, y, x + yon * Math.max(px, 18), y, "ln", 8),
    f.text(x + yon * Math.max(px, 18) / 2, y + (ust === false ? 16 : -10), et, { halo: true })];
  const kg = (f, m) => f.n(m) + " kg";

  // ---------- Aile "momentum-geri-tepme-acik" (11 | momentum | açık uçlu) ----------
  // A'nın son hızı vA verilir; durgun (k1–k4) ya da birlikte v0 ile giden (k5) sistem ayrılır. vB = ((mA + mB)·v0 − mA·vA) / mB.
  QB.add({
    id: "fiz11-momentum-geri-tepme-acik", subject: "fizik", topic: "momentum", grade: 11, level: 2,
    aile: "momentum-geri-tepme-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 3, unit: "m/s", answer: "abs(((mA + mB) * v0 - mA * vA) / mB)", decimals: 2,
        text: L3("Ayrıldıktan sonra B'nin hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of B's velocity after they separate, in m/s?", "Wie groß ist der Betrag der Geschwindigkeit von B nach der Trennung in m/s?"),
        partial: [{ points: 1, text: L3("Sistemin toplam momentumunun korunduğunu denklemle yazar.", "Writes the conservation of the system's total momentum as an equation.", "Schreibt die Erhaltung des Gesamtimpulses des Systems als Gleichung auf.") }],
        solution: L3("Yatay dış kuvvet yok; toplam momentum korunur: (m<sub>A</sub> + m<sub>B</sub>)·v₀ = m<sub>A</sub>·v<sub>A</sub> + m<sub>B</sub>·v<sub>B</sub> ⇒ v<sub>B</sub> = ({=(mA+mB)*v0:2} − {mA} · {vA}) / {mB} = {=((mA+mB)*v0-mA*vA)/mB:2} m/s; büyüklüğü {=abs(((mA+mB)*v0-mA*vA)/mB):2} m/s{if:v0 > 0| (A ile aynı yönde)| (A'ya zıt yönde)}.",
          "There is no horizontal external force, so total momentum is conserved: (m<sub>A</sub> + m<sub>B</sub>)·v₀ = m<sub>A</sub>·v<sub>A</sub> + m<sub>B</sub>·v<sub>B</sub> ⇒ v<sub>B</sub> = ({=(mA+mB)*v0:2} − {mA} · {vA}) / {mB} = {=((mA+mB)*v0-mA*vA)/mB:2} m/s; magnitude {=abs(((mA+mB)*v0-mA*vA)/mB):2} m/s{if:v0 > 0| (same direction as A)| (opposite to A)}.",
          "Keine waagerechte äußere Kraft, der Gesamtimpuls bleibt erhalten: (m<sub>A</sub> + m<sub>B</sub>)·v₀ = m<sub>A</sub>·v<sub>A</sub> + m<sub>B</sub>·v<sub>B</sub> ⇒ v<sub>B</sub> = ({=(mA+mB)*v0:2} − {mA} · {vA}) / {mB} = {=((mA+mB)*v0-mA*vA)/mB:2} m/s; Betrag {=abs(((mA+mB)*v0-mA*vA)/mB):2} m/s{if:v0 > 0| (gleiche Richtung wie A)| (entgegengesetzt zu A)}.") },
      { kind: "number", points: 2, unit: "N", answer: "mA * (vA - v0) / dt", decimals: 2,
        text: L3("İtişme {dt} s sürüyorsa bu sürede A'ya etki eden ortalama kuvvetin büyüklüğü kaç N'dur?", "If the push lasts {dt} s, what is the magnitude of the average force on A during it, in N?", "Wenn das Abstoßen {dt} s dauert, wie groß ist der Betrag der mittleren Kraft auf A in dieser Zeit, in N?"),
        solution: L3("İtme = momentum değişimi: F·Δt = m<sub>A</sub>·(v<sub>A</sub> − v₀) ⇒ F = {mA} · {=vA-v0:2} / {dt} = {=mA*(vA-v0)/dt:2} N.", "Impulse = change in momentum: F·Δt = m<sub>A</sub>·(v<sub>A</sub> − v₀) ⇒ F = {mA} · {=vA-v0:2} / {dt} = {=mA*(vA-v0)/dt:2} N.", "Kraftstoß = Impulsänderung: F·Δt = m<sub>A</sub>·(v<sub>A</sub> − v₀) ⇒ F = {mA} · {=vA-v0:2} / {dt} = {=mA*(vA-v0)/dt:2} N.") },
      { kind: "number", points: 2, unit: "J", answer: "(0.5 * mA * vA * vA + 0.5 * mB * (((mA + mB) * v0 - mA * vA) / mB) ^ 2 - 0.5 * (mA + mB) * v0 * v0) * k", decimals: 1,
        text: L3("Ayrılma sırasında sistemin kinetik enerjisi kaç {if:k == 1|J|mJ} artar?", "By how much does the kinetic energy of the system increase during the separation, in {if:k == 1|J|mJ}?", "Um wie viel nimmt die kinetische Energie des Systems bei der Trennung zu, in {if:k == 1|J|mJ}?"),
        solution: L3("ΔE<sub>k</sub> = ½·m<sub>A</sub>·v<sub>A</sub>² + ½·m<sub>B</sub>·v<sub>B</sub>² − ½·(m<sub>A</sub> + m<sub>B</sub>)·v₀² = {=(0.5*mA*vA*vA+0.5*mB*(((mA+mB)*v0-mA*vA)/mB)^2-0.5*(mA+mB)*v0*v0)*k:1} {if:k == 1|J|mJ}. Bu enerji itişen kasların ya da yayın iç enerjisinden gelir.",
          "ΔE<sub>k</sub> = ½·m<sub>A</sub>·v<sub>A</sub>² + ½·m<sub>B</sub>·v<sub>B</sub>² − ½·(m<sub>A</sub> + m<sub>B</sub>)·v₀² = {=(0.5*mA*vA*vA+0.5*mB*(((mA+mB)*v0-mA*vA)/mB)^2-0.5*(mA+mB)*v0*v0)*k:1} {if:k == 1|J|mJ}. This energy comes from the internal energy of the pushing muscles or the spring.",
          "ΔE<sub>k</sub> = ½·m<sub>A</sub>·v<sub>A</sub>² + ½·m<sub>B</sub>·v<sub>B</sub>² − ½·(m<sub>A</sub> + m<sub>B</sub>)·v₀² = {=(0.5*mA*vA*vA+0.5*mB*(((mA+mB)*v0-mA*vA)/mB)^2-0.5*(mA+mB)*v0*v0)*k:1} {if:k == 1|J|mJ}. Diese Energie stammt aus der inneren Energie der Muskeln bzw. der Feder.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("A'nınki daha büyüktür", "A's is larger", "Die von A ist größer"), L3("B'ninki daha büyüktür", "B's is larger", "Die von B ist größer"), L3("İkisininki eşittir", "They are equal", "Beide sind gleich")),
        text: L3("İtişme süresince A ve B'nin momentum değişimlerinin büyüklükleri için ne söylenebilir?", "What can be said about the magnitudes of the changes in momentum of A and B during the push?", "Was lässt sich über die Beträge der Impulsänderungen von A und B während des Abstoßens sagen?"),
        solution: L3("Etki–tepki kuvvetleri eşit büyüklükte ve aynı süre etki eder; itmeleri, dolayısıyla momentum değişimlerinin büyüklükleri eşittir.", "The action–reaction forces are equal in size and act for the same time, so their impulses, and hence the magnitudes of the momentum changes, are equal.", "Kraft und Gegenkraft sind gleich groß und wirken gleich lange; ihre Kraftstöße und damit die Beträge der Impulsänderungen sind gleich.") },
    ],
    scenarios: [
      { // k1 hava rayında yaylı iki araba, ip yakılıyor
        vars: { rot: "0", ans: "3", k: "1000", v0: "0", mA: { values: [0.5, 1, 1.5] }, mB: { values: [1, 2, 2.5] }, vA: { values: [0.6, 0.8, 1.2] }, dt: { values: [0.1, 0.2] } },
        where: "mA != mB",
        parts: [{}, {}, { unit: "mJ" }, {}],
        figure: (v, f) => f.onceSonra({ etY: 14, zemin: "ray", etOnce: f.t({ tr: "Önce", en: "Before", de: "Vorher" }), etSonra: f.t({ tr: "Sonra", en: "After", de: "Nachher" }),
          once: [{ x: 147, tur: "cart", et: "A", v: kg(f, v.mA), yon: 0 }, { x: 193, tur: "cart", et: "B", v: kg(f, v.mB), yon: 0 }],
          sonra: [{ x: 90, tur: "cart", et: "A", v: "v_A = " + f.n(v.vA) + " m/s", yon: -1, ok: 40 * v.vA }, { x: 250, tur: "cart", et: "B", v: "v_B = ?", yon: 1, ok: 28 }] }),
        text: X((w) => w("Sürtünmesiz bir hava rayında kütleleri {mA} kg ve {mB} kg olan A ve B arabaları, aralarında sıkıştırılmış hafif bir yay olacak biçimde bir iple birbirine bağlıdır ve durmaktadır. İp yakılınca yay arabaları iterek ayırıyor; A arabası {vA} m/s hızla sola gidiyor. Aşağıdaki soruları cevaplayınız.",
          "On a frictionless air track, carts A and B of masses {mA} kg and {mB} kg are tied together by a string with a light compressed spring between them, at rest. When the string is burnt the spring pushes the carts apart; cart A moves left at {vA} m/s. Answer the questions below.",
          "Auf einer reibungsfreien Luftkissenbahn sind die Wagen A und B mit den Massen {mA} kg und {mB} kg mit einem Faden verbunden, zwischen ihnen eine leichte zusammengedrückte Feder; sie ruhen. Nach dem Durchbrennen des Fadens drückt die Feder die Wagen auseinander; Wagen A fährt mit {vA} m/s nach links. Beantworte die folgenden Fragen.")),
      },
      { // k2 buz pistinde iki patenci
        vars: { rot: "1", ans: "2", k: "1", v0: "0", mA: { values: [40, 45, 50] }, mB: { values: [60, 70, 80] }, vA: { values: [1.5, 2, 2.4] }, dt: { values: [0.4, 0.5, 0.8] } },
        figure: (v, f) => { const s = f.svg(340, 160), yz = 120; return s.add(f.zemin("buz", 10, 330, yz), f.kisi(140, yz, 50, 1), f.kisi(200, yz, 56, -1), f.line(157.5, yz - 34, 180.4, yz - 38.1, "thin"),
          f.text(152, yz + 24, "A · " + kg(f, v.mA), { a: "end", halo: true }), f.text(188, yz + 24, "B · " + kg(f, v.mB), { a: "start", halo: true }),
          ...hizOk(f, 118, 40, -1, 36 * v.vA, "v_A = " + f.n(v.vA) + " m/s"), ...hizOk(f, 222, 40, 1, 30, "v_B = ?")); },
        text: X((w) => w("Buz pistinde durmakta olan {mA} kg kütleli patenci A ile {mB} kg kütleli patenci B el ele tutuşup birbirini itiyor. İtişmeden sonra A {vA} m/s hızla geriye doğru kayıyor. Buzla patenler arasındaki sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız.",
          "Skater A of mass {mA} kg and skater B of mass {mB} kg stand still on an ice rink, hold hands and push each other away. After the push A glides backwards at {vA} m/s. Friction between skates and ice is negligible. Answer the questions below.",
          "Die Eisläuferin A mit {mA} kg und der Eisläufer B mit {mB} kg stehen auf der Eisbahn, fassen sich an den Händen und stoßen sich voneinander ab. Danach gleitet A mit {vA} m/s rückwärts. Die Reibung zwischen Kufen und Eis ist vernachlässigbar. Beantworte die folgenden Fragen.")),
      },
      { // k3 kayıktan iskeleye atlayan çocuk
        vars: { rot: "2", ans: "1", k: "1", v0: "0", mA: { values: [40, 50, 60] }, mB: { values: [100, 120, 150] }, vA: { values: [2, 2.5, 3] }, dt: { values: [0.3, 0.4, 0.5] } },
        figure: (v, f) => { const s = f.svg(340, 160), yw = 118, bx = 220; return s.add(f.rect(10, yw - 30, 80, 12, "obj", 1), f.line(30, yw - 18, 30, yw + 30, "ln thick"), f.line(70, yw - 18, 70, yw + 30, "ln thick"),
          f.su(90, 330, yw), f.poly([[bx - 52, yw - 18], [bx + 52, yw - 18], [bx + 40, yw + 4], [bx - 44, yw + 4]], "obj"), f.text(bx + 4, yw - 6, "B", { cls: "b", halo: true }),
          f.kisi(bx - 46, yw - 18, 44, -1), f.text(bx - 46, yw - 70, "A", { cls: "b", halo: true }),
          f.text(bx, yw + 26, "m_A = " + kg(f, v.mA) + ",  m_B = " + kg(f, v.mB), { halo: true }),
          ...hizOk(f, bx - 62, 34, -1, 22 * v.vA, "v_A = " + f.n(v.vA) + " m/s"), ...hizOk(f, bx + 40, 70, 1, 28, "v_B = ?")); },
        text: X((w) => w("{mA} kg kütleli bir çocuk (A), durgun gölde iskelenin yanında hareketsiz duran bir kayığın (B) ucunda duruyor; kayığın kütlesi {mB} kg'dır. Çocuk iskeleye doğru yatay olarak {vA} m/s hızla atlıyor. Suyun kayığa uyguladığı yatay direnç kuvveti önemsizdir. Aşağıdaki soruları cevaplayınız.",
          "A child (A) of mass {mA} kg stands at the end of a boat (B) of mass {mB} kg that is at rest beside a jetty on a calm lake, and jumps horizontally towards the jetty at {vA} m/s. The horizontal resistance of the water on the boat is negligible. Answer the questions below.",
          "Ein Kind (A) der Masse {mA} kg steht am Ende eines ruhenden Bootes (B) der Masse {mB} kg neben einem Steg auf einem ruhigen See und springt waagerecht mit {vA} m/s zum Steg. Der waagerechte Widerstand des Wassers auf das Boot ist vernachlässigbar. Beantworte die folgenden Fragen.")),
      },
      { // k4 uzayda astronot ve yük konteyneri
        vars: { rot: "1", ans: "2", k: "1", v0: "0", mA: { values: [120, 130, 140] }, mB: { values: [300, 400, 500] }, vA: { values: [0.5, 0.8, 1] }, dt: { values: [0.5, 0.8, 1] } },
        figure: (v, f) => { const s = f.svg(340, 150); [[18, 92], [328, 92], [60, 130], [320, 128], [180, 14], [250, 140]].forEach((p) => s.add(f.dot(p[0], p[1], 1.2)));
          return s.add(f.circle(120, 62, 9, "obj"), f.rect(110, 72, 20, 30, "obj", 6), f.line(130, 80, 162, 78), f.line(114, 102, 108, 126), f.line(126, 102, 130, 126), f.text(120, 142, "A · " + kg(f, v.mA), { halo: true }),
            f.rect(164, 48, 92, 70, "obj", 3), f.line(164, 70, 256, 70, "thin"), f.line(164, 96, 256, 96, "thin"), f.text(210, 84, "B · " + kg(f, v.mB), { halo: true }),
            ...hizOk(f, 100, 34, -1, 60 * v.vA, "v_A = " + f.n(v.vA) + " m/s"), ...hizOk(f, 262, 34, 1, 28, "v_B = ?")); },
        text: X((w) => w("Uzay istasyonunun dışında, istasyona göre durgun olan {mA} kg kütleli (giysisiyle) bir astronot (A), yanında durgun duran {mB} kg kütleli bir yük konteynerini (B) kollarıyla itiyor. İtişmeden sonra astronot istasyona göre {vA} m/s hızla geriye gidiyor. Kütle çekimi ve diğer dış etkiler bu kısa süre için önemsizdir. Aşağıdaki soruları istasyona göre cevaplayınız.",
          "Outside a space station, an astronaut (A) of mass {mA} kg including the suit, at rest relative to the station, pushes with both arms on a cargo container (B) of mass {mB} kg that is also at rest beside them. After the push the astronaut moves backwards at {vA} m/s relative to the station. Gravity and other external effects are negligible over this short time. Answer the questions below relative to the station.",
          "Außerhalb einer Raumstation stößt sich eine relativ zur Station ruhende Astronautin (A) mit {mA} kg (samt Anzug) mit beiden Armen von einem ebenfalls ruhenden Frachtcontainer (B) der Masse {mB} kg ab. Danach bewegt sich die Astronautin relativ zur Station mit {vA} m/s rückwärts. Gravitation und andere äußere Einflüsse sind für diese kurze Zeit vernachlässigbar. Beantworte die folgenden Fragen relativ zur Station.")),
      },
      { // k5 birlikte giden iki araba ayrılıyor (durum değişir: v0 ≠ 0)
        vars: { rot: "2", ans: "1", k: "1000", mA: { values: [0.5, 1] }, mB: { values: [1, 1.5, 2] }, v0: { values: [0.4, 0.5, 0.6] }, vA: { values: [0.8, 1, 1.2] }, dt: { values: [0.1, 0.2] } },
        where: "mA != mB and ((mA + mB) * v0 - mA * vA) / mB >= 0.05",
        parts: [{}, {}, { unit: "mJ" }, {}],
        figure: (v, f) => f.onceSonra({ etY: 14, zemin: "ray", etOnce: f.t({ tr: "Önce", en: "Before", de: "Vorher" }), etSonra: f.t({ tr: "Sonra", en: "After", de: "Nachher" }),
          once: [{ x: 150, tur: "cart", et: "B", v: "", yon: 1, ok: 60 * v.v0 }, { x: 196, tur: "cart", et: "A", v: "v₀ = " + f.n(v.v0) + " m/s", yon: 1, ok: 60 * v.v0 }],
          sonra: [{ x: 110, tur: "cart", et: "B", v: "v_B = ?", yon: 1, ok: 26 }, { x: 260, tur: "cart", et: "A", v: "v_A = " + f.n(v.vA) + " m/s", yon: 1, ok: 60 * v.vA }] }),
        text: X((w) => w("Sürtünmesiz bir hava rayında, aralarında sıkıştırılmış hafif bir yay bulunan ve iple birbirine bağlı A ({mA} kg) ile B ({mB} kg) arabaları birlikte sağa doğru {v0} m/s hızla gidiyor; A öndedir. İp yakılınca yay arabaları ayırıyor ve A'nın hızı sağa doğru {vA} m/s oluyor; B de sağa doğru gitmeye devam ediyor. Aşağıdaki soruları cevaplayınız.",
          "On a frictionless air track, carts A ({mA} kg) and B ({mB} kg), tied together by a string with a light compressed spring between them, move together to the right at {v0} m/s, with A in front. When the string is burnt the spring separates them and A's velocity becomes {vA} m/s to the right; B also keeps moving to the right. Answer the questions below.",
          "Auf einer reibungsfreien Luftkissenbahn fahren die mit einem Faden verbundenen Wagen A ({mA} kg) und B ({mB} kg), zwischen denen eine leichte zusammengedrückte Feder ist, gemeinsam mit {v0} m/s nach rechts; A ist vorn. Nach dem Durchbrennen des Fadens trennt die Feder die Wagen, und A fährt mit {vA} m/s nach rechts; auch B fährt weiter nach rechts. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- Aile "momentum-itme-sekme" (11 | momentum | açık uçlu) ----------
  // Cisim v1 ile çarpar; k1–k4'te v2 ile geri seker (Δp = m(v1 + v2)), k5'te yüzeyi delip v2 ile aynı yönde çıkar (Δp = m(v1 − v2)). s = +1 sekme, −1 delip geçme.
  QB.add({
    id: "fiz11-momentum-sekme-itme-acik", subject: "fizik", topic: "momentum", grade: 11, level: 2,
    aile: "momentum-itme-sekme",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "kg·m/s", answer: "m * (v1 + s * v2)", decimals: 2,
        text: L3("Etkileşim süresince cismin momentumundaki değişimin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the object's momentum during the interaction, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Körpers während der Wechselwirkung, in kg·m/s?"),
        partial: [{ points: 1, text: L3("Hızların yönlerini işaretle dikkate alarak Δp = m·v<sub>son</sub> − m·v<sub>ilk</sub> yazar.", "Writes Δp = m·v<sub>final</sub> − m·v<sub>initial</sub>, taking the directions into account with signs.", "Schreibt Δp = m·v<sub>End</sub> − m·v<sub>Anfang</sub> und berücksichtigt die Richtungen mit Vorzeichen.") }],
        solution: L3("Çarpma yönünü + alalım: v<sub>ilk</sub> = +{v1} m/s, v<sub>son</sub> = {if:s > 0|−{v2}|+{v2}} m/s. |Δp| = m·|v<sub>son</sub> − v<sub>ilk</sub>| = {m} · {=v1+s*v2:0} = {=m*(v1+s*v2):2} kg·m/s.",
          "Take the direction of impact as +: v<sub>initial</sub> = +{v1} m/s, v<sub>final</sub> = {if:s > 0|−{v2}|+{v2}} m/s. |Δp| = m·|v<sub>final</sub> − v<sub>initial</sub>| = {m} · {=v1+s*v2:0} = {=m*(v1+s*v2):2} kg·m/s.",
          "Die Aufprallrichtung sei +: v<sub>Anfang</sub> = +{v1} m/s, v<sub>End</sub> = {if:s > 0|−{v2}|+{v2}} m/s. |Δp| = m·|v<sub>End</sub> − v<sub>Anfang</sub>| = {m} · {=v1+s*v2:0} = {=m*(v1+s*v2):2} kg·m/s.") },
      { kind: "number", points: 2, unit: "N", answer: "m * (v1 + s * v2) / dt", decimals: 0,
        text: L3("Etkileşim {dt} s sürüyorsa cisme etki eden ortalama net kuvvetin büyüklüğü kaç N'dur?", "If the interaction lasts {dt} s, what is the magnitude of the average net force on the object, in N?", "Wenn die Wechselwirkung {dt} s dauert, wie groß ist der Betrag der mittleren resultierenden Kraft auf den Körper, in N?"),
        solution: L3("F<sub>ort</sub> = |Δp| / Δt = {=m*(v1+s*v2):2} / {dt} = {=m*(v1+s*v2)/dt:0} N.", "F<sub>avg</sub> = |Δp| / Δt = {=m*(v1+s*v2):2} / {dt} = {=m*(v1+s*v2)/dt:0} N.", "F<sub>mittel</sub> = |Δp| / Δt = {=m*(v1+s*v2):2} / {dt} = {=m*(v1+s*v2)/dt:0} N.") },
      { kind: "number", points: 2, unit: "J", answer: "0.5 * m * (v1 * v1 - v2 * v2)", decimals: 1,
        text: L3("Etkileşimde cismin kinetik enerjisi kaç J azalır?", "By how much does the object's kinetic energy decrease in the interaction, in J?", "Um wie viel nimmt die kinetische Energie des Körpers bei der Wechselwirkung ab, in J?"),
        solution: L3("ΔE<sub>k</sub> = ½·m·(v₁² − v₂²) = ½ · {m} · ({=v1*v1:0} − {=v2*v2:0}) = {=0.5*m*(v1*v1-v2*v2):1} J; bu enerji ısıya, sese ve kalıcı biçim değişikliğine gider.",
          "ΔE<sub>k</sub> = ½·m·(v₁² − v₂²) = ½ · {m} · ({=v1*v1:0} − {=v2*v2:0}) = {=0.5*m*(v1*v1-v2*v2):1} J; it goes into heat, sound and permanent deformation.",
          "ΔE<sub>k</sub> = ½·m·(v₁² − v₂²) = ½ · {m} · ({=v1*v1:0} − {=v2*v2:0}) = {=0.5*m*(v1*v1-v2*v2):1} J; sie wird zu Wärme, Schall und bleibender Verformung.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Daha büyük olurdu", "It would be larger", "Er wäre größer"), L3("Daha küçük olurdu", "It would be smaller", "Er wäre kleiner"), L3("Aynı olurdu", "It would be the same", "Er wäre gleich")),
        text: L3("Cisim aynı v₁ hızıyla çarpıp yüzeyde kalsaydı (geri dönmeseydi ya da içinden geçmeseydi), cisme etki eden itmenin büyüklüğü bu durumdakine göre nasıl olurdu?",
          "If the object hit with the same speed v₁ but stayed at the surface (neither bouncing back nor passing through), how would the magnitude of the impulse on it compare with this case?",
          "Wie wäre der Betrag des Kraftstoßes auf den Körper im Vergleich zu diesem Fall, wenn er mit derselben Geschwindigkeit v₁ aufträfe, aber an der Oberfläche bliebe (weder zurückprallt noch hindurchgeht)?"),
        solution: L3("Kalsaydı momentum değişiminin büyüklüğü m·v₁ olurdu. {if:s > 0|Geri sekmede bu büyüklük m·(v₁ + v₂) olup daha büyüktür; yani itme daha küçük olurdu.|Delip geçmede bu büyüklük m·(v₁ − v₂) olup daha küçüktür; yani itme daha büyük olurdu.}",
          "If it stayed, the change in momentum would have magnitude m·v₁. {if:s > 0|When it bounces back the magnitude is m·(v₁ + v₂), which is larger, so the impulse would be smaller.|When it passes through the magnitude is m·(v₁ − v₂), which is smaller, so the impulse would be larger.}",
          "Bliebe er dort, hätte die Impulsänderung den Betrag m·v₁. {if:s > 0|Beim Zurückprallen beträgt sie m·(v₁ + v₂) und ist größer; der Kraftstoß wäre also kleiner.|Beim Durchschlagen beträgt sie m·(v₁ − v₂) und ist kleiner; der Kraftstoß wäre also größer.}") },
    ],
    scenarios: [
      { // k1 tenis topu duvardan sekiyor
        vars: { rot: "0", ans: "2", s: "1", m: "0.06", v1: { values: [20, 25, 30] }, v2: { values: [12, 15, 18] }, dt: { values: [0.004, 0.005, 0.006] } },
        figure: (v, f) => { const s = f.svg(340, 150), xw = 290; return s.add(f.rect(xw, 14, 10, 122, "obj"), f.duvar(xw + 10, 14, 136, 1), f.circle(xw - 9, 75, 8, "obj"),
          f.arrow(xw - 30 - 5 * v.v1, 52, xw - 30, 52, "ln", 8), f.text(xw - 30 - 2.5 * v.v1, 40, "v₁ = " + f.n(v.v1) + " m/s", { halo: true }),
          f.arrow(xw - 30, 104, xw - 30 - 5 * v.v2, 104, "ln", 8), f.text(xw - 30 - 2.5 * v.v2, 124, "v₂ = " + f.n(v.v2) + " m/s", { halo: true }),
          f.text(30, 75, "m = 0,06 kg", { a: "start", halo: true })); },
        text: X((w) => w("Bir tenis antrenmanında 0,06 kg kütleli top, duvara dik doğrultuda {v1} m/s hızla çarpıyor ve aynı doğrultuda {v2} m/s hızla geri sekiyor. Top duvarla {dt} s temas ediyor. Aşağıdaki soruları cevaplayınız.",
          "During tennis practice a 0.06 kg ball hits a wall perpendicularly at {v1} m/s and bounces straight back along the same line at {v2} m/s. The ball is in contact with the wall for {dt} s. Answer the questions below.",
          "Beim Tennistraining trifft ein 0,06 kg schwerer Ball senkrecht mit {v1} m/s auf eine Wand und prallt auf derselben Linie mit {v2} m/s zurück. Der Ball berührt die Wand {dt} s lang. Beantworte die folgenden Fragen.")),
      },
      { // k2 basketbol topu yerden sekiyor (düşey)
        vars: { rot: "1", ans: "1", s: "1", m: "0.6", v1: { values: [5, 6, 7] }, v2: { values: [3.5, 4, 4.5] }, dt: { values: [0.015, 0.02, 0.025] } },
        figure: (v, f) => { const s = f.svg(300, 190), yz = 160; return s.add(f.zemin("parke", 20, 280, yz), f.circle(150, yz - 14, 14, "obj"), f.line(137, yz - 14, 163, yz - 14, "thin"),
          f.arrow(110, yz - 40 - 14 * v.v1, 110, yz - 40, "ln", 8), f.text(102, yz - 40 - 7 * v.v1, "v₁ = " + f.n(v.v1) + " m/s", { a: "end", halo: true }),
          f.arrow(190, yz - 40, 190, yz - 40 - 14 * v.v2, "ln", 8), f.text(198, yz - 40 - 7 * v.v2, "v₂ = " + f.n(v.v2) + " m/s", { a: "start", halo: true }),
          f.text(150, 16, "m = 0,6 kg", { halo: true })); },
        text: X((w) => w("0,6 kg kütleli bir basketbol topu spor salonunun zeminine düşey doğrultuda {v1} m/s hızla çarpıyor ve düşey doğrultuda {v2} m/s hızla geri sekiyor. Top zeminle {dt} s temas ediyor. Aşağıdaki soruları cevaplayınız.",
          "A 0.6 kg basketball hits the floor of a gym vertically at {v1} m/s and bounces back vertically at {v2} m/s. The ball is in contact with the floor for {dt} s. Answer the questions below.",
          "Ein Basketball der Masse 0,6 kg trifft senkrecht mit {v1} m/s auf den Hallenboden und springt senkrecht mit {v2} m/s zurück. Der Ball berührt den Boden {dt} s lang. Beantworte die folgenden Fragen.")),
      },
      { // k3 hokey diski kenar bandından sekiyor
        vars: { rot: "2", ans: "3", s: "1", m: "0.17", v1: { values: [10, 12, 15] }, v2: { values: [6, 7, 8] }, dt: { values: [0.01, 0.02] } },
        figure: (v, f) => { const s = f.svg(340, 150), yz = 112, xw = 296; return s.add(f.zemin("buz", 10, xw, yz), f.rect(xw, yz - 40, 14, 48, "obj", 2), f.nesne("puck", xw - 26, yz - 10, 26, 10),
          f.arrow(xw - 40 - 8 * v.v1, 36, xw - 40, 36, "ln", 8), f.text(xw - 40 - 4 * v.v1, 24, "v₁ = " + f.n(v.v1) + " m/s", { halo: true }),
          f.arrow(xw - 40, 70, xw - 40 - 8 * v.v2, 70, "ln", 8), f.text(xw - 40 - 4 * v.v2, 88, "v₂ = " + f.n(v.v2) + " m/s", { halo: true }),
          f.text(24, 30, "m = 0,17 kg", { a: "start", halo: true })); },
        text: X((w) => w("Buz üzerinde kayan 0,17 kg kütleli bir hokey diski, pistin kenar bandına dik doğrultuda {v1} m/s hızla çarpıyor ve aynı doğrultuda {v2} m/s hızla geri dönüyor. Disk bantla {dt} s temas ediyor. Aşağıdaki soruları cevaplayınız.",
          "A 0.17 kg hockey puck sliding on the ice hits the rink's side board perpendicularly at {v1} m/s and comes back along the same line at {v2} m/s. The puck is in contact with the board for {dt} s. Answer the questions below.",
          "Ein 0,17 kg schwerer Puck gleitet über das Eis, trifft senkrecht mit {v1} m/s auf die Bande und kommt auf derselben Linie mit {v2} m/s zurück. Der Puck berührt die Bande {dt} s lang. Beantworte die folgenden Fragen.")),
      },
      { // k4 futbolda kafa vuruşu
        vars: { rot: "0", ans: "2", s: "1", m: "0.45", v1: { values: [10, 12, 14] }, v2: { values: [6, 8] }, dt: { values: [0.01, 0.015, 0.02] } },
        figure: (v, f) => { const s = f.svg(340, 160), hx = 270; return s.add(f.circle(hx + 12, 46, 16, "obj"), f.line(hx + 12, 62, hx + 12, 120), f.line(hx + 12, 120, hx, 152), f.line(hx + 12, 120, hx + 24, 152),
          f.line(hx + 12, 76, hx - 2, 104), f.line(hx + 12, 76, hx + 28, 102), f.circle(hx - 15, 46, 11, "obj"),
          f.arrow(hx - 40 - 9 * v.v1, 28, hx - 40, 28, "ln", 8), f.text(hx - 40 - 4.5 * v.v1, 16, "v₁ = " + f.n(v.v1) + " m/s", { halo: true }),
          f.arrow(hx - 40, 70, hx - 40 - 9 * v.v2, 70, "ln", 8), f.text(hx - 40 - 4.5 * v.v2, 88, "v₂ = " + f.n(v.v2) + " m/s", { halo: true }),
          f.text(24, 136, "m = 0,45 kg", { a: "start", halo: true })); },
        text: X((w) => w("Bir futbolcu, kendisine yatay doğrultuda {v1} m/s hızla gelen 0,45 kg kütleli topa kafa vuruyor; top aynı doğrultuda geldiği yöne {v2} m/s hızla geri dönüyor. Top ile baş {dt} s temas ediyor. Topun bu kısa süredeki ağırlığının etkisi önemsizdir. Aşağıdaki soruları cevaplayınız.",
          "A footballer heads a 0.45 kg ball that comes towards them horizontally at {v1} m/s; the ball goes back along the same line at {v2} m/s. Ball and head are in contact for {dt} s. The effect of the ball's weight during this short time is negligible. Answer the questions below.",
          "Ein Fußballspieler köpft einen 0,45 kg schweren Ball, der waagerecht mit {v1} m/s auf ihn zukommt; der Ball fliegt auf derselben Linie mit {v2} m/s zurück. Ball und Kopf berühren sich {dt} s lang. Der Einfluss des Ballgewichts in dieser kurzen Zeit ist vernachlässigbar. Beantworte die folgenden Fragen.")),
      },
      { // k5 mermi tahtayı delip geçiyor (aynı yönde çıkar)
        vars: { rot: "1", ans: "3", s: "-1", m: "0.01", v1: { values: [300, 350, 400] }, v2: { values: [150, 200, 250] }, dt: { values: [0.0005, 0.001] } },
        figure: (v, f) => { const s = f.svg(340, 130), xp = 170; return s.add(f.rect(xp - 8, 14, 16, 104, "obj", 1), f.line(xp - 8, 50, xp + 8, 50, "thin"), f.line(xp - 8, 84, xp + 8, 84, "thin"),
          f.rect(20, 62, 16, 6, "obj", 3), f.arrow(40, 65, 40 + 0.28 * v.v1, 65, "ln", 8), f.text(40 + 0.14 * v.v1, 50, "v₁ = " + f.n(v.v1) + " m/s", { halo: true }),
          f.rect(xp + 16, 62, 16, 6, "ghost", 3), f.arrow(xp + 36, 65, xp + 36 + 0.28 * v.v2, 65, "ln", 8), f.text(xp + 36 + 0.14 * v.v2, 50, "v₂ = " + f.n(v.v2) + " m/s", { halo: true }),
          f.text(14, 92, "m = 10 g", { a: "start", halo: true })); },
        text: X((w) => w("Bir balistik deneyinde 10 g kütleli bir mermi, tahta bir levhaya dik doğrultuda {v1} m/s hızla giriyor ve levhayı delerek aynı doğrultuda {v2} m/s hızla çıkıyor. Merminin levhanın içinde geçirdiği süre {dt} s'dir. Aşağıdaki soruları cevaplayınız.",
          "In a ballistics test a 10 g bullet enters a wooden board perpendicularly at {v1} m/s, goes through it and leaves along the same line at {v2} m/s. The bullet spends {dt} s inside the board. Answer the questions below.",
          "Bei einem Ballistikversuch dringt ein 10 g schweres Geschoss senkrecht mit {v1} m/s in ein Holzbrett ein, durchschlägt es und tritt auf derselben Linie mit {v2} m/s aus. Das Geschoss ist {dt} s im Brett. Beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
