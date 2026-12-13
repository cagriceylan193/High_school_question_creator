// FİZİK · atom (12. sınıf) — çoktan seçmeli kalıplar (#79, aile40-12).
//   Soğurma tayfı (düzeyden dalga boyu / dalga boyundan düzey), basamaklı (iki fotonlu) geri dönüş,
//   kütle açığından bağlanma enerjisi ve nükleon başına bağlanma enerjisi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  const HC = { tr: "E·λ = 1240 eV·nm", en: "E·λ = 1240 eV·nm", de: "E·λ = 1240 eV·nm" };

  // ---- ortak sahne parçaları (yalnız figures.js temel parçalarından) ----
  // foton: (x1,y1)→(x2,y2) dalgalı ok
  const foton = (f, x1, y1, x2, y2) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    for (let t = 5; t <= L - 12; t += 5) { const s = (t / 5) % 2 ? 3 : -3; d += ` L ${(x1 + ux * t - uy * s).toFixed(1)} ${(y1 + uy * t + ux * s).toFixed(1)}`; }
    return f.path(d, "acc") + f.arrow(x1 + ux * (L - 12), y1 + uy * (L - 12), x2, y2, "acc", 7);
  };
  // düzey şeması: L = [{y, sol, sag, kesik}], oklar = [{x, y1, y2, et, sol}] (yukarı ok = soğurma, aşağı = yayınma)
  const sema = (f, x, w, L, oklar) => {
    let g = "";
    for (const d of L) {
      g += f.line(x, d.y, x + w, d.y, d.kesik ? "dash" : "ln");
      if (d.sol) g += f.text(x - 6, d.y, d.sol, { cls: "mut", a: "end", halo: true, size: 12 });
      if (d.sag) g += f.text(x + w + 6, d.y, d.sag, { a: "start", halo: true, size: 12 });
    }
    for (const o of oklar || []) {
      g += f.arrow(o.x, o.y1, o.x, o.y2, "acc", 8);
      if (o.et) g += f.text(o.sol ? o.x - 5 : o.x + 5, o.y1 + (o.y2 - o.y1) * (o.t ?? 0.5), o.et, { a: o.sol ? "end" : "start", halo: true, size: 11 });
    }
    return g;
  };
  // çekirdek: Z proton (dolu) + N nötron (boş) küçük daireler, sıkı paket
  const cekirdek = (f, cx, cy, Z, N, r = 9) => {
    const n = Z + N, P = [];
    const ring = (k, R, a0) => { for (let i = 0; i < k; i++) { const a = a0 + (2 * Math.PI * i) / k; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } };
    if (n === 1) P.push([cx, cy]);
    else if (n === 2) { P.push([cx - r, cy], [cx + r, cy]); }
    else if (n <= 6) ring(n, r / Math.sin(Math.PI / n), -Math.PI / 2);
    else { ring(Math.min(n - 1, 6), 2 * r, 0); P.push([cx, cy]); if (n > 7) ring(n - 7, 3.6 * r, 0.3); }
    let g = "";
    // dengeli dağılım: sırayla p, n, p, n …; biri bitince öbürü
    let zp = Z, nn = N;
    P.forEach(([px, py], i) => {
      const proton = zp > 0 && (nn === 0 || i % 2 === 0);
      if (proton) zp--; else nn--;
      g += f.circle(px, py, r, proton ? "lamp" : "obj") + f.text(px, py, proton ? "p" : "n", { size: 10 });
    });
    return g;
  };
  // yıldız: dolu daire + ışınlar
  const yildiz = (f, cx, cy, R) => { let g = ""; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; g += f.line(cx + (R + 3) * Math.cos(a), cy + (R + 3) * Math.sin(a), cx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a), "thin"); } return g + f.circle(cx, cy, R, "lamp"); };
  const kutleTablo = (f, x, y, ad, M) => f.table(x, y, [74, 76], 24, [["", FC(f, "kütle (u)", "mass (u)", "Masse (u)")], ["m_p", f.n(1.00728, 5)], ["m_n", f.n(1.00866, 5)], [ad, M]]);

  // ---------- fiz12-atom-spektrum-absorpsiyon-orta: temel hâlde (ya da n = 2'de) soğurma — düzeyden dalga boyu / dalga boyundan düzey ----------
  { // aile atom-spektrum-absorpsiyon
    const HP = [0, 0.6, 0.77, 0.87, 1], HE = [-13.6, -3.4, -1.51, -0.85, 0];
    const HG = [-10.4, -5.5, -3.7, -2.7, -1.6, 0];
    const figs = {
      1: (v, f) => { // hidrojen düzey şeması (ölçeksiz, üstteki düzeyler sıkışmasın), 1 → n soğurma
        const s = f.svg(320, 214), x = 118, w = 104, y0 = 194, H = 160, Y = (p) => y0 - p * H;
        s.add(f.text(170, 14, FC(f, "Hidrojen atomu", "Hydrogen atom", "Wasserstoffatom"), { cls: "b" }));
        s.add(sema(f, x, w, HP.map((p, i) => ({ y: Y(p), sol: f.n(HE[i]) + " eV", sag: i === 4 ? FC(f, "serbest", "free", "frei") : "n = " + (i + 1) })),
          [{ x: x + w / 2, y1: Y(0), y2: Y(HP[v.n - 1]), et: "λ = ?" }]));
        s.add(f.circle(x + 20, Y(0) - 5, 4, "acc-head"), f.text(x + 20, Y(0) - 15, "e⁻", { size: 11, halo: true }));
        return s;
      },
      2: (v, f) => { // lamba → sodyum alevi → tayfta koyu çizgi; sağda temel düzey, iyonlaşma ve bilinmeyen düzey
        const s = f.svg(360, 206);
        s.add(f.ampul(30, 82, 13), f.text(30, 58, FC(f, "beyaz ışık", "white light", "weißes Licht"), { size: 11, halo: true }));
        s.add(f.arrow(46, 82, 74, 82, "acc", 7));
        s.add(f.rect(82, 92, 34, 14, "obj", 2), f.alev(99, 92, 3), f.text(99, 62, "Na", { cls: "b", halo: true }));
        s.add(f.arrow(122, 82, 150, 82, "acc", 7));
        const sx = 156, sw = 26, sy = 34, sh = 112, yl = sy + sh * 0.42;
        s.add(f.rect(sx, sy, sw, sh, "ghost", 2), f.line(sx, yl, sx + sw, yl, "ln thick"), f.text(sx + sw / 2, sy + sh + 14, f.$("L") + " nm", { size: 11, halo: true }),
          f.text(sx + sw / 2, sy - 12, FC(f, "tayf", "spectrum", "Spektrum"), { size: 11, cls: "mut" }));
        const x = 262, w = 46, y0 = 186, H = 150, Y = (E) => y0 - ((E + 5.14) / 5.14) * H;
        s.add(sema(f, x, w, [{ y: Y(-5.14), sol: f.n(-5.14) + " eV", sag: FC(f, "temel", "ground", "Grund") }, { y: Y(0), sol: "0", sag: FC(f, "serbest", "free", "frei") }, { y: Y(v.ans), sol: "?", kesik: true }],
          [{ x: x + w / 2, y1: Y(-5.14), y2: Y(v.ans) }]));
        return s;
      },
      3: (v, f) => { // ayarlanabilir UV lazer → cıva hücresi; sağda cıva düzeyleri (ölçekli)
        const s = f.svg(350, 214);
        s.add(f.rect(8, 84, 62, 30, "obj", 3), f.text(39, 99, FC(f, "UV lazer", "UV laser", "UV-Laser"), { size: 11 }),
          f.text(39, 128, "λ: 300 nm ↓", { size: 11, halo: true }));
        s.add(foton(f, 72, 99, 104, 99));
        s.add(f.rect(108, 76, 56, 46, "ghost", 8), f.text(136, 99, "Hg", { cls: "b" }));
        const x = 228, w = 70, y0 = 196, H = 168, Y = (E) => y0 - ((E + 10.4) / 10.4) * H;
        s.add(sema(f, x, w, HG.map((E, i) => ({ y: Y(E), sol: f.n(E) + " eV", sag: i === 0 ? FC(f, "temel", "ground", "Grund") : i === 5 ? FC(f, "serbest", "free", "frei") : "" }))));
        return s;
      },
      4: (v, f) => { // sıcak yıldız + soğuk atmosfer → tayf; sağda n = 2 → n = m soğurma
        const s = f.svg(366, 200);
        s.add(f.circle(56, 96, 50, "ghost"), yildiz(f, 56, 96, 30), f.text(56, 162, FC(f, "soğuk atmosfer", "cool atmosphere", "kühle Atmosphäre"), { size: 11, halo: true }));
        s.add(f.arrow(112, 96, 140, 96, "acc", 7));
        const sx = 144, sw = 26, sy = 50, sh = 92, yl = sy + sh * 0.6;
        s.add(f.rect(sx, sy, sw, sh, "ghost", 2), f.line(sx, yl, sx + sw, yl, "ln thick"), f.text(sx + sw + 5, yl, "?", { a: "start", cls: "b", halo: true }),
          f.text(sx + sw / 2, sy - 12, FC(f, "tayf", "spectrum", "Spektrum"), { size: 11, cls: "mut" }));
        const x = 262, w = 44, y0 = 176, H = 140, Y = (E) => y0 - ((E + 3.4) / 3.4) * H, Em = -13.6 / (v.m * v.m);
        s.add(sema(f, x, w, [{ y: Y(-3.4), sol: f.n(-3.4) + " eV", sag: "n = 2" }, { y: Y(Em), sol: f.n(Em, 2) + " eV", sag: "n = " + v.m }, { y: Y(0), sol: "0", sag: FC(f, "serbest", "free", "frei"), kesik: true }],
          [{ x: x + w / 2, y1: Y(-3.4), y2: Y(Em) }]));
        s.add(f.text(284, 14, FC(f, "Hidrojen", "Hydrogen", "Wasserstoff"), { cls: "b" }));
        return s;
      },
      5: (v, f) => { // kuramsal X atomu: dört düzey, K ve L soğurmaları
        const s = f.svg(320, 210), E = [v.E1, v.E2, v.E3, v.E4], x = 120, w = 110, y0 = 190, H = 160, lo = v.E1, Y = (e) => y0 - ((e - lo) / (0 - lo)) * H;
        s.add(f.text(175, 14, FC(f, "X atomu", "Atom X", "Atom X"), { cls: "b" }));
        s.add(sema(f, x, w, [...E.map((e, i) => ({ y: Y(e), sol: f.n(e) + " eV", sag: "E_" + (i + 1) })), { y: Y(0), sol: "0", sag: FC(f, "serbest", "free", "frei"), kesik: true }],
          [{ x: x + w * 0.33, y1: Y(v.E1), y2: Y(v.E2), et: "K", t: 0.4 }, { x: x + w * 0.7, y1: Y(v.E1), y2: Y(v.Eb), et: "L", t: 0.3 }]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-spektrum-absorpsiyon-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-spektrum-absorpsiyon", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "nm", decimals: 1,
      scenarios: [
        { // k1: soğuk hidrojen gazı, UV ışık — temel hâlden n düzeyine çıkarmak için gereken dalga boyu (ters)
          vars: { n: { values: [2, 3, 4] }, dE: "13.6 - 13.6 / (n * n)", ans: "1240 / dE",
            d1: "1240 / (13.6 / (n * n))", d2: "1240 / 13.6", d3: "1240 / (13.6 - 13.6 / ((n + 1) * (n + 1)))", d4: "1240 / (13.6 + 13.6 / (n * n))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "nm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Laboratuvarda soğuk hidrojen gazından morötesi ışık geçiriliyor. Temel hâldeki (n = 1) hidrojen atomlarının n = {n} düzeyine uyarılabilmesi için gaza gönderilen fotonların dalga boyu kaç nm olmalıdır? (Düzey enerjileri şekilde verilmiştir; " + HC.tr + ")",
            "In a laboratory, ultraviolet light is passed through cold hydrogen gas. What must the wavelength of the photons be, in nm, so that hydrogen atoms in the ground state (n = 1) can be excited to the level n = {n}? (The level energies are shown in the figure; " + HC.en + ")",
            "Im Labor wird ultraviolettes Licht durch kaltes Wasserstoffgas geschickt. Welche Wellenlänge in nm müssen die Photonen haben, damit Wasserstoffatome im Grundzustand (n = 1) auf das Niveau n = {n} angeregt werden können? (Niveauenergien in der Abbildung; " + HC.de + ")")),
          steps: X((w) => [
            w("Soğurulan fotonun enerjisi iki düzeyin enerji farkına eşittir: E = E<sub>{n}</sub> − E<sub>1</sub> = −{=13.6/(n*n):2} − (−13,6) = {dE:2} eV.",
              "The absorbed photon's energy equals the difference of the two levels: E = E<sub>{n}</sub> − E<sub>1</sub> = −{=13.6/(n*n):2} − (−13.6) = {dE:2} eV.",
              "Die Energie des absorbierten Photons ist die Differenz der beiden Niveaus: E = E<sub>{n}</sub> − E<sub>1</sub> = −{=13.6/(n*n):2} − (−13,6) = {dE:2} eV."),
            w("Dalga boyu: λ = 1240 / E = 1240 / {dE:2} ≈ {ans:1} nm (morötesi).",
              "Wavelength: λ = 1240 / E = 1240 / {dE:2} ≈ {ans:1} nm (ultraviolet).",
              "Wellenlänge: λ = 1240 / E = 1240 / {dE:2} ≈ {ans:1} nm (ultraviolett)."),
          ]),
        },
        { // k2: sodyum alevi, beyaz ışığın tayfında koyu çizgi — dalga boyundan çıkılan düzeyin enerjisi
          vars: { L: { values: [589, 330, 285, 268] }, Ef: "1240 / L", ans: "-5.14 + 1240 / L",
            d1: "-1240 / L", d2: "-5.14 - 1240 / L", d3: "-5.14", d4: "(ans - 5.14) / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "eV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir laboratuvar alevine sodyum tuzu serpilerek alevde sodyum buharı oluşturuluyor. Alevin arkasındaki lambadan gelen beyaz ışık alevden geçtikten sonra tayfında {L} nm'de koyu bir soğurma çizgisi görülüyor. Temel hâldeki sodyum atomunun enerjisi −5,14 eV olduğuna göre, bu ışığı soğuran atomun çıktığı düzeyin enerjisi kaç eV'tur? (" + HC.tr + ")",
            "Sodium salt is sprinkled into a laboratory flame, producing sodium vapour. White light from a lamp behind the flame passes through it, and the spectrum then shows a dark absorption line at {L} nm. The energy of a sodium atom in the ground state is −5.14 eV. What is the energy, in eV, of the level reached by an atom that absorbs this light? (" + HC.en + ")",
            "In eine Laborflamme wird Natriumsalz gestreut, sodass Natriumdampf entsteht. Weißes Licht einer Lampe hinter der Flamme durchläuft sie, und im Spektrum erscheint danach bei {L} nm eine dunkle Absorptionslinie. Ein Natriumatom im Grundzustand hat die Energie −5,14 eV. Welche Energie in eV hat das Niveau, das ein Atom erreicht, wenn es dieses Licht absorbiert? (" + HC.de + ")")),
          steps: X((w) => [
            w("Koyu çizgideki fotonun enerjisi: E<sub>foton</sub> = 1240 / {L} ≈ {Ef:2} eV.",
              "Energy of the photon at the dark line: E<sub>photon</sub> = 1240 / {L} ≈ {Ef:2} eV.",
              "Energie des Photons an der dunklen Linie: E<sub>Photon</sub> = 1240 / {L} ≈ {Ef:2} eV."),
            w("Atom bu enerjiyi alarak temel düzeyden yukarı çıkar: E = −5,14 + {Ef:2} ≈ {ans:2} eV.",
              "The atom takes this energy and rises from the ground level: E = −5.14 + {Ef:2} ≈ {ans:2} eV.",
              "Das Atom nimmt diese Energie auf und steigt vom Grundniveau auf: E = −5,14 + {Ef:2} ≈ {ans:2} eV."),
          ]),
        },
        { // k3: cıva buharı, dalga boyu azaltılan UV lazer — k. soğurmanın dalga boyu (düzeyleri sıraya koyma)
          vars: { k: { values: [1, 2, 3, 4] }, dE: "pick(k, 4.9, 6.7, 7.7, 8.8)", ans: "1240 / dE",
            d1: "1240 / pick(k, 5.5, 3.7, 2.7, 1.6)", d2: "1240 / pick(k, 8.8, 7.7, 6.7, 4.9)", d3: "1240 / 10.4", d4: "1240 / pick(k, 6.7, 7.7, 8.8, 1.1)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "nm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir cam hücredeki cıva buharı, dalga boyu ayarlanabilen morötesi bir lazerle aydınlatılıyor. Lazerin dalga boyu 300 nm'den başlanarak yavaşça azaltılıyor ve temel hâldeki atomların ışığı soğurduğu dalga boyları sırayla kaydediliyor. Cıvanın enerji düzeyleri şekildeki gibi olduğuna göre, kaydedilen {k}. soğurma kaç nm'de olur? (" + HC.tr + ")",
            "Mercury vapour in a glass cell is illuminated by an ultraviolet laser of adjustable wavelength. Starting at 300 nm, the laser wavelength is slowly decreased, and the wavelengths at which ground-state atoms absorb the light are recorded in order. With the energy levels of mercury shown in the figure, at what wavelength, in nm, is the {if:k == 1|first|{if:k == 2|second|{if:k == 3|third|fourth}}} absorption recorded? (" + HC.en + ")",
            "Quecksilberdampf in einer Glaszelle wird mit einem UV-Laser veränderbarer Wellenlänge beleuchtet. Ausgehend von 300 nm wird die Wellenlänge langsam verkleinert, und die Wellenlängen, bei denen Atome im Grundzustand das Licht absorbieren, werden der Reihe nach notiert. Bei welcher Wellenlänge in nm wird mit den Energieniveaus aus der Abbildung die {k}. Absorption notiert? (" + HC.de + ")")),
          steps: X((w) => [
            w("Dalga boyu azaldıkça foton enerjisi artar (300 nm ≈ 4,1 eV). Temel düzeyden geçiş enerjileri küçükten büyüğe 4,9; 6,7; 7,7; 8,8 eV'tur; {k}. soğurmanın enerjisi {dE:1} eV'tur.",
              "As the wavelength decreases the photon energy increases (300 nm ≈ 4.1 eV). The transition energies from the ground level, from smallest to largest, are 4.9, 6.7, 7.7 and 8.8 eV; absorption number {k} needs {dE:1} eV.",
              "Mit kleinerer Wellenlänge wächst die Photonenenergie (300 nm ≈ 4,1 eV). Die Übergangsenergien vom Grundniveau sind der Größe nach 4,9; 6,7; 7,7; 8,8 eV; die {k}. Absorption braucht {dE:1} eV."),
            w("λ = 1240 / {dE:1} ≈ {ans:1} nm.",
              "λ = 1240 / {dE:1} ≈ {ans:1} nm.",
              "λ = 1240 / {dE:1} ≈ {ans:1} nm."),
          ]),
        },
        { // k4: yıldız atmosferi, n = 2'deki hidrojen — Balmer soğurma çizgisinin dalga boyu
          vars: { m: { values: [3, 4, 5, 6] }, dE: "3.4 - 13.6 / (m * m)", ans: "1240 / dE",
            d1: "1240 / (13.6 - 13.6 / (m * m))", d2: "1240 / (13.6 / (m * m))", d3: "1240 / (3.4 - 13.6 / ((m + 1) * (m + 1)))", d4: "1240 / (3.4 + 13.6 / (m * m))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Sıcak bir yıldızın ışığı, yıldızın daha soğuk dış atmosferinden geçerken hidrojen atomlarınca soğuruluyor. Atmosferdeki hidrojen atomlarının birçoğu n = 2 düzeyindedir. Bu atomların n = 2 düzeyinden n = {m} düzeyine çıkmasıyla tayfta oluşan koyu soğurma çizgisinin dalga boyu kaç nm'dir? (Hidrojende E<sub>n</sub> = −13,6/n² eV; " + HC.tr + ")",
            "The light of a hot star is absorbed by hydrogen atoms as it passes through the star's cooler outer atmosphere. Many of the hydrogen atoms there are in the level n = 2. What is the wavelength, in nm, of the dark absorption line produced in the spectrum when these atoms rise from n = 2 to n = {m}? (For hydrogen E<sub>n</sub> = −13.6/n² eV; " + HC.en + ")",
            "Das Licht eines heißen Sterns wird beim Durchgang durch die kühlere äußere Sternatmosphäre von Wasserstoffatomen absorbiert. Viele dieser Wasserstoffatome befinden sich im Niveau n = 2. Welche Wellenlänge in nm hat die dunkle Absorptionslinie im Spektrum, die entsteht, wenn diese Atome von n = 2 auf n = {m} übergehen? (Für Wasserstoff gilt E<sub>n</sub> = −13,6/n² eV; " + HC.de + ")")),
          steps: X((w) => [
            w("E<sub>2</sub> = −13,6/4 = −3,4 eV ve E<sub>{m}</sub> = −13,6/{m}² ≈ −{=13.6/(m*m):2} eV; soğurulan fotonun enerjisi E = E<sub>{m}</sub> − E<sub>2</sub> ≈ {dE:2} eV.",
              "E<sub>2</sub> = −13.6/4 = −3.4 eV and E<sub>{m}</sub> = −13.6/{m}² ≈ −{=13.6/(m*m):2} eV; the absorbed photon has E = E<sub>{m}</sub> − E<sub>2</sub> ≈ {dE:2} eV.",
              "E<sub>2</sub> = −13,6/4 = −3,4 eV und E<sub>{m}</sub> = −13,6/{m}² ≈ −{=13.6/(m*m):2} eV; das absorbierte Photon hat E = E<sub>{m}</sub> − E<sub>2</sub> ≈ {dE:2} eV."),
            w("λ = 1240 / {dE:2} ≈ {ans:0} nm (görünür bölgede bir Balmer çizgisi).",
              "λ = 1240 / {dE:2} ≈ {ans:0} nm (a Balmer line in the visible range).",
              "λ = 1240 / {dE:2} ≈ {ans:0} nm (eine Balmer-Linie im sichtbaren Bereich)."),
          ]),
        },
        { // k5: kuramsal X atomu — iki farklı düzeye çıkaran fotonların dalga boyu oranı
          vars: { s: { values: [1, 2, 3] }, b: { values: [3, 4] }, E1: "pick(s, -9, -8, -11)", E2: "pick(s, -5.4, -5, -6.2)", E3: "pick(s, -3, -2.6, -3.8)", E4: "pick(s, -1.8, -1.4, -2.2)",
            Eb: "if(b == 3, E3, E4)", ans: "(Eb - E1) / (E2 - E1)", d1: "(E2 - E1) / (Eb - E1)", d2: "E2 / Eb", d3: "Eb / E2", d4: "(b / 2) ^ 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kuramsal bir X atomunun enerji düzeyleri şekilde verilmiştir. Temel hâldeki X atomlarından biri K fotonunu soğurarak E<sub>2</sub> düzeyine, bir başkası L fotonunu soğurarak E<sub>{b}</sub> düzeyine çıkıyor. K ve L fotonlarının dalga boylarının oranı λ<sub>K</sub> / λ<sub>L</sub> kaçtır?",
            "The energy levels of a hypothetical atom X are shown in the figure. One ground-state X atom absorbs photon K and rises to level E<sub>2</sub>; another absorbs photon L and rises to level E<sub>{b}</sub>. What is the ratio λ<sub>K</sub> / λ<sub>L</sub> of the wavelengths of photons K and L?",
            "Die Abbildung zeigt die Energieniveaus eines gedachten Atoms X. Ein X-Atom im Grundzustand absorbiert das Photon K und gelangt auf das Niveau E<sub>2</sub>, ein anderes absorbiert das Photon L und gelangt auf E<sub>{b}</sub>. Wie groß ist das Verhältnis λ<sub>K</sub> / λ<sub>L</sub> der Wellenlängen der Photonen K und L?")),
          steps: X((w) => [
            w("Foton enerjileri düzey farklarıdır: E<sub>K</sub> = E<sub>2</sub> − E<sub>1</sub> = {=E2-E1:1} eV, E<sub>L</sub> = E<sub>{b}</sub> − E<sub>1</sub> = {=Eb-E1:1} eV.",
              "The photon energies are level differences: E<sub>K</sub> = E<sub>2</sub> − E<sub>1</sub> = {=E2-E1:1} eV, E<sub>L</sub> = E<sub>{b}</sub> − E<sub>1</sub> = {=Eb-E1:1} eV.",
              "Die Photonenenergien sind Niveaudifferenzen: E<sub>K</sub> = E<sub>2</sub> − E<sub>1</sub> = {=E2-E1:1} eV, E<sub>L</sub> = E<sub>{b}</sub> − E<sub>1</sub> = {=Eb-E1:1} eV."),
            w("λ = h·c / E olduğundan dalga boyu enerjiyle ters orantılıdır: λ<sub>K</sub> / λ<sub>L</sub> = E<sub>L</sub> / E<sub>K</sub> = {=Eb-E1:1} / {=E2-E1:1} ≈ {ans:2}.",
              "Since λ = h·c / E, wavelength is inversely proportional to energy: λ<sub>K</sub> / λ<sub>L</sub> = E<sub>L</sub> / E<sub>K</sub> = {=Eb-E1:1} / {=E2-E1:1} ≈ {ans:2}.",
              "Wegen λ = h·c / E ist die Wellenlänge umgekehrt proportional zur Energie: λ<sub>K</sub> / λ<sub>L</sub> = E<sub>L</sub> / E<sub>K</sub> = {=Eb-E1:1} / {=E2-E1:1} ≈ {ans:2}."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-kaskad-foton-orta: iki basamaklı geri dönüş — toplam enerji ve bir fotondan öbür fotonun dalga boyu ----------
  { // aile atom-kaskad-foton
    // düzey konumu: toplam enerjiye göre (E/Et)⁶ ölçek (yakın düzeyler birbirine binmesin, sıra korunur)
    const kup = (E, Et) => Math.pow(E / Et, 6);
    const figs = {
      1: (v, f) => { // hidrojen: n = üst → orta → 1
        const s = f.svg(330, 206), x = 112, w = 110, y0 = 186, H = 150, Em = 13.6 - 13.6 / (v.mid * v.mid), Y = (E) => y0 - kup(E, v.Et) * H;
        s.add(f.text(167, 14, FC(f, "Hidrojen atomu", "Hydrogen atom", "Wasserstoffatom"), { cls: "b" }));
        s.add(sema(f, x, w, [{ y: Y(0), sol: "0", sag: "n = 1" }, { y: Y(Em), sag: "n = " + v.mid }, { y: Y(v.Et), sol: f.$("Et", 2) + " eV", sag: "n = " + v.top }],
          [{ x: x + w * 0.3, y1: Y(v.Et), y2: Y(Em), et: f.$("L1") + " nm" }, { x: x + w * 0.72, y1: Y(Em), y2: Y(0), et: "?" }]));
        return s;
      },
      2: (v, f) => { // neon tüpü: elektron çarpar, atom iki foton yayar
        const s = f.svg(350, 196), ax = 170, ay = 120;
        s.add(f.rect(10, 92, 330, 56, "ghost", 26), f.text(30, 82, FC(f, "neon tüpü", "neon tube", "Neonröhre"), { a: "start", size: 11, cls: "mut" }));
        s.add(f.circle(52, ay, 5, "acc-head"), f.text(52, ay + 16, "e⁻", { size: 11, halo: true }), f.arrow(60, ay, 140, ay, "ln", 8), f.text(100, ay - 12, "K_1 = " + f.$("K1") + " eV", { size: 11, halo: true }));
        s.add(f.circle(ax, ay, 18, "obj"), f.text(ax, ay, "Ne", { cls: "b" }));
        s.add(f.circle(268, ay + 10, 5, "acc-head"), f.arrow(196, ay + 10, 330, ay + 10, "ln", 8), f.text(270, ay - 4, "K_2 = " + f.$("K2", 2) + " eV", { size: 11, halo: true }));
        s.add(foton(f, ax - 8, ay - 22, ax - 50, ay - 86), f.text(ax - 56, 22, "λ_1 = " + f.$("L1") + " nm", { size: 11, halo: true, a: "end" }));
        s.add(foton(f, ax + 8, ay - 22, ax + 50, ay - 86), f.text(ax + 56, 22, "λ_2 = ?", { size: 11, halo: true, a: "start" }));
        return s;
      },
      3: (v, f) => { // floresan mineral: UV fotonu soğurur, iki foton yayar
        const s = f.svg(340, 190), mx = 170, my = 126;
        s.add(f.rect(14, 104, 56, 30, "obj", 3), f.text(42, 119, "UV", { cls: "b" }), f.line(70, 110, 76, 110), f.line(70, 128, 76, 128));
        s.add(foton(f, 80, 119, 136, 122), f.text(106, 104, f.$("Lu") + " nm", { size: 11, halo: true }));
        s.add(f.poly([[mx - 34, my + 26], [mx - 28, my - 8], [mx - 6, my - 24], [mx + 22, my - 16], [mx + 34, my + 10], [mx + 26, my + 26]], "obj"),
          f.text(mx, my + 42, FC(f, "mineral", "mineral", "Mineral"), { size: 11, cls: "mut" }));
        s.add(foton(f, mx - 4, my - 30, mx + 30, my - 98), f.text(mx + 36, 26, "λ_1 = " + f.$("L1") + " nm", { size: 11, halo: true, a: "start" }));
        s.add(foton(f, mx + 38, my - 4, mx + 120, my - 30), f.text(mx + 126, my - 34, "λ_2 = ?", { size: 11, halo: true, a: "start" }));
        return s;
      },
      4: (v, f) => { // sodyum sokak lambası + düzey şeması: üst → orta (?) → temel (589 nm)
        const s = f.svg(340, 206);
        s.add(f.line(46, 196, 46, 52, "ln thick"), f.polyline([[46, 52], [46, 40], [86, 40]]), f.rect(72, 40, 32, 12, "obj", 3), f.ampul(88, 62, 9), f.ground(26, 66, 196),
          f.text(88, 84, "Na", { cls: "b", halo: true }));
        const x = 168, w = 100, y0 = 186, H = 150, E3p = 1240 / 589, Y = (E) => y0 - (E / v.Et) * H;
        s.add(sema(f, x, w, [{ y: Y(0), sol: "0", sag: FC(f, "temel", "ground", "Grund") }, { y: Y(E3p), kesik: true }, { y: Y(v.Et), sol: f.$("Et", 2) + " eV" }],
          [{ x: x + w * 0.3, y1: Y(v.Et), y2: Y(E3p), et: "λ_1 = ?" }, { x: x + w * 0.74, y1: Y(E3p), y2: Y(0), et: "589 nm" }]));
        return s;
      },
      5: (v, f) => { // kuramsal X atomu: toplam enerji, λ_1 = r·λ_2
        const s = f.svg(320, 206), x = 110, w = 110, y0 = 186, H = 150, E2 = (v.Et * v.r) / (v.r + 1), Em = v.Et - E2, Y = (E) => y0 - (E / v.Et) * H;
        s.add(f.text(165, 14, FC(f, "X atomu", "Atom X", "Atom X"), { cls: "b" }));
        s.add(sema(f, x, w, [{ y: Y(0), sol: "0", sag: FC(f, "temel", "ground", "Grund") }, { y: Y(Em), kesik: true }, { y: Y(v.Et), sol: f.$("Et") + " eV" }],
          [{ x: x + w * 0.3, y1: Y(v.Et), y2: Y(Em), et: "λ_1" }, { x: x + w * 0.72, y1: Y(Em), y2: Y(0), et: "λ_2" }]));
        s.add(f.text(x + w + 8, Y(v.Et) + 26, "λ_1 = " + f.$("r") + "·λ_2", { a: "start", halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-kaskad-foton-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-kaskad-foton", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "nm", decimals: 1,
      scenarios: [
        { // k1: gaz boşalma tüpünde hidrojen — toplam uyarılma enerjisi ve 1. fotondan 2. fotonun dalga boyu
          vars: { c: { values: [1, 2, 3, 4, 5] }, top: "pick(c, 3, 4, 4, 5, 5)", mid: "pick(c, 2, 2, 3, 2, 3)", Et: "pick(c, 12.09, 12.75, 12.75, 13.06, 13.06)",
            L1: "pick(c, 656, 486, 1875, 434, 1282)", E1: "1240 / L1", ans: "1240 / (Et - 1240 / L1)",
            d1: "1240 / Et", d2: "1240 / (Et + 1240 / L1)", d3: "L1 - 1240 / Et", d4: "L1" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "nm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir gaz boşalma tüpündeki hidrojen atomu temel hâlden {Et:2} eV enerji alarak n = {top} düzeyine uyarılıyor. Atom temel hâle iki basamakta dönerken önce dalga boyu {L1} nm olan bir foton, ardından ikinci bir foton yayıyor. İkinci fotonun dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "A hydrogen atom in a gas discharge tube absorbs {Et:2} eV and is excited from the ground state to the level n = {top}. Returning to the ground state in two steps, it first emits a photon of wavelength {L1} nm and then a second photon. What is the wavelength of the second photon, in nm? (" + HC.en + ")",
            "Ein Wasserstoffatom in einer Gasentladungsröhre nimmt {Et:2} eV auf und wird vom Grundzustand auf das Niveau n = {top} angeregt. Bei der Rückkehr in den Grundzustand in zwei Schritten sendet es zuerst ein Photon der Wellenlänge {L1} nm und danach ein zweites Photon aus. Welche Wellenlänge in nm hat das zweite Photon? (" + HC.de + ")")),
          steps: X((w) => [
            w("Birinci fotonun enerjisi: E<sub>1</sub> = 1240 / {L1} ≈ {E1:3} eV. İki fotonun enerjileri toplamı uyarılma enerjisine eşittir: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV.",
              "Energy of the first photon: E<sub>1</sub> = 1240 / {L1} ≈ {E1:3} eV. The two photon energies add up to the excitation energy: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV.",
              "Energie des ersten Photons: E<sub>1</sub> = 1240 / {L1} ≈ {E1:3} eV. Die beiden Photonenenergien ergeben zusammen die Anregungsenergie: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV."),
            w("İkinci fotonun dalga boyu: λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm.",
              "Wavelength of the second photon: λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm.",
              "Wellenlänge des zweiten Photons: λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm."),
          ]),
        },
        { // k2: neon tabela — elektron çarpmasıyla uyarılma (enerji kaybından), kırmızı fotondan sonraki UV fotonu
          vars: { c: { values: [1, 2, 3, 4] }, Et: "pick(c, 18.97, 18.64, 18.38, 18.70)", L1: "pick(c, 585, 640, 703, 633)", K1: { values: [20, 22, 25] },
            K2: "K1 - Et", E1: "1240 / L1", ans: "1240 / (Et - 1240 / L1)",
            d1: "1240 / Et", d2: "1240 / (K1 - 1240 / L1)", d3: "1240 / (Et + 1240 / L1)", d4: "L1 - 1240 / Et" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "nm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir neon tabelanın tüpünde kinetik enerjisi {K1} eV olan bir elektron, temel hâldeki bir neon atomuna çarpıp onu uyarıyor ve {K2:2} eV kinetik enerjiyle yoluna devam ediyor. Uyarılan atom temel hâle iki basamakta dönüyor: önce dalga boyu {L1} nm olan kırmızı-turuncu bir foton, ardından ikinci bir foton yayıyor. İkinci fotonun dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "In the tube of a neon sign, an electron with kinetic energy {K1} eV hits a ground-state neon atom, excites it and moves on with kinetic energy {K2:2} eV. The excited atom returns to the ground state in two steps: first it emits a red-orange photon of wavelength {L1} nm, then a second photon. What is the wavelength of the second photon, in nm? (" + HC.en + ")",
            "In der Röhre einer Neonreklame stößt ein Elektron mit der kinetischen Energie {K1} eV auf ein Neonatom im Grundzustand, regt es an und fliegt mit {K2:2} eV kinetischer Energie weiter. Das angeregte Atom kehrt in zwei Schritten in den Grundzustand zurück: zuerst sendet es ein rotoranges Photon der Wellenlänge {L1} nm aus, danach ein zweites Photon. Welche Wellenlänge in nm hat das zweite Photon? (" + HC.de + ")")),
          steps: X((w) => [
            w("Elektronun kaybettiği enerji atomun uyarılma enerjisidir: E = {K1} − {K2:2} = {Et:2} eV. Birinci fotonun enerjisi 1240 / {L1} ≈ {E1:3} eV.",
              "The energy lost by the electron is the excitation energy of the atom: E = {K1} − {K2:2} = {Et:2} eV. The first photon carries 1240 / {L1} ≈ {E1:3} eV.",
              "Die vom Elektron abgegebene Energie ist die Anregungsenergie des Atoms: E = {K1} − {K2:2} = {Et:2} eV. Das erste Photon trägt 1240 / {L1} ≈ {E1:3} eV."),
            w("İkinci foton kalan enerjiyi taşır: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV; λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm (morötesi).",
              "The second photon carries the rest: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV; λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm (ultraviolet).",
              "Das zweite Photon trägt den Rest: E<sub>2</sub> = {Et:2} − {E1:3} ≈ {=Et-E1:3} eV; λ<sub>2</sub> = 1240 / {=Et-E1:3} ≈ {ans:1} nm (ultraviolett)."),
          ]),
        },
        { // k3: floresan mineral — UV fotonu soğurulur, görünür fotondan sonraki fotonun dalga boyu
          vars: { Lu: { values: [254, 365] }, L1: { values: [420, 480, 550, 610] }, ans: "1240 / (1240 / Lu - 1240 / L1)",
            d1: "L1 - Lu", d2: "Lu * L1 / (Lu + L1)", d3: "Lu", d4: "L1 + Lu" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir müzede floresan bir mineral, dalga boyu {Lu} nm olan morötesi ışıkla aydınlatılıyor. Mineraldeki bir iyon bu fotonu soğurarak uyarılıyor, sonra temel hâline iki basamakta dönüyor: önce dalga boyu {L1} nm olan görünür bir foton, ardından ikinci bir foton yayıyor. İkinci fotonun dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "In a museum a fluorescent mineral is illuminated with ultraviolet light of wavelength {Lu} nm. An ion in the mineral absorbs such a photon and is excited; it then returns to its ground state in two steps, emitting first a visible photon of wavelength {L1} nm and then a second photon. What is the wavelength of the second photon, in nm? (" + HC.en + ")",
            "In einem Museum wird ein fluoreszierendes Mineral mit ultraviolettem Licht der Wellenlänge {Lu} nm beleuchtet. Ein Ion im Mineral absorbiert ein solches Photon und wird angeregt; danach kehrt es in zwei Schritten in den Grundzustand zurück und sendet zuerst ein sichtbares Photon der Wellenlänge {L1} nm, dann ein zweites Photon aus. Welche Wellenlänge in nm hat das zweite Photon? (" + HC.de + ")")),
          steps: X((w) => [
            w("Soğurulan enerji: E = 1240 / {Lu} ≈ {=1240/Lu:3} eV; birinci foton 1240 / {L1} ≈ {=1240/L1:3} eV taşır.",
              "Absorbed energy: E = 1240 / {Lu} ≈ {=1240/Lu:3} eV; the first photon carries 1240 / {L1} ≈ {=1240/L1:3} eV.",
              "Absorbierte Energie: E = 1240 / {Lu} ≈ {=1240/Lu:3} eV; das erste Photon trägt 1240 / {L1} ≈ {=1240/L1:3} eV."),
            w("İkinci fotonun enerjisi: E<sub>2</sub> ≈ {=1240/Lu-1240/L1:3} eV; λ<sub>2</sub> = 1240 / E<sub>2</sub> ≈ {ans:0} nm.",
              "Energy of the second photon: E<sub>2</sub> ≈ {=1240/Lu-1240/L1:3} eV; λ<sub>2</sub> = 1240 / E<sub>2</sub> ≈ {ans:0} nm.",
              "Energie des zweiten Photons: E<sub>2</sub> ≈ {=1240/Lu-1240/L1:3} eV; λ<sub>2</sub> = 1240 / E<sub>2</sub> ≈ {ans:0} nm."),
          ]),
        },
        { // k4: sodyum lambası — ikinci foton (589 nm) bilinir, birinci fotonun dalga boyu sorulur
          vars: { u: { values: [1, 2, 3, 4] }, Et: "pick(u, 3.19, 3.62, 4.12, 4.28)", E2: "1240 / 589", ans: "1240 / (Et - 1240 / 589)",
            d1: "1240 / Et", d2: "589", d3: "1240 / (Et + 1240 / 589)", d4: "589 + 1240 / Et" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir sodyum buharlı sokak lambasında bir sodyum atomu temel hâlden {Et:2} eV yukarıdaki bir düzeye uyarılmış. Atom temel hâle iki basamakta dönüyor; ikinci basamakta lambaya rengini veren 589 nm'lik sarı fotonu yayıyor. Birinci basamakta yayılan fotonun dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "In a sodium-vapour street lamp, a sodium atom has been excited from the ground state to a level {Et:2} eV higher. It returns to the ground state in two steps; in the second step it emits the yellow 589 nm photon that gives the lamp its colour. What is the wavelength, in nm, of the photon emitted in the first step? (" + HC.en + ")",
            "In einer Natriumdampf-Straßenlampe ist ein Natriumatom vom Grundzustand auf ein Niveau {Et:2} eV darüber angeregt worden. Es kehrt in zwei Schritten in den Grundzustand zurück; im zweiten Schritt sendet es das gelbe 589-nm-Photon aus, das der Lampe ihre Farbe gibt. Welche Wellenlänge in nm hat das im ersten Schritt ausgesandte Photon? (" + HC.de + ")")),
          steps: X((w) => [
            w("Sarı fotonun enerjisi: E<sub>2</sub> = 1240 / 589 ≈ {E2:3} eV; bu, ara düzeyin temel düzeyden yüksekliğidir.",
              "Energy of the yellow photon: E<sub>2</sub> = 1240 / 589 ≈ {E2:3} eV; this is the height of the intermediate level above the ground level.",
              "Energie des gelben Photons: E<sub>2</sub> = 1240 / 589 ≈ {E2:3} eV; so hoch liegt das Zwischenniveau über dem Grundniveau."),
            w("Birinci fotonun enerjisi: E<sub>1</sub> = {Et:2} − {E2:3} ≈ {=Et-E2:3} eV; λ<sub>1</sub> = 1240 / {=Et-E2:3} ≈ {ans:0} nm.",
              "Energy of the first photon: E<sub>1</sub> = {Et:2} − {E2:3} ≈ {=Et-E2:3} eV; λ<sub>1</sub> = 1240 / {=Et-E2:3} ≈ {ans:0} nm.",
              "Energie des ersten Photons: E<sub>1</sub> = {Et:2} − {E2:3} ≈ {=Et-E2:3} eV; λ<sub>1</sub> = 1240 / {=Et-E2:3} ≈ {ans:0} nm."),
          ]),
        },
        { // k5: kuramsal X atomu — dalga boyları oranı ve toplam enerjiden ikinci fotonun dalga boyu
          vars: { Et: { values: [6, 7.5, 9, 10.5] }, r: { values: [3, 4, 5] }, E2: "Et * r / (r + 1)", ans: "1240 / E2",
            d1: "1240 / Et", d2: "1240 * (r + 1) / Et", d3: "2 * 1240 / Et", d4: "1240 * r / Et" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "nm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Kuramsal bir X atomu temel hâlden {Et} eV yukarıdaki bir düzeye uyarılıyor ve temel hâle iki foton yayarak dönüyor. Önce yayılan fotonun dalga boyu, sonra yayılan fotonun dalga boyunun {r} katıdır (λ<sub>1</sub> = {r}·λ<sub>2</sub>). Sonra yayılan fotonun dalga boyu λ<sub>2</sub> kaç nm'dir? (" + HC.tr + ")",
            "A hypothetical atom X is excited from the ground state to a level {Et} eV higher and returns to the ground state by emitting two photons. The wavelength of the photon emitted first is {r} times that of the photon emitted second (λ<sub>1</sub> = {r}·λ<sub>2</sub>). What is the wavelength λ<sub>2</sub> of the second photon, in nm? (" + HC.en + ")",
            "Ein gedachtes Atom X wird vom Grundzustand auf ein Niveau {Et} eV darüber angeregt und kehrt unter Aussendung zweier Photonen in den Grundzustand zurück. Die Wellenlänge des zuerst ausgesandten Photons ist {r}-mal so groß wie die des danach ausgesandten (λ<sub>1</sub> = {r}·λ<sub>2</sub>). Welche Wellenlänge λ<sub>2</sub> in nm hat das zweite Photon? (" + HC.de + ")")),
          steps: X((w) => [
            w("E = h·c / λ olduğundan λ<sub>1</sub> = {r}·λ<sub>2</sub> ise E<sub>1</sub> = E<sub>2</sub> / {r}. Enerjiler toplamı: E<sub>2</sub>/{r} + E<sub>2</sub> = {Et} eV → E<sub>2</sub> = {Et}·{r}/{=r+1} = {E2:2} eV.",
              "Since E = h·c / λ, λ<sub>1</sub> = {r}·λ<sub>2</sub> means E<sub>1</sub> = E<sub>2</sub> / {r}. Sum of energies: E<sub>2</sub>/{r} + E<sub>2</sub> = {Et} eV → E<sub>2</sub> = {Et}·{r}/{=r+1} = {E2:2} eV.",
              "Wegen E = h·c / λ folgt aus λ<sub>1</sub> = {r}·λ<sub>2</sub>: E<sub>1</sub> = E<sub>2</sub> / {r}. Summe der Energien: E<sub>2</sub>/{r} + E<sub>2</sub> = {Et} eV → E<sub>2</sub> = {Et}·{r}/{=r+1} = {E2:2} eV."),
            w("λ<sub>2</sub> = 1240 / {E2:2} ≈ {ans:1} nm.",
              "λ<sub>2</sub> = 1240 / {E2:2} ≈ {ans:1} nm.",
              "λ<sub>2</sub> = 1240 / {E2:2} ≈ {ans:1} nm."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-baglanma-enerjisi-orta: kütle açığından bağlanma enerjisi / nükleon başına; tersten kütle açığı ----------
  { // aile atom-baglanma-enerjisi
    const AD1 = ["²H", "³H", "³He", "⁴He"], AD2 = ["¹²C", "¹⁴N", "¹⁶O"], AD3 = ["⁵⁶Fe", "⁶²Ni", "⁵⁸Ni", "⁵²Cr"], AD5 = ["²³⁵U", "²³⁸U", "²³⁹Pu"];
    const figs = {
      1: (v, f) => { // hafif çekirdek (proton–nötron) + kütle tablosu
        const s = f.svg(330, 150);
        s.add(cekirdek(f, 70, 66, v.Z, v.N, 11), f.text(70, 120, AD1[v.sw - 1], { cls: "b", size: 15 }));
        s.add(kutleTablo(f, 160, 22, "m_{" + FC(f, "çek.", "nucl.", "Kern") + "}", f.$("M", 5)));
        return s;
      },
      2: (v, f) => { // yıldız çekirdeği + oluşan çekirdek + tablo
        const s = f.svg(330, 150);
        s.add(yildiz(f, 64, 70, 40), f.circle(64, 70, 16, "obj"), f.text(64, 70, AD2[v.sw - 1], { cls: "b", size: 12 }),
          f.text(64, 134, FC(f, "yıldız çekirdeği", "stellar core", "Sternkern"), { size: 11, halo: true }));
        s.add(kutleTablo(f, 160, 22, "m_{" + FC(f, "çek.", "nucl.", "Kern") + "}", f.$("M", 5)));
        return s;
      },
      3: (v, f) => { // nükleon başına bağlanma enerjisi eğrisi, işaretli çekirdek
        const s = f.svg(330, 200), ox = 52, oy = 166, W = 250, Hh = 140, X0 = (A) => ox + (A / 240) * W, Y0 = (b) => oy - (b / 9) * Hh;
        s.add(f.arrow(ox, oy, ox + W + 12, oy, "ln", 7), f.arrow(ox, oy, ox, oy - Hh - 14, "ln", 7), f.text(ox + W + 14, oy + 12, "A", { a: "end", cls: "b" }),
          f.text(ox + 6, 14, "E_b/A (MeV)", { a: "start", size: 12 }));
        [60, 120, 180].forEach((A) => s.add(f.line(X0(A), oy, X0(A), oy + 4), f.text(X0(A), oy + 14, String(A), { size: 10, cls: "mut" })));
        [3, 6, 9].forEach((b) => s.add(f.line(ox - 4, Y0(b), ox, Y0(b)), f.text(ox - 7, Y0(b), String(b), { size: 10, cls: "mut", a: "end" })));
        s.add(f.curve([[2, 1.1], [4, 7.07], [12, 7.68], [20, 8.03], [40, 8.55], [56, 8.79], [90, 8.71], [140, 8.35], [200, 7.92], [238, 7.57]].map(([A, b]) => [X0(A), Y0(b)]), "plot"));
        const px = X0(v.A), py = Y0(v.b);
        s.add(f.line(px, py, px, oy, "dash"), f.line(ox, py, px, py, "dash"), f.dot(px, py, 4),
          f.text(px + 8, py + 16, AD3[v.sw - 1] + ": " + f.$("b", 3) + " MeV", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // döteron + gama fotonu → proton + nötron
        const s = f.svg(340, 160), cy = 50;
        s.add(foton(f, 10, cy, 52, cy), f.text(30, cy - 16, "γ", { cls: "b", halo: true }));
        s.add(cekirdek(f, 76, cy, 1, 1, 10), f.text(76, cy + 26, "²H", { cls: "b" }));
        s.add(f.arrow(104, cy, 132, cy, "ln", 8));
        s.add(f.circle(156, cy - 16, 10, "lamp"), f.text(156, cy - 16, "p", { size: 10 }), f.arrow(168, cy - 20, 196, cy - 30, "ln", 7),
          f.circle(156, cy + 16, 10, "obj"), f.text(156, cy + 16, "n", { size: 10 }), f.arrow(168, cy + 20, 196, cy + 30, "ln", 7));
        s.add(f.table(206, 8, [62, 70], 24, [["", "u"], ["m_p", f.n(1.00728, 5)], ["m_n", f.n(1.00866, 5)], ["m(²H)", f.n(2.01355, 5)]]));
        s.add(f.text(10, 118, "E_γ = " + f.$("Eg") + " MeV", { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // ağır çekirdek + yakıt peletleri, kütle açığı kg cinsinden
        const s = f.svg(330, 160);
        for (let i = 0; i < 5; i++) s.add(f.rect(16, 18 + i * 24, 30, 20, "obj", 4));
        s.add(f.text(31, 146, FC(f, "yakıt", "fuel", "Brennstoff"), { size: 11, cls: "mut" }));
        s.add(f.circle(120, 74, 44, "lamp"), f.text(120, 74, AD5[v.sw - 1], { cls: "b", size: 15 }));
        s.add(f.text(182, 54, "Δm = " + f.$("dm", 2) + "·10⁻²⁷ kg", { a: "start", halo: true }), f.text(182, 84, "c = 3·10⁸ m/s", { a: "start", halo: true }),
          f.text(182, 114, "1 MeV = " + f.n(1.6) + "·10⁻¹³ J", { a: "start", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-baglanma-enerjisi-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-baglanma-enerjisi", outcome: "FİZ.12.4.8",
      celdiriciIsaret: true,
      unit: "MeV", decimals: 2,
      scenarios: [
        { // k1: füzyon yakıtı hafif çekirdekler — kütle açığından toplam bağlanma enerjisi
          vars: { sw: { values: [1, 2, 3, 4] }, Z: "pick(sw, 1, 1, 2, 2)", N: "pick(sw, 1, 2, 1, 2)", M: "pick(sw, 2.01355, 3.0155, 3.01493, 4.00151)",
            dm: "Z * 1.00728 + N * 1.00866 - M", ans: "dm * 931.5",
            d1: "dm * 931.5 / (Z + N)", d2: "dm * 931.5 * (Z + N)", d3: "((Z + N) * 1.00728 - M) * 931.5", d4: "((Z + N) * 1.00866 - M) * 931.5" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Füzyon reaktörlerinde yakıt ya da ürün olarak bulunan {if:sw == 1|döteryum (²H)|{if:sw == 2|trityum (³H)|{if:sw == 3|helyum-3 (³He)|helyum-4 (⁴He)}}} çekirdeği {Z} proton ve {N} nötrondan oluşur. Proton, nötron ve çekirdeğin kütleleri tabloda verilmiştir. Bu çekirdeğin bağlanma enerjisi kaç MeV'tur? (1 u = 931,5 MeV)",
            "The {if:sw == 1|deuterium (²H)|{if:sw == 2|tritium (³H)|{if:sw == 3|helium-3 (³He)|helium-4 (⁴He)}}} nucleus, a fuel or product in fusion reactors, consists of {Z} proton(s) and {N} neutron(s). The masses of the proton, the neutron and the nucleus are given in the table. What is the binding energy of this nucleus, in MeV? (1 u = 931.5 MeV)",
            "Der {if:sw == 1|Deuterium-Kern (²H)|{if:sw == 2|Tritium-Kern (³H)|{if:sw == 3|Helium-3-Kern (³He)|Helium-4-Kern (⁴He)}}}, Brennstoff oder Produkt in Fusionsreaktoren, besteht aus {Z} Proton(en) und {N} Neutron(en). Die Massen von Proton, Neutron und Kern stehen in der Tabelle. Wie groß ist die Bindungsenergie dieses Kerns in MeV? (1 u = 931,5 MeV)")),
          steps: X((w) => [
            w("Kütle açığı: Δm = {Z}·1,00728 + {N}·1,00866 − {M:5} = {dm:5} u.",
              "Mass defect: Δm = {Z}·1.00728 + {N}·1.00866 − {M:5} = {dm:5} u.",
              "Massendefekt: Δm = {Z}·1,00728 + {N}·1,00866 − {M:5} = {dm:5} u."),
            w("Bağlanma enerjisi: E<sub>b</sub> = Δm · 931,5 MeV/u = {dm:5} · 931,5 ≈ {ans:2} MeV.",
              "Binding energy: E<sub>b</sub> = Δm · 931.5 MeV/u = {dm:5} · 931.5 ≈ {ans:2} MeV.",
              "Bindungsenergie: E<sub>b</sub> = Δm · 931,5 MeV/u = {dm:5} · 931,5 ≈ {ans:2} MeV."),
          ]),
        },
        { // k2: yıldızlarda oluşan C, N, O — nükleon başına bağlanma enerjisi
          vars: { sw: { values: [1, 2, 3] }, Z: "pick(sw, 6, 7, 8)", A: "2 * Z", M: "pick(sw, 11.99671, 13.99923, 15.99052)",
            dm: "Z * 1.00728 + Z * 1.00866 - M", Eb: "dm * 931.5", ans: "Eb / A",
            d1: "Eb", d2: "Eb / Z", d3: "(A * 1.00728 - M) * 931.5 / A", d4: "(A * 1.00866 - M) * 931.5 / A" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Yaşlı bir yıldızın çekirdeğinde oluşan {if:sw == 1|karbon-12 (¹²C)|{if:sw == 2|azot-14 (¹⁴N)|oksijen-16 (¹⁶O)}} çekirdeğinde {Z} proton ve {Z} nötron vardır. Kütleler tabloda verildiğine göre, bu çekirdeğin nükleon başına bağlanma enerjisi kaç MeV'tur? (1 u = 931,5 MeV)",
            "The {if:sw == 1|carbon-12 (¹²C)|{if:sw == 2|nitrogen-14 (¹⁴N)|oxygen-16 (¹⁶O)}} nucleus, formed in the core of an old star, contains {Z} protons and {Z} neutrons. Using the masses in the table, what is the binding energy per nucleon of this nucleus, in MeV? (1 u = 931.5 MeV)",
            "Der im Kern eines alten Sterns gebildete {if:sw == 1|Kohlenstoff-12-Kern (¹²C)|{if:sw == 2|Stickstoff-14-Kern (¹⁴N)|Sauerstoff-16-Kern (¹⁶O)}} enthält {Z} Protonen und {Z} Neutronen. Wie groß ist mit den Massen aus der Tabelle die Bindungsenergie pro Nukleon dieses Kerns in MeV? (1 u = 931,5 MeV)")),
          steps: X((w) => [
            w("Kütle açığı: Δm = {Z}·1,00728 + {Z}·1,00866 − {M:5} = {dm:5} u; bağlanma enerjisi E<sub>b</sub> = {dm:5} · 931,5 ≈ {Eb:2} MeV.",
              "Mass defect: Δm = {Z}·1.00728 + {Z}·1.00866 − {M:5} = {dm:5} u; binding energy E<sub>b</sub> = {dm:5} · 931.5 ≈ {Eb:2} MeV.",
              "Massendefekt: Δm = {Z}·1,00728 + {Z}·1,00866 − {M:5} = {dm:5} u; Bindungsenergie E<sub>b</sub> = {dm:5} · 931,5 ≈ {Eb:2} MeV."),
            w("Nükleon sayısı A = {A}: E<sub>b</sub> / A = {Eb:2} / {A} ≈ {ans:2} MeV.",
              "Number of nucleons A = {A}: E<sub>b</sub> / A = {Eb:2} / {A} ≈ {ans:2} MeV.",
              "Nukleonenzahl A = {A}: E<sub>b</sub> / A = {Eb:2} / {A} ≈ {ans:2} MeV."),
          ]),
        },
        { // k3: demir zirvesi (grafik) — nükleon başına bağlanma enerjisinden kütle açığı (ters)
          vars: { sw: { values: [1, 2, 3, 4] }, Z: "pick(sw, 26, 28, 28, 24)", A: "pick(sw, 56, 62, 58, 52)", b: "pick(sw, 8.79, 8.795, 8.732, 8.776)",
            Eb: "A * b", ans: "A * b / 931.5",
            d1: "b / 931.5", d2: "Z * b / 931.5", d3: "(A - Z) * b / 931.5", d4: "A * b / (2 * 931.5)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 3), yd("ans", 3)],
          answer: "ans", unit: "u", decimals: 3,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Grafik, çekirdeklerin nükleon başına bağlanma enerjisinin kütle numarasıyla değişimini gösteriyor. Demir göktaşlarında da bulunan {if:sw == 1|demir-56 (⁵⁶Fe, Z = 26)|{if:sw == 2|nikel-62 (⁶²Ni, Z = 28)|{if:sw == 3|nikel-58 (⁵⁸Ni, Z = 28)|krom-52 (⁵²Cr, Z = 24)}}} çekirdeğinin nükleon başına bağlanma enerjisi {b:3} MeV'tur. Bu çekirdeğin kütle açığı kaç u'dur? (1 u = 931,5 MeV)",
            "The graph shows how the binding energy per nucleon of nuclei varies with mass number. The {if:sw == 1|iron-56 (⁵⁶Fe, Z = 26)|{if:sw == 2|nickel-62 (⁶²Ni, Z = 28)|{if:sw == 3|nickel-58 (⁵⁸Ni, Z = 28)|chromium-52 (⁵²Cr, Z = 24)}}} nucleus, also found in iron meteorites, has a binding energy per nucleon of {b:3} MeV. What is the mass defect of this nucleus, in u? (1 u = 931.5 MeV)",
            "Das Diagramm zeigt die Bindungsenergie pro Nukleon in Abhängigkeit von der Massenzahl. Der auch in Eisenmeteoriten vorkommende {if:sw == 1|Eisen-56-Kern (⁵⁶Fe, Z = 26)|{if:sw == 2|Nickel-62-Kern (⁶²Ni, Z = 28)|{if:sw == 3|Nickel-58-Kern (⁵⁸Ni, Z = 28)|Chrom-52-Kern (⁵²Cr, Z = 24)}}} hat eine Bindungsenergie pro Nukleon von {b:3} MeV. Wie groß ist der Massendefekt dieses Kerns in u? (1 u = 931,5 MeV)")),
          steps: X((w) => [
            w("Toplam bağlanma enerjisi: E<sub>b</sub> = A · (E<sub>b</sub>/A) = {A} · {b:3} ≈ {Eb:2} MeV.",
              "Total binding energy: E<sub>b</sub> = A · (E<sub>b</sub>/A) = {A} · {b:3} ≈ {Eb:2} MeV.",
              "Gesamte Bindungsenergie: E<sub>b</sub> = A · (E<sub>b</sub>/A) = {A} · {b:3} ≈ {Eb:2} MeV."),
            w("Kütle açığı: Δm = E<sub>b</sub> / 931,5 = {Eb:2} / 931,5 ≈ {ans:3} u.",
              "Mass defect: Δm = E<sub>b</sub> / 931.5 = {Eb:2} / 931.5 ≈ {ans:3} u.",
              "Massendefekt: Δm = E<sub>b</sub> / 931,5 = {Eb:2} / 931,5 ≈ {ans:3} u."),
          ]),
        },
        { // k4: döteronun gama ışınıyla parçalanması — bağlanma enerjisi, artan enerji parçacıkların kinetik enerjisi
          vars: { Eg: { values: [2.5, 3, 3.5, 4, 5] }, dm: "1.00728 + 1.00866 - 2.01355", Eb: "dm * 931.5", ans: "Eg - Eb",
            d1: "Eg + Eb", d2: "Eb", d3: "(Eg - Eb) / 2", d4: "Eg - Eb / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Durgun bir döteryum (²H) çekirdeğine enerjisi {Eg} MeV olan bir gama fotonu soğuruluyor ve çekirdek bir proton ile bir nötrona ayrılıyor. Kütleler tabloda verildiğine göre, ortaya çıkan proton ve nötronun toplam kinetik enerjisi kaç MeV'tur? (1 u = 931,5 MeV)",
            "A gamma photon of energy {Eg} MeV is absorbed by a deuterium (²H) nucleus at rest, and the nucleus splits into a proton and a neutron. Using the masses in the table, what is the total kinetic energy of the proton and the neutron, in MeV? (1 u = 931.5 MeV)",
            "Ein ruhender Deuterium-Kern (²H) absorbiert ein Gammaphoton der Energie {Eg} MeV und zerfällt in ein Proton und ein Neutron. Wie groß ist mit den Massen aus der Tabelle die gesamte kinetische Energie von Proton und Neutron in MeV? (1 u = 931,5 MeV)")),
          steps: X((w) => [
            w("Kütle açığı: Δm = 1,00728 + 1,00866 − 2,01355 = {dm:5} u; bağlanma enerjisi E<sub>b</sub> = {dm:5} · 931,5 ≈ {Eb:2} MeV (çekirdeği ayırmak için gereken en küçük enerji).",
              "Mass defect: Δm = 1.00728 + 1.00866 − 2.01355 = {dm:5} u; binding energy E<sub>b</sub> = {dm:5} · 931.5 ≈ {Eb:2} MeV (the minimum energy needed to split the nucleus).",
              "Massendefekt: Δm = 1,00728 + 1,00866 − 2,01355 = {dm:5} u; Bindungsenergie E<sub>b</sub> = {dm:5} · 931,5 ≈ {Eb:2} MeV (Mindestenergie zur Spaltung des Kerns)."),
            w("Fotonun enerjisinden bağlanma enerjisi çıktıktan sonra kalan kısım kinetik enerji olur: E<sub>k</sub> = {Eg} − {Eb:2} ≈ {ans:2} MeV.",
              "What remains of the photon energy after the binding energy is paid becomes kinetic energy: E<sub>k</sub> = {Eg} − {Eb:2} ≈ {ans:2} MeV.",
              "Was von der Photonenenergie nach Abzug der Bindungsenergie übrig bleibt, wird kinetische Energie: E<sub>k</sub> = {Eg} − {Eb:2} ≈ {ans:2} MeV."),
          ]),
        },
        { // k5: reaktör yakıtı ağır çekirdek — kg cinsinden kütle açığı, E = Δm·c², nükleon başına
          vars: { sw: { values: [1, 2, 3] }, A: "pick(sw, 235, 238, 239)", Z: "pick(sw, 92, 92, 94)", dm: "pick(sw, 3.18, 3.21, 3.22)",
            EJ: "dm * 9", Eb: "dm * 1e-27 * 9e16 / 1.6e-13", ans: "Eb / A",
            d1: "Eb", d2: "Eb / Z", d3: "Eb / (A - Z)", d4: "ans / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir nükleer reaktörün yakıtındaki {if:sw == 1|uranyum-235 (²³⁵U)|{if:sw == 2|uranyum-238 (²³⁸U)|plütonyum-239 (²³⁹Pu)}} çekirdeğinin kütle açığı {dm:2}·10⁻²⁷ kg'dır. Bu çekirdeğin nükleon başına bağlanma enerjisi kaç MeV'tur? (c = 3·10⁸ m/s, 1 MeV = 1,6·10⁻¹³ J)",
            "The mass defect of a {if:sw == 1|uranium-235 (²³⁵U)|{if:sw == 2|uranium-238 (²³⁸U)|plutonium-239 (²³⁹Pu)}} nucleus in the fuel of a nuclear reactor is {dm:2}·10⁻²⁷ kg. What is the binding energy per nucleon of this nucleus, in MeV? (c = 3·10⁸ m/s, 1 MeV = 1.6·10⁻¹³ J)",
            "Der Massendefekt eines {if:sw == 1|Uran-235-Kerns (²³⁵U)|{if:sw == 2|Uran-238-Kerns (²³⁸U)|Plutonium-239-Kerns (²³⁹Pu)}} im Brennstoff eines Kernreaktors beträgt {dm:2}·10⁻²⁷ kg. Wie groß ist die Bindungsenergie pro Nukleon dieses Kerns in MeV? (c = 3·10⁸ m/s, 1 MeV = 1,6·10⁻¹³ J)")),
          steps: X((w) => [
            w("Bağlanma enerjisi: E<sub>b</sub> = Δm·c² = {dm:2}·10⁻²⁷ · 9·10¹⁶ = {EJ:2}·10⁻¹¹ J = {EJ:2}·10⁻¹¹ / 1,6·10⁻¹³ ≈ {Eb:0} MeV.",
              "Binding energy: E<sub>b</sub> = Δm·c² = {dm:2}·10⁻²⁷ · 9·10¹⁶ = {EJ:2}·10⁻¹¹ J = {EJ:2}·10⁻¹¹ / 1.6·10⁻¹³ ≈ {Eb:0} MeV.",
              "Bindungsenergie: E<sub>b</sub> = Δm·c² = {dm:2}·10⁻²⁷ · 9·10¹⁶ = {EJ:2}·10⁻¹¹ J = {EJ:2}·10⁻¹¹ / 1,6·10⁻¹³ ≈ {Eb:0} MeV."),
            w("Nükleon sayısı A = {A}: E<sub>b</sub> / A ≈ {Eb:0} / {A} ≈ {ans:2} MeV.",
              "Number of nucleons A = {A}: E<sub>b</sub> / A ≈ {Eb:0} / {A} ≈ {ans:2} MeV.",
              "Nukleonenzahl A = {A}: E<sub>b</sub> / A ≈ {Eb:0} / {A} ≈ {ans:2} MeV."),
          ]),
        },
      ],
    });
  }
})();
