// FİZİK · elektrostatik (10. sınıf, zor) — #403: 10'un altındaki hücreyi tamamlama.
//   fiz10-elektrostatik-farkli-yaricap-zor  (aile "farkli-yaricap-dokunma"): ardışık dokunmalarda yarıçapa göre paylaşım
//   fiz10-elektrostatik-ht1-coulomb-dokunma-zor (aile "ht1-coulomb"): dokunmayla yük değişimi + Coulomb kuvveti
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;
  const isInt = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };
  const nC = " nC";
  const r2 = (e) => `abs((${e}) * 100 - round((${e}) * 100)) < 0.000001`;

  // ---------- fiz10-elektrostatik-farkli-yaricap-zor ----------
  {
    const PX = 6, TAB = 146; // 1 cm = 6 px; yalıtkan ayakların ortak taban çizgisi
    // küre: tabana oturan yalıtkan ayaklı iletken küre; küçük kürede tek işaret ortada
    const kure = (f, x, Rcm, q, et, cy) => {
      const R = Rcm * PX, y = cy ?? TAB - 26 - R;
      return R < 20 ? f.yukluKure(x, y, R, "", { et, ayak: TAB - y - R }) + (q ? f.text(x, y, q, { size: 11 }) : "")
        : f.yukluKure(x, y, R, q, { et, ayak: TAB - y - R, n: 8 });
    };
    const alt = (f, x, s1, s2) => f.text(x, TAB + 16, s1, { halo: true }) + f.text(x, TAB + 33, s2, { cls: "mut", halo: true });
    const rLab = (f, ad, v) => "r_" + ad + " = " + v + " cm";
    const baslik = (f, s) => f.text(170, 14, s, { cls: "mut", halo: true });

    QB.add({
      id: "fiz10-elektrostatik-farkli-yaricap-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: "farkli-yaricap-dokunma", celdiriciIsaret: true,
      unit: "nC", decimals: 0,
      scenarios: [
        { // k1 K (yüklü) önce nötr L'ye, L sonra nötr M'ye dokunuyor: iki ardışık yarıçap paylaşımı
          vars: { i: { min: 1, max: 4 }, rK: "pick(i, 2, 3, 2, 4)", rL: "pick(i, 4, 6, 6, 4)", rM: "pick(i, 4, 3, 3, 8)", Q: { values: [24, 36, 48, 60, 72, 90] },
            qL: "Q * rL / (rK + rL)", a: "qL * rM / (rL + rM)" },
          where: [isInt("qL"), isInt("a"), ...dist(["a", "Q * rM / (rK + rL + rM)", "qL", "qL / 2", "Q * rM / (rK + rM)"])],
          answer: "a", distractors: ["Q * rM / (rK + rL + rM)", "qL", "qL / 2", "Q * rM / (rK + rM)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xs = [56, 166, 276];
            s.add(baslik(f, FC(f, "önce K ile L, sonra L ile M dokunuyor", "first K with L, then L with M touch", "erst K mit L, dann L mit M")),
              kure(f, xs[0], v.rK, "+", "K"), kure(f, xs[1], v.rL, "", "L"), kure(f, xs[2], v.rM, "", "M"),
              alt(f, xs[0], "q_K = +" + f.$("Q") + nC, rLab(f, "K", f.$("rK"))),
              alt(f, xs[1], FC(f, "nötr", "neutral", "neutral"), rLab(f, "L", f.$("rL"))),
              alt(f, xs[2], FC(f, "nötr", "neutral", "neutral"), rLab(f, "M", f.$("rM"))));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K, L ve M kürelerinin yarıçapları sırasıyla {rK} cm, {rL} cm ve {rM} cm'dir. K küresinin yükü +{Q} nC, L ve M küreleri nötrdür. Önce K küresi L küresine dokundurulup ayrılıyor; ardından L küresi M küresine dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç nC olur?",
            "Conducting spheres K, L and M on insulating stands have radii of {rK} cm, {rL} cm and {rM} cm. Sphere K carries +{Q} nC; L and M are neutral. First K is touched to L and separated; then L is touched to M and separated. What is the final charge of M, in nC?",
            "Die leitenden Kugeln K, L und M auf Isolierfüßen haben die Radien {rK} cm, {rL} cm und {rM} cm. K trägt +{Q} nC, L und M sind neutral. Zuerst wird K mit L in Berührung gebracht und getrennt, danach L mit M. Wie groß ist die Endladung von M in nC?")),
          steps: X((w) => [
            w("1. dokunma: K ile L aynı potansiyele gelir; +{Q} nC yarıçaplarla orantılı paylaşılır: q<sub>L</sub> = {Q} · {rL} / ({rK} + {rL}) = +{qL} nC.", "1st touch: K and L reach the same potential; +{Q} nC is shared in proportion to the radii: q<sub>L</sub> = {Q} · {rL} / ({rK} + {rL}) = +{qL} nC.", "1. Berührung: K und L erreichen dasselbe Potential; +{Q} nC verteilt sich proportional zu den Radien: q<sub>L</sub> = {Q} · {rL} / ({rK} + {rL}) = +{qL} nC."),
            w("2. dokunma: L'nin yükü L ile M arasında paylaşılır: q<sub>M</sub> = {qL} · {rM} / ({rL} + {rM}) = +{a} nC.", "2nd touch: L's charge is shared between L and M: q<sub>M</sub> = {qL} · {rM} / ({rL} + {rM}) = +{a} nC.", "2. Berührung: Die Ladung von L verteilt sich auf L und M: q<sub>M</sub> = {qL} · {rM} / ({rL} + {rM}) = +{a} nC.")]),
        },
        { // k2 zıt yüklü K ve L telle bağlanıp ayrılıyor; L sonra nötr M'ye dokunuyor
          vars: { i: { min: 1, max: 4 }, rK: "pick(i, 2, 3, 4, 2)", rL: "pick(i, 4, 3, 2, 6)", rM: "pick(i, 2, 6, 6, 3)",
            qK: { values: [30, 36, 42, 48, 54, 60] }, qL: { values: [6, 12, 18] }, S: "qK - qL", qL1: "S * rL / (rK + rL)", a: "qL1 * rM / (rL + rM)" },
          where: [isInt("qL1"), isInt("a"), ...dist(["a", "(qK + qL) * rL / (rK + rL) * rM / (rL + rM)", "qL1 * rL / (rL + rM)", "qL1", "S * rM / (rK + rM)"])],
          answer: "a", distractors: ["(qK + qL) * rL / (rK + rL) * rM / (rL + rM)", "qL1 * rL / (rL + rM)", "qL1", "S * rM / (rK + rM)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xK = 50, xL = 170, xM = 286, yK = TAB - 26 - v.rK * PX, yL = TAB - 26 - v.rL * PX, xm = (xK + v.rK * PX + xL - v.rL * PX) / 2;
            s.add(kure(f, xK, v.rK, "+", "K"), kure(f, xL, v.rL, "−", "L"), kure(f, xM, v.rM, "", "M"),
              f.polyline([[xK + v.rK * PX, yK], [xm, yK], [xm, yL], [xL - v.rL * PX, yL]]),
              f.text(xm, Math.min(yK, yL) - 12, FC(f, "tel", "wire", "Draht"), { cls: "mut", size: 11, halo: true }),
              baslik(f, FC(f, "tel sökülür, sonra L ile M dokunur", "wire removed, then L touches M", "Draht entfernt, dann berühren sich L und M")),
              alt(f, xK, "q_K = +" + f.$("qK") + nC, rLab(f, "K", f.$("rK"))),
              alt(f, xL, "q_L = −" + f.$("qL") + nC, rLab(f, "L", f.$("rL"))),
              alt(f, xM, FC(f, "nötr", "neutral", "neutral"), rLab(f, "M", f.$("rM"))));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K ve L kürelerinin yarıçapları {rK} cm ve {rL} cm, yükleri +{qK} nC ve −{qL} nC'tur. K ile L, şekildeki gibi ince bir iletken telle bağlanıyor; yük akışı durunca tel sökülüyor. Sonra L küresi, yarıçapı {rM} cm olan nötr M küresine dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç nC olur?",
            "Conducting spheres K and L on insulating stands have radii of {rK} cm and {rL} cm and charges of +{qK} nC and −{qL} nC. K and L are connected by a thin conducting wire as shown; when charge stops flowing, the wire is removed. Then L is touched to the neutral sphere M of radius {rM} cm and separated. What is the final charge of M, in nC?",
            "Die leitenden Kugeln K und L auf Isolierfüßen haben die Radien {rK} cm und {rL} cm und die Ladungen +{qK} nC und −{qL} nC. K und L werden wie abgebildet durch einen dünnen leitenden Draht verbunden; wenn kein Ladungsfluss mehr stattfindet, wird der Draht entfernt. Dann wird L mit der neutralen Kugel M (Radius {rM} cm) in Berührung gebracht und getrennt. Wie groß ist die Endladung von M in nC?")),
          steps: X((w) => [
            w("Telle bağlanınca toplam yük işaretiyle korunur: (+{qK}) + (−{qL}) = +{S} nC; L'nin payı q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC.", "While connected, the total charge is conserved with its sign: (+{qK}) + (−{qL}) = +{S} nC; L's share is q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC.", "Beim Verbinden bleibt die Gesamtladung mit Vorzeichen erhalten: (+{qK}) + (−{qL}) = +{S} nC; der Anteil von L ist q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC."),
            w("L ile M dokununca: q<sub>M</sub> = {qL1} · {rM} / ({rL} + {rM}) = +{a} nC.", "When L touches M: q<sub>M</sub> = {qL1} · {rM} / ({rL} + {rM}) = +{a} nC.", "Beim Berühren von L und M: q<sub>M</sub> = {qL1} · {rM} / ({rL} + {rM}) = +{a} nC.")]),
        },
        { // k3 ters soru: K'nin ilk yükü bilinmiyor; K sırayla nötr L ve M'ye dokunuyor, M'nin yükü ölçülüyor
          vars: { i: { min: 1, max: 4 }, rK: "pick(i, 2, 3, 4, 2)", rL: "pick(i, 2, 6, 2, 6)", rM: "pick(i, 6, 3, 4, 2)", b: { values: [6, 9, 12, 15, 18] },
            qK1: "b * (rK + rM) / rM", a: "qK1 * (rK + rL) / rK" },
          where: [isInt("qK1"), isInt("a"), "a <= 200", ...dist(["a", "b * (rK + rL + rM) / rM", "qK1", "b * (rK + rL) / rK", "b * rK / rM"])],
          answer: "a", distractors: ["b * (rK + rL + rM) / rM", "qK1", "b * (rK + rL) / rK", "b * rK / rM"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xs = [56, 166, 276];
            s.add(baslik(f, FC(f, "K önce L'ye, sonra M'ye dokunuyor", "K touches L first, then M", "K berührt erst L, dann M")),
              kure(f, xs[0], v.rK, "+", "K"), kure(f, xs[1], v.rL, "", "L"), kure(f, xs[2], v.rM, "+", "M"),
              alt(f, xs[0], FC(f, "ilk yük ?", "initial charge ?", "Anfangsladung ?"), rLab(f, "K", f.$("rK"))),
              alt(f, xs[1], FC(f, "önce nötr", "neutral before", "vorher neutral"), rLab(f, "L", f.$("rL"))),
              alt(f, xs[2], FC(f, "sonra", "after", "danach") + ": +" + f.$("b") + nC, rLab(f, "M", f.$("rM"))));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K küresinin yarıçapı {rK} cm'dir ve pozitif yüklüdür; yarıçapları {rL} cm ve {rM} cm olan L ve M küreleri nötrdür. K küresi önce L'ye dokundurulup ayrılıyor, ardından M'ye dokundurulup ayrılıyor. Son ölçümde M küresinin yükü +{b} nC bulunuyor. Buna göre K küresinin ilk yükü kaç nC'tur?",
            "Conducting sphere K on an insulating stand has radius {rK} cm and a positive charge; spheres L and M, of radii {rL} cm and {rM} cm, are neutral. K is first touched to L and separated, then touched to M and separated. A final measurement gives the charge of M as +{b} nC. What was the initial charge of K, in nC?",
            "Die leitende Kugel K auf einem Isolierfuß hat den Radius {rK} cm und ist positiv geladen; die Kugeln L und M mit den Radien {rL} cm und {rM} cm sind neutral. K wird zuerst mit L, dann mit M in Berührung gebracht und jeweils getrennt. Eine abschließende Messung ergibt für M die Ladung +{b} nC. Wie groß war die Anfangsladung von K in nC?")),
          steps: X((w) => [
            w("Son dokunmadan geriye: K ile M aynı potansiyelde kaldı; q<sub>K</sub> / q<sub>M</sub> = {rK} / {rM}. M'ye dokunmadan önce K'de q = {b} · ({rK} + {rM}) / {rM} = {qK1} nC vardı.", "Working back from the last touch: K and M ended at the same potential, q<sub>K</sub> / q<sub>M</sub> = {rK} / {rM}. Before touching M, K held q = {b} · ({rK} + {rM}) / {rM} = {qK1} nC.", "Von der letzten Berührung aus rückwärts: K und M hatten dasselbe Potential, q<sub>K</sub> / q<sub>M</sub> = {rK} / {rM}. Vor der Berührung mit M trug K q = {b} · ({rK} + {rM}) / {rM} = {qK1} nC."),
            w("Bu yük, L'ye dokunduktan sonra K'de kalan paydır: q<sub>ilk</sub> = {qK1} · ({rK} + {rL}) / {rK} = +{a} nC.", "That was K's share after touching L: q<sub>initial</sub> = {qK1} · ({rK} + {rL}) / {rK} = +{a} nC.", "Das war der Anteil von K nach der Berührung mit L: q<sub>Anfang</sub> = {qK1} · ({rK} + {rL}) / {rK} = +{a} nC.")]),
        },
        { // k4 küçük K, içi boş L'nin iç yüzeyine dokunuyor (yükün tamamı L'ye); L sonra dışarıdan nötr M'ye dokunuyor
          vars: { i: { min: 1, max: 3 }, R: "pick(i, 6, 8, 9)", rM: "pick(i, 3, 2, 3)", qK: { values: [4, 6, 8, 10, 12] }, qL: { values: [8, 12, 14, 16, 20, 26] },
            S: "qK + qL", a: "S * rM / (R + rM)" },
          where: [isInt("a"), ...dist(["a", "qL * rM / (R + rM)", "S * rM / (R + rM + 1)", "S / 2", "qK + qL * rM / (R + rM)"])],
          answer: "a", distractors: ["qL * rM / (R + rM)", "S * rM / (R + rM + 1)", "S / 2", "qK + qL * rM / (R + rM)"],
          figure: (v, f) => {
            const P = 7, s = f.svg(340, 200), cx = 108, R = v.R * P, cy = 188 - 12 - R, rk = 1 * P, yk = cy + R - 6 - rk, rm = v.rM * P, xm = 282, ym = 176 - 12 - rm;
            s.add(f.iciBosKure(cx, cy, R, "+", { ayak: 188 - cy - R }), f.line(cx, 6, cx, yk - rk, "ln thick"), f.yukluKure(cx, yk, rk, "", {}), f.text(cx, yk, "+", { size: 10 }),
              f.text(cx + R + 18, cy, "L", { cls: "b", halo: true }), f.text(cx - 12, yk - 14, "K", { cls: "b", a: "end", halo: true }),
              f.yukluKure(xm, ym, rm, "", { et: "M", ayak: 176 - ym - rm }),
              f.text(xm, 190, FC(f, "nötr", "neutral", "neutral") + ", r_M = " + f.$("rM") + " cm", { cls: "mut", halo: true }),
              f.text(206, 28, "q_K = +" + f.$("qK") + nC + ", r_K = 1 cm", { a: "start", size: 11, halo: true }),
              f.text(206, 48, "q_L = +" + f.$("qL") + nC + ", R_L = " + f.$("R") + " cm", { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı {R} cm olan, ağzı açık ve içi boş iletken L küresinin yükü +{qL} nC'tur. Yarıçapı 1 cm olan ve +{qK} nC yüklü K küresi, yalıtkan bir saptan tutularak L'nin içine indiriliyor ve iç yüzeyine dokundurulup çıkarılıyor. Ardından L küresi, yarıçapı {rM} cm olan nötr M küresine dışarıdan dokundurulup ayrılıyor. Buna göre M küresinin son yükü kaç nC olur?",
            "Hollow conducting sphere L, open at the top and of radius {R} cm, carries +{qL} nC. Sphere K, of radius 1 cm and charge +{qK} nC, is held by an insulating handle, lowered into L, touched to its inner surface and taken out. Then L is touched from outside to the neutral sphere M of radius {rM} cm and separated. What is the final charge of M, in nC?",
            "Die oben offene, hohle leitende Kugel L mit dem Radius {R} cm trägt +{qL} nC. Die Kugel K (Radius 1 cm, Ladung +{qK} nC) wird an einem Isoliergriff in L hineingesenkt, mit der Innenfläche berührt und herausgenommen. Danach wird L von außen mit der neutralen Kugel M (Radius {rM} cm) in Berührung gebracht und getrennt. Wie groß ist die Endladung von M in nC?")),
          steps: X((w) => [
            w("İç yüzeye dokunan K, L ile tek iletken olur; iletkenin içinde yük kalmadığından K'nin yükünün tamamı L'nin dış yüzeyine geçer: q<sub>L</sub> = {qL} + {qK} = +{S} nC, K nötr çıkar.", "Touching the inner surface, K forms one conductor with L; no charge stays inside a conductor, so all of K's charge moves to L's outer surface: q<sub>L</sub> = {qL} + {qK} = +{S} nC, and K comes out neutral.", "Beim Berühren der Innenfläche bildet K mit L einen Leiter; im Inneren bleibt keine Ladung, also wandert die gesamte Ladung von K auf die Außenfläche von L: q<sub>L</sub> = {qL} + {qK} = +{S} nC, K kommt neutral heraus."),
            w("Dış dokunmada paylaşım yarıçaplarla orantılıdır: q<sub>M</sub> = {S} · {rM} / ({R} + {rM}) = +{a} nC.", "An outside touch shares the charge in proportion to the radii: q<sub>M</sub> = {S} · {rM} / ({R} + {rM}) = +{a} nC.", "Bei äußerer Berührung erfolgt die Aufteilung proportional zu den Radien: q<sub>M</sub> = {S} · {rM} / ({R} + {rM}) = +{a} nC.")]),
        },
        { // k5 K ve L dokunuyor, K topraklanıyor, sonra K yeniden L'ye dokunuyor
          vars: { i: { min: 1, max: 4 }, rK: "pick(i, 2, 3, 2, 6)", rL: "pick(i, 4, 6, 6, 3)", qK: { values: [27, 36, 45, 54, 63, 72] }, qL: { values: [0, 9, 18] },
            S: "qK + qL", qL1: "S * rL / (rK + rL)", a: "qL1 * rL / (rK + rL)" },
          where: [isInt("qL1"), isInt("a"), ...dist(["a", "qL1", "S / 2", "S * rK / (rK + rL)", "qL1 * rK / (rK + rL)"])],
          answer: "a", distractors: ["qL1", "S / 2", "S * rK / (rK + rL)", "qL1 * rK / (rK + rL)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xK = 90, xL = 230, RK = v.rK * PX, yK = TAB - 26 - RK, gx = xK - RK - 26;
            s.add(kure(f, xK, v.rK, "+", "K"), kure(f, xL, v.rL, v.qL ? "+" : "", "L"),
              f.polyline([[xK - RK, yK], [gx, yK], [gx, yK + 40]]), f.ground(gx - 14, gx + 14, yK + 40),
              f.text(gx, yK + 58, FC(f, "toprak", "earth", "Erde"), { cls: "mut", size: 11, halo: true }),
              f.text(170, 14, FC(f, "1) K–L dokunur  2) K topraklanır  3) K–L yeniden dokunur", "1) K–L touch  2) K is earthed  3) K–L touch again", "1) K–L berühren  2) K geerdet  3) K–L erneut"), { cls: "mut", size: 11, halo: true }),
              alt(f, xK, "q_K = +" + f.$("qK") + nC, rLab(f, "K", f.$("rK"))),
              alt(f, xL, v.qL ? "q_L = +" + f.$("qL") + nC : FC(f, "nötr", "neutral", "neutral"), rLab(f, "L", f.$("rL"))));
            return s;
          },
          text: X((w, d) => w("Yalıtkan ayaklar üzerindeki iletken K ve L kürelerinin yarıçapları {rK} cm ve {rL} cm'dir. K'nin yükü +{qK} nC, L'nin yükü {if:qL == 0|sıfırdır (nötr)|+{qL} nC'tur}. Önce K ile L dokundurulup ayrılıyor; sonra K küresi bir iletken telle kısa süre topraklanıp tel çıkarılıyor; en son K yeniden L'ye dokundurulup ayrılıyor. Buna göre L küresinin son yükü kaç nC olur?",
            "Conducting spheres K and L on insulating stands have radii of {rK} cm and {rL} cm. K carries +{qK} nC, and L {if:qL == 0|is neutral|carries +{qL} nC}. First K and L are touched and separated; then K is briefly earthed with a conducting wire and the wire is removed; finally K is touched to L again and separated. What is the final charge of L, in nC?",
            "Die leitenden Kugeln K und L auf Isolierfüßen haben die Radien {rK} cm und {rL} cm. K trägt +{qK} nC, L {if:qL == 0|ist neutral|trägt +{qL} nC}. Zuerst werden K und L in Berührung gebracht und getrennt; dann wird K mit einem leitenden Draht kurz geerdet und der Draht entfernt; zuletzt wird K erneut mit L in Berührung gebracht und getrennt. Wie groß ist die Endladung von L in nC?")),
          steps: X((w) => [
            w("1. dokunma: toplam +{S} nC yarıçaplarla paylaşılır; L'de q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC kalır.", "1st touch: the total +{S} nC is shared by the radii; L keeps q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC.", "1. Berührung: die Gesamtladung +{S} nC verteilt sich nach den Radien; L behält q<sub>L</sub> = {S} · {rL} / ({rK} + {rL}) = +{qL1} nC."),
            w("Topraklanan K'nin yükü toprağa akar ve K nötr olur; L ayrı olduğundan etkilenmez.", "The earthed sphere K loses its charge to the earth and becomes neutral; L is separate and unaffected.", "Die geerdete Kugel K gibt ihre Ladung an die Erde ab und wird neutral; L ist getrennt und bleibt unverändert."),
            w("2. dokunma: L'nin {qL1} nC'u yeniden yarıçaplarla paylaşılır: q<sub>L</sub> = {qL1} · {rL} / ({rK} + {rL}) = +{a} nC.", "2nd touch: L's {qL1} nC is shared again by the radii: q<sub>L</sub> = {qL1} · {rL} / ({rK} + {rL}) = +{a} nC.", "2. Berührung: die {qL1} nC von L verteilen sich erneut nach den Radien: q<sub>L</sub> = {qL1} · {rL} / ({rK} + {rL}) = +{a} nC.")]),
        },
      ],
    });
  }

  // ---------- fiz10-elektrostatik-ht1-coulomb-dokunma-zor ----------
  {
    // önce / sonra iki satır; o: {kure, d0 (px), d1(v) (px), R, qa, qb: [önce, sonra] işaret, ea, eb: (f, v) => [önce, sonra], da: (f, v) => [önce, sonra]}
    const iki = (o) => (v, f) => {
      const s = f.svg(340, 222), x0 = 54, ys = [60, 162], tag = [FC(f, "önce", "before", "vorher"), FC(f, "sonra", "after", "nachher")];
      [0, 1].forEach((i) => {
        const y = ys[i], Ra = o.Ra ? o.Ra[i] : o.R, Rb = o.Rb ? o.Rb[i] : o.R, xa = x0, xb = x0 + (i ? o.d1(v) : o.d0);
        if (o.kure) s.add(f.yukluKure(xa, y, Ra, o.qa[i], { n: 6, ayak: 10 }), f.yukluKure(xb, y, Rb, o.qb[i], { n: 6, ayak: 10 }));
        else s.add(f.yuk(xa, y, o.qa[i], { r: Ra }), f.yuk(xb, y, o.qb[i], { r: Rb }));
        const dy = y + Math.max(Ra, Rb) + (o.kure ? 24 : 16);
        s.add(f.text(xa, dy, o.ea(f, v)[i], { halo: true }), f.text(xb, dy, o.eb(f, v)[i], { halo: true }),
          f.dimH(xa, xb, y - Math.max(Ra, Rb) - 14, o.da(f, v)[i], false, true), f.text(332, y, tag[i], { cls: "mut", a: "end" }));
      });
      return s;
    };
    const kq = (f, k, q) => (k === 1 ? q : f.n(k) + q);

    QB.add({
      id: "fiz10-elektrostatik-ht1-coulomb-dokunma-zor", subject: "fizik", topic: "elektrostatik", grade: 10, level: 3,
      aile: "ht1-coulomb", celdiriciIsaret: true,
      unit: "mN", decimals: 2,
      scenarios: [
        { // k1 zıt yüklü özdeş küreler dokunup aynı uzaklığa dönüyor: çekme → itme
          vars: { i: { min: 1, max: 4 }, a: "pick(i, 1, 1, 1, 3)", b: "pick(i, 3, 5, 9, 7)", F: { values: [24, 36, 48, 63, 72] },
            q1: "(a - b) / 2", Fs: "F * q1 * q1 / (a * b)" },
          where: [r2("Fs"), ...dist(["Fs", "F * (a + b) * (a + b) / (4 * a * b)", "F", "F * (a - b) * (a - b) / (a * b)", "F / (a * b)"])],
          answer: "Fs", distractors: ["F * (a + b) * (a + b) / (4 * a * b)", "F", "F * (a - b) * (a - b) / (a * b)", "F / (a * b)"],
          figure: iki({ kure: true, d0: 190, d1: () => 190, R: 18, qa: ["+", ""], qb: ["−", ""],
            ea: (f, v) => ["K: +" + kq(f, v.a, "q"), "K: ?"], eb: (f, v) => ["L: −" + kq(f, v.b, "q"), "L: ?"], da: () => ["d", "d"] }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken K ve L kürelerinin yükleri +{a}q ve −{b}q'dur. Aralarındaki uzaklık d iken küreler birbirini {F} mN'luk kuvvetle çekiyor. Küreler birbirine dokundurulup ayrıldıktan sonra yeniden aralarında d uzaklık olacak şekilde yerleştiriliyor. Buna göre küreler arasındaki elektriksel kuvvetin büyüklüğü kaç mN olur? (Küreler uzaklığa göre küçüktür; noktasal yük gibi alın.)",
            "Identical conducting spheres K and L on insulating stands carry charges +{a}q and −{b}q. At a distance d they attract each other with a force of {F} mN. The spheres are touched together, separated and placed a distance d apart again. What is the magnitude of the electric force between them now, in mN? (The spheres are small compared with the distance; treat them as point charges.)",
            "Die gleichen leitenden Kugeln K und L auf Isolierfüßen tragen die Ladungen +{a}q und −{b}q. Im Abstand d ziehen sie sich mit {F} mN an. Die Kugeln werden in Berührung gebracht, getrennt und wieder im Abstand d aufgestellt. Wie groß ist nun der Betrag der elektrischen Kraft zwischen ihnen in mN? (Die Kugeln sind klein gegenüber dem Abstand; behandle sie als Punktladungen.)")),
          steps: X((w) => [
            w("Dokunma: toplam yük {a}q − {b}q = {=a-b}q, özdeş kürelerde eşit paylaşılır; her küre {=q1}q olur ve artık birbirini iter.", "Touch: the total charge {a}q − {b}q = {=a-b}q is shared equally by the identical spheres; each gets {=q1}q, so they now repel.", "Berührung: Die Gesamtladung {a}q − {b}q = {=a-b}q verteilt sich gleich; jede Kugel erhält {=q1}q, sie stoßen sich jetzt ab."),
            w("Aynı uzaklıkta F ∼ |q<sub>1</sub> · q<sub>2</sub>|: F′ = {F} · ({=q1})² / ({a} · {b}) = {Fs} mN.", "At the same distance F ∼ |q<sub>1</sub> · q<sub>2</sub>|: F′ = {F} · ({=q1})² / ({a} · {b}) = {Fs} mN.", "Bei gleichem Abstand gilt F ∼ |q<sub>1</sub> · q<sub>2</sub>|: F′ = {F} · ({=q1})² / ({a} · {b}) = {Fs} mN.")]),
        },
        { // k2 aynı işaretli özdeş küreler dokunuyor, sonra n·d uzağa konuyor
          vars: { i: { min: 1, max: 4 }, a: "pick(i, 1, 1, 2, 1)", b: "pick(i, 3, 2, 4, 8)", n: { values: [2, 3] }, F: { values: [27, 36, 54, 72, 81] },
            q1: "(a + b) / 2", Fs: "F * q1 * q1 / (a * b * n * n)" },
          where: [r2("Fs"), ...dist(["Fs", "F * q1 * q1 / (a * b)", "F / (n * n)", "F * q1 * q1 / (a * b * n)", "F * (a + b) * (a + b) / (a * b * n * n)"])],
          answer: "Fs", distractors: ["F * q1 * q1 / (a * b)", "F / (n * n)", "F * q1 * q1 / (a * b * n)", "F * (a + b) * (a + b) / (a * b * n * n)"],
          figure: iki({ d0: 60, d1: (v) => 60 * v.n, R: 12, qa: ["+", "+"], qb: ["+", "+"],
            ea: (f, v) => ["+" + kq(f, v.a, "q"), "?"], eb: (f, v) => ["+" + kq(f, v.b, "q"), "?"], da: (f, v) => ["d", f.n(v.n) + "d"] }),
          text: X((w) => w("Yalıtkan saplı özdeş iki küçük iletken kürenin yükleri +{a}q ve +{b}q'dur. Aralarındaki uzaklık d iken birbirlerini {F} mN'luk kuvvetle itiyorlar. Küreler birbirine dokundurulup ayrılıyor ve aralarındaki uzaklık {n}d olacak şekilde yerleştiriliyor. Buna göre yeni itme kuvvetinin büyüklüğü kaç mN olur?",
            "Two identical small conducting spheres with insulating handles carry charges +{a}q and +{b}q. At a distance d they repel each other with a force of {F} mN. The spheres are touched together, separated and placed {n}d apart. What is the magnitude of the new repulsive force, in mN?",
            "Zwei gleiche kleine leitende Kugeln mit Isoliergriffen tragen die Ladungen +{a}q und +{b}q. Im Abstand d stoßen sie sich mit {F} mN ab. Die Kugeln werden in Berührung gebracht, getrennt und im Abstand {n}d aufgestellt. Wie groß ist die neue Abstoßungskraft in mN?")),
          steps: X((w) => [
            w("Dokunma: toplam {=a+b}q özdeş kürelerde eşit paylaşılır; her biri {=q1}q olur. Yükler çarpımı {a} · {b} = {=a*b} yerine ({=q1})² = {=q1*q1} olur.", "Touch: the total {=a+b}q is shared equally; each gets {=q1}q. The charge product changes from {a} · {b} = {=a*b} to ({=q1})² = {=q1*q1}.", "Berührung: Die Gesamtladung {=a+b}q verteilt sich gleich; jede erhält {=q1}q. Das Ladungsprodukt wird statt {a} · {b} = {=a*b} nun ({=q1})² = {=q1*q1}."),
            w("Uzaklık {n} katına çıkınca kuvvet {=n*n} kat azalır: F′ = {F} · {=q1*q1} / ({=a*b} · {=n*n}) = {Fs} mN.", "With the distance {n} times larger the force drops by {=n*n}: F′ = {F} · {=q1*q1} / ({=a*b} · {=n*n}) = {Fs} mN.", "Bei {n}-fachem Abstand sinkt die Kraft auf 1/{=n*n}: F′ = {F} · {=q1*q1} / ({=a*b} · {=n*n}) = {Fs} mN.")]),
        },
        { // k3 doğru üzerinde üç yük: K'nin M'ye kuvveti verilmiş; M'ye etkiyen bileşke kuvvet (iki Coulomb kuvveti)
          vars: { n: { values: [3, 9, 12, 16] }, F: { values: [8, 12, 16, 20, 24] }, FL: "F * n / 4", Fs: "abs(F - FL)" },
          where: [r2("Fs"), ...dist(["Fs", "F + FL", "F * n / 2", "F * n / 4", "F * (n - 1)"])],
          answer: "Fs", distractors: ["F + FL", "F * n / 2", "F * n / 4", "F * (n - 1)"],
          figure: (v, f) => {
            const s = f.svg(340, 136), y = 58, xK = 40, xM = 130, xL = 310;
            s.add(f.line(16, y, 330, y, "mut"), f.yuk(xK, y, "+", { r: 12 }), f.yuk(xM, y, "+", { r: 10 }), f.yuk(xL, y, "+", { r: 14 }),
              f.text(xK, y + 30, "K: +q", { halo: true }), f.text(xM, y + 30, "M: +q₀", { halo: true }), f.text(xL, y + 30, "L: +" + f.$("n") + "q", { halo: true }),
              f.dimH(xK, xM, y - 26, "x", false, true), f.dimH(xM, xL, y - 26, "2x", false, true),
              f.text(170, 122, FC(f, "K'nin M'ye uyguladığı kuvvet: ", "force of K on M: ", "Kraft von K auf M: ") + f.$("F") + " mN", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Aynı doğru üzerinde K, M ve L noktasal yükleri şekildeki gibi durmaktadır. K'nin yükü +q, L'nin yükü +{n}q, M'nin yükü +q₀'dır; K ile M arası x, M ile L arası 2x'tir. K'nin M'ye uyguladığı elektriksel kuvvetin büyüklüğü {F} mN'dur. Buna göre M'ye etki eden bileşke elektriksel kuvvetin büyüklüğü kaç mN'dur?",
            "Point charges K, M and L lie on one line as shown. K carries +q, L carries +{n}q and M carries +q₀; K–M is x and M–L is 2x. The electric force that K exerts on M has a magnitude of {F} mN. What is the magnitude of the net electric force on M, in mN?",
            "Die Punktladungen K, M und L liegen wie abgebildet auf einer Geraden. K trägt +q, L trägt +{n}q und M trägt +q₀; K–M ist x, M–L ist 2x. Die elektrische Kraft von K auf M hat den Betrag {F} mN. Wie groß ist der Betrag der resultierenden elektrischen Kraft auf M in mN?")),
          steps: X((w) => [
            w("L'nin M'ye kuvveti: yük {n} kat, uzaklık 2 kat olduğundan F<sub>L</sub> = {F} · {n} / 2² = {=FL:2} mN.", "Force of L on M: the charge is {n} times larger and the distance twice as large, so F<sub>L</sub> = {F} · {n} / 2² = {=FL:2} mN.", "Kraft von L auf M: Ladung {n}-fach, Abstand doppelt, also F<sub>L</sub> = {F} · {n} / 2² = {=FL:2} mN."),
            w("Aynı işaretli yükler iter: K, M'yi L'ye doğru; L, M'yi K'ye doğru iter. Kuvvetler zıt yönlü: F<sub>net</sub> = {=max(F,FL):2} − {=min(F,FL):2} = {Fs} mN.", "Like charges repel: K pushes M toward L and L pushes M toward K. The forces are opposite: F<sub>net</sub> = {=max(F,FL):2} − {=min(F,FL):2} = {Fs} mN.", "Gleichnamige Ladungen stoßen sich ab: K drückt M zu L hin, L drückt M zu K hin. Die Kräfte sind entgegengesetzt: F<sub>res</sub> = {=max(F,FL):2} − {=min(F,FL):2} = {Fs} mN.")]),
        },
        { // k4 ters soru: dokunmadan sonra kuvvetin eski değerine dönmesi için gereken uzaklık (cm)
          unit: "cm", decimals: 1,
          vars: { i: { min: 1, max: 3 }, a: "pick(i, 1, 1, 4)", b: "pick(i, 9, 4, 1)", k: "pick(i, 4 / 3, 3 / 4, 3 / 4)", d: { values: [12, 24, 36, 48] }, Fd: { values: [18, 36, 54] },
            dn: "d * k" },
          where: dist(["dn", "d", "d * k * k", "d / k", "d * (a + b) / (2 * sqrt(a * b))"]),
          answer: "dn", distractors: ["d", "d * k * k", "d / k", "d * (a + b) / (2 * sqrt(a * b))"],
          figure: iki({ kure: true, d0: 150, d1: (v) => 150 * v.k, R: 16, qa: ["+", ""], qb: ["−", ""],
            ea: (f, v) => ["+" + kq(f, v.a, "q"), "?"], eb: (f, v) => ["−" + kq(f, v.b, "q"), "?"], da: (f, v) => ["d = " + f.$("d") + " cm", "d′ = ?"] }),
          text: X((w) => w("Yalıtkan ayaklı özdeş iletken iki kürenin yükleri +{a}q ve −{b}q'dur; küreler arasındaki uzaklık {d} cm iken birbirlerini {Fd} mN'luk kuvvetle çekiyorlar. Küreler birbirine dokundurulup ayrılıyor. Aralarındaki elektriksel kuvvetin büyüklüğü yeniden {Fd} mN olsun diye küreler arasındaki uzaklık kaç cm yapılmalıdır? (Küreler uzaklığa göre küçüktür.)",
            "Two identical conducting spheres on insulating stands carry charges +{a}q and −{b}q; {d} cm apart, they attract each other with a force of {Fd} mN. The spheres are touched together and separated. To what distance, in cm, must they be set so that the magnitude of the electric force is {Fd} mN again? (The spheres are small compared with the distance.)",
            "Zwei gleiche leitende Kugeln auf Isolierfüßen tragen die Ladungen +{a}q und −{b}q; im Abstand {d} cm ziehen sie sich mit {Fd} mN an. Die Kugeln werden in Berührung gebracht und getrennt. Auf welchen Abstand in cm müssen sie gebracht werden, damit der Betrag der elektrischen Kraft wieder {Fd} mN beträgt? (Die Kugeln sind klein gegenüber dem Abstand.)")),
          steps: X((w) => [
            w("Dokunma: toplam {a}q − {b}q = {=a-b}q; her küre {=(a-b)/2}q olur. Yük çarpımının büyüklüğü {=a*b} yerine ({=(a-b)/2})² = {=(a-b)*(a-b)/4} olur.", "Touch: the total {a}q − {b}q = {=a-b}q; each sphere gets {=(a-b)/2}q. The size of the charge product changes from {=a*b} to ({=(a-b)/2})² = {=(a-b)*(a-b)/4}.", "Berührung: Gesamtladung {a}q − {b}q = {=a-b}q; jede Kugel erhält {=(a-b)/2}q. Der Betrag des Ladungsprodukts wird statt {=a*b} nun ({=(a-b)/2})² = {=(a-b)*(a-b)/4}."),
            w("Kuvvet aynı kalsın: q<sub>1</sub>q<sub>2</sub> / d² sabit → d′² = {d}² · {=(a-b)*(a-b)/4} / {=a*b} → d′ = {dn} cm.", "Keep the force equal: q<sub>1</sub>q<sub>2</sub> / d² constant → d′² = {d}² · {=(a-b)*(a-b)/4} / {=a*b} → d′ = {dn} cm.", "Gleiche Kraft: q<sub>1</sub>q<sub>2</sub> / d² konstant → d′² = {d}² · {=(a-b)*(a-b)/4} / {=a*b} → d′ = {dn} cm.")]),
        },
        { // k5 farklı yarıçaplı küreler: dokunmada yük yarıçapa göre paylaşılır, sonra aynı uzaklıkta kuvvet
          vars: { i: { min: 1, max: 4 }, a: "pick(i, 5, 8, 7, 3)", b: "pick(i, 1, 1, 2, 3)", F: { values: [20, 40, 56, 72, 80] },
            S: "a + b", qa: "S / 3", qb: "2 * S / 3", Fs: "F * qa * qb / (a * b)" },
          where: [r2("Fs"), ...dist(["Fs", "F * S * S / (4 * a * b)", "F", "F * qa * qa / (a * b)", "F * S / (a * b)"])],
          answer: "Fs", distractors: ["F * S * S / (4 * a * b)", "F", "F * qa * qa / (a * b)", "F * S / (a * b)"],
          figure: iki({ kure: true, d0: 210, d1: () => 210, Ra: [11, 11], Rb: [22, 22], qa: ["+", ""], qb: ["+", ""],
            ea: (f, v) => ["K (r): +" + kq(f, v.a, "q"), "K: ?"], eb: (f, v) => ["L (2r): +" + kq(f, v.b, "q"), "L: ?"], da: () => ["d", "d"] }),
          text: X((w) => w("Yalıtkan ayaklı iletken K ve L kürelerinin yarıçapları r ve 2r, yükleri +{a}q ve +{b}q'dur. Aralarındaki uzaklık d iken küreler birbirini {F} mN'luk kuvvetle itiyor. Küreler birbirine dokundurulup ayrıldıktan sonra yeniden aralarında d uzaklık olacak şekilde yerleştiriliyor. Buna göre yeni itme kuvvetinin büyüklüğü kaç mN olur? (Küreler uzaklığa göre küçüktür; noktasal yük gibi alın.)",
            "Conducting spheres K and L on insulating stands have radii r and 2r and charges +{a}q and +{b}q. At a distance d they repel each other with a force of {F} mN. The spheres are touched together, separated and placed a distance d apart again. What is the magnitude of the new repulsive force, in mN? (The spheres are small compared with the distance; treat them as point charges.)",
            "Die leitenden Kugeln K und L auf Isolierfüßen haben die Radien r und 2r und die Ladungen +{a}q und +{b}q. Im Abstand d stoßen sie sich mit {F} mN ab. Die Kugeln werden in Berührung gebracht, getrennt und wieder im Abstand d aufgestellt. Wie groß ist nun die Abstoßungskraft in mN? (Die Kugeln sind klein gegenüber dem Abstand; behandle sie als Punktladungen.)")),
          steps: X((w) => [
            w("Dokunmada yük yarıçaplarla orantılı paylaşılır (1 : 2): toplam {=S}q → q<sub>K</sub> = {=qa:2}q, q<sub>L</sub> = {=qb:2}q.", "On touching, the charge is shared in proportion to the radii (1 : 2): total {=S}q → q<sub>K</sub> = {=qa:2}q, q<sub>L</sub> = {=qb:2}q.", "Beim Berühren verteilt sich die Ladung im Verhältnis der Radien (1 : 2): gesamt {=S}q → q<sub>K</sub> = {=qa:2}q, q<sub>L</sub> = {=qb:2}q."),
            w("Aynı uzaklıkta F ∼ q<sub>K</sub> · q<sub>L</sub>: F′ = {F} · ({=qa:2} · {=qb:2}) / ({a} · {b}) = {Fs} mN.", "At the same distance F ∼ q<sub>K</sub> · q<sub>L</sub>: F′ = {F} · ({=qa:2} · {=qb:2}) / ({a} · {b}) = {Fs} mN.", "Bei gleichem Abstand gilt F ∼ q<sub>K</sub> · q<sub>L</sub>: F′ = {F} · ({=qa:2} · {=qb:2}) / ({a} · {b}) = {Fs} mN.")]),
        },
      ],
    });
  }
})();
