// FİZİK · Açık uçlu (k1011, 12. sınıf vektör → Maarif FİZ.12.1.2 denge): kesişen kuvvetlerin dengesi.
// İki iple asılı cisim, kuvvet masası, eğik düzlemde iple tutulan cisim, yatay kuvvetle saptırılan sarkaç,
// hafif çubuk-ip askısı, kapalı kuvvet üçgeni, dinamometre ölçümlerinin denetimi, iki makaralı ip, üç ipli halka.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-vektor12.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  const RAD = Math.PI / 180;

  // =====================================================================================
  // 1) İki iple asılı cisim, ipler birbirine dik (37° ve 53°) — aile k1011-v12-iki-ip-dik
  //    37° yapan ipte T = W·sin37 = 0,6W, 53° yapan ipte T = W·sin53 = 0,8W
  // =====================================================================================
  const ikiIpFig = (f, v, o) => {
    const s = f.svg(340, 210), kx = 170, ky = 100, yt = 20, aL = o.ters ? 53 : 37, aR = o.ters ? 37 : 53;
    const xl = kx - (ky - yt) / Math.tan(aL * RAD), xr = kx + (ky - yt) / Math.tan(aR * RAD);
    s.add(f.line(30, yt, 310, yt, "ln thick"));
    for (let x = 36; x <= 306; x += 12) s.add(f.line(x, yt, x - 6, yt - 7, "thin"));
    s.add(f.line(xl, yt, kx, ky, "ln"), f.line(xr, yt, kx, ky, "ln"), f.dot(kx, ky, 3), f.line(kx, ky, kx, 140, "ln"));
    s.add(f.text(xl + 30, yt + 10, aL + "°", { size: 11, cls: "mut", halo: true }), f.text(xr - 30, yt + 10, aR + "°", { size: 11, cls: "mut", halo: true }));
    s.add(f.rect(kx - 32, 140, 64, 40, "obj", 4), f.text(kx, 160, o.ad, { size: 11, halo: true }));
    s.add(f.text(kx, 196, `m = ${f.n(v.m)} kg`, { size: 11, halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-iki-ip-dik", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k1011-v12-iki-ip-dik", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "10 * m", decimals: 0,
        text: L3("Cismin ağırlığı kaç N'dur? (g = 10 N/kg)", "What is the weight of the object, in N? (g = 10 N/kg)", "Wie groß ist die Gewichtskraft des Körpers in N? (g = 10 N/kg)"),
        solution: L3("G = m·g = {m}·10 = {=10*m:0} N.", "G = m·g = {m}·10 = {=10*m:0} N.", "G = m·g = {m}·10 = {=10*m:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "0.6 * 10 * m", decimals: 0,
        text: L3("Yatayla 37° açı yapan ipteki gerilme kuvveti kaç N'dur? (sin37° = 0,6; cos37° = 0,8)", "What is the tension in the rope that makes 37° with the horizontal, in N? (sin37° = 0.6; cos37° = 0.8)", "Wie groß ist die Seilkraft im Seil, das mit der Waagerechten 37° einschließt, in N? (sin37° = 0,6; cos37° = 0,8)"),
        partial: [{ points: 1, text: L3("Yatay ve düşey denge denklemlerini doğru yazar.", "Writes the horizontal and vertical equilibrium equations correctly.", "Stellt die waagerechte und senkrechte Gleichgewichtsbedingung richtig auf.") }],
        solution: L3("İpler birbirine diktir. Yatay: T₃₇·0,8 = T₅₃·0,6; düşey: T₃₇·0,6 + T₅₃·0,8 = {=10*m:0}. Çözüm: T₃₇ = 0,6·{=10*m:0} = {=6*m:0} N.", "The ropes are perpendicular. Horizontal: T₃₇·0.8 = T₅₃·0.6; vertical: T₃₇·0.6 + T₅₃·0.8 = {=10*m:0}. Solving: T₃₇ = 0.6·{=10*m:0} = {=6*m:0} N.", "Die Seile stehen senkrecht aufeinander. Waagerecht: T₃₇·0,8 = T₅₃·0,6; senkrecht: T₃₇·0,6 + T₅₃·0,8 = {=10*m:0}. Lösung: T₃₇ = 0,6·{=10*m:0} = {=6*m:0} N.") },
      { kind: "number", points: 2, unit: "N", answer: "0.8 * 10 * m", decimals: 0,
        text: L3("Yatayla 53° açı yapan ipteki gerilme kuvveti kaç N'dur?", "What is the tension in the rope that makes 53° with the horizontal, in N?", "Wie groß ist die Seilkraft im Seil, das mit der Waagerechten 53° einschließt, in N?"),
        solution: L3("T₅₃ = T₃₇·0,8/0,6 = {=6*m:0}·4/3 = {=8*m:0} N. Denetim: {=6*m:0}·0,6 + {=8*m:0}·0,8 = {=10*m:0} N.", "T₅₃ = T₃₇·0.8/0.6 = {=6*m:0}·4/3 = {=8*m:0} N. Check: {=6*m:0}·0.6 + {=8*m:0}·0.8 = {=10*m:0} N.", "T₅₃ = T₃₇·0,8/0,6 = {=6*m:0}·4/3 = {=8*m:0} N. Probe: {=6*m:0}·0,6 + {=8*m:0}·0,8 = {=10*m:0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Yatayla 53° yapan ip", "The rope at 53° to the horizontal", "Das Seil unter 53° zur Waagerechten"), L3("Yatayla 37° yapan ip", "The rope at 37° to the horizontal", "Das Seil unter 37° zur Waagerechten"), L3("İkisi aynı anda kopar.", "Both break at the same time.", "Beide reißen gleichzeitig.")),
        text: L3("İki ip aynı cinstense cismin kütlesi artırıldığında hangi ipin önce kopması beklenir?", "If both ropes are of the same kind, which rope is expected to break first when the mass is increased?", "Wenn beide Seile gleich sind: Welches reißt zuerst, wenn die Masse erhöht wird?"),
        solution: L3("53° yapan ipteki gerilme ({=8*m:0} N) daha büyük olduğu için o ip önce kopar.", "The tension in the 53° rope ({=8*m:0} N) is larger, so that rope breaks first.", "Die Seilkraft im 53°-Seil ({=8*m:0} N) ist größer, also reißt es zuerst.") },
      { kind: "text",
        text: L3("Cismin dengede olduğunu gösteren kanıtı kuvvetlerin bileşenleriyle açıklayınız. Düşey ipe daha yakın olan ipin neden daha çok gerildiğini yazınız.", "Explain the evidence that the object is in equilibrium using force components. Explain why the rope closer to vertical is under more tension.", "Begründe mit den Kraftkomponenten, dass der Körper im Gleichgewicht ist. Erkläre, warum das steilere Seil stärker gespannt ist."),
        model: L3("Düğüme etki eden üç kuvvetin yatay bileşenleri toplamı sıfırdır ({=6*m:0}·0,8 = {=8*m:0}·0,6 = {=4.8*m:1} N), düşey bileşenleri toplamı da sıfırdır ({=3.6*m:1} + {=6.4*m:1} = {=10*m:0} N); kesişen kuvvetlerin bileşkesi sıfır olduğu için düğüm ve cisim dengededir. Dik ip ağırlığın daha büyük kısmını düşey bileşeniyle taşır; yatay bileşenler eşit olmak zorunda olduğundan dik ipteki toplam gerilme daha büyük olur.", "The horizontal components of the three forces on the knot cancel ({=6*m:0}·0.8 = {=8*m:0}·0.6 = {=4.8*m:1} N) and so do the vertical ones ({=3.6*m:1} + {=6.4*m:1} = {=10*m:0} N); the resultant of the concurrent forces is zero, so the knot and object are in equilibrium. The steeper rope carries more of the weight with its vertical component, and since the horizontal components must be equal, its tension is larger.", "Die waagerechten Komponenten der drei Kräfte am Knoten heben sich auf ({=6*m:0}·0,8 = {=8*m:0}·0,6 = {=4.8*m:1} N), ebenso die senkrechten ({=3.6*m:1} + {=6.4*m:1} = {=10*m:0} N); die Resultierende ist null, also herrscht Gleichgewicht. Das steilere Seil trägt mit seiner senkrechten Komponente mehr Gewicht; da die waagerechten Komponenten gleich sein müssen, ist seine Seilkraft größer."),
        rubric: [
          { points: 1, text: L3("Yatay bileşenlerin birbirini dengelediğini sayıyla gösterir.", "Shows numerically that the horizontal components balance.", "Zeigt rechnerisch, dass sich die waagerechten Komponenten aufheben.") },
          { points: 1, text: L3("Düşey bileşenlerin toplamının ağırlığa eşit olduğunu gösterir.", "Shows that the vertical components add up to the weight.", "Zeigt, dass die senkrechten Komponenten zusammen die Gewichtskraft ergeben.") },
          { points: 1, text: L3("Dik ipin daha çok gerilmesini bileşenlerle gerekçelendirir.", "Justifies with components why the steeper rope is more tense.", "Begründet mit Komponenten, warum das steilere Seil stärker gespannt ist.") },
        ] },
    ],
    scenarios: [
      { // k1 tabela
        vars: { rot: "0", ans: "1", m: { values: [5, 10, 15] } },
        figure: (v, f) => ikiIpFig(f, v, { ters: false, ad: FC(f, "tabela", "sign", "Schild") }),
        text: T("Bir dükkânın tabelası tavandaki iki noktaya bağlı iki iple asılıdır. İplerden biri yatayla 37°, diğeri 53° açı yapar; ipler birbirine diktir ve tabela dengededir (şekil). İplerin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "A shop sign hangs from two ropes tied to two points on the ceiling. One rope makes 37° and the other 53° with the horizontal; the ropes are perpendicular and the sign is at rest (figure). The ropes are massless. Answer the questions below.", "Ein Ladenschild hängt an zwei Seilen, die an zwei Punkten der Decke befestigt sind. Ein Seil schließt mit der Waagerechten 37°, das andere 53° ein; die Seile stehen senkrecht aufeinander, das Schild ruht (Abbildung). Die Seile sind masselos. Beantworte die folgenden Fragen."),
      },
      { // k2 saksı
        vars: { rot: "1", ans: "3", m: { values: [5, 10] } },
        figure: (v, f) => ikiIpFig(f, v, { ters: true, ad: FC(f, "saksı", "pot", "Topf") }),
        text: T("Bir balkondaki çiçek saksısı, tavana bağlı iki iple asılmıştır. İplerden biri yatayla 53°, diğeri 37° açı yapar ve ipler birbirine diktir; saksı hareketsizdir (şekil). İplerin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "A flower pot on a balcony hangs from two ropes tied to the ceiling. One rope makes 53° and the other 37° with the horizontal and the ropes are perpendicular; the pot is at rest (figure). The ropes are massless. Answer the questions below.", "Ein Blumentopf auf einem Balkon hängt an zwei Seilen an der Decke. Ein Seil schließt mit der Waagerechten 53°, das andere 37° ein, die Seile stehen senkrecht aufeinander; der Topf ruht (Abbildung). Die Seile sind masselos. Beantworte die folgenden Fragen."),
      },
      { // k3 torba
        vars: { rot: "2", ans: "2", m: { values: [20, 25, 30] } },
        figure: (v, f) => ikiIpFig(f, v, { ters: false, ad: FC(f, "torba", "bag", "Sack") }),
        text: T("Spor salonunda bir boks torbası, tavandaki iki kancaya bağlı iki zincirle asılıdır. Zincirlerden biri yatayla 37°, diğeri 53° açı yapar; zincirler birbirine diktir ve torba dengededir (şekil). Zincirlerin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "In a gym a punching bag hangs from two chains fixed to two hooks in the ceiling. One chain makes 37° and the other 53° with the horizontal; the chains are perpendicular and the bag is at rest (figure). The chains are massless. Answer the questions below.", "In einer Sporthalle hängt ein Boxsack an zwei Ketten an zwei Deckenhaken. Eine Kette schließt mit der Waagerechten 37°, die andere 53° ein; die Ketten stehen senkrecht aufeinander, der Sack ruht (Abbildung). Die Ketten sind masselos. Beantworte die folgenden Fragen."),
      },
      { // k4 kuş evi
        vars: { rot: "0", ans: "1", m: { values: [2, 3, 4] } },
        figure: (v, f) => ikiIpFig(f, v, { ters: true, ad: FC(f, "kuş evi", "birdhouse", "Vogelhaus") }),
        text: T("Bahçedeki bir kuş evi, pergolaya bağlı iki iple asılıdır. İplerden biri yatayla 53°, diğeri 37° açı yapar; ipler birbirine diktir ve kuş evi hareketsizdir (şekil). İplerin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "A birdhouse in a garden hangs from two strings tied to a pergola. One string makes 53° and the other 37° with the horizontal; the strings are perpendicular and the birdhouse is at rest (figure). The strings are massless. Answer the questions below.", "Ein Vogelhaus im Garten hängt an zwei Schnüren an einer Pergola. Eine Schnur schließt mit der Waagerechten 53°, die andere 37° ein; die Schnüre stehen senkrecht aufeinander, das Vogelhaus ruht (Abbildung). Die Schnüre sind masselos. Beantworte die folgenden Fragen."),
      },
      { // k5 kova
        vars: { rot: "1", ans: "3", m: { values: [40, 50, 60] } },
        figure: (v, f) => ikiIpFig(f, v, { ters: false, ad: FC(f, "kova", "bucket", "Kübel") }),
        text: T("Bir inşaatta harç dolu bir kova, iskeleye bağlı iki halatla asılı tutuluyor. Halatlardan biri yatayla 37°, diğeri 53° açı yapar; halatlar birbirine diktir ve kova dengededir (şekil). Halatların kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "On a building site a bucket of mortar is held by two ropes tied to the scaffolding. One rope makes 37° and the other 53° with the horizontal; the ropes are perpendicular and the bucket is at rest (figure). The ropes are massless. Answer the questions below.", "Auf einer Baustelle hängt ein Mörtelkübel an zwei Seilen am Gerüst. Ein Seil schließt mit der Waagerechten 37°, das andere 53° ein; die Seile stehen senkrecht aufeinander, der Kübel ruht (Abbildung). Die Seile sind masselos. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 2) Kuvvet masası: iki bilinen kütleyi dengeleyen üçüncü kütle ve doğrultusu — aile k1011-v12-kuvvet-masasi
  //    F₁ 0°, F₂ 90°; F₃ = √(F₁² + F₂²), açısı 180° + arctan(F₂/F₁)
  // =====================================================================================
  const masaFig = (f, v, o) => {
    const s = f.svg(340, 220), cx = 140, cy = 110, R = 82, th3 = 180 + Math.atan2(v.b, v.a) / RAD;
    s.add(f.circle(cx, cy, R, "liq2"), f.circle(cx, cy, R, "ln"));
    [0, 90, 180, 270].forEach((d) => s.add(f.text(cx + (R + 12) * Math.cos(d * RAD), cy - (R + 12) * Math.sin(d * RAD), d + "°", { size: 10, cls: "mut" })));
    const ip = (d, et, cls) => { const x = cx + R * Math.cos(d * RAD), y = cy - R * Math.sin(d * RAD); s.add(f.line(cx, cy, x, y, cls), f.circle(x, y, 6, "obj")); return [x, y]; };
    const [x1, y1] = ip(0, "", "ln"), [x2, y2] = ip(90, "", "ln"), [x3, y3] = ip(th3, "", "acc");
    s.add(f.circle(cx, cy, 5, "obj"));
    s.add(f.text(x1 + 10, y1 + 16, `m₁ = ${f.n(v.a * v.s)} g`, { size: 11, a: "start", halo: true }));
    s.add(f.text(x2 + 12, y2 + 4, `m₂ = ${f.n(v.b * v.s)} g`, { size: 11, a: "start", halo: true }));
    s.add(f.text(x3 - 8, y3 + 14, "m₃ = ?", { size: 11, a: "end", halo: true }));
    s.add(f.text(332, 200, o.ad, { size: 10, a: "end", cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-kuvvet-masasi", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k1011-v12-kuvvet-masasi", type: "yazili", skills: ["deney", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "a * s / 100", decimals: 2,
        text: L3("m₁ kütlesinin ipe uyguladığı kuvvet kaç N'dur? (g = 10 N/kg)", "What force does mass m₁ exert on its string, in N? (g = 10 N/kg)", "Welche Kraft übt die Masse m₁ auf ihre Schnur aus, in N? (g = 10 N/kg)"),
        solution: L3("F₁ = m₁·g = {=a*s/1000:3} kg · 10 = {=a*s/100:2} N.", "F₁ = m₁·g = {=a*s/1000:3} kg · 10 = {=a*s/100:2} N.", "F₁ = m₁·g = {=a*s/1000:3} kg · 10 = {=a*s/100:2} N.") },
      { kind: "number", points: 2, unit: "g", answer: "c * s", decimals: 0,
        text: L3("Halkanın masanın tam ortasında kalması için m₃ kaç g olmalıdır?", "What must m₃ be, in g, for the ring to stay exactly at the centre of the table?", "Wie groß muss m₃ in g sein, damit der Ring genau in der Mitte bleibt?"),
        partial: [{ points: 1, text: L3("F₁ ve F₂'nin bileşkesini dik kuvvetler için doğru yazar.", "Writes the resultant of the perpendicular forces F₁ and F₂ correctly.", "Bestimmt die Resultierende der senkrechten Kräfte F₁ und F₂ richtig.") }],
        solution: L3("F₁ ile F₂ diktir; bileşkeleri √({=a*s:0}² + {=b*s:0}²) = {=c*s:0} g'lık bir ağırlığa eşittir. F₃ bu bileşkeyi dengelemeli: m₃ = {=c*s:0} g.", "F₁ and F₂ are perpendicular; their resultant equals the weight of √({=a*s:0}² + {=b*s:0}²) = {=c*s:0} g. F₃ must balance it: m₃ = {=c*s:0} g.", "F₁ und F₂ stehen senkrecht; ihre Resultierende entspricht der Gewichtskraft von √({=a*s:0}² + {=b*s:0}²) = {=c*s:0} g. F₃ muss sie ausgleichen: m₃ = {=c*s:0} g.") },
      { kind: "number", points: 2, unit: "°", answer: "180 + atan(b / a)", decimals: 0,
        text: L3("m₃'ün ipi, masanın 0° çizgisinden saat yönünün tersine kaç derecelik doğrultuya yerleştirilmelidir?", "At what angle, measured counterclockwise from the 0° line of the table, must the string of m₃ be placed?", "Unter welchem Winkel, gegen den Uhrzeigersinn von der 0°-Linie gemessen, muss die Schnur von m₃ liegen?"),
        solution: L3("F₁ ile F₂'nin bileşkesi 0° çizgisiyle tanα = {=b*s:0}/{=a*s:0} olan α ≈ {=atan(b/a):0}° açı yapar. F₃ bu bileşkenin tam tersi yönde olmalı: 180° + {=atan(b/a):0}° ≈ {=180+atan(b/a):0}°.", "The resultant of F₁ and F₂ makes α with tanα = {=b*s:0}/{=a*s:0}, α ≈ {=atan(b/a):0}° with the 0° line. F₃ must point exactly opposite: 180° + {=atan(b/a):0}° ≈ {=180+atan(b/a):0}°.", "Die Resultierende von F₁ und F₂ schließt mit der 0°-Linie α mit tanα = {=b*s:0}/{=a*s:0} ein, α ≈ {=atan(b/a):0}°. F₃ muss genau entgegengesetzt zeigen: 180° + {=atan(b/a):0}° ≈ {=180+atan(b/a):0}°.") },
      { kind: "text",
        text: L3("Deneyde halkanın ortada durmasının üç kuvvet hakkında neyi kanıtladığını açıklayınız. m₃ doğru seçildiği hâlde halka biraz kayıyorsa bunun olası iki nedenini yazınız.", "Explain what the ring staying at the centre proves about the three forces. If the ring still drifts slightly with the correct m₃, give two possible reasons.", "Erkläre, was das Ruhen des Rings in der Mitte über die drei Kräfte beweist. Nenne zwei mögliche Gründe, warum der Ring trotz richtiger m₃ etwas wandert."),
        model: L3("Halka ortada hareketsiz kalıyorsa üç kuvvetin vektörel toplamı sıfırdır: F₃, F₁ ile F₂'nin bileşkesine eşit büyüklükte ve zıt yöndedir. Bileşenlerle: x yönünde {=a*s/100:2} − {=c*s/100:2}·cos{=atan(b/a):0}° ≈ 0, y yönünde {=b*s/100:2} − {=c*s/100:2}·sin{=atan(b/a):0}° ≈ 0. Kayma; makaralardaki sürtünme, açı okuma hatası, askı kütlelerinin hesaba katılmaması ya da iplerin halkanın merkezinden geçmemesinden kaynaklanabilir.", "If the ring stays still at the centre, the vector sum of the three forces is zero: F₃ is equal and opposite to the resultant of F₁ and F₂. In components: x: {=a*s/100:2} − {=c*s/100:2}·cos{=atan(b/a):0}° ≈ 0, y: {=b*s/100:2} − {=c*s/100:2}·sin{=atan(b/a):0}° ≈ 0. Drift can come from friction in the pulleys, angle-reading errors, ignoring the hanger masses, or strings not passing through the ring's centre.", "Ruht der Ring in der Mitte, ist die Vektorsumme der drei Kräfte null: F₃ ist gleich groß und entgegengesetzt zur Resultierenden von F₁ und F₂. In Komponenten: x: {=a*s/100:2} − {=c*s/100:2}·cos{=atan(b/a):0}° ≈ 0, y: {=b*s/100:2} − {=c*s/100:2}·sin{=atan(b/a):0}° ≈ 0. Ein Wandern kann von Reibung in den Rollen, Ablesefehlern beim Winkel, vergessenen Hängermassen oder nicht zentrisch laufenden Schnüren kommen."),
        rubric: [
          { points: 1, text: L3("Bileşkenin sıfır olduğunu, F₃'ün diğer ikisinin bileşkesini dengelediğini belirtir.", "States that the resultant is zero and F₃ balances the resultant of the other two.", "Nennt, dass die Resultierende null ist und F₃ die Resultierende der anderen ausgleicht.") },
          { points: 1, text: L3("Bileşenlerle sayısal bir denetim yapar.", "Makes a numerical check with components.", "Prüft rechnerisch mit Komponenten.") },
          { points: 1, text: L3("İki makul deney hatası kaynağı yazar.", "Gives two reasonable sources of experimental error.", "Nennt zwei sinnvolle Fehlerquellen.") },
        ] },
    ],
    scenarios: [
      { // k1 fizik laboratuvarı
        vars: { a: "3", b: "4", c: "5", s: { values: [50, 100] } },
        figure: (v, f) => masaFig(f, v, { ad: FC(f, "fizik laboratuvarı", "physics lab", "Physiklabor") }),
        text: T("Fizik laboratuvarında yatay bir kuvvet masasının ortasındaki halkaya üç ip bağlanmıştır. İpler masanın kenarındaki sürtünmesiz makaralardan geçip ucunda kütle asılı askılara bağlanır. m₁ 0° çizgisine, m₂ 90° çizgisine yerleştirilmiştir (şekil). Askıların kendi kütlesi m değerlerinin içindedir. Aşağıdaki soruları cevaplayınız.", "In a physics lab, three strings are tied to a ring at the centre of a horizontal force table. Each string runs over a frictionless pulley at the edge to a hanger with masses. m₁ is on the 0° line and m₂ on the 90° line (figure). The hanger masses are included in the m values. Answer the questions below.", "Im Physiklabor sind an einem Ring in der Mitte eines waagerechten Krafttisches drei Schnüre befestigt. Jede läuft über eine reibungsfreie Rolle am Rand zu einem Hänger mit Massen. m₁ liegt auf der 0°-Linie, m₂ auf der 90°-Linie (Abbildung). Die Hängermassen sind in den m-Werten enthalten. Beantworte die folgenden Fragen."),
      },
      { // k2 bilim fuarı
        vars: { a: "5", b: "12", c: "13", s: { values: [10, 20] } },
        figure: (v, f) => masaFig(f, v, { ad: FC(f, "bilim fuarı", "science fair", "Wissenschaftsmesse") }),
        text: T("Bir bilim fuarında öğrenciler, kesişen kuvvetlerin dengesini kuvvet masasıyla gösteriyor. Halkaya bağlı ipler kenardaki makaralardan geçerek kütle askılarına bağlanır; m₁ 0° çizgisinde, m₂ 90° çizgisindedir (şekil). Makaralar sürtünmesiz, askı kütleleri m değerlerine dahildir. Aşağıdaki soruları cevaplayınız.", "At a science fair students demonstrate the equilibrium of concurrent forces with a force table. Strings from the ring run over pulleys at the edge to mass hangers; m₁ is on the 0° line and m₂ on the 90° line (figure). The pulleys are frictionless and hanger masses are included. Answer the questions below.", "Auf einer Wissenschaftsmesse zeigen Schüler das Gleichgewicht sich schneidender Kräfte mit einem Krafttisch. Schnüre vom Ring laufen über Randrollen zu Massenhängern; m₁ liegt auf der 0°-Linie, m₂ auf der 90°-Linie (Abbildung). Die Rollen sind reibungsfrei, Hängermassen sind enthalten. Beantworte die folgenden Fragen."),
      },
      { // k3 deney seti
        vars: { a: "8", b: "15", c: "17", s: { values: [10, 20] } },
        figure: (v, f) => masaFig(f, v, { ad: FC(f, "deney seti", "lab kit", "Versuchsset") }),
        text: T("Bir öğrenci evde yaptığı kuvvet masası deney setiyle çalışıyor: yatay bir tablanın ortasındaki halkaya bağlı üç ip, kenardaki makaralardan geçip kütle askılarına bağlanıyor. m₁ 0°, m₂ 90° çizgisindedir (şekil). Makaralardaki sürtünme önemsiz, askı kütleleri m değerlerine dahildir. Aşağıdaki soruları cevaplayınız.", "A student works with a home-made force-table kit: three strings tied to a ring at the centre of a horizontal board run over pulleys at the edge to mass hangers. m₁ is on the 0° line and m₂ on the 90° line (figure). Pulley friction is negligible and hanger masses are included. Answer the questions below.", "Eine Schülerin arbeitet mit einem selbstgebauten Krafttisch: Drei Schnüre an einem Ring in der Mitte eines waagerechten Bretts laufen über Randrollen zu Massenhängern. m₁ liegt auf der 0°-Linie, m₂ auf der 90°-Linie (Abbildung). Rollenreibung ist vernachlässigbar, Hängermassen sind enthalten. Beantworte die folgenden Fragen."),
      },
      { // k4 gösteri deneyi
        vars: { a: "7", b: "24", c: "25", s: { values: [5, 10] } },
        figure: (v, f) => masaFig(f, v, { ad: FC(f, "gösteri deneyi", "class demo", "Vorführversuch") }),
        text: T("Öğretmen sınıfta bir kuvvet masası gösterisi hazırlıyor. Masanın ortasındaki halkaya bağlı üç ip, kenardaki makaralardan geçerek kütle askılarına bağlanmıştır; m₁ 0° çizgisinde, m₂ 90° çizgisindedir (şekil). Makaralar sürtünmesiz, askı kütleleri m değerlerine dahildir. Aşağıdaki soruları cevaplayınız.", "A teacher sets up a force-table demonstration. Three strings tied to the ring at the centre run over pulleys at the edge to mass hangers; m₁ is on the 0° line and m₂ on the 90° line (figure). The pulleys are frictionless and hanger masses are included. Answer the questions below.", "Eine Lehrerin bereitet einen Krafttisch-Vorführversuch vor. Drei Schnüre am Ring in der Mitte laufen über Randrollen zu Massenhängern; m₁ liegt auf der 0°-Linie, m₂ auf der 90°-Linie (Abbildung). Die Rollen sind reibungsfrei, Hängermassen sind enthalten. Beantworte die folgenden Fragen."),
      },
      { // k5 proje ödevi
        vars: { a: "20", b: "21", c: "29", s: { values: [5, 10] } },
        figure: (v, f) => masaFig(f, v, { ad: FC(f, "proje ödevi", "project", "Projektarbeit") }),
        text: T("Bir proje ödevinde iki öğrenci, kesişen üç kuvvetin dengesini kuvvet masasıyla inceliyor. Halkaya bağlı ipler kenardaki makaralardan geçerek kütle askılarına bağlanır; m₁ 0° çizgisine, m₂ 90° çizgisine yerleştirilmiştir (şekil). Makaralar sürtünmesiz, askı kütleleri m değerlerine dahildir. Aşağıdaki soruları cevaplayınız.", "In a project, two students study the equilibrium of three concurrent forces with a force table. Strings from the ring run over pulleys at the edge to mass hangers; m₁ is on the 0° line and m₂ on the 90° line (figure). The pulleys are frictionless and hanger masses are included. Answer the questions below.", "In einer Projektarbeit untersuchen zwei Schüler das Gleichgewicht dreier sich schneidender Kräfte mit einem Krafttisch. Schnüre vom Ring laufen über Randrollen zu Massenhängern; m₁ liegt auf der 0°-Linie, m₂ auf der 90°-Linie (Abbildung). Die Rollen sind reibungsfrei, Hängermassen sind enthalten. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 3) Sürtünmesiz eğik düzlemde iple tutulan cisim: ip eğime paralel / ip yatay — aile k1011-v12-egik-ip
  // =====================================================================================
  const egikIpFig = (f, v, o) => {
    const s = f.svg(340, 210), H = 140, base = H / Math.tan(v.aci * RAD), Ax = 40, Ay = 186, Bx = Ax + base, Cy = Ay - H;
    s.add(f.poly([[Ax, Ay], [Bx, Ay], [Bx, Cy]], "liq2"), f.line(20, Ay, 330, Ay, "ln"));
    const ux = base / Math.hypot(base, H), uy = -H / Math.hypot(base, H), nx = uy, ny = -ux; // eğim yönü ve dışa normal
    const px = Ax + 0.5 * base, py = Ay - 0.5 * H, w = 36, h = 22;
    const P = (a, b) => [px + ux * a - nx * b, py + uy * a - ny * b];
    s.add(f.poly([P(-w / 2, 0), P(w / 2, 0), P(w / 2, h), P(-w / 2, h)], "obj"));
    const [tx, ty] = P(w / 2, h / 2);
    s.add(f.line(tx, ty, Bx - 3, Cy + 3 + (h / 2) * 0, "ln"), f.rect(Bx - 4, Cy - 18, 8, 22, "obj", 1));
    const [mx, my] = P(0, h / 2);
    s.add(f.dashed(mx, my, 330, my), f.text(330, my - 8, FC(f, "yatay ip?", "horizontal rope?", "waagerechtes Seil?"), { size: 10, a: "end", cls: "mut", halo: true }));
    s.add(f.text(Ax + 34, Ay - 8, v.aci + "°", { size: 11, cls: "mut", halo: true }));
    s.add(f.text(334, 14, `${o.ad}: m = ${f.n(v.m)} kg`, { size: 11, a: "end", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-egik-ip", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k1011-v12-egik-ip", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "10 * m * sn", decimals: 1,
        text: L3("İp eğik düzleme paralel iken ipteki gerilme kuvveti kaç N'dur? (g = 10 N/kg)", "With the rope parallel to the incline, what is the tension, in N? (g = 10 N/kg)", "Wie groß ist die Seilkraft, wenn das Seil parallel zur schiefen Ebene ist, in N? (g = 10 N/kg)"),
        partial: [{ points: 1, text: L3("Ağırlığı eğime paralel ve dik bileşenlere ayırır.", "Resolves the weight parallel and perpendicular to the incline.", "Zerlegt die Gewichtskraft parallel und senkrecht zur Ebene.") }],
        solution: L3("Eğim boyunca denge: T = m·g·sin{aci}° = {m}·10·{sn} = {=10*m*sn:1} N.", "Along the incline: T = m·g·sin{aci}° = {m}·10·{sn} = {=10*m*sn:1} N.", "Längs der Ebene: T = m·g·sin{aci}° = {m}·10·{sn} = {=10*m*sn:1} N.") },
      { kind: "number", points: 1, unit: "N", answer: "10 * m * c", decimals: 1,
        text: L3("Bu durumda eğik düzlemin cisme uyguladığı tepki kuvveti kaç N'dur?", "In this case, what is the normal force from the incline, in N?", "Wie groß ist in diesem Fall die Normalkraft der Ebene in N?"),
        solution: L3("Eğime dik denge: N = m·g·cos{aci}° = {=10*m:1}·{c} = {=10*m*c:1} N.", "Perpendicular to the incline: N = m·g·cos{aci}° = {=10*m:1}·{c} = {=10*m*c:1} N.", "Senkrecht zur Ebene: N = m·g·cos{aci}° = {=10*m:1}·{c} = {=10*m*c:1} N.") },
      { kind: "number", points: 2, unit: "N", answer: "10 * m * sn / c", decimals: 1,
        text: L3("İp yatay olarak bağlansaydı cismi aynı yerde tutmak için ipteki gerilme kaç N olurdu?", "If the rope were horizontal, what tension would hold the object in place, in N?", "Wie groß müsste die Seilkraft bei waagerechtem Seil sein, um den Körper zu halten, in N?"),
        solution: L3("Ağırlık, tepki ve yatay ip kuvveti kapalı bir dik üçgen oluşturur: T = m·g·tan{aci}° = {=10*m:1}·{=sn/c:3} = {=10*m*sn/c:1} N.", "Weight, normal force and the horizontal rope force form a closed right triangle: T = m·g·tan{aci}° = {=10*m:1}·{=sn/c:3} = {=10*m*sn/c:1} N.", "Gewichtskraft, Normalkraft und waagerechte Seilkraft bilden ein geschlossenes rechtwinkliges Dreieck: T = m·g·tan{aci}° = {=10*m:1}·{=sn/c:3} = {=10*m*sn/c:1} N.") },
      { kind: "number", points: 1, unit: "N", answer: "10 * m / c", decimals: 1,
        text: L3("İp yatayken eğik düzlemin tepki kuvveti kaç N olurdu?", "With the rope horizontal, what would the normal force be, in N?", "Wie groß wäre die Normalkraft bei waagerechtem Seil, in N?"),
        solution: L3("N = m·g/cos{aci}° = {=10*m:1}/{c} = {=10*m/c:1} N.", "N = m·g/cos{aci}° = {=10*m:1}/{c} = {=10*m/c:1} N.", "N = m·g/cos{aci}° = {=10*m:1}/{c} = {=10*m/c:1} N.") },
      { kind: "text",
        text: L3("İki bağlama biçiminden hangisinin ipi daha az zorladığını, kuvvet vektörlerinin oluşturduğu kapalı üçgenle açıklayınız.", "Using the closed triangle of force vectors, explain which way of tying the rope strains it less.", "Erkläre mit dem geschlossenen Kraftdreieck, bei welcher Befestigung das Seil weniger belastet wird."),
        model: L3("Cisim dengedeyken ağırlık, tepki ve ip kuvveti uç uca eklenince kapalı üçgen oluşur. İp eğime paralelken ip kuvveti tepki kuvvetine diktir ve üçgende en kısa kenardır ({=10*m*sn:1} N). İp yatayken ip kuvvetinin bir kısmı cismi eğime doğru bastırır; hem ip kuvveti ({=10*m*sn/c:1} N) hem tepki ({=10*m/c:1} N) büyür. Bu yüzden eğime paralel bağlamak ipi daha az zorlar.", "At rest, weight, normal force and rope force placed tip to tail close a triangle. With the rope parallel to the incline the rope force is perpendicular to the normal force and is the shortest side ({=10*m*sn:1} N). With a horizontal rope part of the rope force presses the object into the incline, so both the rope force ({=10*m*sn/c:1} N) and the normal force ({=10*m/c:1} N) grow. Tying it parallel strains the rope less.", "Im Gleichgewicht bilden Gewichtskraft, Normalkraft und Seilkraft aneinandergereiht ein geschlossenes Dreieck. Liegt das Seil parallel zur Ebene, steht die Seilkraft senkrecht auf der Normalkraft und ist die kürzeste Seite ({=10*m*sn:1} N). Bei waagerechtem Seil drückt ein Teil der Seilkraft den Körper in die Ebene; Seilkraft ({=10*m*sn/c:1} N) und Normalkraft ({=10*m/c:1} N) werden größer. Parallel zu befestigen belastet das Seil also weniger."),
        rubric: [
          { points: 1, text: L3("Üç kuvvetin kapalı üçgen oluşturduğunu belirtir.", "States that the three forces form a closed triangle.", "Nennt, dass die drei Kräfte ein geschlossenes Dreieck bilden.") },
          { points: 1, text: L3("Paralel bağlamada ip kuvvetinin en küçük olduğunu gerekçelendirir.", "Justifies that the rope force is smallest when parallel.", "Begründet, dass die Seilkraft bei paralleler Befestigung am kleinsten ist.") },
          { points: 1, text: L3("Yatay bağlamada tepki kuvvetinin de arttığını belirtir.", "Notes that the normal force also increases with a horizontal rope.", "Nennt, dass bei waagerechtem Seil auch die Normalkraft steigt.") },
        ] },
    ],
    scenarios: [
      { // k1 sandık
        vars: { aci: "37", sn: "0.6", c: "0.8", m: { values: [20, 40, 60] } },
        figure: (v, f) => egikIpFig(f, v, { ad: FC(f, "sandık", "crate", "Kiste") }),
        text: T("Kaygan bir yükleme rampasında (sürtünme önemsiz) duran bir sandık, rampanın üst ucundaki bir direğe bağlı iple tutuluyor. Rampa yatayla 37° açı yapar ve ip rampaya paraleldir (şekil). Aşağıdaki soruları cevaplayınız. (sin37° = 0,6; cos37° = 0,8)", "A crate on a slippery loading ramp (friction negligible) is held by a rope tied to a post at the top of the ramp. The ramp makes 37° with the horizontal and the rope is parallel to the ramp (figure). Answer the questions below. (sin37° = 0.6; cos37° = 0.8)", "Eine Kiste auf einer glatten Laderampe (Reibung vernachlässigbar) wird von einem Seil gehalten, das an einem Pfosten oben an der Rampe befestigt ist. Die Rampe ist 37° geneigt, das Seil liegt parallel zur Rampe (Abbildung). Beantworte die folgenden Fragen. (sin37° = 0,6; cos37° = 0,8)"),
      },
      { // k2 piyano
        vars: { aci: "37", sn: "0.6", c: "0.8", m: { values: [180, 240] } },
        figure: (v, f) => egikIpFig(f, v, { ad: FC(f, "piyano", "piano", "Klavier") }),
        text: T("Taşıma işçileri bir piyanoyu tekerlekli bir platformla (sürtünme önemsiz) yatayla 37° açı yapan bir rampada tutuyor; platform, rampanın tepesindeki halkaya rampaya paralel bir kayışla bağlıdır (şekil). Platformun kütlesi m'nin içindedir. Aşağıdaki soruları cevaplayınız. (sin37° = 0,6; cos37° = 0,8)", "Movers hold a piano on a wheeled platform (friction negligible) on a ramp at 37° to the horizontal; the platform is tied to a ring at the top of the ramp by a strap parallel to the ramp (figure). The platform's mass is included in m. Answer the questions below. (sin37° = 0.6; cos37° = 0.8)", "Möbelpacker halten ein Klavier auf einer Rollplattform (Reibung vernachlässigbar) auf einer um 37° geneigten Rampe; die Plattform ist mit einem rampenparallelen Gurt an einem Ring oben an der Rampe befestigt (Abbildung). Die Plattformmasse ist in m enthalten. Beantworte die folgenden Fragen. (sin37° = 0,6; cos37° = 0,8)"),
      },
      { // k3 deney arabası
        vars: { aci: "53", sn: "0.8", c: "0.6", m: { values: [0.3, 0.6, 0.9] } },
        figure: (v, f) => egikIpFig(f, v, { ad: FC(f, "deney arabası", "lab cart", "Versuchswagen") }),
        text: T("Bir deney arabası, yatayla 53° açı yapan sürtünmesi önemsiz bir rayda, rayın üst ucundaki dinamometreye rayla paralel bir iple bağlı olarak durmaktadır (şekil). Aşağıdaki soruları cevaplayınız. (sin53° = 0,8; cos53° = 0,6)", "A lab cart rests on a track with negligible friction inclined at 53°, tied by a string parallel to the track to a spring balance at the top (figure). Answer the questions below. (sin53° = 0.8; cos53° = 0.6)", "Ein Versuchswagen steht auf einer fast reibungsfreien, um 53° geneigten Schiene und ist mit einer schienenparallelen Schnur an einem Kraftmesser am oberen Ende befestigt (Abbildung). Beantworte die folgenden Fragen. (sin53° = 0,8; cos53° = 0,6)"),
      },
      { // k4 tekne
        vars: { aci: "37", sn: "0.6", c: "0.8", m: { values: [300, 400, 600] } },
        figure: (v, f) => egikIpFig(f, v, { ad: FC(f, "tekne", "boat", "Boot") }),
        text: T("Bir tekne, yatayla 37° açı yapan ıslak bir kızakta (sürtünme önemsiz) duruyor; tekne kızağın üst ucundaki bir vince kızağa paralel bir halatla bağlıdır (şekil). Aşağıdaki soruları cevaplayınız. (sin37° = 0,6; cos37° = 0,8)", "A boat rests on a wet slipway at 37° to the horizontal (friction negligible), tied to a winch at the top by a rope parallel to the slipway (figure). Answer the questions below. (sin37° = 0.6; cos37° = 0.8)", "Ein Boot liegt auf einer nassen, um 37° geneigten Slipanlage (Reibung vernachlässigbar) und ist mit einem anlagenparallelen Seil an einer Winde oben befestigt (Abbildung). Beantworte die folgenden Fragen. (sin37° = 0,6; cos37° = 0,8)"),
      },
      { // k5 maden vagonu
        vars: { aci: "53", sn: "0.8", c: "0.6", m: { values: [150, 300] } },
        figure: (v, f) => egikIpFig(f, v, { ad: FC(f, "maden vagonu", "mine cart", "Grubenwagen") }),
        text: T("Bir madende yükle dolu küçük bir vagon, yatayla 53° açı yapan bir rayda (sürtünme önemsiz) rayın tepesindeki bir vince raya paralel bir çelik halatla bağlı olarak tutuluyor (şekil). Aşağıdaki soruları cevaplayınız. (sin53° = 0,8; cos53° = 0,6)", "In a mine a small loaded cart is held on a track at 53° to the horizontal (friction negligible) by a steel cable parallel to the track, tied to a winch at the top (figure). Answer the questions below. (sin53° = 0.8; cos53° = 0.6)", "In einem Bergwerk wird ein kleiner beladener Wagen auf einem um 53° geneigten Gleis (Reibung vernachlässigbar) von einem gleisparallelen Stahlseil an einer Winde oben gehalten (Abbildung). Beantworte die folgenden Fragen. (sin53° = 0,8; cos53° = 0,6)"),
      },
    ],
  });

  // =====================================================================================
  // 4) Yatay kuvvetle saptırılan sarkaç: ölçüm tablosundan ağırlık (F = G·d/h) — aile k1011-v12-yatay-sarkac
  //    Satırlar (d, h) = k·(7, 24), k·(15, 20), k·(20, 15); ip boyu 25k cm
  // =====================================================================================
  const sarkacFig = (f, v, o) => {
    const s = f.svg(340, 200), ax = 44, ay = 24, L = 110, bx = ax + L * 0.6, by = ay + L * 0.8;
    s.add(f.tavan(14, 120, ay), f.dot(ax, ay, 3), f.line(ax, ay, bx, by, "ln"), f.dashed(ax, ay, ax, by + 10));
    s.add(f.circle(bx, by, 11, "obj"), f.text(bx, by + 24, o.ad, { size: 10, cls: "mut", halo: true }));
    s.add(f.arrow(bx + 11, by, bx + 52, by, "acc"), f.text(bx + 56, by, "F", { size: 12, a: "start", cls: "b", halo: true }));
    s.add(f.dimH(ax, bx, by + 52, "d"), f.text(ax - 6, (ay + by) / 2, "h", { size: 11, a: "end", halo: true }));
    const r = [[7, 24], [15, 20], [20, 15]];
    const rows = [["F (N)", "d (cm)", "h (cm)"]].concat(r.map(([d, h]) => [f.n(Math.round(v.W * d / h * 1000) / 1000), f.n(d * v.k), f.n(h * v.k)]));
    s.add(f.table(178, 36, [52, 52, 52], 28, rows));
    s.add(f.text(256, 164, FC(f, `ip boyu: ${f.n(25 * v.k)} cm`, `string length: ${f.n(25 * v.k)} cm`, `Fadenlänge: ${f.n(25 * v.k)} cm`), { size: 11, halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-yatay-sarkac", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k1011-v12-yatay-sarkac", type: "yazili", skills: ["veri", "model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "W", decimals: 2,
        text: L3("Tablodaki ölçümlere göre asılı cismin ağırlığı kaç N'dur?", "According to the measurements in the table, what is the weight of the hanging object, in N?", "Wie groß ist laut Tabelle die Gewichtskraft des hängenden Körpers in N?"),
        partial: [{ points: 1, text: L3("F/G = d/h ilişkisini kurar.", "Sets up the relation F/G = d/h.", "Stellt die Beziehung F/G = d/h auf.") }],
        solution: L3("Cisme ağırlık, yatay F ve ip kuvveti etki eder; kapalı kuvvet üçgeni, ipin d–h üçgenine benzerdir: F/G = d/h. Her satırda G = F·h/d = {=W:2} N çıkar (ör. {=0.75*W:2}·{=20*k:0}/{=15*k:0} = {=W:2}).", "Weight, horizontal F and string force act on the object; the closed force triangle is similar to the string's d–h triangle: F/G = d/h. Every row gives G = F·h/d = {=W:2} N (e.g. {=0.75*W:2}·{=20*k:0}/{=15*k:0} = {=W:2}).", "Auf den Körper wirken Gewichtskraft, waagerechtes F und Fadenkraft; das geschlossene Kraftdreieck ist dem d–h-Dreieck des Fadens ähnlich: F/G = d/h. Jede Zeile liefert G = F·h/d = {=W:2} N (z. B. {=0.75*W:2}·{=20*k:0}/{=15*k:0} = {=W:2}).") },
      { kind: "number", points: 1, unit: "kg", answer: "W / 10", decimals: 3,
        text: L3("Cismin kütlesi kaç kg'dır? (g = 10 N/kg)", "What is the mass of the object, in kg? (g = 10 N/kg)", "Wie groß ist die Masse des Körpers in kg? (g = 10 N/kg)"),
        solution: L3("m = G/g = {=W:2}/10 = {=W/10:3} kg.", "m = G/g = {=W:2}/10 = {=W/10:3} kg.", "m = G/g = {=W:2}/10 = {=W/10:3} kg.") },
      { kind: "number", points: 2, unit: "N", answer: "W * 25 / 15", decimals: 2,
        text: L3("Tablonun son satırındaki durumda ipteki gerilme kuvveti kaç N'dur?", "In the last row of the table, what is the tension in the string, in N?", "Wie groß ist die Fadenkraft in der letzten Tabellenzeile in N?"),
        solution: L3("İp kuvvetinin düşey bileşeni ağırlığı dengeler: T·(h/L) = G → T = G·L/h = {=W:2}·{=25*k:0}/{=15*k:0} = {=W*25/15:2} N.", "The vertical component of the string force balances the weight: T·(h/L) = G → T = G·L/h = {=W:2}·{=25*k:0}/{=15*k:0} = {=W*25/15:2} N.", "Die senkrechte Komponente der Fadenkraft gleicht die Gewichtskraft aus: T·(h/L) = G → T = G·L/h = {=W:2}·{=25*k:0}/{=15*k:0} = {=W*25/15:2} N.") },
      { kind: "number", points: 1, unit: "N", answer: "W", decimals: 2,
        text: L3("İpin düşeyle 45° açı yapması için yatay F kuvveti kaç N olmalıdır?", "What horizontal force F makes the string hang at 45° to the vertical, in N?", "Welche waagerechte Kraft F lässt den Faden 45° zur Senkrechten stehen, in N?"),
        solution: L3("45°'de d = h olduğundan F = G·d/h = {=W:2} N.", "At 45°, d = h, so F = G·d/h = {=W:2} N.", "Bei 45° ist d = h, also F = G·d/h = {=W:2} N.") },
      { kind: "text",
        text: L3("Tablodaki verilerin F kuvveti ile sapma arasındaki ilişkiyi nasıl kanıtladığını açıklayınız. F ne kadar büyütülürse büyütülsün ipin neden tam yatay olamayacağını yazınız.", "Explain how the data in the table give evidence for the relation between F and the deflection. Explain why the string can never become exactly horizontal, however large F is.", "Erkläre, wie die Tabellendaten den Zusammenhang zwischen F und Auslenkung belegen. Erkläre, warum der Faden nie genau waagerecht werden kann, egal wie groß F ist."),
        model: L3("Her satırda F/(d/h) oranı aynıdır ({=W:2} N); yani F, sapma açısının tanjantıyla doğru orantılıdır ve oran cismin ağırlığıdır. Bu, üç kesişen kuvvetin kapalı üçgen oluşturmasının (denge koşulunun) kanıtıdır. İp tam yatay olsaydı ip kuvvetinin düşey bileşeni sıfır olurdu ve ağırlığı dengeleyen bir kuvvet kalmazdı; bu yüzden F büyüdükçe ip yataya yaklaşır ama hiçbir zaman yatay olmaz.", "In every row F/(d/h) is the same ({=W:2} N): F is proportional to the tangent of the deflection angle and the ratio is the object's weight. This is evidence that the three concurrent forces close a triangle (the equilibrium condition). If the string were horizontal its force would have no vertical component and nothing would balance the weight, so as F grows the string approaches but never reaches horizontal.", "In jeder Zeile ist F/(d/h) gleich ({=W:2} N): F ist proportional zum Tangens des Auslenkwinkels, und der Faktor ist die Gewichtskraft. Das belegt, dass die drei sich schneidenden Kräfte ein geschlossenes Dreieck bilden (Gleichgewichtsbedingung). Wäre der Faden waagerecht, hätte seine Kraft keine senkrechte Komponente und nichts glicht die Gewichtskraft aus; mit wachsendem F nähert sich der Faden der Waagerechten, erreicht sie aber nie."),
        rubric: [
          { points: 1, text: L3("F/(d/h) oranının her satırda sabit olduğunu gösterir.", "Shows that F/(d/h) is constant in every row.", "Zeigt, dass F/(d/h) in jeder Zeile konstant ist.") },
          { points: 1, text: L3("Bu sabitin ağırlık olduğunu ve denge koşulunu bağlar.", "Links the constant to the weight and the equilibrium condition.", "Verknüpft die Konstante mit der Gewichtskraft und der Gleichgewichtsbedingung.") },
          { points: 1, text: L3("Yatay ipte düşey bileşen kalmayacağını açıklar.", "Explains that a horizontal string would have no vertical component.", "Erklärt, dass ein waagerechter Faden keine senkrechte Komponente hätte.") },
        ] },
    ],
    scenarios: [
      { // k1 bilye
        vars: { k: "1", W: { values: [1.2, 2.4] } },
        figure: (v, f) => sarkacFig(f, v, { ad: FC(f, "bilye", "bob", "Pendelkörper") }),
        text: T("Bir öğrenci ipe asılı küçük bir bilyeyi yatay bir dinamometreyle çekerek farklı konumlarda dengede tutuyor. Her denemede dinamometrenin gösterdiği F kuvvetini, bilyenin asma noktasından yatay uzaklığını (d) ve asma noktasının altındaki derinliğini (h) ölçüyor (şekil ve tablo). İpin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "A student holds a small bob on a string in equilibrium at different positions by pulling it with a horizontal spring balance. In each trial she records the balance reading F, the bob's horizontal distance d from the suspension point and its depth h below it (figure and table). The string is massless. Answer the questions below.", "Eine Schülerin hält einen kleinen Pendelkörper an einem Faden mit einem waagerechten Kraftmesser in verschiedenen Lagen im Gleichgewicht. Sie notiert jeweils die Anzeige F, den waagerechten Abstand d vom Aufhängepunkt und die Tiefe h darunter (Abbildung und Tabelle). Der Faden ist masselos. Beantworte die folgenden Fragen."),
      },
      { // k2 dekor
        vars: { k: "4", W: { values: [48, 72, 96] } },
        figure: (v, f) => sarkacFig(f, v, { ad: FC(f, "dekor", "prop", "Kulisse") }),
        text: T("Bir tiyatro sahnesinde iple asılı bir dekor parçası, sahne görevlisinin elindeki yatay bir halatla yana çekilerek farklı konumlarda dengede tutuluyor. Halattaki kuvvet bir dinamometreyle ölçülüyor; dekorun asma noktasından yatay uzaklığı d ve derinliği h kaydediliyor (şekil ve tablo). Asma ipinin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "On a theatre stage a hanging prop is pulled sideways by a stagehand with a horizontal rope and held at different positions. The rope force is measured with a spring balance; the prop's horizontal distance d and depth h from the suspension point are recorded (figure and table). The hanging rope is massless. Answer the questions below.", "Auf einer Theaterbühne wird eine hängende Kulisse von einem Bühnenarbeiter mit einem waagerechten Seil seitlich gezogen und in verschiedenen Lagen gehalten. Die Seilkraft wird mit einem Kraftmesser gemessen; der waagerechte Abstand d und die Tiefe h vom Aufhängepunkt werden notiert (Abbildung und Tabelle). Das Halteseil ist masselos. Beantworte die folgenden Fragen."),
      },
      { // k3 top
        vars: { k: "2", W: { values: [2.4, 4.8] } },
        figure: (v, f) => sarkacFig(f, v, { ad: FC(f, "top", "ball", "Ball") }),
        text: T("Bir rüzgâr tünelinde iple asılı hafif bir top, yatay esen hava akımıyla yana itiliyor. Akımın topa uyguladığı yatay kuvvet F ayrıca ölçülüyor; her akım hızında topun asma noktasından yatay uzaklığı d ve derinliği h kaydediliyor (şekil ve tablo). İpin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "In a wind tunnel a light ball hanging on a string is pushed sideways by a horizontal airflow. The horizontal force F of the airflow on the ball is measured separately; for each airspeed the ball's horizontal distance d and depth h from the suspension point are recorded (figure and table). The string is massless. Answer the questions below.", "In einem Windkanal wird ein leichter Ball an einem Faden von einer waagerechten Strömung seitlich gedrückt. Die waagerechte Strömungskraft F auf den Ball wird getrennt gemessen; für jede Geschwindigkeit werden der waagerechte Abstand d und die Tiefe h vom Aufhängepunkt notiert (Abbildung und Tabelle). Der Faden ist masselos. Beantworte die folgenden Fragen."),
      },
      { // k4 demir bilye
        vars: { k: "1", W: { values: [3.6, 4.8] } },
        figure: (v, f) => sarkacFig(f, v, { ad: FC(f, "demir bilye", "iron ball", "Eisenkugel") }),
        text: T("İpe asılı bir demir bilye, yatay bir rayda kaydırılan güçlü bir mıknatısla yana çekiliyor. Mıknatısın bilyeye uyguladığı yatay kuvvet F bir kuvvet sensörüyle ölçülüyor; bilyenin asma noktasından yatay uzaklığı d ve derinliği h kaydediliyor (şekil ve tablo). İpin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "An iron ball on a string is pulled sideways by a strong magnet slid along a horizontal rail. The horizontal force F of the magnet on the ball is measured with a force sensor; the ball's horizontal distance d and depth h from the suspension point are recorded (figure and table). The string is massless. Answer the questions below.", "Eine Eisenkugel an einem Faden wird von einem starken Magneten, der auf einer waagerechten Schiene verschoben wird, seitlich gezogen. Die waagerechte Magnetkraft F wird mit einem Kraftsensor gemessen; der waagerechte Abstand d und die Tiefe h vom Aufhängepunkt werden notiert (Abbildung und Tabelle). Der Faden ist masselos. Beantworte die folgenden Fragen."),
      },
      { // k5 yük
        vars: { k: "8", W: { values: [2400, 4800] } },
        figure: (v, f) => sarkacFig(f, v, { ad: FC(f, "yük", "load", "Last") }),
        text: T("Bir şantiyede vincin kancasına çelik halatla asılı bir yük, bir işçinin yatay tuttuğu kılavuz halatla yana çekilerek farklı konumlarda dengede tutuluyor. Kılavuz halattaki kuvvet F ölçülüyor; yükün asma noktasından yatay uzaklığı d ve derinliği h kaydediliyor (şekil ve tablo). Halatların kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "On a building site a load hanging from a crane hook on a steel cable is pulled sideways by a worker with a horizontal guide rope and held at different positions. The guide-rope force F is measured; the load's horizontal distance d and depth h from the suspension point are recorded (figure and table). The ropes are massless. Answer the questions below.", "Auf einer Baustelle wird eine am Kranhaken hängende Last von einem Arbeiter mit einem waagerechten Führungsseil seitlich gezogen und in verschiedenen Lagen gehalten. Die Kraft F im Führungsseil wird gemessen; der waagerechte Abstand d und die Tiefe h der Last vom Aufhängepunkt werden notiert (Abbildung und Tabelle). Die Seile sind masselos. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 5) Hafif çubuk ve iple duvara tutturulan askı: ip gerilmesi, çubuk kuvveti — aile k1011-v12-cubuk-ip
  // =====================================================================================
  const cubukFig = (f, v, o) => {
    const s = f.svg(340, 210), wx = 50, ry = 150, R = Math.min(200, 110 / Math.tan(v.aci * RAD)), ex = wx + R, topY = ry - R * Math.tan(v.aci * RAD);
    s.add(f.duvar(wx, 20, 196, -1));
    s.add(f.line(wx, ry, ex, ry, "ln thick"), f.circle(wx + 3, ry, 4, "obj"), f.line(ex, ry, wx, topY, "ln"), f.dot(wx, topY, 3), f.dot(ex, ry, 3));
    s.add(f.line(ex, ry, ex, ry + 18, "ln"), f.rect(ex - 15, ry + 18, 30, 22, "obj", 2));
    s.add(f.text(ex - 30, ry - 6, v.aci + "°", { size: 11, cls: "mut", a: "end", halo: true }));
    s.add(f.text(wx + 8, topY + 4, FC(f, "ip", "rope", "Seil"), { size: 10, a: "start", cls: "mut", halo: true }));
    s.add(f.text(334, 16, `${o.ad}: m = ${f.n(v.m)} kg`, { size: 11, a: "end", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-cubuk-ip", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k1011-v12-cubuk-ip", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "10 * m / sn", decimals: 1,
        text: L3("İpteki gerilme kuvveti kaç N'dur? (g = 10 N/kg)", "What is the tension in the rope, in N? (g = 10 N/kg)", "Wie groß ist die Seilkraft in N? (g = 10 N/kg)"),
        partial: [{ points: 1, text: L3("Çubuğun ucundaki noktaya etki eden üç kuvveti doğru belirler.", "Identifies the three forces on the end point of the rod.", "Bestimmt die drei Kräfte am Stabende richtig.") }],
        solution: L3("Çubuğun ucunda ağırlık (aşağı), ip kuvveti (ip boyunca) ve çubuk kuvveti (yatay) kesişir. Düşeyde: T·sin{aci}° = m·g → T = {=10*m:0}/{sn} = {=10*m/sn:1} N.", "At the rod's end the weight (down), rope force (along the rope) and rod force (horizontal) meet. Vertically: T·sin{aci}° = m·g → T = {=10*m:0}/{sn} = {=10*m/sn:1} N.", "Am Stabende wirken Gewichtskraft (nach unten), Seilkraft (längs des Seils) und Stabkraft (waagerecht). Senkrecht: T·sin{aci}° = m·g → T = {=10*m:0}/{sn} = {=10*m/sn:1} N.") },
      { kind: "number", points: 2, unit: "N", answer: "10 * m * c / sn", decimals: 1,
        text: L3("Çubuğun, ucundaki noktaya uyguladığı kuvvet kaç N'dur?", "What force does the rod exert on its end point, in N?", "Welche Kraft übt der Stab auf seinen Endpunkt aus, in N?"),
        solution: L3("Yatayda: F = T·cos{aci}° = {=10*m/sn:1}·{c} = {=10*m*c/sn:1} N; çubuk ucu duvardan dışarı doğru iter.", "Horizontally: F = T·cos{aci}° = {=10*m/sn:1}·{c} = {=10*m*c/sn:1} N; the rod pushes the end point away from the wall.", "Waagerecht: F = T·cos{aci}° = {=10*m/sn:1}·{c} = {=10*m*c/sn:1} N; der Stab drückt den Endpunkt von der Wand weg.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Çubuk sıkıştırılır.", "The rod is compressed.", "Der Stab wird zusammengedrückt."), L3("Çubuk gerilir (çekilir).", "The rod is stretched (in tension).", "Der Stab wird gedehnt (auf Zug)."), L3("Çubuğa kuvvet etki etmez.", "No force acts on the rod.", "Auf den Stab wirkt keine Kraft.")),
        text: L3("Çubuk hangi etki altındadır?", "What load is the rod under?", "Wie wird der Stab belastet?"),
        solution: L3("İp, çubuğun ucunu duvara doğru çeker; dengede kalması için çubuk ucu duvardan dışarı itmelidir. Bu yüzden çubuk sıkıştırılır.", "The rope pulls the end towards the wall; for balance the rod must push the end outward, so the rod is compressed.", "Das Seil zieht das Ende zur Wand; für das Gleichgewicht muss der Stab nach außen drücken, also wird er zusammengedrückt.") },
      { kind: "number", points: 1, unit: "kg", answer: "Tmax * sn / 10", decimals: 1,
        text: L3("İp en çok {Tmax} N gerilmeye dayanabiliyorsa askıya en çok kaç kg'lık yük asılabilir?", "If the rope can withstand at most {Tmax} N, what is the largest mass that can hang, in kg?", "Wenn das Seil höchstens {Tmax} N aushält, welche Masse kann höchstens hängen, in kg?"),
        solution: L3("m·g = Tmax·sin{aci}° → m = {Tmax}·{sn}/10 = {=Tmax*sn/10:1} kg.", "m·g = Tmax·sin{aci}° → m = {Tmax}·{sn}/10 = {=Tmax*sn/10:1} kg.", "m·g = Tmax·sin{aci}° → m = {Tmax}·{sn}/10 = {=Tmax*sn/10:1} kg.") },
      { kind: "text",
        text: L3("İpin duvara bağlandığı nokta yukarı taşınırsa ip gerilmesi ve çubuk kuvveti nasıl değişir? Kuvvetlerin bileşenleriyle açıklayınız.", "If the rope's attachment point on the wall is moved higher, how do the rope tension and rod force change? Explain with force components.", "Wie ändern sich Seilkraft und Stabkraft, wenn der Befestigungspunkt des Seils an der Wand höher gesetzt wird? Erkläre mit Kraftkomponenten."),
        model: L3("Bağlantı noktası yükseldikçe ipin çubukla yaptığı açı büyür. İpin düşey bileşeni her zaman ağırlığa ({=10*m:0} N) eşit olmak zorundadır; açı büyüdükçe sinüs arttığından aynı düşey bileşen için daha küçük T yeter. İpin yatay bileşeni T·cos azalır ve çubuk kuvveti ona eşit olduğundan o da azalır. Yani bağlantıyı yükseltmek hem ipi hem çubuğu daha az zorlar.", "As the attachment rises, the angle between rope and rod grows. The rope's vertical component must always equal the weight ({=10*m:0} N); with a larger sine a smaller T is enough. The rope's horizontal component T·cos shrinks, and the rod force equals it, so it shrinks too. Raising the attachment strains both rope and rod less.", "Je höher der Befestigungspunkt, desto größer der Winkel zwischen Seil und Stab. Die senkrechte Seilkomponente muss stets der Gewichtskraft ({=10*m:0} N) gleichen; mit größerem Sinus reicht ein kleineres T. Die waagerechte Komponente T·cos wird kleiner, und die Stabkraft ist ihr gleich, also sinkt auch sie. Höher befestigen entlastet Seil und Stab."),
        rubric: [
          { points: 1, text: L3("Düşey bileşenin ağırlığa eşit kalması gerektiğini belirtir.", "States that the vertical component must stay equal to the weight.", "Gibt an, dass die senkrechte Komponente gleich der Gewichtskraft bleiben muss.") },
          { points: 1, text: L3("Açı büyüyünce T'nin azaldığını açıklar.", "Explains that T decreases as the angle grows.", "Erklärt, dass T mit wachsendem Winkel sinkt.") },
          { points: 1, text: L3("Çubuk kuvvetinin yatay bileşene eşit olup azaldığını belirtir.", "States that the rod force equals the horizontal component and decreases.", "Gibt an, dass die Stabkraft der waagerechten Komponente gleicht und sinkt.") },
        ] },
    ],
    scenarios: [
      { // k1 kitap rafı
        vars: { rot: "0", ans: "1", aci: "37", sn: "0.6", c: "0.8", Tmax: "300", m: { values: [3, 6, 9] } },
        figure: (v, f) => cubukFig(f, v, { ad: FC(f, "kitap rafı", "bookshelf", "Bücherregal") }),
        text: T("Bir kitap rafının ucu, duvara menteşeyle bağlı hafif yatay bir çubukla ve çubuğun ucundan duvara uzanan bir iple taşınıyor; rafın yükü çubuğun ucuna asılmış gibi düşünülebilir (şekil). İp çubukla {aci}° açı yapıyor. Aşağıdaki soruları cevaplayınız.", "The end of a bookshelf is carried by a light horizontal rod hinged to the wall and a rope from the rod's end to the wall; the shelf's load can be treated as hanging from the rod's end (figure). The rope makes {aci}° with the rod. Answer the questions below.", "Das Ende eines Bücherregals wird von einem leichten waagerechten Stab, der an der Wand gelenkig befestigt ist, und einem Seil vom Stabende zur Wand getragen; die Last kann man sich am Stabende hängend denken (Abbildung). Das Seil bildet {aci}° mit dem Stab. Beantworte die folgenden Fragen."),
      },
      { // k2 dükkân tabelası
        vars: { rot: "1", ans: "3", aci: "37", sn: "0.6", c: "0.8", Tmax: "600", m: { values: [12, 18] } },
        figure: (v, f) => cubukFig(f, v, { ad: FC(f, "dükkân tabelası", "shop sign", "Ladenschild") }),
        text: T("Bir dükkânın tabelası, duvara menteşeyle bağlı hafif yatay bir demir çubuğun ucuna asılmış; çubuğun ucu bir çelik tel ile duvara bağlanmış (şekil). Tel çubukla {aci}° açı yapıyor. Aşağıdaki soruları cevaplayınız.", "A shop sign hangs from the end of a light horizontal iron rod hinged to the wall; the rod's end is tied to the wall with a steel wire (figure). The wire makes {aci}° with the rod. Answer the questions below.", "Ein Ladenschild hängt am Ende eines leichten waagerechten Eisenstabs, der an der Wand gelenkig befestigt ist; das Stabende ist mit einem Stahldraht an der Wand befestigt (Abbildung). Der Draht bildet {aci}° mit dem Stab. Beantworte die folgenden Fragen."),
      },
      { // k3 saksı askısı
        vars: { rot: "2", ans: "2", aci: "53", sn: "0.8", c: "0.6", Tmax: "200", m: { values: [4, 8] } },
        figure: (v, f) => cubukFig(f, v, { ad: FC(f, "saksı askısı", "plant hanger", "Blumenampel") }),
        text: T("Balkon duvarına menteşeyle bağlı hafif yatay bir çubuğun ucuna bir saksı asılmış; çubuğun ucu bir iple duvara bağlanmış (şekil). İp çubukla {aci}° açı yapıyor. Aşağıdaki soruları cevaplayınız.", "A flowerpot hangs from the end of a light horizontal rod hinged to a balcony wall; the rod's end is tied to the wall with a rope (figure). The rope makes {aci}° with the rod. Answer the questions below.", "Ein Blumentopf hängt am Ende eines leichten waagerechten Stabs, der an einer Balkonwand gelenkig befestigt ist; das Stabende ist mit einem Seil an der Wand befestigt (Abbildung). Das Seil bildet {aci}° mit dem Stab. Beantworte die folgenden Fragen."),
      },
      { // k4 duvar lambası
        vars: { rot: "0", ans: "1", aci: "53", sn: "0.8", c: "0.6", Tmax: "800", m: { values: [12, 16, 20] } },
        figure: (v, f) => cubukFig(f, v, { ad: FC(f, "duvar lambası", "wall lamp", "Wandlaterne") }),
        text: T("Tarihî bir sokakta bir lamba, bina duvarına menteşeyle bağlı hafif yatay bir kolun ucuna asılmış; kolun ucu bir zincirle duvara bağlanmış (şekil). Zincir kolla {aci}° açı yapıyor ve zincirin kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "On a historic street a lamp hangs from the end of a light horizontal arm hinged to a building wall; the arm's end is tied to the wall with a chain (figure). The chain makes {aci}° with the arm and its mass is negligible. Answer the questions below.", "In einer historischen Straße hängt eine Laterne am Ende eines leichten waagerechten Arms, der an einer Hauswand gelenkig befestigt ist; das Armende ist mit einer Kette an der Wand befestigt (Abbildung). Die Kette bildet {aci}° mit dem Arm, ihre Masse ist vernachlässigbar. Beantworte die folgenden Fragen."),
      },
      { // k5 bisiklet askısı
        vars: { rot: "1", ans: "3", aci: "37", sn: "0.6", c: "0.8", Tmax: "900", m: { values: [15, 21] } },
        figure: (v, f) => cubukFig(f, v, { ad: FC(f, "bisiklet askısı", "bike hanger", "Fahrradhalter") }),
        text: T("Bir garajda bisiklet, duvara menteşeyle bağlı hafif yatay bir çubuğun ucuna kancayla asılıyor; çubuğun ucu bir halatla duvara bağlı (şekil). Halat çubukla {aci}° açı yapıyor. Aşağıdaki soruları cevaplayınız.", "In a garage a bicycle hangs on a hook at the end of a light horizontal rod hinged to the wall; the rod's end is tied to the wall with a rope (figure). The rope makes {aci}° with the rod. Answer the questions below.", "In einer Garage hängt ein Fahrrad an einem Haken am Ende eines leichten waagerechten Stabs, der an der Wand gelenkig befestigt ist; das Stabende ist mit einem Seil an der Wand befestigt (Abbildung). Das Seil bildet {aci}° mit dem Stab. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 6) Halkaya etki eden üç kuvvet dengede: kapalı kuvvet üçgeninden açı — aile k1011-v12-kapali-ucgen
  //    Kenarlar (a, b, c)·k; F1 ile F2 arasındaki açı cos φ = (c² − a² − b²)/(2ab) → 60° ya da 120°
  // =====================================================================================
  const ucgenFig = (f, v, o) => {
    const s = f.svg(340, 220), cx = 150, cy = 120, u = 82 / Math.max(v.a, v.b, v.c);
    const phi = Math.acos((v.c * v.c - v.a * v.a - v.b * v.b) / (2 * v.a * v.b));
    const F1 = [v.a * u, 0], F2 = [v.b * u * Math.cos(phi), -v.b * u * Math.sin(phi)], F3 = [-(F1[0] + F2[0]), -(F1[1] + F2[1])];
    const ok = (V, ad, val) => {
      const L = Math.hypot(V[0], V[1]), ex = cx + V[0], ey = cy + V[1];
      s.add(f.arrow(cx, cy, ex, ey, "acc"), f.text(ex + 14 * V[0] / L, ey + 14 * V[1] / L + 4, `${ad} = ${f.n(val)} N`, { size: 11, cls: "b", halo: true, a: V[0] < -5 ? "end" : V[0] > 5 ? "start" : "middle" }));
    };
    ok(F1, "F₁", v.a * v.k); ok(F2, "F₂", v.b * v.k); ok(F3, "F₃", v.c * v.k);
    const r = 22, p = (t) => `${cx + r * Math.cos(t)},${cy - r * Math.sin(t)}`;
    s.add(f.path(`M ${p(0)} A ${r} ${r} 0 0 0 ${p(phi)}`, "thin"), f.text(cx + 34 * Math.cos(phi / 2), cy - 34 * Math.sin(phi / 2) + 4, "θ", { size: 12, halo: true }));
    s.add(f.circle(cx, cy, 6, "obj"), f.text(8, 16, o.ad, { size: 11, a: "start", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-kapali-ucgen", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k1011-v12-kapali-ucgen", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "c * k", decimals: 0,
        text: L3("F₁ ile F₂ kuvvetlerinin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of F₁ and F₂, in N?", "Wie groß ist die Resultierende von F₁ und F₂ in N?"),
        solution: L3("Halka dengede olduğundan F₁ + F₂ = −F₃; bileşkenin büyüklüğü F₃ = {=c*k:0} N'dur.", "The ring is in equilibrium, so F₁ + F₂ = −F₃; the resultant's magnitude is F₃ = {=c*k:0} N.", "Der Ring ist im Gleichgewicht, also F₁ + F₂ = −F₃; die Resultierende hat den Betrag F₃ = {=c*k:0} N.") },
      { kind: "number", points: 2, unit: "°", answer: "acos((c*c - a*a - b*b) / (2*a*b))", decimals: 0,
        text: L3("F₁ ile F₂ arasındaki θ açısı kaç derecedir?", "What is the angle θ between F₁ and F₂, in degrees?", "Wie groß ist der Winkel θ zwischen F₁ und F₂ in Grad?"),
        partial: [{ points: 1, text: L3("F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ bağıntısını kurar.", "Sets up F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ.", "Stellt F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ auf.") }],
        solution: L3("F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ → cos θ = ({=c*c*k*k:0} − {=a*a*k*k:0} − {=b*b*k*k:0})/(2·{=a*k:0}·{=b*k:0}) = {=(c*c-a*a-b*b)/(2*a*b):1} → θ = {=acos((c*c-a*a-b*b)/(2*a*b)):0}°.", "F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ → cos θ = ({=c*c*k*k:0} − {=a*a*k*k:0} − {=b*b*k*k:0})/(2·{=a*k:0}·{=b*k:0}) = {=(c*c-a*a-b*b)/(2*a*b):1} → θ = {=acos((c*c-a*a-b*b)/(2*a*b)):0}°.", "F₃² = F₁² + F₂² + 2·F₁·F₂·cos θ → cos θ = ({=c*c*k*k:0} − {=a*a*k*k:0} − {=b*b*k*k:0})/(2·{=a*k:0}·{=b*k:0}) = {=(c*c-a*a-b*b)/(2*a*b):1} → θ = {=acos((c*c-a*a-b*b)/(2*a*b)):0}°.") },
      { kind: "number", points: 1, unit: "N", answer: "a * k", decimals: 0,
        text: L3("F₁ kuvveti ortadan kalkarsa halkaya etki eden net kuvvet kaç N olur?", "If F₁ is removed, what is the net force on the ring, in N?", "Wenn F₁ wegfällt, wie groß ist die Nettokraft auf den Ring in N?"),
        solution: L3("Kalan iki kuvvetin bileşkesi −F₁'e eşittir: {=a*k:0} N.", "The resultant of the remaining two equals −F₁: {=a*k:0} N.", "Die Resultierende der beiden übrigen ist −F₁: {=a*k:0} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("F₁ kuvvetinin tersi yönünde", "Opposite to F₁", "Entgegen F₁"), L3("F₁ kuvveti yönünde", "Along F₁", "In Richtung von F₁"), L3("F₂ ile F₃ arasındaki açıyı ortalayan yönde, F₁'den bağımsız", "Along the bisector of F₂ and F₃, independent of F₁", "Entlang der Winkelhalbierenden von F₂ und F₃, unabhängig von F₁")),
        text: L3("F₁ ortadan kalktığında halka hangi yönde hızlanmaya başlar?", "When F₁ is removed, in which direction does the ring start to accelerate?", "In welche Richtung beginnt der Ring zu beschleunigen, wenn F₁ wegfällt?"),
        solution: L3("Net kuvvet F₂ + F₃ = −F₁ olduğundan halka F₁'in tersi yönünde hızlanır.", "The net force is F₂ + F₃ = −F₁, so the ring accelerates opposite to F₁.", "Die Nettokraft ist F₂ + F₃ = −F₁, also beschleunigt der Ring entgegen F₁.") },
      { kind: "text",
        text: L3("Üç kuvvetin uç uca eklenmesiyle elde edilen çizimin dengeyi nasıl kanıtladığını açıklayınız. Büyüklükleri {=a*k:0} N, {=b*k:0} N ve {=(a+b+2)*k:0} N olan üç kuvvetin bir cismi neden hiçbir açıyla dengede tutamayacağını yazınız.", "Explain how the tip-to-tail drawing of the three forces proves equilibrium. Explain why three forces of {=a*k:0} N, {=b*k:0} N and {=(a+b+2)*k:0} N can never hold an object in equilibrium, whatever the angles.", "Erkläre, wie das Aneinanderreihen der drei Kräfte das Gleichgewicht belegt. Erkläre, warum drei Kräfte von {=a*k:0} N, {=b*k:0} N und {=(a+b+2)*k:0} N einen Körper bei keinem Winkel im Gleichgewicht halten können."),
        model: L3("Kuvvetler ölçekli olarak uç uca eklendiğinde son okun ucu ilk okun başlangıcına döner, yani kapalı bir üçgen oluşur; bu, bileşkenin sıfır olduğunu ve halkanın dengede olduğunu gösterir. Kapalı üçgende bir kenar diğer ikisinin toplamından büyük olamaz. {=(a+b+2)*k:0} N, {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N'dan büyük olduğu için üçgen kapanamaz; bileşke en az {=2*k:0} N kalır ve cisim dengede tutulamaz.", "Drawn to scale tip to tail, the last arrow ends where the first began: a closed triangle, so the resultant is zero and the ring is in equilibrium. In a closed triangle no side can exceed the sum of the other two. {=(a+b+2)*k:0} N is larger than {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N, so the triangle cannot close; the resultant stays at least {=2*k:0} N and there is no equilibrium.", "Maßstäblich aneinandergereiht endet der letzte Pfeil am Anfang des ersten: ein geschlossenes Dreieck, also ist die Resultierende null und der Ring im Gleichgewicht. In einem geschlossenen Dreieck ist keine Seite größer als die Summe der beiden anderen. {=(a+b+2)*k:0} N ist größer als {=a*k:0} + {=b*k:0} = {=(a+b)*k:0} N, das Dreieck schließt sich nicht; die Resultierende bleibt mindestens {=2*k:0} N, kein Gleichgewicht."),
        rubric: [
          { points: 1, text: L3("Kapalı çokgenin sıfır bileşke anlamına geldiğini belirtir.", "States that a closed polygon means zero resultant.", "Gibt an, dass ein geschlossenes Vieleck Resultierende null bedeutet.") },
          { points: 1, text: L3("Üçgen eşitsizliğini kullanır.", "Uses the triangle inequality.", "Nutzt die Dreiecksungleichung.") },
          { points: 1, text: L3("Kalan en küçük bileşkeyi ya da dengesizliği sayıyla gösterir.", "Shows the smallest remaining resultant or the imbalance numerically.", "Zeigt die kleinste verbleibende Resultierende oder das Ungleichgewicht rechnerisch.") },
        ] },
    ],
    scenarios: [
      { // k1 deney halkası
        vars: { rot: "0", ans: "1", a: "3", b: "5", c: "7", k: { values: [2, 3, 4] } },
        figure: (v, f) => ucgenFig(f, v, { ad: FC(f, "deney halkası", "lab ring", "Laborring") }),
        text: T("Bir laboratuvarda küçük bir metal halka, yatay bir masa üzerinde üç dinamometreyle farklı yönlerde çekiliyor ve halka hareketsiz kalıyor. Dinamometrelerin gösterdiği kuvvetler şekilde verilmiştir; masanın sürtünmesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "In a lab a small metal ring on a horizontal table is pulled in different directions by three spring balances and stays at rest. The balance readings are shown in the figure; friction with the table is negligible. Answer the questions below.", "Im Labor wird ein kleiner Metallring auf einem waagerechten Tisch von drei Kraftmessern in verschiedene Richtungen gezogen und bleibt in Ruhe. Die Anzeigen stehen in der Abbildung; die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen."),
      },
      { // k2 üç yönlü halat
        vars: { rot: "1", ans: "3", a: "5", b: "8", c: "7", k: { values: [20, 30] } },
        figure: (v, f) => ucgenFig(f, v, { ad: FC(f, "üç yönlü halat", "three-way rope", "Dreiwege-Seil") }),
        text: T("Bir yaz kampında üç takım, ortadaki demir halkaya bağlı üç halatı farklı yönlerde çekiyor; halka bir süre yerinde kalıyor. Halatlardaki kuvvetler şekilde verilmiştir (kuvvetler yere paralel düşünülecek). Aşağıdaki soruları cevaplayınız.", "At a summer camp three teams pull three ropes tied to a central iron ring in different directions; for a while the ring does not move. The rope forces are shown in the figure (treat them as parallel to the ground). Answer the questions below.", "In einem Sommerlager ziehen drei Teams an drei Seilen, die an einem Eisenring in der Mitte befestigt sind; der Ring bleibt eine Weile stehen. Die Seilkräfte stehen in der Abbildung (parallel zum Boden). Beantworte die folgenden Fragen."),
      },
      { // k3 şamandıra
        vars: { rot: "2", ans: "2", a: "3", b: "8", c: "7", k: { values: [100, 200] } },
        figure: (v, f) => ucgenFig(f, v, { ad: FC(f, "şamandıra", "buoy", "Boje") }),
        text: T("Bir limanda bir şamandıra iki bağlama halatı ile tutuluyor; şamandıraya ayrıca su akıntısı yatay bir kuvvet uyguluyor. Şamandıra yerinde duruyor. Yatay düzlemdeki üç kuvvet şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.", "In a harbour a buoy is held by two mooring lines, and the current also pushes it horizontally. The buoy stays in place. The three horizontal forces are shown in the figure. Answer the questions below.", "In einem Hafen wird eine Boje von zwei Festmacherleinen gehalten; zusätzlich drückt die Strömung waagerecht auf sie. Die Boje bleibt an ihrem Platz. Die drei waagerechten Kräfte stehen in der Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k4 çadır halkası
        vars: { rot: "0", ans: "1", a: "7", b: "8", c: "13", k: { values: [10, 20] } },
        figure: (v, f) => ucgenFig(f, v, { ad: FC(f, "çadır halkası", "tent ring", "Zeltring") }),
        text: T("Büyük bir çadırın tepesindeki halka, yatay düzlemde üç gergi ipiyle çekiliyor ve yerinde kalıyor. İplerin halkaya uyguladığı kuvvetlerin yatay düzlemdeki büyüklükleri şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.", "The ring at the top of a large tent is pulled in a horizontal plane by three guy ropes and stays in place. The horizontal forces of the ropes on the ring are shown in the figure. Answer the questions below.", "Der Ring an der Spitze eines großen Zelts wird in einer waagerechten Ebene von drei Abspannseilen gezogen und bleibt an seinem Platz. Die waagerechten Seilkräfte auf den Ring stehen in der Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k5 kuvvet masası
        vars: { rot: "1", ans: "3", a: "8", b: "3", c: "7", k: { values: [1, 2] } },
        figure: (v, f) => ucgenFig(f, v, { ad: FC(f, "kuvvet masası", "force table", "Krafttisch") }),
        text: T("Bir kuvvet masasının ortasındaki halkaya bağlı üç ip, makaralardan geçerek asılı ağırlıklara bağlanmıştır; halka masanın tam ortasında duruyor. İplerin halkaya uyguladığı kuvvetler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.", "Three strings tied to the ring at the centre of a force table pass over pulleys to hanging weights; the ring rests exactly at the centre. The string forces on the ring are shown in the figure. Answer the questions below.", "Drei Fäden am Ring in der Mitte eines Krafttischs laufen über Rollen zu hängenden Gewichten; der Ring ruht genau in der Mitte. Die Fadenkräfte auf den Ring stehen in der Abbildung. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 7) Dengedeki halkayı tutan üç dinamometreden birinin hatalı olduğunu bileşenlerle bulma — aile k1011-v12-olcum-denetim
  //    D₁ +x yönünde 5u·cos α, D₂ +y yönünde 5u·sin α + e (hatalı), D₃ −x'in α altında 5u
  // =====================================================================================
  const denetimFig = (f, v, o) => {
    const s = f.svg(340, 220), cx = 150, cy = 118, R = 80;
    const d1 = 5 * v.u * v.c, d2 = 5 * v.u * v.sn + v.e, d3 = 5 * v.u;
    s.add(f.dashed(40, cy, 290, cy), f.dashed(cx, 26, cx, 206), f.text(292, cy + 16, "x", { size: 11, a: "start", cls: "mut" }), f.text(cx + 6, 24, "y", { size: 11, a: "start", cls: "mut" }));
    const ex3 = cx - R * v.c, ey3 = cy + R * v.sn;
    s.add(f.arrow(cx, cy, cx + R, cy, "acc"), f.arrow(cx, cy, cx, cy - R, "acc"), f.arrow(cx, cy, ex3, ey3, "acc"));
    s.add(f.text(cx + R + 4, cy - 10, `D₁: ${f.n(d1)} N`, { size: 11, a: "start", cls: "b", halo: true }), f.text(cx + 8, cy - R + 6, `D₂: ${f.n(d2)} N`, { size: 11, a: "start", cls: "b", halo: true }), f.text(ex3 - 6, ey3 + 14, `D₃: ${f.n(d3)} N`, { size: 11, a: "end", cls: "b", halo: true }));
    const r = 30, a = v.aci * RAD;
    s.add(f.path(`M ${cx - r},${cy} A ${r} ${r} 0 0 0 ${cx - r * Math.cos(a)},${cy + r * Math.sin(a)}`, "thin"), f.text(cx - 44, cy + 20, v.aci + "°", { size: 10, a: "end", cls: "mut", halo: true }));
    s.add(f.circle(cx, cy, 6, "obj"), f.text(334, 16, o.ad, { size: 11, a: "end", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-olcum-denetim", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k1011-v12-olcum-denetim", type: "yazili", skills: ["veri", "hesap", "gerekce", "deney"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "5 * u * c - 5 * u * c", decimals: 1,
        text: L3("Okunan değerlere göre kuvvetlerin x bileşenlerinin toplamı kaç N'dur?", "From the readings, what is the sum of the x components of the forces, in N?", "Wie groß ist laut den Anzeigen die Summe der x-Komponenten in N?"),
        solution: L3("ΣFx = D₁ − D₃·cos{aci}° = {=5*u*c:1} − {=5*u:1}·{c} = 0 N.", "ΣFx = D₁ − D₃·cos{aci}° = {=5*u*c:1} − {=5*u:1}·{c} = 0 N.", "ΣFx = D₁ − D₃·cos{aci}° = {=5*u*c:1} − {=5*u:1}·{c} = 0 N.") },
      { kind: "number", points: 2, unit: "N", answer: "e", decimals: 1,
        text: L3("Okunan değerlere göre kuvvetlerin y bileşenlerinin toplamı kaç N'dur? (Yukarı yön pozitif)", "From the readings, what is the sum of the y components, in N? (Up is positive)", "Wie groß ist laut den Anzeigen die Summe der y-Komponenten in N? (Nach oben positiv)"),
        partial: [{ points: 1, text: L3("D₃'ün y bileşenini doğru hesaplar.", "Finds the y component of D₃ correctly.", "Berechnet die y-Komponente von D₃ richtig.") }],
        solution: L3("ΣFy = D₂ − D₃·sin{aci}° = {=5*u*sn+e:1} − {=5*u:1}·{sn} = {=e:1} N.", "ΣFy = D₂ − D₃·sin{aci}° = {=5*u*sn+e:1} − {=5*u:1}·{sn} = {=e:1} N.", "ΣFy = D₂ − D₃·sin{aci}° = {=5*u*sn+e:1} − {=5*u:1}·{sn} = {=e:1} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("D₂", "D₂", "D₂"), L3("D₁", "D₁", "D₁"), L3("D₃", "D₃", "D₃")),
        text: L3("Dinamometrelerden yalnızca biri hatalı ölçüm yapıyorsa hangisidir?", "If only one of the balances reads wrongly, which one is it?", "Wenn nur ein Kraftmesser falsch anzeigt, welcher ist es?"),
        solution: L3("Halka durduğu için gerçek bileşke sıfırdır. x toplamı tutuyor, y toplamı tutmuyor. D₃ hatalı olsaydı x toplamı da bozulurdu; D₁ yalnızca x'i etkiler. Yalnızca y'yi etkileyen D₂ hatalıdır.", "The ring is at rest, so the true resultant is zero. The x sum checks out, the y sum does not. If D₃ were wrong the x sum would be off too; D₁ only affects x. D₂, which only affects y, is faulty.", "Der Ring ruht, die wahre Resultierende ist null. Die x-Summe stimmt, die y-Summe nicht. Wäre D₃ falsch, stimmte auch x nicht; D₁ wirkt nur auf x. Der nur auf y wirkende D₂ ist fehlerhaft.") },
      { kind: "number", points: 1, unit: "N", answer: "5 * u * sn", decimals: 1,
        text: L3("Hatalı dinamometre doğru ölçseydi kaç N gösterirdi?", "What would the faulty balance read if it worked correctly, in N?", "Was würde der fehlerhafte Kraftmesser bei richtiger Messung anzeigen, in N?"),
        solution: L3("D₂ = D₃·sin{aci}° = {=5*u:1}·{sn} = {=5*u*sn:1} N.", "D₂ = D₃·sin{aci}° = {=5*u:1}·{sn} = {=5*u*sn:1} N.", "D₂ = D₃·sin{aci}° = {=5*u:1}·{sn} = {=5*u*sn:1} N.") },
      { kind: "text",
        text: L3("Hatalı dinamometreyi bulmak için kullandığınız kanıtı açıklayınız. Hatanın ölçüm hatası mı yoksa halkanın gerçekten hareket etmesi mi olduğuna nasıl karar verirdiniz?", "Explain the evidence you used to find the faulty balance. How would you decide whether the mismatch is a measurement error or the ring really moving?", "Erkläre den Beleg, mit dem du den fehlerhaften Kraftmesser gefunden hast. Wie würdest du entscheiden, ob ein Messfehler vorliegt oder der Ring sich wirklich bewegt?"),
        model: L3("Halka durgun kaldığına göre kesişen üç kuvvetin bileşkesi sıfır olmalıdır, yani hem x hem y bileşenleri ayrı ayrı sıfır toplanmalıdır. Okunan değerlerde x toplamı sıfır, y toplamı {=e:1} N çıktı. Bu fark yalnızca y yönündeki ölçeğe bağlı D₂'den gelebilir. Halka gözle görülür biçimde hareket etmiyor ve dinamometreler sıfırlanıp ölçüm tekrarlandığında fark değişmeden kalıyorsa sorun D₂'nin sıfır ayarındadır; D₂ boşta {=e:1} N gösteriyorsa bu kesinleşir.", "The ring stays at rest, so the resultant of the three concurrent forces must be zero: x and y components must each sum to zero. The readings give 0 in x but {=e:1} N in y. That mismatch can only come from D₂, which acts only along y. If the ring visibly does not move and the difference persists when the measurement is repeated, the fault is D₂'s zero setting; it is confirmed if D₂ reads {=e:1} N with no load.", "Der Ring ruht, also muss die Resultierende der drei Kräfte null sein: x- und y-Komponenten müssen jeweils null ergeben. Die Anzeigen liefern in x null, in y aber {=e:1} N. Diese Abweichung kann nur von D₂ kommen, der nur in y wirkt. Bewegt sich der Ring sichtbar nicht und bleibt die Abweichung bei Wiederholung bestehen, liegt der Fehler in der Nullstellung von D₂; bestätigt wird das, wenn D₂ ohne Last {=e:1} N anzeigt."),
        rubric: [
          { points: 1, text: L3("Durgun halkada bileşkenin sıfır olması gerektiğini kullanır.", "Uses that the resultant on a ring at rest must be zero.", "Nutzt, dass die Resultierende am ruhenden Ring null sein muss.") },
          { points: 1, text: L3("Farkın yalnızca y yönünde çıktığını D₂'ye bağlar.", "Links the y-only mismatch to D₂.", "Führt die nur in y auftretende Abweichung auf D₂ zurück.") },
          { points: 1, text: L3("Tekrar ölçüm ya da boşta sıfır kontrolü gibi bir doğrulama önerir.", "Proposes a check such as repeating the measurement or checking the zero with no load.", "Schlägt eine Prüfung vor, etwa Wiederholung oder Nullkontrolle ohne Last.") },
        ] },
    ],
    scenarios: [
      { // k1 deney 1
        vars: { rot: "0", ans: "1", aci: "37", sn: "0.6", c: "0.8", e: "0.5", u: { values: [1, 2] } },
        figure: (v, f) => denetimFig(f, v, { ad: FC(f, "masa deneyi", "table trial", "Tischversuch") }),
        text: T("Bir fizik laboratuvarında yatay masadaki küçük bir halka, üç dinamometreyle şekildeki yönlerde çekiliyor ve halka hareketsiz kalıyor. Öğrenciler dinamometrelerin gösterdiği değerleri şekildeki gibi kaydediyor; masanın sürtünmesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "In a physics lab a small ring on a horizontal table is pulled by three spring balances in the directions shown and stays at rest. The students record the readings shown in the figure; table friction is negligible. Answer the questions below.", "Im Physiklabor wird ein kleiner Ring auf einem waagerechten Tisch von drei Kraftmessern in die gezeigten Richtungen gezogen und bleibt in Ruhe. Die Schüler notieren die Anzeigen wie in der Abbildung; die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen."),
      },
      { // k2 deney 2
        vars: { rot: "1", ans: "3", aci: "53", sn: "0.8", c: "0.6", e: "-0.4", u: { values: [2, 3] } },
        figure: (v, f) => denetimFig(f, v, { ad: FC(f, "cam levha deneyi", "glass-plate trial", "Glasplattenversuch") }),
        text: T("Bir öğrenci grubu, yatay bir cam levha üzerindeki hafif bir halkayı üç dijital kuvvet ölçerle şekildeki yönlerde çekip sabit tutuyor ve ölçerlerin gösterdiği değerleri şekildeki gibi kaydediyor. Levhanın sürtünmesi önemsizdir. Aşağıdaki soruları cevaplayınız.", "A group of students holds a light ring on a horizontal glass plate still by pulling it with three digital force meters in the directions shown, and records the readings shown in the figure. Friction with the plate is negligible. Answer the questions below.", "Eine Schülergruppe hält einen leichten Ring auf einer waagerechten Glasplatte mit drei digitalen Kraftmessern in den gezeigten Richtungen fest und notiert die Anzeigen wie in der Abbildung. Die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen."),
      },
      { // k3 bağlantı testi
        vars: { rot: "2", ans: "2", aci: "37", sn: "0.6", c: "0.8", e: "1", u: { values: [4, 5] } },
        figure: (v, f) => denetimFig(f, v, { ad: FC(f, "bağlantı testi", "joint test", "Knotentest") }),
        text: T("Bir atölyede çelik bir bağlantı halkasının dayanımı denenirken halka, yatay düzlemde üç gergi koluyla şekildeki yönlerde çekiliyor ve halka yerinden oynamıyor. Kollardaki kuvvet ölçerlerin gösterdiği değerler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.", "In a workshop a steel connecting ring is tested by pulling it in a horizontal plane with three tension arms in the directions shown; the ring does not move. The arms' force-meter readings are shown in the figure. Answer the questions below.", "In einer Werkstatt wird ein stählerner Verbindungsring geprüft: Drei Spannarme ziehen ihn in einer waagerechten Ebene in die gezeigten Richtungen, der Ring bewegt sich nicht. Die Anzeigen der Kraftmesser stehen in der Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k4 köprü modeli
        vars: { rot: "0", ans: "1", aci: "53", sn: "0.8", c: "0.6", e: "-2", u: { values: [10, 20] } },
        figure: (v, f) => denetimFig(f, v, { ad: FC(f, "köprü modeli", "bridge model", "Brückenmodell") }),
        text: T("Bir köprü modelinin üst düğüm noktasına bağlı üç gergi telindeki kuvvetler, sensörlerle ölçülüyor; teller düğümü yatay düzlemde şekildeki yönlerde çekiyor ve düğüm hareketsiz. Sensörlerin gösterdiği değerler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.", "The forces in three tension wires attached to a joint of a bridge model are measured with sensors; the wires pull the joint in a horizontal plane in the directions shown, and the joint does not move. The sensor readings are shown in the figure. Answer the questions below.", "Die Kräfte in drei Spanndrähten an einem Knoten eines Brückenmodells werden mit Sensoren gemessen; die Drähte ziehen den Knoten in einer waagerechten Ebene in die gezeigten Richtungen, der Knoten ruht. Die Sensoranzeigen stehen in der Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k5 deney 3
        vars: { rot: "1", ans: "3", aci: "37", sn: "0.6", c: "0.8", e: "0.6", u: { values: [3, 6] } },
        figure: (v, f) => denetimFig(f, v, { ad: FC(f, "kuvvet masası deneyi", "force-table trial", "Krafttischversuch") }),
        text: T("Bir öğrenci, kuvvet masasının ortasındaki halkayı üç dinamometreyle şekildeki yönlerde çekerek halkayı tam ortada tutuyor ve dinamometrelerin gösterdiği değerleri şekildeki gibi kaydediyor. Sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız.", "A student keeps the ring at the centre of a force table exactly in the middle by pulling it with three spring balances in the directions shown, and records the readings shown in the figure. Friction is negligible. Answer the questions below.", "Ein Schüler hält den Ring eines Krafttischs mit drei Kraftmessern in den gezeigten Richtungen genau in der Mitte und notiert die Anzeigen wie in der Abbildung. Reibung ist vernachlässigbar. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 8) İki makaradan geçen ipin ortasına asılan cisim: sehim ve denge sınırı — aile k1011-v12-makara-sehim
  //    Uçlarda M, ortada m = 2M·sin θ; T = M·g, h = (d/2)·tan θ
  // =====================================================================================
  const sehimFig = (f, v, o) => {
    const s = f.svg(340, 220), tn = v.sn / v.c, hw = Math.min(110, 100 / tn), cx = 170, py = 40, r = 10, x1 = cx - hw, x2 = cx + hw, my = py + hw * tn;
    s.add(f.tavan(x1 - 30, x2 + 30, 18), f.line(x1, 18, x1, py, "ln"), f.line(x2, 18, x2, py, "ln"));
    s.add(f.circle(x1, py, r, "obj"), f.circle(x2, py, r, "obj"), f.dot(x1, py, 2), f.dot(x2, py, 2));
    s.add(f.line(x1, py + r * 0.0, cx, my, "ln"), f.line(x2, py, cx, my, "ln"), f.dot(cx, my, 3));
    s.add(f.line(x1 - r, py, x1 - r, py + 80, "ln"), f.line(x2 + r, py, x2 + r, py + 80, "ln"));
    s.add(f.rect(x1 - r - 13, py + 80, 26, 24, "obj", 2), f.rect(x2 + r - 13, py + 80, 26, 24, "obj", 2), f.text(x1 - r, py + 96, "M", { size: 11, cls: "b" }), f.text(x2 + r, py + 96, "M", { size: 11, cls: "b" }));
    s.add(f.line(cx, my, cx, my + 14, "ln"), f.rect(cx - 13, my + 14, 26, 22, "obj", 2), f.text(cx, my + 29, "m", { size: 11, cls: "b" }));
    s.add(f.dashed(x1, py, x2, py), f.text(x1 + 38, py + 14, "θ", { size: 11, halo: true }), f.dimH(x1, x2, 196, "d"));
    s.add(f.text(8, 214, o.ad, { size: 11, a: "start", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-makara-sehim", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k1011-v12-makara-sehim", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "10 * M", decimals: 1,
        text: L3("İpteki gerilme kuvveti kaç N'dur? (g = 10 N/kg)", "What is the tension in the rope, in N? (g = 10 N/kg)", "Wie groß ist die Seilkraft in N? (g = 10 N/kg)"),
        solution: L3("Makaralar sürtünmesiz olduğundan ip her yerde uçtaki cismin ağırlığını taşır: T = M·g = {=10*M:1} N.", "The pulleys are frictionless, so the rope tension everywhere equals the weight of an end mass: T = M·g = {=10*M:1} N.", "Die Rollen sind reibungsfrei, also ist die Seilkraft überall gleich der Gewichtskraft eines Endkörpers: T = M·g = {=10*M:1} N.") },
      { kind: "number", points: 2, unit: "°", answer: "asin(m / (2 * M))", decimals: 0,
        text: L3("İpin yatayla yaptığı θ açısı kaç derecedir? (sin 37° = 0,6; sin 53° = 0,8)", "What is the angle θ of the rope with the horizontal, in degrees? (sin 37° = 0.6; sin 53° = 0.8)", "Welchen Winkel θ bildet das Seil mit der Waagerechten, in Grad? (sin 37° = 0,6; sin 53° = 0,8)"),
        partial: [{ points: 1, text: L3("Orta noktada 2T·sin θ = m·g eşitliğini kurar.", "Sets up 2T·sin θ = m·g at the midpoint.", "Stellt am Mittelpunkt 2T·sin θ = m·g auf.") }],
        solution: L3("Orta noktadaki düğümde iki ip kuvvetinin düşey bileşenleri ağırlığı dengeler: 2T·sin θ = m·g → sin θ = {=m:1}/(2·{=M:1}) = {sn} → θ = {aci}°.", "At the midpoint knot the vertical components of the two rope forces balance the weight: 2T·sin θ = m·g → sin θ = {=m:1}/(2·{=M:1}) = {sn} → θ = {aci}°.", "Am Mittelknoten gleichen die senkrechten Komponenten der beiden Seilkräfte die Gewichtskraft aus: 2T·sin θ = m·g → sin θ = {=m:1}/(2·{=M:1}) = {sn} → θ = {aci}°.") },
      { kind: "number", points: 1, unit: "cm", answer: "d / 2 * sn / c", decimals: 1,
        text: L3("Makaralar arası uzaklık d = {d} cm ise orta noktanın makaraların hizasından ne kadar aşağıda olduğunu (sehimi) cm cinsinden bulunuz.", "If the pulleys are d = {d} cm apart, how far below the pulley level is the midpoint (the sag), in cm?", "Die Rollen sind d = {d} cm voneinander entfernt. Wie weit liegt der Mittelpunkt unter der Rollenhöhe (Durchhang), in cm?"),
        solution: L3("h = (d/2)·tan θ = {=d/2:1}·{=sn/c:3} = {=d/2*sn/c:1} cm.", "h = (d/2)·tan θ = {=d/2:1}·{=sn/c:3} = {=d/2*sn/c:1} cm.", "h = (d/2)·tan θ = {=d/2:1}·{=sn/c:3} = {=d/2*sn/c:1} cm.") },
      { kind: "number", points: 1, unit: "kg", answer: "2 * M", decimals: 1,
        text: L3("Ortadaki cismin kütlesi artırılırsa hangi değere ulaştığında artık hiçbir θ açısında denge kurulamaz?", "If the middle mass is increased, at what value can there be no equilibrium at any angle θ?", "Ab welchem Wert der mittleren Masse ist bei keinem Winkel θ mehr Gleichgewicht möglich?"),
        solution: L3("sin θ en çok 1 olabilir: m·g ≤ 2T → m ≤ 2M = {=2*M:1} kg. Bu değere ulaşınca ipler düşey olur, daha büyük kütlede ortadaki cisim aşağı iner, uçtakiler yukarı çıkar.", "sin θ can be at most 1: m·g ≤ 2T → m ≤ 2M = {=2*M:1} kg. At that value the ropes become vertical; for a larger mass the middle object descends and the end masses rise.", "sin θ ist höchstens 1: m·g ≤ 2T → m ≤ 2M = {=2*M:1} kg. Dann hängen die Seile senkrecht; bei größerer Masse sinkt der mittlere Körper, die äußeren steigen.") },
      { kind: "text",
        text: L3("Ortaya çok hafif bir cisim asılsa bile ipin neden tam yatay kalamayacağını, kuvvet bileşenleriyle açıklayınız.", "Using force components, explain why the rope cannot stay perfectly horizontal even if a very light object is hung in the middle.", "Erkläre mit Kraftkomponenten, warum das Seil nicht genau waagerecht bleiben kann, selbst wenn in der Mitte ein sehr leichter Körper hängt."),
        model: L3("İp tam yatay olsaydı iki ip kuvvetinin de düşey bileşeni sıfır olurdu ve ortadaki cismin ağırlığını dengeleyen hiçbir kuvvet kalmazdı. Gerilme sabit ({=10*M:1} N) olduğundan ağırlık ne kadar küçük olursa olsun, 2T·sin θ = m·g eşitliği için sin θ sıfırdan büyük olmalıdır; yani ip biraz da olsa aşağı sarkar. Cisim hafifledikçe θ küçülür ama sıfır olamaz.", "If the rope were horizontal, both rope forces would have zero vertical components and nothing would balance the middle object's weight. The tension is fixed ({=10*M:1} N), so for 2T·sin θ = m·g with any nonzero weight, sin θ must be greater than zero: the rope always sags at least slightly. A lighter object makes θ smaller but never zero.", "Wäre das Seil waagerecht, hätten beide Seilkräfte keine senkrechte Komponente, und nichts glicht die Gewichtskraft aus. Die Seilkraft ist fest ({=10*M:1} N); für 2T·sin θ = m·g muss bei jeder Gewichtskraft sin θ größer als null sein: Das Seil hängt immer etwas durch. Ein leichterer Körper verkleinert θ, aber nie auf null."),
        rubric: [
          { points: 1, text: L3("Yatay ipte düşey bileşen olmayacağını belirtir.", "States that a horizontal rope has no vertical component.", "Gibt an, dass ein waagerechtes Seil keine senkrechte Komponente hat.") },
          { points: 1, text: L3("Gerilmenin uçtaki kütlelerle sabitlendiğini kullanır.", "Uses that the tension is fixed by the end masses.", "Nutzt, dass die Seilkraft durch die Endmassen festgelegt ist.") },
          { points: 1, text: L3("θ'nın küçülüp sıfır olamayacağını açıklar.", "Explains that θ shrinks but cannot reach zero.", "Erklärt, dass θ kleiner wird, aber nicht null.") },
        ] },
    ],
    scenarios: [
      { // k1 deney düzeneği
        vars: { aci: "37", sn: "0.6", c: "0.8", d: "80", M: { values: [0.5, 1] }, m: "2 * M * sn" },
        figure: (v, f) => sehimFig(f, v, { ad: FC(f, "deney düzeneği", "lab set-up", "Laboraufbau") }),
        text: T("Bir laboratuvarda aynı yükseklikteki iki sürtünmesiz makaradan geçen hafif bir ipin iki ucuna M kütleli birer cisim, ipin tam ortasına da {=m:1} kg kütleli bir cisim asılıyor ve sistem dengeye geliyor (şekil). Uçlardaki cisimlerin kütlesi M = {=M:1} kg'dır. Aşağıdaki soruları cevaplayınız.", "In a lab a light string passes over two frictionless pulleys at the same height; a mass M hangs at each end and a {=m:1} kg mass at the exact middle, and the system comes to rest (figure). Each end mass is M = {=M:1} kg. Answer the questions below.", "Im Labor läuft ein leichter Faden über zwei reibungsfreie Rollen in gleicher Höhe; an beiden Enden hängt je eine Masse M, genau in der Mitte eine Masse von {=m:1} kg, und das System kommt zur Ruhe (Abbildung). Jede Endmasse ist M = {=M:1} kg. Beantworte die folgenden Fragen."),
      },
      { // k2 sergi ipi
        vars: { aci: "53", sn: "0.8", c: "0.6", d: "60", M: { values: [2, 3] }, m: "2 * M * sn" },
        figure: (v, f) => sehimFig(f, v, { ad: FC(f, "sergi ipi", "display line", "Ausstellungsleine") }),
        text: T("Bir sergide aynı yükseklikteki iki sürtünmesiz makaradan geçen ipin uçlarına M kütleli birer karşı ağırlık, ipin ortasına da {=m:1} kg kütleli bir tablo çerçevesi asılmış ve sistem dengede (şekil). Karşı ağırlıkların her biri M = {=M:1} kg'dır. Aşağıdaki soruları cevaplayınız.", "At an exhibition a cord passes over two frictionless pulleys at the same height; a counterweight M hangs at each end and a {=m:1} kg picture frame hangs at the middle, and the system is at rest (figure). Each counterweight is M = {=M:1} kg. Answer the questions below.", "In einer Ausstellung läuft eine Schnur über zwei reibungsfreie Rollen in gleicher Höhe; an beiden Enden hängt je ein Gegengewicht M, in der Mitte ein Bilderrahmen von {=m:1} kg, und das System ruht (Abbildung). Jedes Gegengewicht ist M = {=M:1} kg. Beantworte die folgenden Fragen."),
      },
      { // k3 sahne düzeneği
        vars: { aci: "37", sn: "0.6", c: "0.8", d: "400", M: { values: [20, 30] }, m: "2 * M * sn" },
        figure: (v, f) => sehimFig(f, v, { ad: FC(f, "sahne düzeneği", "stage rig", "Bühnenzug") }),
        text: T("Bir tiyatro sahnesinde tavandaki iki sürtünmesiz makaradan geçen halatın uçlarına M kütleli birer karşı ağırlık, halatın ortasına da {=m:1} kg kütleli bir dekor parçası asılmış ve düzenek dengede (şekil). Karşı ağırlıkların her biri M = {=M:1} kg'dır. Aşağıdaki soruları cevaplayınız.", "On a theatre stage a rope runs over two frictionless pulleys in the ceiling; a counterweight M hangs at each end and a {=m:1} kg piece of scenery at the middle, and the rig is at rest (figure). Each counterweight is M = {=M:1} kg. Answer the questions below.", "Auf einer Theaterbühne läuft ein Seil über zwei reibungsfreie Deckenrollen; an beiden Enden hängt je ein Gegengewicht M, in der Mitte ein Kulissenteil von {=m:1} kg, und der Zug ruht (Abbildung). Jedes Gegengewicht ist M = {=M:1} kg. Beantworte die folgenden Fragen."),
      },
      { // k4 kablo modeli
        vars: { aci: "53", sn: "0.8", c: "0.6", d: "90", M: { values: [5, 10] }, m: "2 * M * sn" },
        figure: (v, f) => sehimFig(f, v, { ad: FC(f, "kablo modeli", "cable model", "Seilmodell") }),
        text: T("Bir mühendislik dersinde köprü kablosu modeli kuruluyor: aynı yükseklikteki iki sürtünmesiz makaradan geçen telin uçlarına M kütleli birer ağırlık, telin ortasına da {=m:1} kg kütleli bir yük asılıyor ve model dengeye geliyor (şekil). Uçlardaki ağırlıkların her biri M = {=M:1} kg'dır. Aşağıdaki soruları cevaplayınız.", "In an engineering class a bridge-cable model is built: a wire passes over two frictionless pulleys at the same height, a weight M hangs at each end and a {=m:1} kg load at the middle, and the model comes to rest (figure). Each end weight is M = {=M:1} kg. Answer the questions below.", "Im Technikunterricht wird ein Brückenseilmodell gebaut: Ein Draht läuft über zwei reibungsfreie Rollen in gleicher Höhe, an beiden Enden hängt je ein Gewicht M, in der Mitte eine Last von {=m:1} kg, und das Modell kommt zur Ruhe (Abbildung). Jedes Endgewicht ist M = {=M:1} kg. Beantworte die folgenden Fragen."),
      },
      { // k5 iskele makaraları
        vars: { aci: "37", sn: "0.6", c: "0.8", d: "300", M: { values: [40, 50] }, m: "2 * M * sn" },
        figure: (v, f) => sehimFig(f, v, { ad: FC(f, "iskele makaraları", "scaffold pulleys", "Gerüstrollen") }),
        text: T("Bir inşaatta iskeleye bağlı aynı yükseklikteki iki sürtünmesiz makaradan geçen halatın uçlarına M kütleli birer beton ağırlık, halatın ortasına da {=m:1} kg kütleli bir malzeme kovası asılmış ve sistem dengede (şekil). Beton ağırlıkların her biri M = {=M:1} kg'dır. Aşağıdaki soruları cevaplayınız.", "On a building site a rope runs over two frictionless pulleys fixed to the scaffold at the same height; a concrete weight M hangs at each end and a {=m:1} kg bucket of material at the middle, and the system is at rest (figure). Each concrete weight is M = {=M:1} kg. Answer the questions below.", "Auf einer Baustelle läuft ein Seil über zwei reibungsfreie Rollen am Gerüst in gleicher Höhe; an beiden Enden hängt je ein Betongewicht M, in der Mitte ein Materialeimer von {=m:1} kg, und das System ruht (Abbildung). Jedes Betongewicht ist M = {=M:1} kg. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 9) Aralarında 120° bulunan üç eşit kuvvetle dengedeki halka — aile k1011-v12-uc-ip-120
  // =====================================================================================
  const uc120Fig = (f, v, o) => {
    const s = f.svg(340, 220), cx = 170, cy = 118, R = 78;
    [90, 210, 330].forEach((t, i) => {
      const ux = Math.cos(t * RAD), uy = -Math.sin(t * RAD), ex = cx + R * ux, ey = cy + R * uy;
      s.add(f.arrow(cx, cy, ex, ey, "acc"), f.text(ex + 16 * ux, ey + 16 * uy + 4, `F${["₁", "₂", "₃"][i]} = ${f.n(v.F)} N`, { size: 11, cls: "b", halo: true, a: ux < -0.2 ? "end" : ux > 0.2 ? "start" : "middle" }));
    });
    const r = 24, p = (t) => `${cx + r * Math.cos(t * RAD)},${cy - r * Math.sin(t * RAD)}`;
    s.add(f.path(`M ${p(90)} A ${r} ${r} 0 0 0 ${p(210)}`, "thin"), f.text(cx - 36, cy - 22, "120°", { size: 10, cls: "mut", a: "end", halo: true }));
    s.add(f.path(`M ${p(330)} A ${r} ${r} 0 0 0 ${p(450)}`, "thin"), f.text(cx + 36, cy - 22, "120°", { size: 10, cls: "mut", a: "start", halo: true }));
    s.add(f.circle(cx, cy, 6, "obj"), f.text(8, 16, o.ad, { size: 11, a: "start", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-vektor-k1011-uc-ip-120", subject: "fizik", topic: "vektor", grade: 11, level: 1,
    aile: "k1011-v12-uc-ip-120", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.12.1.2",
    parts: [
      { kind: "number", points: 1, unit: "N", answer: "F", decimals: 0,
        text: L3("F₁ ile F₂ kuvvetlerinin bileşkesi kaç N'dur?", "What is the resultant of F₁ and F₂, in N?", "Wie groß ist die Resultierende von F₁ und F₂ in N?"),
        solution: L3("Aralarında 120° bulunan eşit iki kuvvetin bileşkesi, açıortay yönünde ve kuvvetlerden birine eşittir: R = 2F·cos 60° = {F} N.", "Two equal forces 120° apart have a resultant along their bisector equal to one of them: R = 2F·cos 60° = {F} N.", "Zwei gleiche Kräfte unter 120° haben eine Resultierende entlang der Winkelhalbierenden, gleich groß wie eine von ihnen: R = 2F·cos 60° = {F} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("F₃'ün tam tersi yönünde", "Exactly opposite to F₃", "Genau entgegen F₃"), L3("F₃ ile aynı yönde", "In the same direction as F₃", "In Richtung von F₃"), L3("F₁ ile aynı yönde", "In the same direction as F₁", "In Richtung von F₁")),
        text: L3("F₁ ile F₂'nin bileşkesi hangi yöndedir?", "In which direction is the resultant of F₁ and F₂?", "In welche Richtung zeigt die Resultierende von F₁ und F₂?"),
        solution: L3("Halka dengede olduğundan F₁ + F₂ = −F₃; bileşke F₃'ün tam tersi yöndedir.", "The ring is in equilibrium, so F₁ + F₂ = −F₃: the resultant points exactly opposite to F₃.", "Der Ring ist im Gleichgewicht, also F₁ + F₂ = −F₃: Die Resultierende zeigt genau entgegen F₃.") },
      { kind: "number", points: 1, unit: "N", answer: "F", decimals: 0,
        text: L3("F₃'ü uygulayan ip koparsa halkaya etki eden net kuvvet kaç N olur?", "If the rope applying F₃ breaks, what is the net force on the ring, in N?", "Wenn das Seil mit F₃ reißt, wie groß ist die Nettokraft auf den Ring in N?"),
        solution: L3("Kalan iki kuvvetin bileşkesi {F} N'dur; halka bu kuvvetle F₃'ün tersi yönde hızlanır.", "The remaining two forces have a resultant of {F} N; the ring accelerates opposite to F₃.", "Die beiden übrigen Kräfte ergeben {F} N; der Ring beschleunigt entgegen F₃.") },
      { kind: "number", points: 2, unit: "N", answer: "F * sqrt(3)", decimals: 1,
        text: L3("F₁ ve F₂ büyüklükleri aynı kalıp aralarındaki açı 60°'ye indirilirse halkayı dengede tutmak için F₃ kaç N olmalıdır? (√3 ≈ 1,73)", "If F₁ and F₂ keep their magnitudes but the angle between them is reduced to 60°, what must F₃ be to keep the ring in equilibrium, in N? (√3 ≈ 1.73)", "Wenn F₁ und F₂ gleich groß bleiben, ihr Winkel aber auf 60° sinkt: Wie groß muss F₃ für Gleichgewicht sein, in N? (√3 ≈ 1,73)"),
        partial: [{ points: 1, text: L3("Bileşkeyi 2F·cos 30° olarak kurar.", "Sets up the resultant as 2F·cos 30°.", "Setzt die Resultierende als 2F·cos 30° an.") }],
        solution: L3("R = 2F·cos 30° = F·√3 = {F}·1,73 ≈ {=F*sqrt(3):1} N; F₃ bu bileşkeye eşit ve zıt olmalıdır.", "R = 2F·cos 30° = F·√3 = {F}·1.73 ≈ {=F*sqrt(3):1} N; F₃ must be equal and opposite to it.", "R = 2F·cos 30° = F·√3 = {F}·1,73 ≈ {=F*sqrt(3):1} N; F₃ muss gleich groß und entgegengesetzt sein.") },
      { kind: "text",
        text: L3("Eşit büyüklükteki üç kuvvetin aralarında 120° varken halkayı neden dengede tuttuğunu, kuvvetleri uç uca ekleyerek açıklayınız.", "By placing the forces tip to tail, explain why three equal forces 120° apart keep the ring in equilibrium.", "Erkläre durch Aneinanderreihen der Kräfte, warum drei gleiche Kräfte unter 120° den Ring im Gleichgewicht halten."),
        model: L3("Üç kuvvet uç uca eklendiğinde her ok bir öncekine göre 120° döner, yani dış açı 120°, iç açı 60° olur. Kenarları eşit ({F} N) ve iç açıları 60° olan bu şekil eşkenar üçgendir ve kapanır. Kapalı çokgen bileşkenin sıfır olduğunu gösterir; bu yüzden halka dengededir. Açılardan biri değişirse üçgen kapanmaz ve halka hareket eder.", "Tip to tail, each arrow turns 120° relative to the previous one, so the exterior angle is 120° and the interior angle 60°. With equal sides ({F} N) and 60° angles the figure is an equilateral triangle and closes. A closed polygon means the resultant is zero, so the ring is in equilibrium. If one angle changes the triangle no longer closes and the ring moves.", "Aneinandergereiht dreht sich jeder Pfeil um 120° gegenüber dem vorigen: Außenwinkel 120°, Innenwinkel 60°. Mit gleichen Seiten ({F} N) und 60°-Winkeln entsteht ein gleichseitiges Dreieck, das sich schließt. Ein geschlossenes Vieleck bedeutet Resultierende null, also Gleichgewicht. Ändert sich ein Winkel, schließt sich das Dreieck nicht und der Ring bewegt sich."),
        rubric: [
          { points: 1, text: L3("Kuvvetleri uç uca ekleyerek eşkenar üçgen elde eder.", "Places the forces tip to tail to get an equilateral triangle.", "Reiht die Kräfte zu einem gleichseitigen Dreieck aneinander.") },
          { points: 1, text: L3("Kapalı şeklin sıfır bileşke anlamına geldiğini belirtir.", "States that a closed figure means zero resultant.", "Gibt an, dass eine geschlossene Figur Resultierende null bedeutet.") },
        ] },
    ],
    scenarios: [
      { // k1 kuvvet masası
        vars: { rot: "0", ans: "1", F: { values: [2, 3, 4] } },
        figure: (v, f) => uc120Fig(f, v, { ad: FC(f, "kuvvet masası", "force table", "Krafttisch") }),
        text: T("Bir kuvvet masasında ortadaki halkaya bağlı üç ip, makaralardan geçerek eşit kütleli ağırlıklara bağlanmış; ipler arasındaki açılar 120°'dir ve halka tam ortada duruyor (şekil). Aşağıdaki soruları cevaplayınız.", "On a force table three strings tied to the central ring pass over pulleys to equal hanging masses; the strings are 120° apart and the ring rests exactly at the centre (figure). Answer the questions below.", "Auf einem Krafttisch laufen drei Fäden vom Mittelring über Rollen zu gleichen Gewichten; die Fäden stehen unter 120° zueinander, und der Ring ruht genau in der Mitte (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k2 ahır kazığı
        vars: { rot: "1", ans: "3", F: { values: [400, 600] } },
        figure: (v, f) => uc120Fig(f, v, { ad: FC(f, "ahır kazığı", "barn post ring", "Pfahlring") }),
        text: T("Bir çiftlikte yere çakılı bir kazığın halkasına bağlı üç halat, üç at tarafından yere paralel olarak, aralarında 120° olacak biçimde eşit kuvvetlerle çekiliyor; halka yerinden oynamıyor (şekil). Aşağıdaki soruları cevaplayınız.", "On a farm three ropes tied to the ring of a post are pulled parallel to the ground by three horses with equal forces, 120° apart; the ring does not move (figure). Answer the questions below.", "Auf einem Bauernhof ziehen drei Pferde mit gleichen Kräften an drei Seilen, die am Ring eines Pfahls befestigt sind, parallel zum Boden und unter 120° zueinander; der Ring bewegt sich nicht (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k3 gölgelik direği
        vars: { rot: "2", ans: "2", F: { values: [150, 300] } },
        figure: (v, f) => uc120Fig(f, v, { ad: FC(f, "gölgelik direği", "canopy pole", "Sonnensegelmast") }),
        text: T("Bir bahçedeki gölgelik direğinin tepesindeki halka, yatay düzlemde aralarında 120° bulunan üç gergi teliyle eşit kuvvetlerle çekiliyor ve halka yerinde kalıyor (şekil). Aşağıdaki soruları cevaplayınız.", "The ring at the top of a garden canopy pole is pulled in a horizontal plane by three guy wires with equal forces, 120° apart, and stays in place (figure). Answer the questions below.", "Der Ring an der Spitze eines Sonnensegelmasts im Garten wird in einer waagerechten Ebene von drei Spanndrähten mit gleichen Kräften unter 120° gezogen und bleibt an seinem Platz (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k4 lastik halatlar
        vars: { rot: "0", ans: "1", F: { values: [40, 80] } },
        figure: (v, f) => uc120Fig(f, v, { ad: FC(f, "lastik halatlar", "bungee cords", "Gummiseile") }),
        text: T("Bir oyun parkında ortadaki halkaya bağlı üç lastik halat, yatay düzlemde aralarında 120° olacak biçimde direklere gerilmiş; her halat halkayı aynı büyüklükte kuvvetle çekiyor ve halka hareketsiz (şekil). Aşağıdaki soruları cevaplayınız.", "In a playground three bungee cords tied to a central ring are stretched to posts in a horizontal plane, 120° apart; each pulls the ring with the same force and the ring is at rest (figure). Answer the questions below.", "Auf einem Spielplatz sind drei Gummiseile von einem Mittelring in einer waagerechten Ebene unter 120° zu Pfosten gespannt; jedes zieht mit gleicher Kraft, und der Ring ruht (Abbildung). Beantworte die folgenden Fragen."),
      },
      { // k5 havuz şamandırası
        vars: { rot: "1", ans: "3", F: { values: [30, 45] } },
        figure: (v, f) => uc120Fig(f, v, { ad: FC(f, "havuz şamandırası", "pool float", "Poolschwimmer") }),
        text: T("Bir yüzme havuzunda bir şamandıra halkası, kenarlara bağlı üç iple su yüzeyine paralel olarak, aralarında 120° olacak biçimde eşit kuvvetlerle çekiliyor ve şamandıra yerinde duruyor (şekil). Aşağıdaki soruları cevaplayınız.", "In a swimming pool a float ring is pulled by three ropes tied to the edges, parallel to the water surface, 120° apart and with equal forces; the float stays in place (figure). Answer the questions below.", "In einem Schwimmbecken wird ein Schwimmring von drei am Rand befestigten Seilen parallel zur Wasseroberfläche unter 120° mit gleichen Kräften gezogen und bleibt an seinem Platz (Abbildung). Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
