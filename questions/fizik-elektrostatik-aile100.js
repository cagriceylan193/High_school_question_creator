// FİZİK · elektrostatik (10. sınıf, kolay) — aile100 (#112): farklı yarıçaplı iletken kürelerin dokunması;
// yük yarıçapla orantılı paylaşılır (q ∝ r), içe dokunmada yükün tamamı dış küreye geçer.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz10-elektrostatik-farkli-yaricap-kolay ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, FC } = QB.ORTAK;
    const isInt = (e) => `abs((${e}) - round(${e})) < 0.000001`;
    const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) > 0.05`); return out; };
    const PX = 5, CY = 84, TAB = 150; // 1 cm = 5 px; kürelerin ortak taban çizgisi (yalıtkan ayak ucu)
    // kure(f, x, Rcm, q, et): ortak tabana oturan yalıtkan ayaklı küre (ayak boyu yarıçapa göre)
    // küçük kürede (R < 20 px) işaretler çembere binmesin diye tek işaret ortada yazılır
    const kucuk = (f, x, cy, R, q, o) => R < 20 ? f.yukluKure(x, cy, R, "", o) + (q ? f.text(x, cy, q, { size: 11 }) : "") : f.yukluKure(x, cy, R, q, { ...o, n: 8 });
    const kure = (f, x, Rcm, q, et, cy = CY) => { const R = Rcm * PX; return kucuk(f, x, cy, R, q, { et, ayak: TAB - cy - R }); };
    const alt = (f, x, s1, s2) => f.text(x, TAB + 16, s1, { halo: true }) + f.text(x, TAB + 33, s2, { cls: "mut", halo: true });
    const uC = " μC";
    QB.add({
      id: "fiz10-elektrostatik-farkli-yaricap-kolay", subject: "fizik", topic: "elektrostatik", grade: 10, level: 1,
      aile: "farkli-yaricap-dokunma", celdiriciIsaret: true,
      unit: "μC", decimals: 0,
      scenarios: [
        { // k1 küçük yüklü küre, büyük nötr küreye doğrudan dokunuyor: q_L = Q·r_L/(r_K + r_L)
          decimals: 1,
          vars: { r: { values: [2, 3] }, n: { values: [2, 3] }, Q: { values: [12, 18, 24, 30, 36] }, R: "n * r", qL: "Q * n / (n + 1)" },
          where: [isInt("qL"), ...dist(["qL", "Q / 2", "Q / (n + 1)", "Q", "Q * n * n / (n * n + 1)"])],
          answer: "qL", distractors: ["Q / 2", "Q / (n + 1)", "Q", "Q * n * n / (n * n + 1)"],
          figure: (v, f) => {
            const s = f.svg(340, 196);
            s.add(kure(f, 90, v.r, "+", "K"), kure(f, 230, v.R, "", "L"),
              alt(f, 90, "q_K = +" + f.$("Q") + uC, "r_K = " + f.$("r") + " cm"),
              alt(f, 230, FC(f, "nötr", "neutral", "neutral"), "r_L = " + f.$("R") + " cm"));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K küresinin yarıçapı {r} cm, yükü +{Q} μC'tur. Yarıçapı {R} cm olan iletken L küresi ise nötrdür. K küresi L küresine dokundurulup ayrılıyor. Buna göre L küresinin son yükü kaç μC olur?",
            "Conducting sphere K on an insulating stand has radius {r} cm and charge +{Q} μC. Conducting sphere L, of radius {R} cm, is neutral. K is touched to L and then separated. What is the final charge of L, in μC?",
            "Die leitende Kugel K auf einem Isolierfuß hat den Radius {r} cm und die Ladung +{Q} μC. Die leitende Kugel L mit dem Radius {R} cm ist neutral. K wird mit L in Berührung gebracht und wieder getrennt. Wie groß ist danach die Ladung von L in μC?")),
          steps: X((w) => [
            w("Dokunan iletken küreler aynı potansiyele gelir; toplam yük korunur ve yarıçaplarla orantılı paylaşılır: q ∝ r.", "Touching conducting spheres reach the same potential; the total charge is conserved and shared in proportion to the radii: q ∝ r.", "Sich berührende leitende Kugeln erreichen dasselbe Potential; die Gesamtladung bleibt erhalten und verteilt sich proportional zu den Radien: q ∝ r."),
            w("q<sub>L</sub> = {Q} · {R} / ({r} + {R}) = {qL} μC (eşit paylaşım yalnız özdeş kürelerde olur).", "q<sub>L</sub> = {Q} · {R} / ({r} + {R}) = {qL} μC (equal sharing happens only for identical spheres).", "q<sub>L</sub> = {Q} · {R} / ({r} + {R}) = {qL} μC (gleiche Aufteilung nur bei gleichen Kugeln).")]),
        },
        { // k2 zıt yüklü iki küre uzun bir telle bağlanıyor: q_K = (q_K − q_L)·r_K/(r_K + r_L)
          vars: { i: { min: 1, max: 4 }, rK: "pick(i, 2, 2, 3, 4)", rL: "pick(i, 4, 6, 6, 6)", qK: { values: [20, 24, 28, 32, 36] }, qL: { values: [4, 6, 8, 10, 12] },
            S: "qK - qL", a: "S * rK / (rK + rL)" },
          where: [isInt("a"), ...dist(["a", "(qK + qL) * rK / (rK + rL)", "S / 2", "S * rL / (rK + rL)", "qK * rK / (rK + rL)"])],
          answer: "a", distractors: ["(qK + qL) * rK / (rK + rL)", "S / 2", "S * rL / (rK + rL)", "qK * rK / (rK + rL)"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 196), xK = 70, xL = 260;
            s.add(kure(f, xK, v.rK, "+", "K"), kure(f, xL, v.rL, "−", "L"),
              f.line(xK + v.rK * PX, CY, xL - v.rL * PX, CY), f.text((xK + xL) / 2, CY - 10, FC(f, "iletken tel", "conducting wire", "leitender Draht"), { cls: "mut", halo: true }),
              alt(f, xK, "q_K = +" + f.$("qK") + uC, "r_K = " + f.$("rK") + " cm"),
              alt(f, xL, "q_L = −" + f.$("qL") + uC, "r_L = " + f.$("rL") + " cm"));
            return s;
          },
          text: X((w) => w("Birbirinden uzakta, yalıtkan ayaklar üzerinde duran iletken K ve L kürelerinin yarıçapları {rK} cm ve {rL} cm, yükleri ise +{qK} μC ve −{qL} μC'tur. Küreler uzun ve ince bir iletken telle birbirine bağlanıyor. Yük akışı durduğunda K küresinin yükü kaç μC olur?",
            "Conducting spheres K and L stand far apart on insulating stands. Their radii are {rK} cm and {rL} cm, and their charges are +{qK} μC and −{qL} μC. The spheres are connected by a long, thin conducting wire. When charge stops flowing, what is the charge of K, in μC?",
            "Die leitenden Kugeln K und L stehen weit voneinander entfernt auf Isolierfüßen. Ihre Radien betragen {rK} cm und {rL} cm, ihre Ladungen +{qK} μC und −{qL} μC. Die Kugeln werden durch einen langen, dünnen leitenden Draht verbunden. Wie groß ist die Ladung von K in μC, wenn kein Ladungsfluss mehr stattfindet?")),
          steps: X((w) => [
            w("Toplam yük işaretiyle birlikte korunur: q<sub>top</sub> = (+{qK}) + (−{qL}) = +{S} μC.", "The total charge is conserved with its sign: q<sub>tot</sub> = (+{qK}) + (−{qL}) = +{S} μC.", "Die Gesamtladung bleibt mit Vorzeichen erhalten: q<sub>ges</sub> = (+{qK}) + (−{qL}) = +{S} μC."),
            w("Telle bağlı küreler yükü yarıçapları oranında paylaşır: q<sub>K</sub> = {S} · {rK} / ({rK} + {rL}) = +{a} μC.", "Connected spheres share the charge in proportion to their radii: q<sub>K</sub> = {S} · {rK} / ({rK} + {rL}) = +{a} μC.", "Verbundene Kugeln teilen die Ladung im Verhältnis ihrer Radien: q<sub>K</sub> = {S} · {rK} / ({rK} + {rL}) = +{a} μC.")]),
        },
        { // k3 yarıçapları 1, 2, 4 cm olan üç küre aynı anda dokunuyor: q_L = 2·Σq/7
          vars: { qK: { values: [6, 9, 12, 15] }, qL: { values: [8, 10, 12, 14, 16] }, m: { values: [3, 4, 5, 6, 8] }, S: "qK + qL - m", a: "2 * S / 7" },
          where: [isInt("a"), ...dist(["a", "S / 3", "4 * S / 7", "S / 7", "2 * (qK + qL + m) / 7"])],
          answer: "a", distractors: ["S / 3", "4 * S / 7", "S / 7", "2 * (qK + qL + m) / 7"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 170), P = 8, x0 = 30, cy = 78, xs = [x0, x0 + 3 * P, x0 + 9 * P], Rs = [1, 2, 4], ad = ["K", "L", "M"], q = ["+", "+", "−"];
            xs.forEach((x, i) => s.add(kucuk(f, x, cy, Rs[i] * P, q[i], { et: ad[i], ayak: 140 - cy - Rs[i] * P })));
            s.add(f.text(xs[1], 156, FC(f, "aynı anda dokunuyor", "touching at the same time", "berühren sich gleichzeitig"), { cls: "mut", halo: true }),
              f.table(178, 34, [44, 54, 62], 24, [["", "r (cm)", "q (μC)"], ["K", "1", "+" + f.$("qK")], ["L", "2", "+" + f.$("qL")], ["M", "4", "−" + f.$("m")]]));
            return s;
          },
          text: X((w) => w("Yalıtkan ayaklar üzerindeki iletken K, L ve M kürelerinin yarıçapları sırasıyla 1 cm, 2 cm ve 4 cm; yükleri ise +{qK} μC, +{qL} μC ve −{m} μC'tur. Üç küre şekildeki gibi aynı anda birbirine dokunduruluyor. Buna göre dokunma sonunda L küresinin yükü kaç μC olur?",
            "Conducting spheres K, L and M on insulating stands have radii of 1 cm, 2 cm and 4 cm and charges of +{qK} μC, +{qL} μC and −{m} μC, respectively. The three spheres are brought into contact at the same time as shown. What is the charge of L after the contact, in μC?",
            "Die leitenden Kugeln K, L und M auf Isolierfüßen haben die Radien 1 cm, 2 cm und 4 cm und die Ladungen +{qK} μC, +{qL} μC und −{m} μC. Die drei Kugeln werden wie abgebildet gleichzeitig in Berührung gebracht. Wie groß ist danach die Ladung von L in μC?")),
          steps: X((w) => [
            w("Toplam yük: q<sub>top</sub> = {qK} + {qL} − {m} = +{S} μC. Aynı anda dokunan iletkenler yükü yarıçaplarla orantılı paylaşır (1 : 2 : 4).", "Total charge: q<sub>tot</sub> = {qK} + {qL} − {m} = +{S} μC. Conductors touching at the same time share the charge in proportion to their radii (1 : 2 : 4).", "Gesamtladung: q<sub>ges</sub> = {qK} + {qL} − {m} = +{S} μC. Gleichzeitig sich berührende Leiter teilen die Ladung im Verhältnis der Radien (1 : 2 : 4)."),
            w("q<sub>L</sub> = {S} · 2 / (1 + 2 + 4) = +{a} μC.", "q<sub>L</sub> = {S} · 2 / (1 + 2 + 4) = +{a} μC.", "q<sub>L</sub> = {S} · 2 / (1 + 2 + 4) = +{a} μC.")]),
        },
        { // k4 dokunma sonrasında yalnız K'nin yükü ölçülüyor: q_L = q_K·r_L/r_K
          vars: { rK: { values: [2, 3, 4] }, rL: { values: [5, 6, 8] }, b: { values: [4, 6, 8, 9, 12] }, a: "b * rL / rK" },
          where: [isInt("a"), ...dist(["a", "b", "b * rK / rL", "b * rL * rL / (rK * rK)", "b * (rK + rL) / rK"])],
          answer: "a", distractors: ["b", "b * rK / rL", "b * rL * rL / (rK * rK)", "b * (rK + rL) / rK"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 196), xK = 90, xL = 240;
            s.add(kure(f, xK, v.rK, "+", "K"), kure(f, xL, v.rL, "+", "L"),
              f.text(170, 12, FC(f, "dokunup ayrıldıktan sonra", "after touching and separating", "nach Berührung und Trennung"), { cls: "mut", halo: true }),
              alt(f, xK, "q_K = +" + f.$("b") + uC, "r_K = " + f.$("rK") + " cm"),
              alt(f, xL, "q_L = ?", "r_L = " + f.$("rL") + " cm"));
            return s;
          },
          text: X((w) => w("Yarıçapları {rK} cm ve {rL} cm olan iletken K ve L küreleri birbirine dokundurulup ayrılıyor. Ayrıldıktan sonra yapılan ölçümde K küresinin yükü +{b} μC bulunuyor. Buna göre L küresinin yükü kaç μC'tur?",
            "Conducting spheres K and L with radii {rK} cm and {rL} cm are touched together and then separated. A measurement afterwards gives the charge of K as +{b} μC. What is the charge of L, in μC?",
            "Die leitenden Kugeln K und L mit den Radien {rK} cm und {rL} cm werden in Berührung gebracht und wieder getrennt. Eine anschließende Messung ergibt für K die Ladung +{b} μC. Wie groß ist die Ladung von L in μC?")),
          steps: X((w) => [
            w("Dokunma sonunda küreler aynı potansiyeldedir; yükleri yarıçaplarıyla orantılıdır: q<sub>L</sub> / q<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub>.", "After touching, the spheres are at the same potential; their charges are proportional to their radii: q<sub>L</sub> / q<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub>.", "Nach der Berührung haben die Kugeln dasselbe Potential; ihre Ladungen sind proportional zu den Radien: q<sub>L</sub> / q<sub>K</sub> = r<sub>L</sub> / r<sub>K</sub>."),
            w("q<sub>L</sub> = {b} · {rL} / {rK} = +{a} μC (bu, toplam yük değil yalnız L'nin payıdır).", "q<sub>L</sub> = {b} · {rL} / {rK} = +{a} μC (this is L's share only, not the total charge).", "q<sub>L</sub> = {b} · {rL} / {rK} = +{a} μC (das ist nur der Anteil von L, nicht die Gesamtladung).")]),
        },
        { // k5 küçük küre içi boş kürenin iç yüzeyine dokunuyor: yükün tamamı dış küreye geçer
          vars: { R: { values: [6, 8, 9] }, qK: { values: [4, 6, 8, 10] }, qL: { values: [10, 12, 15, 20] }, a: "qK + qL" },
          where: dist(["a", "(qK + qL) * R / (R + 1.5)", "(qK + qL) / 2", "qL", "qL + qK / 2"]),
          answer: "a", distractors: ["(qK + qL) * R / (R + 1.5)", "(qK + qL) / 2", "qL", "qL + qK / 2"],
          decimals: 1,
          figure: (v, f) => {
            const s = f.svg(340, 200), P = 6, cx = 120, cy = 104, R = v.R * P, rk = 1.5 * P, yk = cy + R - 5 - rk;
            s.add(f.iciBosKure(cx, cy, R, "+", { ayak: 192 - cy - R }), f.line(cx, 8, cx, yk - rk, "ln thick"), kucuk(f, cx, yk, rk, "+", {}),
              f.text(cx + R + 22, cy - R * 0.4, "L", { cls: "b", halo: true }),
              f.text(cx - 8, 16, FC(f, "yalıtkan sap", "insulating handle", "Isoliergriff"), { cls: "mut", a: "end", halo: true }),
              f.text(cx - 12, yk - 16, "K", { cls: "b", a: "end", halo: true }),
              f.text(222, 56, "q_K = +" + f.$("qK") + uC, { a: "start", halo: true }), f.text(222, 80, "q_L = +" + f.$("qL") + uC, { a: "start", halo: true }),
              f.text(222, 112, "r_K = " + f.n(1.5, 1) + " cm", { a: "start", cls: "mut", halo: true }), f.text(222, 134, "R_L = " + f.$("R") + " cm", { a: "start", cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı {R} cm olan, ağzı açık ve içi boş iletken L küresinin yükü +{qL} μC'tur. Yarıçapı 1,5 cm olan ve +{qK} μC yüklü küçük iletken K küresi, yalıtkan bir saptan tutularak L'nin içine indiriliyor ve iç yüzeyine dokunduruluyor. Buna göre L küresinin son yükü kaç μC olur?",
            "Hollow conducting sphere L, open at the top and of radius {R} cm, carries +{qL} μC. Small conducting sphere K, of radius 1.5 cm and charge +{qK} μC, is held by an insulating handle, lowered into L and touched to its inner surface. What is the final charge of L, in μC?",
            "Die oben offene, hohle leitende Kugel L mit dem Radius {R} cm trägt +{qL} μC. Die kleine leitende Kugel K mit dem Radius 1,5 cm und der Ladung +{qK} μC wird an einem Isoliergriff in L hineingesenkt und mit der Innenfläche berührt. Wie groß ist danach die Ladung von L in μC?")),
          steps: X((w) => [
            w("İletkenin içinde yük kalamaz; iç yüzeye dokunan K, L ile tek bir iletken olur ve yükü L'nin dış yüzeyine geçer. Bu durumda yarıçap oranı kullanılmaz.", "No charge can stay inside a conductor; K, touching the inner surface, forms one conductor with L and its charge moves to L's outer surface. The radius ratio does not apply here.", "Im Inneren eines Leiters kann keine Ladung bleiben; K bildet beim Berühren der Innenfläche mit L einen Leiter, und seine Ladung wandert auf die Außenfläche von L. Das Radienverhältnis gilt hier nicht."),
            w("q<sub>L</sub> = {qL} + {qK} = +{a} μC; K nötr olarak çıkar.", "q<sub>L</sub> = {qL} + {qK} = +{a} μC; K comes out neutral.", "q<sub>L</sub> = {qL} + {qK} = +{a} μC; K kommt neutral heraus.")]),
        },
      ],
    });
  }
})();
