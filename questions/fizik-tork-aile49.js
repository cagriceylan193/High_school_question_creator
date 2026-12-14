// FİZİK · tork (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "asili-mobil" (11 | tork | orta): tavandan asılı, iple bağlı çubuklardan oluşan dengede sistemler ----------
  // Ortak model: her çubuk asıldığı ipin bağlandığı noktaya göre dengededir: Σ(ağırlık · kol) sol = sağ; alttaki düzenek üst çubuğa toplam ağırlığıyla etkir.
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    // çubuk: xL–xR arası, ip noktası xp, yükseklik y; ip yukarıda yUst'e kadar; kol yazıları (boşsa ölçü yok)
    const cubuk = (f, xL, xR, xp, y, yUst, dl, dr, kalin) => f.line(xL, y, xR, y, kalin ? "ln thick" : "ln") + f.line(xp, yUst, xp, y) + f.dot(xp, y, 2.5) +
      (dl ? f.dimH(xL, xp, y - 12, dl) : "") + (dr ? f.dimH(xp, xR, y - 12, dr) : "");
    const yuk = (f, x, y, lab, w = 44) => f.line(x, y, x, y + 14) + f.rect(x - w / 2, y + 14, w, 22, "obj", 2) + f.text(x, y + 30, lab, {});
    QB.add({
      id: "fiz11-tork-asili-mobil-orta", subject: "fizik", topic: "tork", grade: 11, level: 2,
      aile: "asili-mobil", celdiriciIsaret: true,
      unit: "g",
      scenarios: [
        { // k1 iki katlı bebek dönencesi: üst çubuktan alt düzeneğin toplamı, alt çubuktan bilinmeyen kütle
          vars: { a1: { values: [10, 12, 15] }, b1: { values: [10, 15, 20] }, a2: { values: [6, 8, 10, 12] }, b2: { values: [4, 6, 8, 9] }, mB: { values: [30, 40, 60] },
            mC: "mB * a2 / b2", mA: "(mB + mC) * b1 / a1" },
          where: ["abs(a2 - b2) > 0", "abs(a1 - b1) > 0", Ed("mC", 0), Ed("mA", 0), "mC <= 120", "mA <= 200"],
          answer: "mC", decimals: 0, unit: "g",
          distractors: ["mA * a1 / b1", "mB * b2 / a2", "mA * a1 / b1 / 2", "mA * a2 / b2"],
          figure: (v, f) => {
            const s = f.svg(340, 200), y1 = 50, y2 = 128, xL = 30, W1 = 200, xR = xL + W1, xp = xL + W1 * v.a1 / (v.a1 + v.b1), W2 = 130, xL2 = xR - W2 * v.a2 / (v.a2 + v.b2);
            s.add(f.tavan(xp - 30, xp + 30, 10), cubuk(f, xL, xR, xp, y1, 10, f.n(v.a1) + " cm", f.n(v.b1) + " cm"), yuk(f, xL, y1, f.n(v.mA) + " g"),
              cubuk(f, xL2, xL2 + W2, xR, y2, y1, f.n(v.a2) + " cm", f.n(v.b2) + " cm"), yuk(f, xL2, y2, f.n(v.mB) + " g"), yuk(f, xL2 + W2, y2, "?"));
            return s;
          },
          text: X((w) => w("Bir bebek beşiğinin üstündeki dönence iki katlıdır ve dengededir. Tavana asılı üst çubuğun ipi, çubuğun sol ucundan {a1} cm, sağ ucundan {b1} cm uzaktadır; sol uçta {mA} g kütleli bir oyuncak asılıdır. Üst çubuğun sağ ucuna bağlı iple alt çubuk asılmıştır; bu ip alt çubuğun sol ucundan {a2} cm, sağ ucundan {b2} cm uzaktadır. Alt çubuğun sol ucunda {mB} g kütleli bir oyuncak bulunduğuna göre sağ ucundaki oyuncağın kütlesi kaç g'dır? (Çubukların ve iplerin kütlesi önemsiz.)",
            "A mobile above a baby's cot has two levels and is in balance. The string holding the upper rod from the ceiling is {a1} cm from the rod's left end and {b1} cm from its right end; a toy of mass {mA} g hangs from the left end. The lower rod hangs on a string tied to the right end of the upper rod; this string is {a2} cm from the lower rod's left end and {b2} cm from its right end. A toy of mass {mB} g hangs from the left end of the lower rod. What is the mass of the toy at its right end, in g? (Rods and strings have negligible mass.)",
            "Ein Mobile über einem Babybett hat zwei Ebenen und ist im Gleichgewicht. Die Schnur, an der der obere Stab von der Decke hängt, ist {a1} cm vom linken und {b1} cm vom rechten Stabende entfernt; am linken Ende hängt ein Spielzeug der Masse {mA} g. Am rechten Ende des oberen Stabs hängt an einer Schnur der untere Stab; diese Schnur ist {a2} cm vom linken und {b2} cm vom rechten Ende des unteren Stabs entfernt. Am linken Ende des unteren Stabs hängt ein Spielzeug der Masse {mB} g. Welche Masse hat das Spielzeug am rechten Ende, in g? (Stäbe und Schnüre masselos.)")),
          steps: X((w) => [
            w("Üst çubuk: {mA}·{a1} = (m<sub>B</sub> + m<sub>C</sub>)·{b1} → alt düzeneğin toplam kütlesi {=mA*a1/b1} g.", "Upper rod: {mA}·{a1} = (m<sub>B</sub> + m<sub>C</sub>)·{b1} → total mass of the lower assembly {=mA*a1/b1} g.", "Oberer Stab: {mA}·{a1} = (m<sub>B</sub> + m<sub>C</sub>)·{b1} → Gesamtmasse der unteren Anordnung {=mA*a1/b1} g."),
            w("Alt çubuk: {mB}·{a2} = m<sub>C</sub>·{b2} → m<sub>C</sub> = {=mC} g (sağlama: {mB} + {=mC} = {=mB+mC} g).", "Lower rod: {mB}·{a2} = m<sub>C</sub>·{b2} → m<sub>C</sub> = {=mC} g (check: {mB} + {=mC} = {=mB+mC} g).", "Unterer Stab: {mB}·{a2} = m<sub>C</sub>·{b2} → m<sub>C</sub> = {=mC} g (Probe: {mB} + {=mC} = {=mB+mC} g).")]),
        },
        { // k2 kütleli türdeş çıta, iki ucunda süs; ipin bağlanacağı nokta
          vars: { L: { values: [60, 80, 100, 120] }, M: { values: [100, 200] }, m1: { values: [100, 200, 300] }, m2: { values: [100, 150, 250] } },
          where: ["abs(m1 - m2) > 0", Ed("(m2 * L + M * L / 2) / (m1 + m2 + M)", 1)],
          answer: "(m2 * L + M * L / 2) / (m1 + m2 + M)", decimals: 1, unit: "cm",
          distractors: ["m2 * L / (m1 + m2)", "L / 2", "(m1 * L + M * L / 2) / (m1 + m2 + M)", "m2 * L / (m1 + m2 + M)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), y = 70, xL = 50, xR = 290, xp = xL + 240 * ((v.m2 + v.M / 2) / (v.m1 + v.m2 + v.M));
            s.add(f.tavan(xp - 30, xp + 30, 14), f.line(xp, 14, xp, y), f.rect(xL, y - 3, xR - xL, 6, "obj", 1), f.dimH(xL, xp, y - 16, "x = ?"), f.dimH(xL, xR, y + 66, f.n(v.L) + " cm", true),
              yuk(f, xL, y + 3, f.n(v.m1) + " g", 50), yuk(f, xR, y + 3, f.n(v.m2) + " g", 50), et(f, 170, y + 24, FC(f, "çıta ", "lath ", "Leiste ") + f.n(v.M) + " g"));
            return s;
          },
          text: X((w) => w("Bir sanat atölyesinde {L} cm uzunluğunda, {M} g kütleli türdeş bir tahta çıtanın sol ucuna {m1} g, sağ ucuna {m2} g kütleli süsler asılıyor. Çıta tavandan tek bir iple asılıp yatay dengede tutulmak isteniyor. İp, çıtanın sol ucundan kaç cm uzağa bağlanmalıdır?",
            "In an art workshop, ornaments of mass {m1} g and {m2} g are hung from the left and right ends of a uniform wooden lath that is {L} cm long and has a mass of {M} g. The lath is to hang horizontally in balance from the ceiling on a single string. How many centimetres from the left end of the lath must the string be tied?",
            "In einer Kunstwerkstatt werden an das linke und das rechte Ende einer homogenen Holzleiste von {L} cm Länge und {M} g Masse Anhänger von {m1} g und {m2} g gehängt. Die Leiste soll an einer einzigen Schnur waagerecht im Gleichgewicht von der Decke hängen. In welchem Abstand vom linken Ende, in cm, muss die Schnur befestigt werden?")),
          steps: X((w) => [
            w("Çıtanın ağırlığı orta noktasından ({=L/2} cm) etki eder. İpin bulunduğu x noktasına göre tork dengesi: {m1}·x = {M}·({=L/2} − x) + {m2}·({L} − x).", "The lath's weight acts at its midpoint ({=L/2} cm). Torque balance about the string at x: {m1}·x = {M}·({=L/2} − x) + {m2}·({L} − x).", "Das Gewicht der Leiste greift in ihrer Mitte ({=L/2} cm) an. Drehmomentgleichgewicht um die Schnur bei x: {m1}·x = {M}·({=L/2} − x) + {m2}·({L} − x)."),
            w("x = ({m2}·{L} + {M}·{=L/2})/({m1} + {m2} + {M}) = {=m2*L+M*L/2}/{=m1+m2+M} = {=(m2*L+M*L/2)/(m1+m2+M):1} cm.", "x = ({m2}·{L} + {M}·{=L/2})/({m1} + {m2} + {M}) = {=m2*L+M*L/2}/{=m1+m2+M} = {=(m2*L+M*L/2)/(m1+m2+M):1} cm.", "x = ({m2}·{L} + {M}·{=L/2})/({m1} + {m2} + {M}) = {=m2*L+M*L/2}/{=m1+m2+M} = {=(m2*L+M*L/2)/(m1+m2+M):1} cm.")]),
        },
        { // k3 müze tavanındaki iki katlı kuş modeli: üst çubukta ipin yeri (alt katın toplamı)
          vars: { L1: { values: [30, 40, 50, 60] }, mA: { values: [50, 60, 80, 100] }, mB: { values: [20, 30, 40] }, mC: { values: [20, 30, 40] } },
          where: [Ed("(mB + mC) * L1 / (mA + mB + mC)", 1)],
          answer: "(mB + mC) * L1 / (mA + mB + mC)", decimals: 1, unit: "cm",
          distractors: ["mA * L1 / (mA + mB + mC)", "L1 / 2", "mC * L1 / (mA + mC)", "(mB + mC) * L1 / mA"],
          figure: (v, f) => {
            const s = f.svg(340, 200), y1 = 50, y2 = 128, xL = 30, W1 = 210, xR = xL + W1, xp = xL + W1 * (v.mB + v.mC) / (v.mA + v.mB + v.mC), W2 = 110, xL2 = xR - W2 * v.mC / (v.mB + v.mC);
            s.add(f.tavan(xp - 30, xp + 30, 10), cubuk(f, xL, xR, xp, y1, 10, "x = ?", ""), f.dimH(xL, xR, y1 + 50, f.n(v.L1) + " cm", true), yuk(f, xL, y1, f.n(v.mA) + " g"),
              cubuk(f, xL2, xL2 + W2, xR, y2, y1, "", ""), yuk(f, xL2, y2, f.n(v.mB) + " g"), yuk(f, xL2 + W2, y2, f.n(v.mC) + " g"));
            return s;
          },
          text: X((w) => w("Bir müzenin tavanına asılan iki katlı bir kuş modeli dengededir. Üst çubuk {L1} cm uzunluğundadır; sol ucunda {mA} g kütleli bir kuş figürü asılıdır. Üst çubuğun sağ ucuna bağlı iple, uçlarında {mB} g ve {mC} g kütleli iki küçük kuş figürü taşıyan alt çubuk asılmıştır ve alt çubuk da yatay dengededir. Üst çubuğu tavana bağlayan ip, üst çubuğun sol ucundan kaç cm uzaktadır? (Çubukların ve iplerin kütlesi önemsiz.)",
            "A two-level bird model hanging from a museum ceiling is in balance. The upper rod is {L1} cm long; a bird figure of mass {mA} g hangs from its left end. From the right end of the upper rod a string holds the lower rod, which carries two small bird figures of {mB} g and {mC} g at its ends and is also horizontal and balanced. How many centimetres from the left end of the upper rod is the string that ties it to the ceiling? (Rods and strings have negligible mass.)",
            "Ein zweistöckiges Vogelmodell hängt im Gleichgewicht von der Decke eines Museums. Der obere Stab ist {L1} cm lang; an seinem linken Ende hängt eine Vogelfigur der Masse {mA} g. Am rechten Ende des oberen Stabs hängt an einer Schnur der untere Stab, der an seinen Enden zwei kleine Vogelfiguren von {mB} g und {mC} g trägt und ebenfalls waagerecht im Gleichgewicht ist. Wie weit, in cm, ist die Schnur, die den oberen Stab mit der Decke verbindet, vom linken Ende des oberen Stabs entfernt? (Stäbe und Schnüre masselos.)")),
          steps: X((w) => [
            w("Alt düzenek, üst çubuğun sağ ucuna toplam kütlesiyle etkir: {mB} + {mC} = {=mB+mC} g (alt kolların uzunluğu gerekmez).", "The lower assembly acts on the right end of the upper rod with its total mass: {mB} + {mC} = {=mB+mC} g (the lower arm lengths are not needed).", "Die untere Anordnung wirkt mit ihrer Gesamtmasse auf das rechte Ende des oberen Stabs: {mB} + {mC} = {=mB+mC} g (die unteren Armlängen werden nicht gebraucht)."),
            w("{mA}·x = {=mB+mC}·({L1} − x) → x = {=mB+mC}·{L1}/{=mA+mB+mC} = {=(mB+mC)*L1/(mA+mB+mC):1} cm.", "{mA}·x = {=mB+mC}·({L1} − x) → x = {=mB+mC}·{L1}/{=mA+mB+mC} = {=(mB+mC)*L1/(mA+mB+mC):1} cm.", "{mA}·x = {=mB+mC}·({L1} − x) → x = {=mB+mC}·{L1}/{=mA+mB+mC} = {=(mB+mC)*L1/(mA+mB+mC):1} cm.")]),
        },
        { // k4 elbise askısı çubuğu: sağ uca ek yük takılınca ipin kaydırılması gereken uzaklık
          vars: { L: { values: [40, 50, 60, 80] }, m1: { values: [60, 80, 100] }, m2: { values: [40, 60] }, dm: { values: [20, 40] } },
          where: [Ed("(m2 + dm) * L / (m1 + m2 + dm) - m2 * L / (m1 + m2)", 1)],
          answer: "(m2 + dm) * L / (m1 + m2 + dm) - m2 * L / (m1 + m2)", decimals: 1, unit: "cm",
          distractors: ["dm * L / (m1 + m2 + dm)", "dm * L / (m1 + m2)", "(m2 + dm) * L / (m1 + m2 + dm)", "dm * L / (m1 + m2 + dm) / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 170), y = 60, xL = 50, xR = 290, xp = xL + 240 * v.m2 / (v.m1 + v.m2);
            s.add(f.tavan(xp - 30, xp + 30, 14), cubuk(f, xL, xR, xp, y, 14, "", "", true), f.dimH(xL, xR, y + 74, f.n(v.L) + " cm", true), yuk(f, xL, y, f.n(v.m1) + " g", 50), yuk(f, xR, y, f.n(v.m2) + " g", 50),
              f.line(xR, y + 36, xR, y + 44), f.rect(xR - 25, y + 44, 50, 18, "ghost", 2), et(f, xR, y + 57, "+" + f.n(v.dm) + " g"), f.arrow(xp + 6, y - 20, xp + 40, y - 20), et(f, xp + 46, y - 16, "?", "start"));
            return s;
          },
          text: X((w) => w("Bir mağaza vitrininde {L} cm uzunluğundaki hafif bir askı çubuğunun sol ucunda {m1} g, sağ ucunda {m2} g kütleli birer aksesuar asılıdır; çubuk tavandan bir iple asılı ve yatay dengededir. Sağ uçtaki aksesuarın altına {dm} g kütleli bir etiket takılıyor. Çubuğun yeniden yatay dengede kalması için ipin çubuğa bağlandığı nokta sağ uca doğru kaç cm kaydırılmalıdır?",
            "In a shop window, a light hanger rod {L} cm long carries accessories of {m1} g at its left end and {m2} g at its right end; it hangs from the ceiling on a string and is horizontal and balanced. A tag of mass {dm} g is attached below the accessory at the right end. How many centimetres towards the right end must the point where the string is tied be moved for the rod to be horizontal and balanced again?",
            "In einem Schaufenster trägt ein leichter Bügelstab von {L} cm Länge am linken Ende ein Accessoire von {m1} g und am rechten Ende eines von {m2} g; er hängt an einer Schnur von der Decke und ist waagerecht im Gleichgewicht. Unter das Accessoire am rechten Ende wird ein Etikett der Masse {dm} g gehängt. Um wie viele Zentimeter muss der Befestigungspunkt der Schnur zum rechten Ende hin verschoben werden, damit der Stab wieder waagerecht im Gleichgewicht ist?")),
          steps: X((w) => [
            w("İlk durumda ip sol uçtan x₀ = {m2}·{L}/{=m1+m2} = {=m2*L/(m1+m2):2} cm uzaktadır.", "Initially the string is x₀ = {m2}·{L}/{=m1+m2} = {=m2*L/(m1+m2):2} cm from the left end.", "Anfangs ist die Schnur x₀ = {m2}·{L}/{=m1+m2} = {=m2*L/(m1+m2):2} cm vom linken Ende entfernt."),
            w("Etiketten sonra x₁ = {=m2+dm}·{L}/{=m1+m2+dm} = {=(m2+dm)*L/(m1+m2+dm):2} cm; ip sağa doğru {=(m2+dm)*L/(m1+m2+dm)-m2*L/(m1+m2):1} cm kaydırılmalıdır.", "With the tag x₁ = {=m2+dm}·{L}/{=m1+m2+dm} = {=(m2+dm)*L/(m1+m2+dm):2} cm; the string must move {=(m2+dm)*L/(m1+m2+dm)-m2*L/(m1+m2):1} cm to the right.", "Mit Etikett x₁ = {=m2+dm}·{L}/{=m1+m2+dm} = {=(m2+dm)*L/(m1+m2+dm):2} cm; die Schnur muss um {=(m2+dm)*L/(m1+m2+dm)-m2*L/(m1+m2):1} cm nach rechts verschoben werden.")]),
        },
        { // k5 üç katlı rüzgâr çanı: en alttaki kütleden kat kat yukarı çıkarak toplam kütle
          vars: { q: { values: [10, 20] }, a3: { values: [4, 6] }, b3: { values: [8, 12] }, a2: { values: [10, 15] }, b2: { values: [5, 6] }, a1: { values: [20, 25] }, b1: { values: [10, 15] },
            p: "q * b3 / a3", r: "(p + q) * b2 / a2", u1: "(r + p + q) * b1 / a1" },
          where: [Ed("p", 1), Ed("r", 1), Ed("u1 + r + p + q", 1)],
          answer: "u1 + r + p + q", decimals: 1, unit: "g",
          distractors: ["r + p + q", "2 * (r + p + q)", "(r + p + q) * (1 + a1 / b1)", "4 * q"],
          figure: (v, f) => {
            const s = f.svg(340, 240), y1 = 54, y2 = 116, y3 = 178, xL1 = 20, W1 = 150, xR1 = xL1 + W1, xp1 = xL1 + W1 * v.a1 / (v.a1 + v.b1);
            const W2 = 120, xL2 = xR1 - W2 * v.a2 / (v.a2 + v.b2), xR2 = xL2 + W2, W3 = 80, xL3 = xR2 - W3 * v.a3 / (v.a3 + v.b3);
            s.add(f.tavan(xp1 - 25, xp1 + 25, 14), cubuk(f, xL1, xR1, xp1, y1, 14, f.n(v.a1), f.n(v.b1)), yuk(f, xL1, y1, "", 26),
              cubuk(f, xL2, xR2, xR1, y2, y1, f.n(v.a2), f.n(v.b2)), yuk(f, xL2, y2, "", 26), cubuk(f, xL3, xL3 + W3, xR2, y3, y2, f.n(v.a3), f.n(v.b3)), yuk(f, xL3, y3, "", 26), yuk(f, xL3 + W3, y3, f.n(v.q) + " g", 44),
              et(f, 330, 20, FC(f, "kollar cm", "arms in cm", "Arme in cm"), "end"));
            return s;
          },
          text: X((w) => w("Bir bahçe kapısına asılan üç katlı rüzgâr çanı dengededir. Her katta, ipiyle bir üst çubuğun sağ ucuna asılı hafif bir çubuk vardır; her çubuğun sol ucunda bir çan, en alttaki çubuğun sağ ucunda ise {q} g kütleli bir çan bulunur. İplerin çubuklara bağlandığı noktaların sol ve sağ uçlara uzaklıkları üstten alta sırasıyla {a1} cm–{b1} cm, {a2} cm–{b2} cm ve {a3} cm–{b3} cm'dir. Rüzgâr çanının toplam kütlesi kaç g'dır? (Çubukların ve iplerin kütlesi önemsiz.)",
            "A three-level wind chime hanging at a garden gate is in balance. On each level a light rod hangs by its string from the right end of the rod above; each rod carries a bell at its left end, and the lowest rod also carries a {q} g bell at its right end. From top to bottom, the distances of each string's attachment point from the left and right ends are {a1} cm–{b1} cm, {a2} cm–{b2} cm and {a3} cm–{b3} cm. What is the total mass of the wind chime, in g? (Rods and strings have negligible mass.)",
            "Ein dreistöckiges Windspiel an einem Gartentor ist im Gleichgewicht. Auf jeder Ebene hängt ein leichter Stab mit seiner Schnur am rechten Ende des darüberliegenden Stabs; jeder Stab trägt am linken Ende eine Glocke, der unterste Stab zusätzlich am rechten Ende eine Glocke von {q} g. Von oben nach unten haben die Befestigungspunkte der Schnüre vom linken und rechten Stabende die Abstände {a1} cm–{b1} cm, {a2} cm–{b2} cm und {a3} cm–{b3} cm. Wie groß ist die Gesamtmasse des Windspiels, in g? (Stäbe und Schnüre masselos.)")),
          steps: X((w) => [
            w("En alt çubuk: m₃·{a3} = {q}·{b3} → m₃ = {=p:1} g; alt düzenek {=p+q:1} g. Orta çubuk: m₂·{a2} = {=p+q:1}·{b2} → m₂ = {=r:1} g.", "Lowest rod: m₃·{a3} = {q}·{b3} → m₃ = {=p:1} g; lower assembly {=p+q:1} g. Middle rod: m₂·{a2} = {=p+q:1}·{b2} → m₂ = {=r:1} g.", "Unterster Stab: m₃·{a3} = {q}·{b3} → m₃ = {=p:1} g; untere Anordnung {=p+q:1} g. Mittlerer Stab: m₂·{a2} = {=p+q:1}·{b2} → m₂ = {=r:1} g."),
            w("Üst çubuk: m₁·{a1} = {=r+p+q:1}·{b1} → m₁ = {=u1:1} g. Toplam {=u1:1} + {=r+p+q:1} = {=u1+r+p+q:1} g.", "Top rod: m₁·{a1} = {=r+p+q:1}·{b1} → m₁ = {=u1:1} g. Total {=u1:1} + {=r+p+q:1} = {=u1+r+p+q:1} g.", "Oberer Stab: m₁·{a1} = {=r+p+q:1}·{b1} → m₁ = {=u1:1} g. Gesamt {=u1:1} + {=r+p+q:1} = {=u1+r+p+q:1} g.")]),
        },
      ],
    });
  }
})();
