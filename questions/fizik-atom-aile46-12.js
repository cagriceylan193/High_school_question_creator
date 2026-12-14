// FİZİK · atom (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile46-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-atom-rutherford-yaklasma-acik: Rutherford saçılması — çekirdeğe en yakın yaklaşma (K = k·q₁q₂/r) ----------
  { // aile atom-rutherford-yaklasma (kafa kafaya çarpışma; enerjiler MeV, uzaklıklar fm; k·e² = 1,44 MeV·fm)
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // A46_cekirdek: + yüklü çekirdek (daire + "+"), A46_parcacik: küçük gelen parçacık (α, p …)
    const A46_cekirdek = (f, x, y, R) => f.circle(x, y, R, "obj") + f.text(x, y, "+", { size: Math.min(16, 8 + R / 3), cls: "b" });
    const A46_parcacik = (f, x, y, ad) => f.circle(x, y, 7, "thead") + f.circle(x, y, 7, "ln") + f.text(x, y, ad, { size: 9, cls: "b" });
    const A46_ke = ["(k·e² = 1,44 MeV·fm; 1 fm = 10⁻¹⁵ m)", "(k·e² = 1.44 MeV·fm; 1 fm = 10⁻¹⁵ m)", "(k·e² = 1,44 MeV·fm; 1 fm = 10⁻¹⁵ m)"];
    const figs = {
      1: (v, f) => { // radyoaktif kaynak → altın çekirdeği; P noktası (D) ve dönüş noktası (r_min)
        const s = f.svg(340, 200), y = 100, xN = 300, xP = 110, sc = (xN - xP) / v.D, xr = xN - v.r * sc;
        s.add(f.rect(10, y - 14, 30, 28, "obj", 3), f.rect(36, y - 4, 6, 8, "thead"), f.text(25, y + 28, FC(f, "kaynak", "source", "Quelle"), { cls: "mut", size: 11 }),
          A46_parcacik(f, 58, y, "α"), f.arrow(68, y, 98, y, "acc", 8), f.text(58, y - 26, "K = " + f.n(v.K) + " MeV", { halo: true, size: 12, a: "start" }),
          f.line(xP, y, xN - 14, y, "dash"), f.dot(xP, y, 3), f.text(xP, y + 14, "P", { cls: "b", halo: true }),
          f.dimH(xP, xN, y - 40, "D = " + f.n(v.D) + " fm"), f.dot(xr, y, 3), f.dimH(xr, xN, y + 40, "r_{min} = ?", true),
          A46_cekirdek(f, xN, y, 12), f.text(xN - 6, y + 72, FC(f, "altın (Z = 79)", "gold (Z = 79)", "Gold (Z = 79)"), { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // hafif çekirdek; yarıçap R ölçekli; α yüzeye ancak değiyor
        const s = f.svg(340, 200), y = 104, R = 10 * v.R, xN = 320 - R - 8;
        s.add(A46_cekirdek(f, xN, y, R), f.line(xN, y, xN, y + R, "thin"), f.text(xN + 8, y + R / 2 + 2, "R", { a: "start", size: 12, halo: true }),
          f.text(xN, y - R - 26, "A = " + f.n(v.A) + ", Z = " + f.n(v.Z), { halo: true, size: 12 }),
          A46_parcacik(f, xN - R - 8, y, "α"), f.arrow(20, y, xN - R - 18, y, "acc", 8), f.text(30, y - 18, "K_{min} = ?", { a: "start", cls: "b", halo: true }),
          f.text(14, 20, "K = " + f.n(v.K) + " MeV → r_{min} = ?", { a: "start", size: 12, halo: true }));
        return s;
      },
      3: (v, f) => { // bilinmeyen X çekirdeği: üstte α (ölçülen r_min), altta proton
        const s = f.svg(340, 200), xN = 296, sc = 3, xr = xN - v.r * sc;
        s.add(A46_parcacik(f, 26, 62, "α"), f.arrow(36, 62, 70, 62, "acc", 8), f.line(70, 62, xN - 12, 62, "dash"), f.dot(xr, 62, 3),
          f.dimH(xr, xN, 88, "r_{min} = " + f.n(v.r) + " fm", true), A46_cekirdek(f, xN, 62, 12), f.text(xN, 34, "X (Z = ?)", { halo: true, size: 12, cls: "b" }),
          A46_parcacik(f, 26, 160, "p"), f.arrow(36, 160, 70, 160, "acc", 8), f.line(70, 160, xN - 12, 160, "dash"), A46_cekirdek(f, xN, 160, 12),
          f.text(xN, 186, "X", { halo: true, size: 12, cls: "b" }), f.text(180, 142, "r_p = ?", { halo: true, cls: "b" }),
          f.text(26, 38, "K = " + f.n(v.K) + " MeV", { a: "start", size: 12, halo: true }), f.text(26, 136, "K = " + f.n(v.K) + " MeV", { a: "start", size: 12, halo: true }));
        return s;
      },
      4: (v, f) => { // hızlandırıcı tüpü (V) → altın hedef
        const s = f.svg(340, 200), y = 96, xN = 306, xr = xN - v.r * 1.6, ad = v.q === 1 ? "p" : v.q === 2 ? "α" : "C";
        s.add(f.rect(14, y - 26, 160, 52, "obj", 8), f.circle(32, y, 9, "ghost"), A46_parcacik(f, 32, y, ad), f.arrow(46, y, 150, y, "acc", 8),
          f.text(94, y - 42, "V = " + f.n(v.V) + " MV", { halo: true, cls: "b" }), f.text(94, y + 42, FC(f, "hızlandırıcı tüpü", "accelerator tube", "Beschleunigerrohr"), { cls: "mut", size: 11 }),
          f.text(22, y - 16, "+", { size: 12, cls: "b" }), f.text(166, y - 16, "−", { size: 12, cls: "b" }),
          f.line(176, y, xN - 12, y, "dash"), f.dot(xr, y, 3), f.dimH(xr, xN, y + 34, "r_{min} = ?", true),
          A46_cekirdek(f, xN, y, 12), f.text(xN - 10, y - 30, FC(f, "altın (Z = 79)", "gold (Z = 79)", "Gold (Z = 79)"), { halo: true, size: 12 }),
          f.text(14, 170, "K = ?", { a: "start", cls: "b", halo: true }));
        return s;
      },
      5: (v, f) => { // hız seçici (E ve B) → gümüş çekirdeği
        const s = f.svg(340, 200), y = 100, xN = 306;
        s.add(f.line(20, y - 34, 130, y - 34, "ln thick"), f.line(20, y + 34, 130, y + 34, "ln thick"), f.text(14, y - 34, "+", { cls: "b", size: 12 }), f.text(14, y + 34, "−", { cls: "b", size: 12 }));
        for (const xx of [40, 75, 110]) for (const yy of [y - 18, y + 18]) s.add(f.text(xx, yy, "×", { cls: "mut", size: 12 }));
        s.add(A46_parcacik(f, 40, y, "α"), f.arrow(50, y, 180, y, "acc", 8), f.text(75, y + 52, FC(f, "hız seçici", "velocity selector", "Geschwindigkeitsfilter"), { cls: "mut", size: 11 }),
          f.text(150, y - 18, "v = " + f.n(v.v) + "·10⁷ m/s", { a: "start", size: 12, halo: true }),
          f.line(186, y, xN - 12, y, "dash"), A46_cekirdek(f, xN, y, 12), f.text(xN - 8, y + 30, FC(f, "gümüş (Z = 47)", "silver (Z = 47)", "Silber (Z = 47)"), { halo: true, size: 12 }),
          f.text(230, y - 44, "r_{min} = ?", { cls: "b", halo: true }), f.text(14, 182, "m_α = 6,64·10⁻²⁷ kg", { a: "start", size: 12, halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-rutherford-yaklasma-acik", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-rutherford-yaklasma",
      type: "yazili",
      parts: [
        P("fm", "r", 1, ["Alfa parçacığı altın çekirdeğine en çok kaç fm yaklaşabilir?", "What is the distance of closest approach of the alpha particle to the gold nucleus, in fm?", "Wie nahe kann das Alphateilchen dem Goldkern höchstens kommen, in fm?"],
          ["Alfa parçacığının yükü q<sub>1</sub> = 2e, altın çekirdeğinin yükü q<sub>2</sub> = 79e'dir. En yakın noktada parçacık anlık durur; kinetik enerjinin tamamı elektriksel potansiyel enerjiye dönüşür: K = k·q<sub>1</sub>·q<sub>2</sub> / r<sub>min</sub>. r<sub>min</sub> = 2 · 79 · 1,44 / {K} = 227,52 / {K} = {r:1} fm.",
            "The alpha particle has charge q<sub>1</sub> = 2e and the gold nucleus q<sub>2</sub> = 79e. At the closest point the particle stops for an instant; all its kinetic energy has become electric potential energy: K = k·q<sub>1</sub>·q<sub>2</sub> / r<sub>min</sub>. r<sub>min</sub> = 2 · 79 · 1.44 / {K} = 227.52 / {K} = {r:1} fm.",
            "Das Alphateilchen hat die Ladung q<sub>1</sub> = 2e, der Goldkern q<sub>2</sub> = 79e. Im nächsten Punkt ruht das Teilchen kurz; die gesamte kinetische Energie ist zu elektrischer potentieller Energie geworden: K = k·q<sub>1</sub>·q<sub>2</sub> / r<sub>min</sub>. r<sub>min</sub> = 2 · 79 · 1,44 / {K} = 227,52 / {K} = {r:1} fm."]),
        P("MeV", "KD", 2, ["Alfa parçacığı çekirdeğe D = {D} fm uzaklıktaki P noktasından geçerken kinetik enerjisi kaç MeV'tur?", "What is the kinetic energy of the alpha particle as it passes point P, D = {D} fm from the nucleus, in MeV?", "Welche kinetische Energie in MeV hat das Alphateilchen, wenn es den Punkt P im Abstand D = {D} fm vom Kern passiert?"],
          ["P noktasındaki elektriksel potansiyel enerji: U = k·q<sub>1</sub>·q<sub>2</sub> / D = 227,52 / {D} = {=227.52/D:2} MeV. Enerji korunumu: K<sub>P</sub> = K − U = {K} − {=227.52/D:2} = {KD:2} MeV.",
            "Electric potential energy at P: U = k·q<sub>1</sub>·q<sub>2</sub> / D = 227.52 / {D} = {=227.52/D:2} MeV. Energy conservation: K<sub>P</sub> = K − U = {K} − {=227.52/D:2} = {KD:2} MeV.",
            "Elektrische potentielle Energie in P: U = k·q<sub>1</sub>·q<sub>2</sub> / D = 227,52 / {D} = {=227.52/D:2} MeV. Energieerhaltung: K<sub>P</sub> = K − U = {K} − {=227.52/D:2} = {KD:2} MeV."]),
      ],
      scenarios: [
        { // k1: radyoaktif kaynaktan çıkan α, ince altın yapraktaki bir çekirdeğe kafa kafaya; dönüş noktası ve yoldaki P noktasında K
          vars: { K: { values: [4, 5, 6, 8] }, D: { values: [100, 150, 200] }, r: "2 * 79 * 1.44 / K", KD: "K - 2 * 79 * 1.44 / D" },
          figure: figs[1],
          text: X((w) => w("Rutherford deneyinde bir radyoaktif kaynaktan çıkan K = {K} MeV kinetik enerjili bir alfa parçacığı, ince altın yapraktaki bir altın çekirdeğine (Z = 79) doğru tam merkeze yönelik (kafa kafaya) hareket ediyor. Çekirdeğin geri tepmesini ve atomdaki elektronların etkisini ihmal ediniz. " + A46_ke[0] + " Aşağıdaki soruları cevaplayınız.",
            "In Rutherford's experiment an alpha particle with kinetic energy K = {K} MeV, emitted by a radioactive source, moves straight toward the centre of a gold nucleus (Z = 79) in a thin gold foil (head-on). Neglect the recoil of the nucleus and the effect of the atom's electrons. " + A46_ke[1] + " Answer the questions below.",
            "Im Rutherford-Versuch bewegt sich ein Alphateilchen mit der kinetischen Energie K = {K} MeV aus einer radioaktiven Quelle genau auf die Mitte eines Goldkerns (Z = 79) in einer dünnen Goldfolie zu (zentraler Stoß). Rückstoß des Kerns und Einfluss der Elektronen vernachlässigen. " + A46_ke[2] + " Beantworte die folgenden Fragen.")),
        },
        { // k2: hafif hedef çekirdek; R = 1,2·A^(1/3) ile çekirdeğin yüzeyine ulaşmak için gereken en küçük enerji (ters)
          vars: { t: { values: [1, 2, 3] }, K: { values: [4, 5, 6] }, A: "pick(t, 27, 64, 125)", Z: "pick(t, 13, 30, 52)", R: "1.2 * pick(t, 3, 4, 5)",
            r: "2 * Z * 1.44 / K", Kmin: "2 * Z * 1.44 / R" },
          figure: figs[2],
          text: X((w) => w("Kütle numarası A = {A}, atom numarası Z = {Z} olan bir hedef çekirdeğe alfa parçacıkları kafa kafaya gönderiliyor. Çekirdeğin yarıçapı yaklaşık R = 1,2·A<sup>1/3</sup> fm bağıntısıyla verilir. Alfa parçacığı çekirdeğin yüzeyine değinceye kadar yalnız elektriksel itme etkilidir; çekirdeğin geri tepmesini ihmal ediniz. " + A46_ke[0] + " Aşağıdaki soruları cevaplayınız.",
            "Alpha particles are sent head-on toward a target nucleus with mass number A = {A} and atomic number Z = {Z}. The radius of the nucleus is given approximately by R = 1.2·A<sup>1/3</sup> fm. Until the alpha particle touches the surface of the nucleus only the electric repulsion acts; neglect the recoil of the nucleus. " + A46_ke[1] + " Answer the questions below.",
            "Alphateilchen werden zentral auf einen Zielkern mit der Massenzahl A = {A} und der Ordnungszahl Z = {Z} geschossen. Der Kernradius ist näherungsweise R = 1,2·A<sup>1/3</sup> fm. Bis das Alphateilchen die Kernoberfläche berührt, wirkt nur die elektrische Abstoßung; Rückstoß des Kerns vernachlässigen. " + A46_ke[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("fm", "r", 1, ["Kinetik enerjisi K = {K} MeV olan bir alfa parçacığı bu çekirdeğe en çok kaç fm yaklaşabilir?", "How close, in fm, can an alpha particle with kinetic energy K = {K} MeV come to this nucleus?", "Wie nahe in fm kann ein Alphateilchen mit K = {K} MeV diesem Kern höchstens kommen?"],
              ["Dönüş noktasında K = k·(2e)·(Ze) / r<sub>min</sub>. r<sub>min</sub> = 2 · {Z} · 1,44 / {K} = {=2.88*Z:2} / {K} = {r:1} fm.",
                "At the turning point K = k·(2e)·(Ze) / r<sub>min</sub>. r<sub>min</sub> = 2 · {Z} · 1.44 / {K} = {=2.88*Z:2} / {K} = {r:1} fm.",
                "Im Umkehrpunkt gilt K = k·(2e)·(Ze) / r<sub>min</sub>. r<sub>min</sub> = 2 · {Z} · 1,44 / {K} = {=2.88*Z:2} / {K} = {r:1} fm."]),
            P("fm", "R", 1, ["Hedef çekirdeğin yarıçapı kaç fm'dir?", "What is the radius of the target nucleus, in fm?", "Wie groß ist der Radius des Zielkerns in fm?"],
              ["A<sup>1/3</sup> = ∛{A} = {=R/1.2}. R = 1,2 · {=R/1.2} = {R:1} fm.", "A<sup>1/3</sup> = ∛{A} = {=R/1.2}. R = 1.2 · {=R/1.2} = {R:1} fm.", "A<sup>1/3</sup> = ∛{A} = {=R/1.2}. R = 1,2 · {=R/1.2} = {R:1} fm."]),
            P("MeV", "Kmin", 2, ["Bir alfa parçacığının bu çekirdeğin yüzeyine ulaşabilmesi için kinetik enerjisi en az kaç MeV olmalıdır?", "What minimum kinetic energy, in MeV, must an alpha particle have to reach the surface of this nucleus?", "Welche kinetische Energie in MeV braucht ein Alphateilchen mindestens, um die Oberfläche dieses Kerns zu erreichen?"],
              ["Yüzeye ancak ulaşan parçacık için r<sub>min</sub> = R olur: K<sub>min</sub> = k·(2e)·(Ze) / R = {=2.88*Z:2} / {R:1} = {Kmin:2} MeV.",
                "For a particle that just reaches the surface r<sub>min</sub> = R: K<sub>min</sub> = k·(2e)·(Ze) / R = {=2.88*Z:2} / {R:1} = {Kmin:2} MeV.",
                "Für ein Teilchen, das die Oberfläche gerade erreicht, ist r<sub>min</sub> = R: K<sub>min</sub> = k·(2e)·(Ze) / R = {=2.88*Z:2} / {R:1} = {Kmin:2} MeV."]),
          ],
        },
        { // k3: ters — ölçülen r_min'den hedefin atom numarası; aynı enerjili protonun yaklaşma uzaklığı
          vars: { Zg: { values: [29, 47, 50, 79] }, K: { values: [4, 5, 6] }, r: "round(2.88 * Zg / K, 1)", Z: "round(r * K / 2.88)", rp: "Z * 1.44 / K" },
          figure: figs[3],
          text: X((w) => w("Kinetik enerjisi K = {K} MeV olan alfa parçacıkları, bilinmeyen bir X elementinden yapılmış ince bir yaprağa gönderiliyor. Kafa kafaya gelen bir alfa parçacığının X çekirdeğine en çok r<sub>min</sub> = {r} fm yaklaşıp geri döndüğü hesaplanıyor. Çekirdeğin geri tepmesini ihmal ediniz. " + A46_ke[0] + " Aşağıdaki soruları cevaplayınız.",
            "Alpha particles with kinetic energy K = {K} MeV are sent onto a thin foil made of an unknown element X. A head-on alpha particle is found to approach the X nucleus to at most r<sub>min</sub> = {r} fm before turning back. Neglect the recoil of the nucleus. " + A46_ke[1] + " Answer the questions below.",
            "Alphateilchen mit der kinetischen Energie K = {K} MeV werden auf eine dünne Folie aus einem unbekannten Element X geschossen. Ein zentral einfallendes Alphateilchen kommt dem X-Kern höchstens bis r<sub>min</sub> = {r} fm nahe und kehrt um. Rückstoß des Kerns vernachlässigen. " + A46_ke[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("", "Z", 0, ["X elementinin atom numarası (Z) kaçtır?", "What is the atomic number (Z) of element X?", "Welche Ordnungszahl (Z) hat das Element X?"],
              ["K = k·(2e)·(Ze) / r<sub>min</sub> ⇒ Z = K·r<sub>min</sub> / (2·1,44) = {K} · {r} / 2,88 = {=r*K/2.88:2} ≈ {Z}.",
                "K = k·(2e)·(Ze) / r<sub>min</sub> ⇒ Z = K·r<sub>min</sub> / (2·1.44) = {K} · {r} / 2.88 = {=r*K/2.88:2} ≈ {Z}.",
                "K = k·(2e)·(Ze) / r<sub>min</sub> ⇒ Z = K·r<sub>min</sub> / (2·1,44) = {K} · {r} / 2,88 = {=r*K/2.88:2} ≈ {Z}."]),
            P("fm", "rp", 1, ["Aynı K = {K} MeV kinetik enerjiyle X çekirdeğine kafa kafaya gönderilen bir proton çekirdeğe en çok kaç fm yaklaşabilir?", "A proton sent head-on toward the X nucleus with the same kinetic energy K = {K} MeV: how close can it come, in fm?", "Ein Proton wird mit derselben kinetischen Energie K = {K} MeV zentral auf den X-Kern geschossen. Wie nahe in fm kann es ihm höchstens kommen?"],
              ["Protonun yükü e'dir (alfanın yarısı): r<sub>p</sub> = k·e·(Ze) / K = {Z} · 1,44 / {K} = {rp:1} fm. Enerji aynı, yük yarıya indiği için uzaklık da yarıya iner.",
                "The proton's charge is e (half that of the alpha): r<sub>p</sub> = k·e·(Ze) / K = {Z} · 1.44 / {K} = {rp:1} fm. With the same energy and half the charge the distance is halved.",
                "Die Ladung des Protons ist e (halb so groß wie beim Alphateilchen): r<sub>p</sub> = k·e·(Ze) / K = {Z} · 1,44 / {K} = {rp:1} fm. Gleiche Energie, halbe Ladung: der Abstand halbiert sich."]),
          ],
        },
        { // k4: hızlandırıcı — proton, α ya da C⁶⁺ iyonu V gerilimiyle hızlanıp altına gönderiliyor; K = q·V, sonra r_min
          vars: { q: { values: [1, 2, 3] }, V: { values: [2, 3, 4, 5] }, z: "pick(q, 1, 2, 6)", K: "z * V", r: "79 * z * 1.44 / K" },
          figure: figs[4],
          text: X((w) => w("Bir hızlandırıcıda durgun hâlden harekete başlayan {if:q == 1|bir proton (yükü +e)|{if:q == 2|bir alfa parçacığı (yükü +2e)|tamamen iyonlaşmış bir karbon iyonu (C⁶⁺, yükü +6e)}}, V = {V} MV'luk potansiyel farkıyla hızlandırılıyor ve altın (Z = 79) hedefteki bir çekirdeğe kafa kafaya gönderiliyor. Çekirdeğin geri tepmesini ihmal ediniz. " + A46_ke[0] + " Aşağıdaki soruları cevaplayınız.",
            "In an accelerator {if:q == 1|a proton (charge +e)|{if:q == 2|an alpha particle (charge +2e)|a fully ionized carbon ion (C⁶⁺, charge +6e)}} starting from rest is accelerated through a potential difference of V = {V} MV and sent head-on toward a nucleus in a gold (Z = 79) target. Neglect the recoil of the nucleus. " + A46_ke[1] + " Answer the questions below.",
            "In einem Beschleuniger wird {if:q == 1|ein Proton (Ladung +e)|{if:q == 2|ein Alphateilchen (Ladung +2e)|ein vollständig ionisiertes Kohlenstoffion (C⁶⁺, Ladung +6e)}} aus der Ruhe mit der Spannung V = {V} MV beschleunigt und zentral auf einen Kern in einem Goldtarget (Z = 79) geschossen. Rückstoß des Kerns vernachlässigen. " + A46_ke[2] + " Beantworte die folgenden Fragen.")),
          parts: [
            P("MeV", "K", 0, ["Hızlanan iyonun kinetik enerjisi kaç MeV olur?", "What kinetic energy does the accelerated ion gain, in MeV?", "Welche kinetische Energie in MeV erhält das beschleunigte Ion?"],
              ["Elektrik alanın yaptığı iş kinetik enerjiye dönüşür: K = q·V = {z}e · {V} MV = {K} MeV.", "The work done by the electric field becomes kinetic energy: K = q·V = {z}e · {V} MV = {K} MeV.", "Die Arbeit des elektrischen Feldes wird zu kinetischer Energie: K = q·V = {z}e · {V} MV = {K} MeV."]),
            P("fm", "r", 1, ["İyon altın çekirdeğine en çok kaç fm yaklaşabilir?", "How close, in fm, can the ion come to the gold nucleus?", "Wie nahe in fm kann das Ion dem Goldkern höchstens kommen?"],
              ["Dönüş noktasında K = k·({z}e)·(79e) / r<sub>min</sub> ⇒ r<sub>min</sub> = {z} · 79 · 1,44 / {K} = {=113.76*z:2} / {K} = {r:1} fm. (Yük hem K'yi hem itmeyi aynı oranda artırdığı için r<sub>min</sub> yalnız V'ye bağlıdır.)",
                "At the turning point K = k·({z}e)·(79e) / r<sub>min</sub> ⇒ r<sub>min</sub> = {z} · 79 · 1.44 / {K} = {=113.76*z:2} / {K} = {r:1} fm. (The charge raises K and the repulsion by the same factor, so r<sub>min</sub> depends only on V.)",
                "Im Umkehrpunkt gilt K = k·({z}e)·(79e) / r<sub>min</sub> ⇒ r<sub>min</sub> = {z} · 79 · 1,44 / {K} = {=113.76*z:2} / {K} = {r:1} fm. (Die Ladung vergrößert K und die Abstoßung im gleichen Verhältnis, daher hängt r<sub>min</sub> nur von V ab.)"]),
          ],
        },
        { // k5: hız seçiciden çıkan α; önce hızdan K (J → MeV), sonra gümüş çekirdeğine yaklaşma
          vars: { v: { values: [1.2, 1.4, 1.5, 1.6] }, K: "round(0.5 * 6.64 * v * v / 1.6, 2)", r: "2 * 47 * 1.44 / K" },
          figure: figs[5],
          text: X((w) => w("Bir hız seçiciden geçen alfa parçacıkları v = {v}·10⁷ m/s süratle çıkıyor ve ince bir gümüş yaprağa gönderiliyor. Bir alfa parçacığı gümüş çekirdeğine (Z = 47) kafa kafaya yaklaşıyor. (m<sub>α</sub> = 6,64·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J; k·e² = 1,44 MeV·fm.) Çekirdeğin geri tepmesini ihmal ediniz. Aşağıdaki soruları cevaplayınız.",
            "Alpha particles leave a velocity selector with speed v = {v}·10⁷ m/s and are sent onto a thin silver foil. One alpha particle approaches a silver nucleus (Z = 47) head-on. (m<sub>α</sub> = 6.64·10⁻²⁷ kg; 1 MeV = 1.6·10⁻¹³ J; k·e² = 1.44 MeV·fm.) Neglect the recoil of the nucleus. Answer the questions below.",
            "Alphateilchen verlassen einen Geschwindigkeitsfilter mit v = {v}·10⁷ m/s und treffen auf eine dünne Silberfolie. Ein Alphateilchen nähert sich einem Silberkern (Z = 47) zentral. (m<sub>α</sub> = 6,64·10⁻²⁷ kg; 1 MeV = 1,6·10⁻¹³ J; k·e² = 1,44 MeV·fm.) Rückstoß des Kerns vernachlässigen. Beantworte die folgenden Fragen.")),
          parts: [
            P("MeV", "K", 2, ["Alfa parçacığının kinetik enerjisi kaç MeV'tur?", "What is the kinetic energy of the alpha particle, in MeV?", "Welche kinetische Energie in MeV hat das Alphateilchen?"],
              ["K = ½·m·v² = ½ · 6,64·10⁻²⁷ · ({v}·10⁷)² = {=3.32*v*v:3}·10⁻¹³ J. MeV'a çevirme: K = {=3.32*v*v:3}·10⁻¹³ / 1,6·10⁻¹³ ≈ {K:2} MeV.",
                "K = ½·m·v² = ½ · 6.64·10⁻²⁷ · ({v}·10⁷)² = {=3.32*v*v:3}·10⁻¹³ J. In MeV: K = {=3.32*v*v:3}·10⁻¹³ / 1.6·10⁻¹³ ≈ {K:2} MeV.",
                "K = ½·m·v² = ½ · 6,64·10⁻²⁷ · ({v}·10⁷)² = {=3.32*v*v:3}·10⁻¹³ J. In MeV: K = {=3.32*v*v:3}·10⁻¹³ / 1,6·10⁻¹³ ≈ {K:2} MeV."]),
            P("fm", "r", 1, ["Alfa parçacığı gümüş çekirdeğine en çok kaç fm yaklaşabilir?", "How close, in fm, can the alpha particle come to the silver nucleus?", "Wie nahe in fm kann das Alphateilchen dem Silberkern höchstens kommen?"],
              ["Dönüş noktasında K = k·(2e)·(47e) / r<sub>min</sub>. r<sub>min</sub> = 2 · 47 · 1,44 / {K:2} = 135,36 / {K:2} = {r:1} fm.",
                "At the turning point K = k·(2e)·(47e) / r<sub>min</sub>. r<sub>min</sub> = 2 · 47 · 1.44 / {K:2} = 135.36 / {K:2} = {r:1} fm.",
                "Im Umkehrpunkt gilt K = k·(2e)·(47e) / r<sub>min</sub>. r<sub>min</sub> = 2 · 47 · 1,44 / {K:2} = 135,36 / {K:2} = {r:1} fm."]),
          ],
        },
      ],
    });
  }
})();
