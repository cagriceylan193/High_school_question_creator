// FİZİK · elektrostatik (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "dokunma-kuvvet" (11 | elektrostatik | orta): yük paylaşımından (dokunma, tel, Faraday kafesi) sonra Coulomb kuvveti ----------
  // 1. adım: paylaşımdan sonra her cismin yükü; 2. adım: yeni yüklerle F = k·q₁·q₂/r². μC ve cm ile F (N) = 90·q₁·q₂/r².
  {
    const { X, FC } = QB.ORTAK;
    const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
    const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
    const K9 = (w) => w("(k = 9·10⁹ N·m²/C²)", "(k = 9·10⁹ N·m²/C²)", "(k = 9·10⁹ N·m²/C²)");
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    QB.add({
      id: "fiz11-elektrostatik-dokunma-kuvvet-orta", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
      aile: "dokunma-kuvvet", celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 zıt yüklü özdeş iki küre dokunup aynı yerlerine konuyor
          vars: { a: { values: [5, 6, 7, 8, 9] }, b: { values: [1, 2, 3] }, r: { values: [10, 15, 20, 30] } },
          where: [E2("22.5 * (a - b) * (a - b) / (r * r)"), "22.5 * (a - b) * (a - b) / (r * r) >= 0.1", "abs(4 * a * b - (a - b) * (a - b)) > 0.5"],
          answer: "22.5 * (a - b) * (a - b) / (r * r)", decimals: 2, unit: "N",
          distractors: ["90 * a * b / (r * r)", "90 * (a - b) * (a - b) / (r * r)", "22.5 * (a + b) * (a + b) / (r * r)", "45 * (a - b) * (a - b) / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), x1 = 70, x2 = x1 + 7 * v.r, Y = 60;
            s.add(f.yukluKure(x1, Y, 22, "+", { n: 6, ayak: 26, et: "K" }), f.yukluKure(x2, Y, 22, "−", { n: 6, ayak: 26, et: "L" }),
              et(f, x1, 124, "+" + f.n(v.a) + " μC"), et(f, x2, 124, "−" + f.n(v.b) + " μC"), f.dimH(x1, x2, 146, f.n(v.r) + " cm"));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş iki metal küreden K'nin yükü +{a} μC, L'nin yükü −{b} μC'dur. Küreler birbirine dokundurulduktan sonra şekildeki yerlerine, merkezleri arası {r} cm olacak biçimde geri konuyor. Bu durumda kürelerin birbirine uyguladığı elektriksel kuvvetin büyüklüğü kaç N'dur? " + K9(w),
            "Of two identical metal spheres on insulating stands, K carries +{a} μC and L carries −{b} μC. The spheres are touched together and then put back in their places shown, {r} cm apart (centre to centre). What is the magnitude of the electric force between the spheres now, in N? " + K9(w),
            "Von zwei gleichen Metallkugeln auf isolierenden Füßen trägt K die Ladung +{a} μC und L die Ladung −{b} μC. Die Kugeln werden in Berührung gebracht und dann wieder an ihre gezeigten Plätze gestellt, {r} cm Mittelpunktsabstand. Wie groß ist jetzt der Betrag der elektrischen Kraft zwischen den Kugeln, in N? " + K9(w))),
          steps: X((w) => [
            w("Özdeş kürelerde toplam yük eşit paylaşılır: q' = ({a} + (−{b})) / 2 = {=(a-b)/2:1} μC (ikisi de pozitif, birbirini iterler).", "Identical spheres share the total charge equally: q' = ({a} + (−{b})) / 2 = {=(a-b)/2:1} μC (both positive, they repel).", "Gleiche Kugeln teilen die Gesamtladung gleichmäßig: q' = ({a} + (−{b})) / 2 = {=(a-b)/2:1} μC (beide positiv, sie stoßen sich ab)."),
            w("F = k·q'²/r² = 9·10⁹ · ({=(a-b)/2:1}·10⁻⁶)² / ({=r/100:2})² = {=22.5*(a-b)*(a-b)/(r*r):2} N.", "F = k·q'²/r² = 9·10⁹ · ({=(a-b)/2:1}·10⁻⁶)² / ({=r/100:2})² = {=22.5*(a-b)*(a-b)/(r*r):2} N.", "F = k·q'²/r² = 9·10⁹ · ({=(a-b)/2:1}·10⁻⁶)² / ({=r/100:2})² = {=22.5*(a-b)*(a-b)/(r*r):2} N.")]),
        },
        { // k2 üç özdeş küre: A sırayla B'ye ve C'ye dokunuyor; B–C kuvveti
          vars: { Q: { values: [4, 8, 12, 16] }, r: { values: [10, 20, 30] } },
          where: [E2("11.25 * Q * Q / (r * r)"), "11.25 * Q * Q / (r * r) >= 0.1"],
          answer: "11.25 * Q * Q / (r * r)", decimals: 2, unit: "N",
          distractors: ["22.5 * Q * Q / (r * r)", "10 * Q * Q / (r * r)", "5.625 * Q * Q / (r * r)", "90 * Q * Q / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(340, 160), xb = 140, xc = xb + 5 * v.r, Y = 60;
            s.add(f.yukluKure(50, Y, 20, "+", { n: 6, ayak: 26, et: "A" }), f.yukluKure(xb, Y, 20, "", { ayak: 26, et: "B" }), f.yukluKure(xc, Y, 20, "", { ayak: 26, et: "C" }),
              et(f, 50, 122, "+" + f.n(v.Q) + " μC"), et(f, xb, 122, FC(f, "yüksüz", "neutral", "neutral")), et(f, xc, 122, FC(f, "yüksüz", "neutral", "neutral")),
              f.dimH(xb, xc, 146, f.n(v.r) + " cm"));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki özdeş üç metal küreden A'nın yükü +{Q} μC, B ve C yüksüzdür. A önce B'ye dokundurulup ayrılıyor, sonra C'ye dokundurulup uzaklaştırılıyor. B ve C, şekildeki gibi merkezleri arası {r} cm olacak biçimde duruyor. B ile C arasındaki elektriksel kuvvetin büyüklüğü kaç N'dur? " + K9(w),
            "Of three identical metal spheres on insulating stands, A carries +{Q} μC while B and C are neutral. A is first touched to B and separated, then touched to C and moved away. B and C stand {r} cm apart (centre to centre) as shown. What is the magnitude of the electric force between B and C, in N? " + K9(w),
            "Von drei gleichen Metallkugeln auf isolierenden Füßen trägt A die Ladung +{Q} μC, B und C sind neutral. A berührt zuerst B und wird getrennt, dann berührt A die Kugel C und wird entfernt. B und C stehen wie gezeigt {r} cm (Mittelpunktsabstand) auseinander. Wie groß ist der Betrag der elektrischen Kraft zwischen B und C, in N? " + K9(w))),
          steps: X((w) => [
            w("A–B dokunması: q<sub>B</sub> = {Q}/2 = {=Q/2:1} μC, A'da {=Q/2:1} μC kalır. A–C dokunması: q<sub>C</sub> = {=Q/2:1}/2 = {=Q/4:1} μC.", "A–B contact: q<sub>B</sub> = {Q}/2 = {=Q/2:1} μC, A keeps {=Q/2:1} μC. A–C contact: q<sub>C</sub> = {=Q/2:1}/2 = {=Q/4:1} μC.", "Berührung A–B: q<sub>B</sub> = {Q}/2 = {=Q/2:1} μC, A behält {=Q/2:1} μC. Berührung A–C: q<sub>C</sub> = {=Q/2:1}/2 = {=Q/4:1} μC."),
            w("F = k·q<sub>B</sub>·q<sub>C</sub>/r² = 9·10⁹ · {=Q/2:1}·10⁻⁶ · {=Q/4:1}·10⁻⁶ / ({=r/100:2})² = {=11.25*Q*Q/(r*r):2} N.", "F = k·q<sub>B</sub>·q<sub>C</sub>/r² = 9·10⁹ · {=Q/2:1}·10⁻⁶ · {=Q/4:1}·10⁻⁶ / ({=r/100:2})² = {=11.25*Q*Q/(r*r):2} N.", "F = k·q<sub>B</sub>·q<sub>C</sub>/r² = 9·10⁹ · {=Q/2:1}·10⁻⁶ · {=Q/4:1}·10⁻⁶ / ({=r/100:2})² = {=11.25*Q*Q/(r*r):2} N.")]),
        },
        { // k3 farklı yarıçaplı iki küre iletken telle bağlanıyor (yük yarıçapla orantılı), tel çekiliyor
          vars: { a: { values: [3, 6, 9, 12] }, R: { values: [2, 3] }, r: { values: [20, 30, 40] } },
          where: [E2("20 * a * a / (r * r)"), "20 * a * a / (r * r) >= 0.1"],
          answer: "20 * a * a / (r * r)", decimals: 2, unit: "N",
          distractors: ["22.5 * a * a / (r * r)", "14.4 * a * a / (r * r)", "40 * a * a / (r * r)", "10 * a * a / (r * r)"],
          figure: (v, f) => {
            const s = f.svg(340, 192), k = 8, R1 = k * v.R, R2 = 2 * k * v.R, x1 = 60, x2 = x1 + 5 * v.r, Y = 78;
            s.add(f.yukluKure(x1, Y, R1, "+", { n: 4, ayak: 64 - R1 }), f.yukluKure(x2, Y, R2, "", { ayak: 64 - R2 }),
              f.line(x1 + R1, Y, x2 - R2, Y), et(f, (x1 + R1 + x2 - R2) / 2, Y - 9, FC(f, "tel", "wire", "Draht")),
              et(f, x1, Y - R1 - 12, "K: +" + f.n(v.a) + " μC"), et(f, x2, Y - R2 - 12, FC(f, "L: yüksüz", "L: neutral", "L: neutral")),
              f.dimH(x1, x2, 160, f.n(v.r) + " cm"),
              et(f, x1, 180, "R = " + f.n(v.R) + " cm"), et(f, x2, 180, "R = " + f.n(2 * v.R) + " cm"));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki K ve L metal kürelerinin yarıçapları {R} cm ve {=2*R} cm'dir; K'nin yükü +{a} μC, L yüksüzdür. Küreler şekildeki gibi ince bir iletken telle bağlanıyor ve yük dengesi kurulunca tel kaldırılıyor; küreler yerlerinde, merkezleri arası {r} cm olacak biçimde kalıyor. Küreler birbirine kaç N'luk elektriksel kuvvet uygular? (Telle bağlanan kürelerde yük, yarıçaplarla orantılı dağılır; küreleri noktasal yük gibi alın.) " + K9(w),
            "Metal spheres K and L on insulating stands have radii {R} cm and {=2*R} cm; K carries +{a} μC and L is neutral. The spheres are joined by a thin conducting wire as shown, and when the charges have settled the wire is removed; the spheres stay where they are, {r} cm apart (centre to centre). What electric force do the spheres exert on each other, in N? (On spheres joined by a wire the charge divides in proportion to the radii; treat the spheres as point charges.) " + K9(w),
            "Die Metallkugeln K und L auf isolierenden Füßen haben die Radien {R} cm und {=2*R} cm; K trägt +{a} μC, L ist neutral. Die Kugeln werden wie gezeigt mit einem dünnen leitenden Draht verbunden; wenn sich die Ladungen verteilt haben, wird der Draht entfernt. Die Kugeln bleiben an ihrem Platz, {r} cm Mittelpunktsabstand. Welche elektrische Kraft üben die Kugeln aufeinander aus, in N? (Bei durch einen Draht verbundenen Kugeln verteilt sich die Ladung im Verhältnis der Radien; die Kugeln als Punktladungen behandeln.) " + K9(w))),
          steps: X((w) => [
            w("Yük yarıçapla orantılı paylaşılır (1 : 2): q<sub>K</sub> = {a}/3 = {=a/3:1} μC, q<sub>L</sub> = 2·{a}/3 = {=2*a/3:1} μC.", "The charge divides in proportion to the radii (1 : 2): q<sub>K</sub> = {a}/3 = {=a/3:1} μC, q<sub>L</sub> = 2·{a}/3 = {=2*a/3:1} μC.", "Die Ladung teilt sich im Verhältnis der Radien (1 : 2): q<sub>K</sub> = {a}/3 = {=a/3:1} μC, q<sub>L</sub> = 2·{a}/3 = {=2*a/3:1} μC."),
            w("F = k·q<sub>K</sub>·q<sub>L</sub>/r² = 9·10⁹ · {=a/3:1}·10⁻⁶ · {=2*a/3:1}·10⁻⁶ / ({=r/100:2})² = {=20*a*a/(r*r):2} N.", "F = k·q<sub>K</sub>·q<sub>L</sub>/r² = 9·10⁹ · {=a/3:1}·10⁻⁶ · {=2*a/3:1}·10⁻⁶ / ({=r/100:2})² = {=20*a*a/(r*r):2} N.", "F = k·q<sub>K</sub>·q<sub>L</sub>/r² = 9·10⁹ · {=a/3:1}·10⁻⁶ · {=2*a/3:1}·10⁻⁶ / ({=r/100:2})² = {=20*a*a/(r*r):2} N.")]),
        },
        { // k4 Faraday kafesi: bilye içi boş kürenin iç yüzeyine dokunuyor, tüm yük kürenin dış yüzeyine geçiyor
          vars: { q: { values: [2, 3, 4, 5] }, Q: { values: [1, 2, 3] }, R: { values: [10, 15] }, d: { values: [30, 40, 50, 60] } },
          where: [E2("90 * q * Q / (d * d)"), "90 * q * Q / (d * d) >= 0.1", "d >= R + 20"],
          answer: "90 * q * Q / (d * d)", decimals: 2, unit: "N",
          distractors: ["45 * q * Q / (d * d)", "90 * q * Q / ((d - R) * (d - R))", "90 * q * Q / ((d + R) * (d + R))", "180 * q * Q / (d * d)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), k = 3.5, cx = 110, cy = 98, R = k * v.R, xq = cx + k * v.d, g = 9;
            const a0 = Math.asin(g / R), p1 = [cx - R * Math.sin(a0), cy - R * Math.cos(a0)], p2 = [cx + R * Math.sin(a0), cy - R * Math.cos(a0)];
            s.add(f.path(`M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${R} ${R} 0 1 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`, "ln thick"),
              f.line(cx, cy + R, cx, 166, "ln thick"), f.line(cx - 16, 166, cx + 16, 166),
              f.line(cx - 46, 8, cx - 5, cy - R - 14, "ln thick"), f.circle(cx, cy - R - 16, 6), et(f, cx + 12, cy - R - 18, "+" + f.n(v.q) + " μC", "start"),
              f.dot(cx, cy, 2.5), f.yuk(xq, cy, "+", { r: 10, size: 11 }), et(f, xq, cy - 22, "+" + f.n(v.Q) + " μC"),
              f.dimH(cx, xq, cy + 6, f.n(v.d) + " cm", true), f.line(cx, cy, cx - 0.707 * R, cy + 0.707 * R, "thin"), et(f, cx - 0.707 * R - 4, cy + 0.707 * R + 10, "R = " + f.n(v.R) + " cm", "end"));
            return s;
          },
          text: X((w) => w("Yalıtkan ayak üzerindeki yüksüz, içi boş metal bir kürenin yarıçapı {R} cm'dir. Yalıtkan sapından tutulan, +{q} μC yüklü küçük bir metal bilye kürenin üstündeki delikten içeri sokuluyor, iç yüzeye dokundurulup dışarı alınıyor; bilyenin bütün yükü kürenin dış yüzeyine geçiyor. Kürenin merkezinden {d} cm uzakta +{Q} μC'luk noktasal bir yük sabittir. Küre bu yüke kaç N'luk elektriksel kuvvet uygular? (Küre dışındaki noktalar için kürenin yükü merkezinde toplanmış gibi alınır.) " + K9(w),
            "A neutral hollow metal sphere of radius {R} cm stands on an insulating support. A small metal bead with charge +{q} μC, held by an insulating handle, is pushed in through the hole at the top, touched to the inner surface and taken out; all of the bead's charge moves to the outer surface of the sphere. A point charge of +{Q} μC is fixed {d} cm from the centre of the sphere. What electric force, in N, does the sphere exert on this charge? (For points outside, the sphere's charge acts as if it were at the centre.) " + K9(w),
            "Eine neutrale hohle Metallkugel mit dem Radius {R} cm steht auf einem isolierenden Fuß. Eine kleine Metallperle mit der Ladung +{q} μC wird an einem isolierenden Griff durch das obere Loch hineingeführt, an die Innenwand gehalten und wieder herausgenommen; ihre gesamte Ladung geht auf die Außenfläche der Kugel über. {d} cm vom Kugelmittelpunkt ist eine Punktladung von +{Q} μC befestigt. Welche elektrische Kraft übt die Kugel auf diese Ladung aus, in N? (Für Punkte außerhalb wirkt die Ladung der Kugel, als säße sie im Mittelpunkt.) " + K9(w))),
          steps: X((w) => [
            w("İletkenin içinde yük kalmaz (Faraday kafesi): bilyenin {q} μC'luk yükünün tamamı kürenin dış yüzeyine geçer, bilye yüksüz çıkar.", "No charge stays inside a conductor (Faraday cage): the bead's whole {q} μC moves to the outer surface; the bead comes out neutral.", "Im Inneren eines Leiters bleibt keine Ladung (Faradayscher Käfig): die ganzen {q} μC der Perle gehen auf die Außenfläche über; die Perle kommt neutral heraus."),
            w("Uzaklık merkezden ölçülür: F = k·q·Q/d² = 9·10⁹ · {q}·10⁻⁶ · {Q}·10⁻⁶ / ({=d/100:2})² = {=90*q*Q/(d*d):2} N.", "Measure the distance from the centre: F = k·q·Q/d² = 9·10⁹ · {q}·10⁻⁶ · {Q}·10⁻⁶ / ({=d/100:2})² = {=90*q*Q/(d*d):2} N.", "Der Abstand zählt ab dem Mittelpunkt: F = k·q·Q/d² = 9·10⁹ · {q}·10⁻⁶ · {Q}·10⁻⁶ / ({=d/100:2})² = {=90*q*Q/(d*d):2} N.")]),
        },
        { // k5 asılı iletken kaplı pinpon topları: birinde fazla elektron, diğeri yüksüz; sayıdan yüke
          vars: { n: { values: [5, 10, 15, 20, 25] }, r: { values: [2, 3, 4, 5] } },
          where: [E1("57.6 * n * n / (r * r)")],
          answer: "57.6 * n * n / (r * r)", decimals: 1, unit: "μN",
          distractors: ["230.4 * n * n / (r * r)", "115.2 * n * n / (r * r)", "22.5 * n * n / (r * r)", "57.6 * n * n / r"],
          figure: (v, f) => {
            const s = f.svg(340, 160), x1 = 110, x2 = x1 + 30 * v.r, Y = 104;
            s.add(f.tavan(70, 290, 14), f.line(x1, 14, x1, Y - 13), f.line(x2, 14, x2, Y - 13),
              f.circle(x1, Y, 13), f.text(x1, Y, "−", { size: 12 }), f.circle(x2, Y, 13),
              et(f, x1 - 18, Y - 26, "K", "end"), et(f, x2 + 18, Y - 26, "L", "start"),
              et(f, x1 - 18, Y, f.n(v.n) + "·10¹⁰ e⁻", "end"), et(f, x2 + 18, Y, FC(f, "yüksüz", "neutral", "neutral"), "start"),
              f.dimH(x1, x2, 140, f.n(v.r) + " cm"));
            return s;
          },
          text: X((w) => w("Yalıtkan ipliklerle asılı, yüzeyi iletken boyayla kaplı özdeş iki pinpon topundan K'de {n}·10¹⁰ tane fazla elektron vardır, L ise yüksüzdür. Toplar birbirine dokundurulup ayrılıyor ve merkezleri arası {r} cm olacak biçimde şekildeki gibi tutuluyor. Topların birbirine uyguladığı elektriksel kuvvet kaç μN'dur? (e = 1,6·10⁻¹⁹ C) " + K9(w),
            "Two identical table-tennis balls with conducting paint, hung on insulating threads: K has {n}·10¹⁰ excess electrons and L is neutral. The balls are touched together, separated and held {r} cm apart (centre to centre) as shown. What electric force do the balls exert on each other, in μN? (e = 1.6·10⁻¹⁹ C) " + K9(w),
            "Von zwei gleichen, mit leitender Farbe überzogenen Tischtennisbällen an isolierenden Fäden hat K {n}·10¹⁰ überschüssige Elektronen, L ist neutral. Die Bälle werden in Berührung gebracht, getrennt und wie gezeigt in {r} cm Mittelpunktsabstand gehalten. Welche elektrische Kraft üben die Bälle aufeinander aus, in μN? (e = 1,6·10⁻¹⁹ C) " + K9(w))),
          steps: X((w) => [
            w("K'nin yükü q = n·e = {n}·10¹⁰ · 1,6·10⁻¹⁹ = {=1.6*n:1} nC (negatif). Dokunmada eşit paylaşılır: her topta −{=0.8*n:1} nC.", "K's charge q = n·e = {n}·10¹⁰ · 1.6·10⁻¹⁹ = {=1.6*n:1} nC (negative). Contact shares it equally: −{=0.8*n:1} nC on each ball.", "Ladung von K: q = n·e = {n}·10¹⁰ · 1,6·10⁻¹⁹ = {=1.6*n:1} nC (negativ). Bei Berührung gleich geteilt: −{=0.8*n:1} nC auf jedem Ball."),
            w("F = k·q'²/r² = 9·10⁹ · ({=0.8*n:1}·10⁻⁹)² / ({=r/100:2})² = {=57.6*n*n/(r*r):1}·10⁻⁶ N = {=57.6*n*n/(r*r):1} μN (itme).", "F = k·q'²/r² = 9·10⁹ · ({=0.8*n:1}·10⁻⁹)² / ({=r/100:2})² = {=57.6*n*n/(r*r):1}·10⁻⁶ N = {=57.6*n*n/(r*r):1} μN (repulsion).", "F = k·q'²/r² = 9·10⁹ · ({=0.8*n:1}·10⁻⁹)² / ({=r/100:2})² = {=57.6*n*n/(r*r):1}·10⁻⁶ N = {=57.6*n*n/(r*r):1} μN (Abstoßung).")]),
        },
      ],
    });
  }
})();
