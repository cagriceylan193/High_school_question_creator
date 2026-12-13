// FİZİK · atom (12. sınıf) — çoktan seçmeli kalıplar (#74, aile39-12).
//   İyonlaşma enerjisi (enerji düzeyleri), standart model (kuark bileşimi → yük), reaktör gücü (fisyon hızı),
//   reaktör yakıt tüketimi (verim → ısıl güç → fisyon → U-235 kütlesi), füzyon kütle açığı → enerji → ikinci adım,
//   lazer/ışık kaynağında geçiş enerjisi → dalga boyu → foton sayısı/güç.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.001`;
  // sağda değer listesi (halo'lu, sola hizalı)
  const yz = (f, n) => FC(f, "%" + f.$(n), f.$(n) + "%", f.$(n) + " %");
  const lejant = (f, s, x, y0, satir, dy = 20, size = 13) => satir.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true, size })));

  // ---- ortak sahne parçaları (yalnız figures.js temel parçalarından) ----
  // gemi: su hizası yw, gövde x..x+w; gövdede reaktör bölmesi (sarı)
  const gemi = (f, x, yw, w, buz) => {
    let g = f.su(x - 20, x + w + 40, yw + 2) + f.poly([[x, yw - 20], [x + w, yw - 20], [x + w - 16, yw + 12], [x + 12, yw + 12]], "obj") +
      f.rect(x + w * 0.18, yw - 44, w * 0.34, 24, "obj", 2) + f.rect(x + w * 0.24, yw - 56, 10, 12, "obj") +
      f.rect(x + w * 0.56, yw - 14, 26, 18, "lamp", 2) + f.text(x + w * 0.56 + 13, yw - 5, "R", { size: 11, cls: "b" });
    if (buz) g += f.poly([[x + w + 6, yw + 4], [x + w + 18, yw - 6], [x + w + 34, yw - 4], [x + w + 40, yw + 6]], "obj") +
      f.poly([[x + w + 44, yw + 5], [x + w + 52, yw - 3], [x + w + 64, yw + 5]], "obj");
    return g;
  };
  // denizaltı: gövde (yuvarlak uçlu), kule, reaktör bölmesi
  const denizalti = (f, x, y, w, h) => f.su(x - 16, x + w + 16, y - 34) + f.rect(x, y, w, h, "obj", h / 2) + f.rect(x + w * 0.3, y - 18, 34, 18, "obj", 3) +
    f.line(x + w * 0.3 + 12, y - 18, x + w * 0.3 + 12, y - 28) + f.rect(x + w * 0.58, y + 6, 30, h - 12, "lamp", 2) + f.text(x + w * 0.58 + 15, y + h / 2, "R", { size: 11, cls: "b" }) +
    f.poly([[x + w - 4, y + h / 2], [x + w + 10, y + 2], [x + w + 10, y + h - 2]], "obj");
  // uzay aracı: solda reaktör + gölge kalkanı, uzun kol, radyatör kanatları, sağda gövde
  const uzayAraci = (f, x, y) => f.rect(x, y - 10, 22, 20, "lamp", 3) + f.text(x + 11, y, "R", { size: 11, cls: "b" }) +
    f.poly([[x + 24, y - 12], [x + 34, y - 18], [x + 34, y + 18], [x + 24, y + 12]], "obj") + f.line(x + 34, y, x + 170, y) +
    f.poly([[x + 60, y - 4], [x + 130, y - 4], [x + 122, y - 34], [x + 68, y - 34]], "obj") + f.poly([[x + 60, y + 4], [x + 130, y + 4], [x + 122, y + 34], [x + 68, y + 34]], "obj") +
    f.rect(x + 170, y - 14, 34, 28, "obj", 2) + f.line(x + 204, y - 6, x + 214, y - 16) + f.circle(x + 216, y - 18, 4, "obj");
  // santral: soğutma kulesi + reaktör binası (kubbeli) + jeneratör + iletim hattı
  const santral = (f, x, yb) => f.path(`M ${x} ${yb} L ${x + 10} ${yb - 46} Q ${x + 4} ${yb - 70} ${x + 12} ${yb - 92} L ${x + 50} ${yb - 92} Q ${x + 58} ${yb - 70} ${x + 52} ${yb - 46} L ${x + 62} ${yb} Z`, "obj") +
    f.bulut(x + 14, yb - 98) + f.rect(x + 78, yb - 52, 50, 52, "obj") + f.path(`M ${x + 78} ${yb - 52} Q ${x + 103} ${yb - 86} ${x + 128} ${yb - 52}`, "obj") +
    f.rect(x + 92, yb - 30, 22, 22, "lamp", 2) + f.text(x + 103, yb - 19, "R", { size: 11, cls: "b" }) + f.rect(x + 140, yb - 30, 44, 30, "obj", 2) + f.circle(x + 162, yb - 15, 9, "obj") +
    f.text(x + 162, yb - 15, "G", { size: 11, cls: "b" }) + f.line(x + 128, yb - 15, x + 140, yb - 15) + f.ground(x - 6, x + 196, yb);
  // kuark dairesi
  const kuark = (f, x, y, ad, bos) => f.circle(x, y, 14, bos ? "ghost" : "obj") + f.text(x, y, ad, { cls: "b", size: 14 });
  // n kuarklı hadron: dış çember + kuarklar (üçgen ya da yan yana)
  const hadron = (f, cx, cy, ads, R = 36) => {
    const k = ads.length, P = k === 3 ? [[cx, cy - 14], [cx - 15, cy + 11], [cx + 15, cy + 11]] : [[cx - 15, cy], [cx + 15, cy]];
    return f.circle(cx, cy, R, "ghost") + ads.map((a, i) => kuark(f, P[i][0], P[i][1], a === "?" ? "?" : a, a === "?")).join("");
  };
  const UB = "ū", DB = "d̄", SB = "s̄";

  // ---------- fiz12-atom-iyonlasma-kolay: enerji düzeyinden elektronu koparmak için gereken enerji ----------
  { // aile atom-iyonlasma
    const HG = [-10.4, -5.5, -3.7, -2.7, -1.6, 0];
    const figs = {
      1: (v, f) => { // plazmada hidrojen benzeri iyon, elektron n. yörüngede, dışarı koparılıyor
        const s = f.svg(320, 196), cx = 104, cy = 100, r0 = 18, dr = 18, R = r0 + (v.n - 1) * dr, a = (38 * Math.PI) / 180;
        const ex = cx + R * Math.cos(a), ey = cy - R * Math.sin(a), ux = Math.cos(a), uy = -Math.sin(a);
        s.add(f.atomModeli(cx, cy, { n: v.n, r0, dr, cekirdek: "+" + v.Z, elektron: [[v.n, 38]] }),
          f.arrow(ex + 7 * ux, ey + 7 * uy, ex + 40 * ux, ey + 40 * uy, "acc", 7), f.text(ex + 46 * ux + 4, ey + 46 * uy - 6, FC(f, "serbest", "free", "frei"), { halo: true, size: 12, a: "start" }));
        lejant(f, s, 214, 60, [v.Z === 2 ? "He⁺" : "Li²⁺", "Z = " + v.Z, "n = " + v.n], 24);
        return s;
      },
      2: (v, f) => { // cıva atomunun düzey diyagramı, elektron n. düzeyde
        const s = f.svg(320, 210), x = 92, y = 34, w = 130, h = 160;
        const D = HG.map((E, i) => [E, i === 5 ? FC(f, "serbest", "free", "frei") : "n = " + (i + 1)]);
        s.add(f.text(160, 13, FC(f, "Cıva atomu", "Mercury atom", "Quecksilberatom"), { cls: "b" }),
          f.enerjiDuzeyleri({ x, y, w, h, duzeyler: D, gecisler: [[v.n - 1, 5, ""]] }));
        const Y = (E) => y + h - ((E + 10.4) / 10.4) * h;
        s.add(f.text(x + w / 2 + 6, Y(-0.8), "?", { a: "start", halo: true, cls: "b" }));
        s.add(f.dot(x + 22, Y(HG[v.n - 1]), 4.5), f.text(x + 22, Y(HG[v.n - 1]) - 9, "e⁻", { size: 11, halo: true }));
        return s;
      },
      3: (v, f) => { // ters soru: düzey bilinmiyor, elektron koparılıyor
        const s = f.svg(320, 196), cx = 96, cy = 104;
        s.add(f.atomModeli(cx, cy, { n: 5, r0: 12, dr: 14, cekirdek: "+" }), f.text(cx - 60, cy - 78, "n = ?", { cls: "b", halo: true }),
          f.arrow(cx + 76, cy - 30, cx + 150, cy - 70, "acc", 8), f.circle(cx + 158, cy - 74, 6, "acc-head"), f.text(cx + 172, cy - 74, "e⁻", { a: "start", halo: true }),
          f.text(cx + 112, cy + 2, "E_{iyon} = " + f.$("E", 2) + " eV", { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // iki ayrı hidrojen atomu K ve L
        const s = f.svg(310, 196), r0 = 11, dr = 13;
        [[80, v.a, "K"], [232, v.b, "L"]].forEach(([cx, n, ad]) => {
          s.add(f.atomModeli(cx, 88, { n: 4, r0, dr, cekirdek: "+", elektron: [[n, 50]] }), f.text(cx, 158, ad, { cls: "b" }), f.text(cx, 178, "n = " + n, { halo: true }));
        });
        return s;
      },
      5: (v, f) => { // düzey tablosu + elektron tabancası (hızlandırılan elektronlar buharı iyonlaştırıyor)
        const s = f.svg(350, 178), E = v.s === 1 ? [5.14, 3.03, 1.95, 1.52] : [5.39, 3.54, 2.02, 1.56];
        const ad = [FC(f, "temel", "ground", "Grund"), FC(f, "1. uyarılmış", "1st excited", "1. angeregt"), FC(f, "2. uyarılmış", "2nd excited", "2. angeregt"), FC(f, "3. uyarılmış", "3rd excited", "3. angeregt")];
        s.add(f.text(96, 14, v.s === 1 ? FC(f, "Sodyum (Na)", "Sodium (Na)", "Natrium (Na)") : FC(f, "Lityum (Li)", "Lithium (Li)", "Lithium (Li)"), { cls: "b" }),
          f.table(6, 28, [112, 76], 26, [[FC(f, "Düzey", "Level", "Niveau"), "E (eV)"], ...E.map((e, i) => [ad[i], f.n(-e)])]));
        const tx = 214, ty = 52;
        s.add(f.rect(tx, ty, 126, 56, "ghost", 22), f.line(tx + 14, ty + 12, tx + 14, ty + 44, "ln thick"), f.line(tx + 64, ty + 10, tx + 64, ty + 46, "dash"));
        for (let i = 0; i < 2; i++) s.add(f.circle(tx + 28 + i * 14, ty + 22 + i * 12, 3, "acc-head"));
        s.add(f.arrow(tx + 34, ty + 28, tx + 56, ty + 28, "acc", 6));
        [[tx + 80, ty + 18], [tx + 98, ty + 36], [tx + 112, ty + 20], [tx + 88, ty + 42]].forEach(([px, py]) => s.add(f.circle(px, py, 4, "obj")));
        const yb = ty + 92;
        s.add(f.polyline([[tx + 14, ty + 44], [tx + 14, yb], [tx + 26, yb]]), f.battery(tx + 26, yb, tx + 52, yb), f.polyline([[tx + 52, yb], [tx + 64, yb], [tx + 64, ty + 46]]),
          f.text(tx + 39, yb + 16, "V", { cls: "b", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-iyonlasma-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-iyonlasma", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "eV", decimals: 2,
      scenarios: [
        { // k1: füzyon plazmasında He⁺ / Li²⁺ iyonu, n. düzeydeki elektron koparılıyor (Z² etkisi)
          vars: { Z: { values: [2, 3] }, n: { values: [2, 3, 4] }, ans: "13.6 * Z * Z / (n * n)",
            d1: "13.6 * Z / (n * n)", d2: "13.6 * Z * Z / n", d3: "13.6 * Z * Z * (1 - 1 / (n * n))", d4: "13.6 / (n * n)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2)],
          answer: "ans", unit: "eV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir füzyon deneyinin sıcak plazmasında tek elektronu kalmış {if:Z == 2|helyum iyonları (He⁺, Z = 2)|lityum iyonları (Li²⁺, Z = 3)} bulunuyor. İyonlardan birinin elektronu n = {n} düzeyindedir. Hidrojen benzeri iyonlarda düzey enerjisi E<sub>n</sub> = −13,6·Z²/n² eV olduğuna göre, bu elektronu iyondan tamamen koparmak için en az kaç eV enerji gerekir?",
            "The hot plasma of a fusion experiment contains {if:Z == 2|helium ions (He⁺, Z = 2)|lithium ions (Li²⁺, Z = 3)} that have only one electron left. In one of these ions the electron is in level n = {n}. For hydrogen-like ions the level energy is E<sub>n</sub> = −13.6·Z²/n² eV. What is the minimum energy, in eV, needed to remove this electron from the ion completely?",
            "Im heißen Plasma eines Fusionsexperiments befinden sich {if:Z == 2|Heliumionen (He⁺, Z = 2)|Lithiumionen (Li²⁺, Z = 3)}, die nur noch ein Elektron besitzen. In einem dieser Ionen befindet sich das Elektron im Niveau n = {n}. Für wasserstoffähnliche Ionen gilt E<sub>n</sub> = −13,6·Z²/n² eV. Wie viel Energie in eV ist mindestens nötig, um dieses Elektron vollständig vom Ion zu trennen?")),
          steps: X((w) => [
            w("Elektronun bulunduğu düzeyin enerjisi: E<sub>{n}</sub> = −13,6 · {Z}² / {n}² = −{ans:2} eV.",
              "Energy of the electron's level: E<sub>{n}</sub> = −13.6 · {Z}² / {n}² = −{ans:2} eV.",
              "Energie des Niveaus des Elektrons: E<sub>{n}</sub> = −13,6 · {Z}² / {n}² = −{ans:2} eV."),
            w("Serbest kalan elektronun enerjisi en az 0 olmalıdır: E<sub>iyon</sub> = 0 − E<sub>{n}</sub> = {ans:2} eV.",
              "The freed electron must reach at least 0: E<sub>ion</sub> = 0 − E<sub>{n}</sub> = {ans:2} eV.",
              "Das freie Elektron muss mindestens die Energie 0 erreichen: E<sub>Ion</sub> = 0 − E<sub>{n}</sub> = {ans:2} eV."),
          ]),
        },
        { // k2: cıva atomunun düzey diyagramı, uyarılmış elektron koparılıyor
          vars: { n: { values: [2, 3, 4] }, ans: "pick(n, 10.4, 5.5, 3.7, 2.7)", En1: "pick(n, 5.5, 3.7, 2.7, 1.6)",
            d1: "10.4", d2: "10.4 - ans", d3: "ans - En1", d4: "En1" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1)],
          answer: "ans", unit: "eV", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir floresan lambadaki cıva atomlarının bazı enerji düzeyleri şekilde verilmiştir. Elektronu n = {n} düzeyine uyarılmış bir cıva atomunu bu durumdan iyonlaştırmak için en az kaç eV enerji gerekir?",
            "The figure shows some energy levels of the mercury atoms in a fluorescent lamp. What is the minimum energy, in eV, needed to ionise a mercury atom whose electron has been excited to level n = {n}, starting from this state?",
            "Die Abbildung zeigt einige Energieniveaus der Quecksilberatome in einer Leuchtstofflampe. Wie viel Energie in eV ist mindestens nötig, um ein Quecksilberatom, dessen Elektron auf das Niveau n = {n} angeregt ist, aus diesem Zustand zu ionisieren?")),
          steps: X((w) => [
            w("Şekilden n = {n} düzeyinin enerjisi: E<sub>{n}</sub> = −{ans:1} eV. İyonlaşma sınırı serbest elektron düzeyidir (0 eV).",
              "From the figure the energy of level n = {n} is E<sub>{n}</sub> = −{ans:1} eV. The ionisation limit is the free-electron level (0 eV).",
              "Aus der Abbildung: E<sub>{n}</sub> = −{ans:1} eV. Die Ionisationsgrenze ist das Niveau des freien Elektrons (0 eV)."),
            w("Gereken en küçük enerji: 0 − (−{ans:1}) = {ans:1} eV (temel hâlden iyonlaşma 10,4 eV, uyarılmış atom için daha azdır).",
              "Minimum energy needed: 0 − (−{ans:1}) = {ans:1} eV (ionisation from the ground state needs 10.4 eV; the excited atom needs less).",
              "Mindestens nötige Energie: 0 − (−{ans:1}) = {ans:1} eV (aus dem Grundzustand wären 10,4 eV nötig, für das angeregte Atom weniger)."),
          ]),
        },
        { // k3: ters soru — iyonlaşma enerjisi ölçülmüş hidrojen atomunda elektronun düzeyi
          vars: { n: { values: [2, 3, 4, 5] }, E: "13.6 / (n * n)", d1: "n * n", d2: "n + 1", d3: "n - 1", d4: "n + 2" },
          answer: "n", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Yıldızlararası bir hidrojen bulutunda uyarılmış bir hidrojen atomunun elektronunu atomdan koparmak için en az {E:2} eV enerji gerektiği bulunuyor. Hidrojen atomunda düzey enerjisi E<sub>n</sub> = −13,6/n² eV olduğuna göre, elektron hangi düzeydedir (n kaçtır)?",
            "In an interstellar hydrogen cloud it is found that at least {E:2} eV is needed to remove the electron from an excited hydrogen atom. Given that the level energy of hydrogen is E<sub>n</sub> = −13.6/n² eV, in which level is the electron (what is n)?",
            "In einer interstellaren Wasserstoffwolke stellt man fest, dass mindestens {E:2} eV nötig sind, um das Elektron eines angeregten Wasserstoffatoms abzutrennen. Für Wasserstoff gilt E<sub>n</sub> = −13,6/n² eV. In welchem Niveau befindet sich das Elektron (wie groß ist n)?")),
          steps: X((w) => [
            w("İyonlaşma enerjisi düzey enerjisinin büyüklüğüdür: 13,6/n² = {E:2} eV.",
              "The ionisation energy equals the magnitude of the level energy: 13.6/n² = {E:2} eV.",
              "Die Ionisierungsenergie ist der Betrag der Niveauenergie: 13,6/n² = {E:2} eV."),
            w("n² = 13,6 / {E:2} ≈ {=n*n} olduğundan n = {n}.",
              "n² = 13.6 / {E:2} ≈ {=n*n}, so n = {n}.",
              "n² = 13,6 / {E:2} ≈ {=n*n}, also n = {n}."),
          ]),
        },
        { // k4: iki ayrı atomda iyonlaşma enerjilerinin oranı
          vars: { p: { min: 1, max: 5 }, a: "pick(p, 1, 1, 2, 2, 3)", b: "pick(p, 2, 3, 3, 4, 4)", ans: "(b / a) ^ 2",
            d1: "b / a", d2: "(a / b) ^ 2", d3: "(b / a) ^ 3", d4: "b * b - a * a" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2)],
          answer: "ans", unit: "", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir laboratuvarda iki hidrojen atomu inceleniyor: K atomunun elektronu n = {a}, L atomunun elektronu n = {b} düzeyindedir. K'nin elektronunu koparmak için gereken en küçük enerji, L'ninkini koparmak için gerekenin kaç katıdır? (E<sub>n</sub> = −13,6/n² eV)",
            "Two hydrogen atoms are studied in a laboratory: the electron of atom K is in level n = {a} and that of atom L is in level n = {b}. The minimum energy needed to remove K's electron is how many times the minimum energy needed to remove L's electron? (E<sub>n</sub> = −13.6/n² eV)",
            "In einem Labor werden zwei Wasserstoffatome untersucht: Das Elektron von Atom K befindet sich im Niveau n = {a}, das von Atom L im Niveau n = {b}. Das Wievielfache der Mindestenergie zur Abtrennung des Elektrons von L ist die Mindestenergie für K? (E<sub>n</sub> = −13,6/n² eV)")),
          steps: X((w) => [
            w("İyonlaşma enerjileri: E<sub>K</sub> = 13,6/{a}² = {=13.6/(a*a):2} eV, E<sub>L</sub> = 13,6/{b}² = {=13.6/(b*b):2} eV.",
              "Ionisation energies: E<sub>K</sub> = 13.6/{a}² = {=13.6/(a*a):2} eV, E<sub>L</sub> = 13.6/{b}² = {=13.6/(b*b):2} eV.",
              "Ionisierungsenergien: E<sub>K</sub> = 13,6/{a}² = {=13.6/(a*a):2} eV, E<sub>L</sub> = 13,6/{b}² = {=13.6/(b*b):2} eV."),
            w("Oran: E<sub>K</sub>/E<sub>L</sub> = ({b}/{a})² = {ans:2}.",
              "Ratio: E<sub>K</sub>/E<sub>L</sub> = ({b}/{a})² = {ans:2}.",
              "Verhältnis: E<sub>K</sub>/E<sub>L</sub> = ({b}/{a})² = {ans:2}."),
          ]),
        },
        { // k5: sodyum/lityum buharı, düzey tablosu; elektron tabancasıyla çarpışmalı iyonlaştırma → en küçük hızlandırma gerilimi
          vars: { s: { values: [1, 2] }, k: { values: [1, 2] }, E0: "pick(s, 5.14, 5.39)",
            ans: "if(k == 1, pick(s, 3.03, 3.54), pick(s, 1.95, 2.02))", Ek1: "if(k == 1, pick(s, 1.95, 2.02), pick(s, 1.52, 1.56))",
            d1: "E0", d2: "E0 - ans", d3: "ans - Ek1", d4: "Ek1" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2)],
          answer: "ans", unit: "V", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir gaz boşalma tüpündeki {if:s == 1|sodyum|lityum} atomlarının en dıştaki elektronunun enerji düzeyleri tabloda verilmiştir. {k}. uyarılmış düzeydeki atomlar, durgun hâlden V potansiyel farkıyla hızlandırılan elektronlarla çarpıştırılarak iyonlaştırılmak isteniyor. V en az kaç volt olmalıdır?",
            "The table gives the energy levels of the outermost electron of the {if:s == 1|sodium|lithium} atoms in a gas discharge tube. Atoms in the excited level no. {k} are to be ionised by collisions with electrons accelerated from rest through a potential difference V. What is the minimum value of V, in volts?",
            "Die Tabelle gibt die Energieniveaus des äußersten Elektrons der {if:s == 1|Natriumatome|Lithiumatome} in einer Gasentladungsröhre an. Atome im {k}. angeregten Niveau sollen durch Stöße mit Elektronen ionisiert werden, die aus der Ruhe durch die Spannung V beschleunigt werden. Wie viel Volt muss V mindestens betragen?")),
          steps: X((w) => [
            w("Tablodan {k}. uyarılmış düzeyin enerjisi −{ans:2} eV; bu atomu iyonlaştırmak için en az {ans:2} eV gerekir.",
              "From the table the excited level no. {k} has energy −{ans:2} eV, so at least {ans:2} eV is needed to ionise the atom.",
              "Laut Tabelle hat das {k}. angeregte Niveau die Energie −{ans:2} eV; zur Ionisierung sind mindestens {ans:2} eV nötig."),
            w("Hızlandırılan elektronun kinetik enerjisi e·V'dir: e·V ≥ {ans:2} eV ⇒ V ≥ {ans:2} V.",
              "An electron accelerated through V gains kinetic energy e·V: e·V ≥ {ans:2} eV ⇒ V ≥ {ans:2} V.",
              "Ein durch V beschleunigtes Elektron erhält die kinetische Energie e·V: e·V ≥ {ans:2} eV ⇒ V ≥ {ans:2} V."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-standart-model-kolay: kuark bileşiminden yük (u, c: +2/3; d, s: −1/3; karşıt kuarklar ters) ----------
  { // aile atom-standart-model
    const YUK = (f) => [["u, c", "+2/3 e"], ["d, s", "−1/3 e"], [UB + ", " + DB + ", " + SB, FC(f, "ters işaret", "opposite sign", "umgekehrt")]];
    const yukTablo = (f, s, x, y) => s.add(f.table(x, y, [66, 104], 24, [[FC(f, "kuark", "quark", "Quark"), FC(f, "yük", "charge", "Ladung")], ...YUK(f)]));
    // k1 bileşimleri: p, Δ⁺⁺, π⁺, K⁺, Σc⁺⁺, Λc⁺, karşıt Ω (Ω̄⁺)
    const K1 = [["u", "u", "d"], ["u", "u", "u"], ["u", DB], ["u", SB], ["u", "u", "c"], ["u", "d", "c"], [SB, SB, SB]];
    // k2: bilinen kuarklar + "?" (Σ⁺, Δ⁺⁺, Ω̄⁺, Ξ̄⁺, π⁺, K⁺)
    const K2 = [["u", "s", "?"], ["u", "u", "?"], [SB, SB, "?"], [DB, SB, "?"], [DB, "?"], ["u", "?"]];
    const K2AD = ["Σ⁺", "Δ⁺⁺", "Ω̄⁺", "Ξ̄⁺", "π⁺", "K⁺"];
    // k4: üç hadronun bileşimleri
    const K4 = [[["u", "u", "d"], ["u", "d", "d"], ["u", DB]], [["u", "u", "u"], ["u", DB], ["u", "d", "s"]], [["u", "u", "d"], ["u", SB], ["u", "u", "s"]],
      [["u", "u", "u"], ["u", SB], ["u", "u", "d"]], [["u", "d", "d"], ["u", "d", "s"], ["u", DB]]];
    const figs = {
      1: (v, f) => {
        const s = f.svg(330, 150);
        s.add(hadron(f, 70, 78, K1[v.h - 1], 40), f.text(70, 136, FC(f, "hadron", "hadron", "Hadron"), { cls: "mut" }));
        yukTablo(f, s, 150, 30);
        return s;
      },
      2: (v, f) => {
        const s = f.svg(330, 150);
        s.add(hadron(f, 74, 78, K2[v.o - 1], 40), f.text(74, 20, K2AD[v.o - 1] + "  (q = +" + f.$("Q") + " e)", { cls: "b", halo: true }));
        yukTablo(f, s, 150, 30);
        return s;
      },
      3: (v, f) => { // çekirdek: protonlar (sarı) ve nötronlar
        const s = f.svg(320, 160), A = v.Z + v.N, cx = 86, cy = 82;
        const P = [[0, 0], [17, 0], [-17, 0], [8.5, -15], [-8.5, -15], [8.5, 15], [-8.5, 15], [25.5, -15], [-25.5, 15]];
        const tur = []; for (let i = 0, zp = 0, nn = 0; i < A; i++) { const isP = zp < v.Z && (nn >= v.N || i % 2 === 0); tur.push(isP); if (isP) zp++; else nn++; }
        tur.forEach((isP, i) => s.add(f.circle(cx + P[i][0], cy + P[i][1], 9, isP ? "lamp" : "obj"), f.text(cx + P[i][0], cy + P[i][1], isP ? "p" : "n", { size: 10 })));
        lejant(f, s, 170, 36, ["Z = " + v.Z, "N = " + v.N, "p: uud", "n: udd"], 24);
        return s;
      },
      4: (v, f) => { // kozmik ışın sağanağı: üç hadron izi
        const s = f.svg(340, 200), cx = 60, cy = 100, H = K4[v.ev - 1], T = [[170, 40], [250, 104], [170, 166]];
        s.add(f.arrow(4, 100, cx - 6, cy, "acc", 7), f.dot(cx, cy, 3.5));
        T.forEach(([x, y], i) => s.add(f.line(cx, cy, x - 32 * Math.sign(x - cx), y + (cy - y) * 0.18, "dash"), hadron(f, x, y, H[i], 32)));
        return s;
      },
      5: (v, f) => { // nükleon içinde iki kuark arası uzaklık ve itme/çekme kuvvetleri
        const s = f.svg(330, 176), cx = 92, cy = 92, ads = v.c === 1 ? ["u", "u", "d"] : v.c === 2 ? ["d", "d", "u"] : ["u", "d", "u"];
        const A = [cx - 34, cy + 16], B = [cx + 34, cy + 16], C = [cx, cy - 30];
        s.add(f.circle(cx, cy, 64, "ghost"), kuark(f, A[0], A[1], ads[0]), kuark(f, B[0], B[1], ads[1]), kuark(f, C[0], C[1], ads[2]),
          f.dimH(A[0], B[0], cy + 46, "r"));
        const ic = v.c === 3; // u–d: çekme
        s.add(f.arrow(A[0] - (ic ? -16 : 16), A[1], A[0] - (ic ? -36 : 36), A[1], "acc", 7), f.arrow(B[0] + (ic ? -16 : 16), B[1], B[0] + (ic ? -36 : 36), B[1], "acc", 7));
        lejant(f, s, 178, 50, [v.c === 2 ? FC(f, "nötron", "neutron", "Neutron") : FC(f, "proton", "proton", "Proton"), "r = " + f.$("r") + "·10⁻¹⁵ m", "u: +2/3 e", "d: −1/3 e"], 24);
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-standart-model-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-standart-model", outcome: "FİZ.12.4.6",
      celdiriciIsaret: true,
      unit: "e", decimals: 2,
      scenarios: [
        { // k1: kuark bileşimi verilen hadronun yükü
          vars: { h: { min: 1, max: 7 }, nu: "pick(h, 2, 3, 1, 1, 2, 1, 0)", nd: "pick(h, 1, 0, 0, 0, 0, 1, 0)", nc: "pick(h, 0, 0, 0, 0, 1, 1, 0)",
            ndb: "pick(h, 0, 0, 1, 0, 0, 0, 0)", nsb: "pick(h, 0, 0, 0, 1, 0, 0, 3)", ans: "(2 * (nu + nc) - nd + ndb + nsb) / 3",
            d1: "(2 * (nu + nc) - nd - ndb - nsb) / 3", d2: "(2 * (nu + nc) + nd + ndb + nsb) / 3", d3: "((nu + nc) - 2 * nd + 2 * ndb + 2 * nsb) / 3" },
          answer: "ans", unit: "e", decimals: 2,
          distractors: ["d1", "d2", "d3", "ans + 1/3", "ans - 1/3", "ans + 2/3", "ans + 1"],
          figure: figs[1],
          text: X((w) => w("Bir parçacık hızlandırıcısında kuark bileşimi şekilde gösterilen bir hadron gözleniyor. Kuarkların yükleri tabloda verildiğine göre, bu hadronun elektrik yükü kaç e'dir?",
            "A hadron whose quark content is shown in the figure is observed in a particle accelerator. Using the quark charges in the table, what is the electric charge of this hadron, in units of e?",
            "In einem Teilchenbeschleuniger wird ein Hadron mit dem abgebildeten Quarkinhalt beobachtet. Wie groß ist seine elektrische Ladung in Einheiten von e, wenn die Quarkladungen der Tabelle gelten?")),
          steps: X((w) => [
            w("Her kuarkın yükü tablodan okunur; karşıt kuarkın yükü, kuarkınkinin ters işaretlisidir (ör. d̄: +1/3 e, s̄: +1/3 e).",
              "Read each quark's charge from the table; an antiquark has the opposite charge of its quark (e.g. d̄: +1/3 e, s̄: +1/3 e).",
              "Die Ladung jedes Quarks steht in der Tabelle; ein Antiquark hat die entgegengesetzte Ladung (z. B. d̄: +1/3 e, s̄: +1/3 e)."),
            w("Yükler toplanır: q = ({=2*(nu+nc)} − {nd} + {=ndb+nsb})/3 e = {ans:2} e.",
              "Add the charges: q = ({=2*(nu+nc)} − {nd} + {=ndb+nsb})/3 e = {ans:2} e.",
              "Ladungen addieren: q = ({=2*(nu+nc)} − {nd} + {=ndb+nsb})/3 e = {ans:2} e."),
          ]),
        },
        { // k2: yükü bilinen hadronun eksik kuarkının yükü
          vars: { o: { min: 1, max: 6 }, Q: "pick(o, 1, 2, 1, 1, 1, 1)", K: "pick(o, 1/3, 4/3, 2/3, 2/3, 1/3, 2/3)", ans: "Q - K",
            d1: "Q + K", d2: "1 - ans", d3: "K", d4: "Q" },
          answer: "ans", unit: "e", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4", "ans + 1", "ans + 2/3"],
          figure: figs[2],
          text: X((w) => w("Şekildeki {if:o <= 4|baryonun (üç kuarklı hadron)|mezonun (bir kuark ve bir karşıt kuarktan oluşan hadron)} yükü +{Q} e'dir. Kuarklarından {if:o <= 4|ikisi|biri} şekilde verildiğine göre, soru işaretiyle gösterilen kuarkın yükü kaç e'dir?",
            "The {if:o <= 4|baryon (a three-quark hadron)|meson (a hadron made of a quark and an antiquark)} in the figure has charge +{Q} e. {if:o <= 4|Two of its quarks are|One of its quarks is} shown in the figure. What is the charge, in units of e, of the quark marked with a question mark?",
            "Das {if:o <= 4|Baryon (Hadron aus drei Quarks)|Meson (Hadron aus einem Quark und einem Antiquark)} in der Abbildung hat die Ladung +{Q} e. {if:o <= 4|Zwei seiner Quarks sind|Eines seiner Quarks ist} angegeben. Welche Ladung in Einheiten von e hat das mit dem Fragezeichen markierte Quark?")),
          steps: X((w) => [
            w("Bilinen kuarkların yükleri toplamı (karşıt kuarklar ters işaretli): {K:2} e.",
              "Sum of the known quark charges (antiquarks with opposite sign): {K:2} e.",
              "Summe der bekannten Quarkladungen (Antiquarks mit umgekehrtem Vorzeichen): {K:2} e."),
            w("Yük korunur: q<sub>?</sub> = {Q} − {K:2} = {ans:2} e.",
              "The charges must add up: q<sub>?</sub> = {Q} − {K:2} = {ans:2} e.",
              "Die Ladungen müssen sich addieren: q<sub>?</sub> = {Q} − {K:2} = {ans:2} e."),
          ]),
        },
        { // k3: çekirdekteki tüm u kuarklarının toplam yükü
          vars: { p: { min: 1, max: 6 }, Z: "pick(p, 1, 2, 2, 3, 3, 4)", N: "pick(p, 1, 1, 2, 3, 4, 5)", ans: "2 * (2 * Z + N) / 3",
            d1: "4 * Z / 3", d2: "2 * (Z + 2 * N) / 3", d3: "2 * Z + N", d4: "Z", d5: "2 * (Z + N) / 3" },
          answer: "ans", unit: "e", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4", "d5", "ans + 2/3", "ans + 1"],
          figure: figs[3],
          text: X((w) => w("Şekilde {Z} proton ve {N} nötrondan oluşan bir atom çekirdeği gösterilmiştir. Protonun kuark bileşimi uud, nötronunki udd'dir. u kuarkının yükü +2/3 e olduğuna göre, bu çekirdekteki bütün u kuarklarının toplam yükü kaç e'dir?",
            "The figure shows a nucleus made of {Z} protons and {N} neutrons. A proton consists of the quarks uud, a neutron of udd. Given that a u quark has charge +2/3 e, what is the total charge, in units of e, of all the u quarks in this nucleus?",
            "Die Abbildung zeigt einen Atomkern aus {Z} Protonen und {N} Neutronen. Ein Proton besteht aus den Quarks uud, ein Neutron aus udd. Ein u-Quark hat die Ladung +2/3 e. Wie groß ist die Gesamtladung aller u-Quarks dieses Kerns in Einheiten von e?")),
          steps: X((w) => [
            w("u kuarkı sayısı: her protonda 2, her nötronda 1 → 2·{Z} + {N} = {=2*Z+N}.",
              "Number of u quarks: 2 in each proton, 1 in each neutron → 2·{Z} + {N} = {=2*Z+N}.",
              "Anzahl der u-Quarks: 2 je Proton, 1 je Neutron → 2·{Z} + {N} = {=2*Z+N}."),
            w("Toplam yük: {=2*Z+N} · (+2/3 e) = {ans:2} e.",
              "Total charge: {=2*Z+N} · (+2/3 e) = {ans:2} e.",
              "Gesamtladung: {=2*Z+N} · (+2/3 e) = {ans:2} e."),
          ]),
        },
        { // k4: kozmik ışın sağanağında algılanan üç hadronun toplam yükü
          vars: { ev: { min: 1, max: 5 }, nu: "pick(ev, 4, 5, 5, 6, 3)", nd: "pick(ev, 3, 1, 1, 1, 3)", ns: "pick(ev, 0, 1, 1, 0, 1)",
            ndb: "pick(ev, 1, 1, 0, 0, 1)", nsb: "pick(ev, 0, 0, 1, 1, 0)", ans: "(2 * nu - nd - ns + ndb + nsb) / 3",
            d1: "(2 * nu - nd - ns - ndb - nsb) / 3", d2: "(2 * nu + nd + ns + ndb + nsb) / 3", d3: "3" },
          answer: "ans", unit: "e", decimals: 2,
          distractors: ["d1", "d2", "d3", "ans + 1/3", "ans - 1/3", "ans + 1"],
          figure: figs[4],
          text: X((w) => w("Kozmik ışınların atmosferde oluşturduğu parçacık sağanağında bir dedektör, kuark bileşimleri şekilde verilen üç hadron algılıyor. u kuarkının yükü +2/3 e, d ve s kuarklarınınki −1/3 e'dir; karşıt kuarkların yükü ters işaretlidir. Bu üç hadronun toplam yükü kaç e'dir?",
            "In a cosmic-ray air shower a detector registers three hadrons whose quark contents are shown in the figure. A u quark has charge +2/3 e, d and s quarks have −1/3 e, and antiquarks have the opposite charge. What is the total charge of these three hadrons, in units of e?",
            "In einem Luftschauer der kosmischen Strahlung registriert ein Detektor drei Hadronen mit dem abgebildeten Quarkinhalt. Ein u-Quark hat die Ladung +2/3 e, d- und s-Quarks −1/3 e; Antiquarks haben die entgegengesetzte Ladung. Wie groß ist die Gesamtladung der drei Hadronen in Einheiten von e?")),
          steps: X((w) => [
            w("Üç hadronda toplam {nu} u, {=nd+ns} d/s kuarkı ve {=ndb+nsb} karşıt kuark (d̄ ya da s̄, her biri +1/3 e) vardır.",
              "Altogether the three hadrons contain {nu} u quarks, {=nd+ns} d/s quarks and {=ndb+nsb} antiquark(s) (d̄ or s̄, +1/3 e each).",
              "Insgesamt enthalten die drei Hadronen {nu} u-Quarks, {=nd+ns} d/s-Quarks und {=ndb+nsb} Antiquark(s) (d̄ oder s̄, je +1/3 e)."),
            w("Toplam yük: ({=2*nu} − {=nd+ns} + {=ndb+nsb})/3 e = {ans:2} e (her hadronun yükü ayrı ayrı bulunup toplanarak da aynı sonuç çıkar).",
              "Total charge: ({=2*nu} − {=nd+ns} + {=ndb+nsb})/3 e = {ans:2} e (adding the charges of the hadrons one by one gives the same result).",
              "Gesamtladung: ({=2*nu} − {=nd+ns} + {=ndb+nsb})/3 e = {ans:2} e (die Summe der einzelnen Hadronladungen ergibt dasselbe)."),
          ]),
        },
        { // k5: protonun/nötronun içindeki iki kuark arasındaki elektriksel kuvvet (kuark yükleri + Coulomb)
          vars: { c: { values: [1, 2, 3] }, r: { values: [0.8, 0.9, 1.2] }, qq: "pick(c, 4/9, 1/9, 2/9)", ans: "230.4 * qq / (r * r)",
            d1: "230.4 / (r * r)", d2: "230.4 * sqrt(qq) / (r * r)", d3: "230.4 * qq / r", d4: "23.04 * qq / (r * r)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir {if:c == 2|nötronun (udd)|protonun (uud)} içindeki {if:c == 1|iki u kuarkı|{if:c == 2|iki d kuarkı|bir u ve bir d kuarkı}} arasındaki uzaklık {r}·10⁻¹⁵ m kabul ediliyor. u kuarkının yükü +2/3 e, d kuarkınınki −1/3 e olduğuna göre, bu iki kuark arasındaki elektriksel kuvvetin büyüklüğü kaç N'dir? (k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C)",
            "Inside a {if:c == 2|neutron (udd)|proton (uud)} the distance between {if:c == 1|the two u quarks|{if:c == 2|the two d quarks|a u quark and a d quark}} is taken to be {r}·10⁻¹⁵ m. A u quark has charge +2/3 e and a d quark −1/3 e. What is the magnitude of the electric force between these two quarks, in N? (k = 9·10⁹ N·m²/C², e = 1.6·10⁻¹⁹ C)",
            "In einem {if:c == 2|Neutron (udd)|Proton (uud)} wird der Abstand zwischen {if:c == 1|den beiden u-Quarks|{if:c == 2|den beiden d-Quarks|einem u- und einem d-Quark}} zu {r}·10⁻¹⁵ m angenommen. Ein u-Quark hat die Ladung +2/3 e, ein d-Quark −1/3 e. Wie groß ist der Betrag der elektrischen Kraft zwischen diesen beiden Quarks in N? (k = 9·10⁹ N·m²/C², e = 1,6·10⁻¹⁹ C)")),
          steps: X((w) => [
            w("Kuark yükleri: {if:c == 1|q<sub>1</sub> = q<sub>2</sub> = 2/3 e|{if:c == 2|q<sub>1</sub> = q<sub>2</sub> = −1/3 e|q<sub>1</sub> = 2/3 e, q<sub>2</sub> = −1/3 e}}; çarpımlarının büyüklüğü {=qq*9:0}/9 · e² = {=qq*2.56:4}·10⁻³⁸ C².",
              "Quark charges: {if:c == 1|q<sub>1</sub> = q<sub>2</sub> = 2/3 e|{if:c == 2|q<sub>1</sub> = q<sub>2</sub> = −1/3 e|q<sub>1</sub> = 2/3 e, q<sub>2</sub> = −1/3 e}}; the magnitude of their product is {=qq*9:0}/9 · e² = {=qq*2.56:4}·10⁻³⁸ C².",
              "Quarkladungen: {if:c == 1|q<sub>1</sub> = q<sub>2</sub> = 2/3 e|{if:c == 2|q<sub>1</sub> = q<sub>2</sub> = −1/3 e|q<sub>1</sub> = 2/3 e, q<sub>2</sub> = −1/3 e}}; Betrag des Produkts {=qq*9:0}/9 · e² = {=qq*2.56:4}·10⁻³⁸ C²."),
            w("Coulomb yasası: F = k·|q<sub>1</sub>·q<sub>2</sub>|/r² = 9·10⁹ · {=qq*2.56:4}·10⁻³⁸ / ({r}·10⁻¹⁵)² ≈ {ans:1} N.",
              "Coulomb's law: F = k·|q<sub>1</sub>·q<sub>2</sub>|/r² = 9·10⁹ · {=qq*2.56:4}·10⁻³⁸ / ({r}·10⁻¹⁵)² ≈ {ans:1} N.",
              "Coulombsches Gesetz: F = k·|q<sub>1</sub>·q<sub>2</sub>|/r² = 9·10⁹ · {=qq*2.56:4}·10⁻³⁸ / ({r}·10⁻¹⁵)² ≈ {ans:1} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-reaktor-guc-kolay: fisyon başına enerji (200 MeV) × saniyedeki fisyon sayısı = güç ----------
  { // aile atom-reaktor-guc
    const MEV = X((w) => w("(Her fisyonda 200 MeV enerji açığa çıkar; 1 MeV = 1,6·10⁻¹³ J)", "(Each fission releases 200 MeV; 1 MeV = 1.6·10⁻¹³ J)", "(Jede Spaltung setzt 200 MeV frei; 1 MeV = 1,6·10⁻¹³ J)"));
    const FS = (f) => FC(f, "fisyon/s", "fissions/s", "Spaltungen/s");
    const figs = {
      1: (v, f) => { // buzkıran gemi
        const s = f.svg(340, 170);
        s.add(gemi(f, 20, 110, 170, true));
        lejant(f, s, 214, 34, ["N = " + f.$("N") + "·10¹⁸ " + FS(f), "E = 200 MeV"], 22, 12);
        s.add(f.text(110, 150, FC(f, "nükleer buzkıran", "nuclear icebreaker", "Atomeisbrecher"), { cls: "mut" }));
        return s;
      },
      2: (v, f) => { // araştırma reaktörü: su havuzu, dipte kalp
        const s = f.svg(320, 180), x = 30, y = 30, w = 130, h = 130;
        s.add(f.vessel(x, y, w, h, h - 14), f.rect(x + 40, y + h - 46, 50, 40, "lamp", 2));
        for (let i = 1; i < 5; i++) s.add(f.line(x + 40 + i * 10, y + h - 44, x + 40 + i * 10, y + h - 8, "thin"));
        s.add(f.line(x + 50, y + 6, x + 50, y + h - 46, "ln thick"), f.line(x + 80, y + 6, x + 80, y + h - 46, "ln thick"),
          f.text(x + w / 2, y + 30, FC(f, "su", "water", "Wasser"), { cls: "mut", halo: true }));
        lejant(f, s, 186, 60, ["P = " + f.$("P") + " MW", "E = 200 MeV", FS(f) + " = ?"], 24);
        return s;
      },
      3: (v, f) => { // denizaltı: 1 dakikadaki fisyon sayısı
        const s = f.svg(340, 160);
        s.add(denizalti(f, 30, 76, 200, 44));
        lejant(f, s, 30, 140, ["1 " + FC(f, "dakikada", "min", "min") + ": " + f.$("Nm") + "·10²⁰ " + FC(f, "fisyon", "fissions", "Spaltungen"), ], 20, 12);
        s.add(f.text(130, 22, "E = 200 MeV", { halo: true }));
        return s;
      },
      4: (v, f) => { // uzay aracı reaktörü
        const s = f.svg(340, 150);
        s.add(uzayAraci(f, 40, 64));
        lejant(f, s, 40, 118, ["N = " + f.$("N") + "·10¹⁵ " + FS(f), "P = " + f.$("P", 1) + " kW"], 20, 12);
        return s;
      },
      5: (v, f) => { // reaktör kalbi kesiti: yakıt demetleri
        const s = f.svg(330, 180), cx = 90, cy = 90, a = 14;
        s.add(f.circle(cx, cy, 78, "obj"));
        for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
          const x = cx + i * a, y = cy + j * a;
          if (Math.hypot(i, j) <= 4.4) s.add(f.rect(x - a / 2 + 1, y - a / 2 + 1, a - 2, a - 2, i === 1 && j === -1 ? "lamp" : "thin"));
        }
        lejant(f, s, 186, 52, ["n = " + f.$("n") + " " + FC(f, "demet", "assemblies", "Elemente"), FC(f, "bir demette:", "one assembly:", "ein Element:"), f.$("N") + "·10¹⁷ " + FS(f)], 22, 12);
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-reaktor-guc-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-reaktor-guc", outcome: "FİZ.12.4.8",
      celdiriciIsaret: true,
      unit: "MW", decimals: 0,
      scenarios: [
        { // k1: nükleer buzkıran — fisyon hızından ısıl güç
          vars: { N: { values: [3.5, 4, 4.5, 5, 5.5] }, ans: "32 * N", d1: "20 * N", d2: "3.2 * N", d3: "320 * N", d4: "16 * N" },
          answer: "ans", unit: "MW", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w, l) => w("Bir nükleer buzkıran gemisinin reaktöründe her saniye {N}·10¹⁸ uranyum-235 çekirdeği bölünüyor (fisyon). Reaktörün ısıl gücü kaç MW'tır? " + MEV.tr,
            "In the reactor of a nuclear icebreaker {N}·10¹⁸ uranium-235 nuclei undergo fission every second. What is the thermal power of the reactor, in MW? " + MEV.en,
            "Im Reaktor eines Atomeisbrechers werden jede Sekunde {N}·10¹⁸ Uran-235-Kerne gespalten. Wie groß ist die thermische Leistung des Reaktors in MW? " + MEV.de)),
          steps: X((w) => [
            w("Bir fisyonun enerjisi: 200 · 1,6·10⁻¹³ J = 3,2·10⁻¹¹ J.", "Energy of one fission: 200 · 1.6·10⁻¹³ J = 3.2·10⁻¹¹ J.", "Energie einer Spaltung: 200 · 1,6·10⁻¹³ J = 3,2·10⁻¹¹ J."),
            w("Güç = saniyedeki fisyon × fisyon başına enerji: P = {N}·10¹⁸ · 3,2·10⁻¹¹ J/s = {ans}·10⁶ W = {ans} MW.",
              "Power = fissions per second × energy per fission: P = {N}·10¹⁸ · 3.2·10⁻¹¹ J/s = {ans}·10⁶ W = {ans} MW.",
              "Leistung = Spaltungen pro Sekunde × Energie pro Spaltung: P = {N}·10¹⁸ · 3,2·10⁻¹¹ J/s = {ans}·10⁶ W = {ans} MW."),
          ]),
        },
        { // k2: araştırma reaktörü — güçten saniyedeki fisyon sayısı (ters)
          vars: { P: { values: [4, 8, 12, 16, 20] }, ans: "P / 3.2", d1: "P * 3.2", d2: "P / 2", d3: "P / 1.6", d4: "10 * P / 3.2" },
          answer: "ans", unit: "× 10¹⁷", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Havuz tipi bir araştırma reaktörü {P} MW ısıl güçle çalışıyor. Reaktörde saniyede kaç uranyum-235 fisyonu gerçekleşir? " + MEV.tr,
            "A pool-type research reactor operates at a thermal power of {P} MW. How many uranium-235 fissions take place in the reactor per second? " + MEV.en,
            "Ein Schwimmbadreaktor für die Forschung arbeitet mit {P} MW thermischer Leistung. Wie viele Uran-235-Spaltungen finden im Reaktor pro Sekunde statt? " + MEV.de)),
          steps: X((w) => [
            w("Bir fisyonun enerjisi: 200 · 1,6·10⁻¹³ J = 3,2·10⁻¹¹ J.", "Energy of one fission: 200 · 1.6·10⁻¹³ J = 3.2·10⁻¹¹ J.", "Energie einer Spaltung: 200 · 1,6·10⁻¹³ J = 3,2·10⁻¹¹ J."),
            w("Saniyedeki fisyon sayısı = güç / fisyon enerjisi: N = {P}·10⁶ W / 3,2·10⁻¹¹ J = {ans:2}·10¹⁷ fisyon/s.",
              "Fissions per second = power / energy per fission: N = {P}·10⁶ W / 3.2·10⁻¹¹ J = {ans:2}·10¹⁷ fissions/s.",
              "Spaltungen pro Sekunde = Leistung / Energie pro Spaltung: N = {P}·10⁶ W / 3,2·10⁻¹¹ J = {ans:2}·10¹⁷ Spaltungen/s."),
          ]),
        },
        { // k3: denizaltı — bir dakikadaki fisyon sayısından güç
          vars: { Nm: { values: [1.2, 1.5, 1.8, 2.4, 3] }, ans: "Nm * 3200 / 60", d1: "Nm * 3200", d2: "Nm * 3200 / 3600", d3: "Nm * 2000 / 60", d4: "Nm * 320 / 60" },
          where: [yd("ans", 0)],
          answer: "ans", unit: "MW", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir nükleer denizaltının reaktöründe 1 dakikada {Nm}·10²⁰ uranyum-235 fisyonu gerçekleşiyor. Reaktörün ortalama ısıl gücü kaç MW'tır? " + MEV.tr,
            "In the reactor of a nuclear submarine {Nm}·10²⁰ uranium-235 fissions take place in 1 minute. What is the average thermal power of the reactor, in MW? " + MEV.en,
            "Im Reaktor eines Atom-U-Boots finden in 1 Minute {Nm}·10²⁰ Uran-235-Spaltungen statt. Wie groß ist die mittlere thermische Leistung des Reaktors in MW? " + MEV.de)),
          steps: X((w) => [
            w("1 dakikada açığa çıkan enerji: {Nm}·10²⁰ · 200 · 1,6·10⁻¹³ J = {=Nm*3.2:2}·10⁹ J.",
              "Energy released in 1 minute: {Nm}·10²⁰ · 200 · 1.6·10⁻¹³ J = {=Nm*3.2:2}·10⁹ J.",
              "In 1 Minute freigesetzte Energie: {Nm}·10²⁰ · 200 · 1,6·10⁻¹³ J = {=Nm*3.2:2}·10⁹ J."),
            w("Güç = enerji / süre: P = {=Nm*3.2:2}·10⁹ J / 60 s ≈ {ans:0}·10⁶ W = {ans:0} MW.",
              "Power = energy / time: P = {=Nm*3.2:2}·10⁹ J / 60 s ≈ {ans:0}·10⁶ W = {ans:0} MW.",
              "Leistung = Energie / Zeit: P = {=Nm*3.2:2}·10⁹ J / 60 s ≈ {ans:0}·10⁶ W = {ans:0} MW."),
          ]),
        },
        { // k4: uzay aracı fisyon reaktörü — güç ve fisyon hızından fisyon başına enerji (ters)
          vars: { N: { values: [1, 1.5, 2, 2.5] }, E: { values: [180, 190, 200, 210] }, P: "N * E * 0.16",
            ans: "E", d1: "E * 1.6", d2: "E / 1.6", d3: "E * 10", d4: "E / 10" },
          answer: "ans", unit: "MeV", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir uzay aracına enerji veren küçük fisyon reaktöründe saniyede {N}·10¹⁵ uranyum-235 fisyonu gerçekleşiyor ve reaktörün ısıl gücü {P:1} kW ölçülüyor. Bir fisyonda ortalama kaç MeV enerji açığa çıkmaktadır? (1 MeV = 1,6·10⁻¹³ J)",
            "In the small fission reactor powering a spacecraft {N}·10¹⁵ uranium-235 fissions occur per second, and the thermal power of the reactor is measured as {P:1} kW. On average, how many MeV are released per fission? (1 MeV = 1.6·10⁻¹³ J)",
            "Im kleinen Spaltreaktor, der eine Raumsonde versorgt, finden pro Sekunde {N}·10¹⁵ Uran-235-Spaltungen statt; die thermische Leistung beträgt {P:1} kW. Wie viel MeV werden im Mittel pro Spaltung frei? (1 MeV = 1,6·10⁻¹³ J)")),
          steps: X((w) => [
            w("Bir fisyonun enerjisi = güç / saniyedeki fisyon: E = {P:1}·10³ W / {N}·10¹⁵ s⁻¹ = {=E*1.6:1}·10⁻¹³ J.",
              "Energy of one fission = power / fissions per second: E = {P:1}·10³ W / {N}·10¹⁵ s⁻¹ = {=E*1.6:1}·10⁻¹³ J.",
              "Energie einer Spaltung = Leistung / Spaltungen pro Sekunde: E = {P:1}·10³ W / {N}·10¹⁵ s⁻¹ = {=E*1.6:1}·10⁻¹³ J."),
            w("MeV'e çevirme: E = {=E*1.6:1}·10⁻¹³ J / 1,6·10⁻¹³ J = {ans} MeV.",
              "Convert to MeV: E = {=E*1.6:1}·10⁻¹³ J / 1.6·10⁻¹³ J = {ans} MeV.",
              "Umrechnung in MeV: E = {=E*1.6:1}·10⁻¹³ J / 1,6·10⁻¹³ J = {ans} MeV."),
          ]),
        },
        { // k5: santral reaktörünün kalbi — demet sayısı × demet başına fisyon
          vars: { n: { values: [157, 177, 193] }, N: { values: [5, 5.5, 6] }, ans: "n * N * 3.2",
            d1: "N * 3.2", d2: "n * N * 2", d3: "n * N * 0.32", d4: "n * N * 1.6" },
          where: [yd("ans", 0)],
          answer: "ans", unit: "MW", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir nükleer santralin reaktör kalbinde {n} özdeş yakıt demeti bulunuyor ve her demette saniyede ortalama {N}·10¹⁷ uranyum-235 fisyonu gerçekleşiyor. Reaktörün ısıl gücü kaç MW'tır? " + MEV.tr,
            "The core of a nuclear power plant reactor contains {n} identical fuel assemblies, and on average {N}·10¹⁷ uranium-235 fissions take place per second in each assembly. What is the thermal power of the reactor, in MW? " + MEV.en,
            "Der Reaktorkern eines Kernkraftwerks enthält {n} gleiche Brennelemente; in jedem finden pro Sekunde im Mittel {N}·10¹⁷ Uran-235-Spaltungen statt. Wie groß ist die thermische Leistung des Reaktors in MW? " + MEV.de)),
          steps: X((w) => [
            w("Kalpteki toplam fisyon hızı: {n} · {N}·10¹⁷ = {=n*N/10:2}·10¹⁸ fisyon/s.",
              "Total fission rate in the core: {n} · {N}·10¹⁷ = {=n*N/10:2}·10¹⁸ fissions/s.",
              "Gesamte Spaltrate im Kern: {n} · {N}·10¹⁷ = {=n*N/10:2}·10¹⁸ Spaltungen/s."),
            w("Güç: P = {=n*N/10:2}·10¹⁸ · 200 · 1,6·10⁻¹³ J/s ≈ {ans:0}·10⁶ W = {ans:0} MW.",
              "Power: P = {=n*N/10:2}·10¹⁸ · 200 · 1.6·10⁻¹³ J/s ≈ {ans:0}·10⁶ W = {ans:0} MW.",
              "Leistung: P = {=n*N/10:2}·10¹⁸ · 200 · 1,6·10⁻¹³ J/s ≈ {ans:0}·10⁶ W = {ans:0} MW."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-reaktor-yakit-zor: (1) verim → ısıl güç → saniyedeki fisyon, (2) harcanan U-235 kütlesi ----------
  { // aile atom-reaktor-yakit
    // kütle (kg) = P_ısıl(MW)·10⁶ · t / (3,2·10⁻¹¹) / (6·10²³) · 0,235 → P·t·0,235 / 19 200 000 (t saniye)
    const SAB = X((w) => w("(Her fisyonda 200 MeV açığa çıkar; 1 MeV = 1,6·10⁻¹³ J; N<sub>A</sub> = 6·10²³ mol⁻¹; U-235'in mol kütlesi 235 g/mol)",
      "(Each fission releases 200 MeV; 1 MeV = 1.6·10⁻¹³ J; N<sub>A</sub> = 6·10²³ mol⁻¹; molar mass of U-235 = 235 g/mol)",
      "(Jede Spaltung setzt 200 MeV frei; 1 MeV = 1,6·10⁻¹³ J; N<sub>A</sub> = 6·10²³ mol⁻¹; molare Masse von U-235: 235 g/mol)"));
    const figs = {
      1: (v, f) => { // santral: soğutma kulesi, reaktör binası, jeneratör
        const s = f.svg(340, 180);
        s.add(santral(f, 14, 150), f.arrow(204, 135, 236, 135, "acc", 7));
        lejant(f, s, 240, 62, ["P_e = " + f.$("Pe") + " MW", "η = " + yz(f, "eta")], 24);
        return s;
      },
      2: (v, f) => { // denizaltı: tam güçte seyir süresi
        const s = f.svg(340, 196);
        s.add(denizalti(f, 30, 70, 200, 44), f.arrow(250, 92, 290, 92, "acc", 7));
        lejant(f, s, 30, 140, ["P = " + f.$("Pm") + " MW", "η = " + yz(f, "eta"), "t = " + f.$("d") + " " + FC(f, "gün", "days", "Tage")], 20, 12);
        return s;
      },
      3: (v, f) => { // ters: günlük yakıt tüketimi → elektrik gücü (yakıt peleti + santral)
        const s = f.svg(340, 180);
        s.add(santral(f, 120, 156), f.arrow(310, 141, 334, 141, "acc", 7));
        s.add(f.rect(20, 70, 30, 44, "lamp", 6), f.line(20, 84, 50, 84, "thin"), f.line(20, 100, 50, 100, "thin"), f.text(35, 128, "U-235", { size: 11, cls: "b" }),
          f.arrow(56, 92, 112, 120, "ln", 7));
        lejant(f, s, 10, 28, [FC(f, "günde", "per day", "pro Tag") + " " + f.$("m") + " kg", "η = " + yz(f, "eta")], 20, 12);
        return s;
      },
      4: (v, f) => { // uzay aracı: 10 yıllık görev
        const s = f.svg(340, 150);
        s.add(uzayAraci(f, 40, 64));
        lejant(f, s, 40, 116, ["P_e = " + f.$("Pe") + " kW", "η = " + yz(f, "eta") + ",  t = 10 " + FC(f, "yıl", "years", "Jahre")], 20, 12);
        return s;
      },
      5: (v, f) => { // buzkıran: yakıttaki U-235 ne kadar dayanır
        const s = f.svg(340, 172);
        s.add(gemi(f, 20, 112, 170, true));
        lejant(f, s, 216, 30, ["P = " + f.$("Pm") + " MW", "η = " + yz(f, "eta"), "m = " + f.$("m") + " kg U-235"], 22, 12);
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-reaktor-yakit-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-reaktor-yakit", outcome: "FİZ.12.4.8",
      celdiriciIsaret: true,
      unit: "kg", decimals: 2,
      scenarios: [
        { // k1: santral — elektrik gücü + verim → ısıl güç → fisyon/s → günlük U-235
          vars: { Pe: { values: [1000, 1100, 1200, 1400] }, eta: { values: [30, 32, 33, 35] }, Pth: "Pe * 100 / eta",
            ans: "Pth * 86400 * 0.235 / 19200000", d1: "ans * eta / 100", d2: "ans * (1 - eta / 100)", d3: "ans * 2", d4: "ans / 24" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Verimi %{eta} olan bir nükleer santral, şebekeye {Pe} MW elektrik gücü veriyor. Reaktörde günde (24 saatte) kaç kg uranyum-235 tükenir? " + SAB.tr,
            "A nuclear power plant delivers {Pe} MW of electric power to the grid; its efficiency is {eta}%. How many kg of uranium-235 are used up in the reactor per day (24 h)? " + SAB.en,
            "Ein Kernkraftwerk speist {Pe} MW elektrische Leistung ins Netz; sein Wirkungsgrad beträgt {eta} %. Wie viel kg Uran-235 werden im Reaktor pro Tag (24 h) verbraucht? " + SAB.de)),
          steps: X((w) => [
            w("1. adım — ısıl güç ve fisyon hızı: P<sub>ısıl</sub> = P<sub>e</sub>/η = {Pe} / {=eta/100:2} ≈ {Pth:0} MW; saniyedeki fisyon N = P<sub>ısıl</sub> / (200 · 1,6·10⁻¹³ J) = {=Pth/320:2}·10¹⁹ s⁻¹.",
              "Step 1 — thermal power and fission rate: P<sub>th</sub> = P<sub>e</sub>/η = {Pe} / {=eta/100:2} ≈ {Pth:0} MW; fissions per second N = P<sub>th</sub> / (200 · 1.6·10⁻¹³ J) = {=Pth/320:2}·10¹⁹ s⁻¹.",
              "Schritt 1 — thermische Leistung und Spaltrate: P<sub>th</sub> = P<sub>e</sub>/η = {Pe} / {=eta/100:2} ≈ {Pth:0} MW; Spaltungen pro Sekunde N = P<sub>th</sub> / (200 · 1,6·10⁻¹³ J) = {=Pth/320:2}·10¹⁹ s⁻¹."),
            w("2. adım — günlük kütle: bir günde {=Pth*0.0027:2}·10²⁴ çekirdek bölünür = {=Pth*0.0045:2} mol; m = {=Pth*0.0045:2} mol · 235 g/mol ≈ {ans:2} kg.",
              "Step 2 — mass per day: in one day {=Pth*0.0027:2}·10²⁴ nuclei split = {=Pth*0.0045:2} mol; m = {=Pth*0.0045:2} mol · 235 g/mol ≈ {ans:2} kg.",
              "Schritt 2 — Masse pro Tag: an einem Tag werden {=Pth*0.0027:2}·10²⁴ Kerne gespalten = {=Pth*0.0045:2} mol; m = {=Pth*0.0045:2} mol · 235 g/mol ≈ {ans:2} kg."),
          ]),
        },
        { // k2: denizaltı — mekanik güç + verim → fisyon/s → görev boyunca U-235
          vars: { Pm: { values: [25, 30, 35, 40] }, eta: { values: [25, 30] }, d: { values: [60, 90, 120] }, Pth: "Pm * 100 / eta",
            ans: "Pth * d * 86400 * 0.235 / 19200000", d1: "ans * eta / 100", d2: "ans * (1 - eta / 100)", d3: "ans * 2", d4: "ans / d" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "kg", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir nükleer denizaltının türbinleri pervaneye {Pm} MW güç aktarıyor; reaktör ısısından pervane gücüne dönüşüm verimi %{eta} olarak alınıyor. Denizaltı {d} gün boyunca kesintisiz bu güçle seyrederse kaç kg uranyum-235 tükenir? " + SAB.tr,
            "The turbines of a nuclear submarine deliver {Pm} MW to the propeller; the efficiency of converting reactor heat into propeller power is {eta}%. If the submarine cruises continuously at this power for {d} days, how many kg of uranium-235 are used up? " + SAB.en,
            "Die Turbinen eines Atom-U-Boots geben {Pm} MW an den Propeller ab; der Wirkungsgrad von der Reaktorwärme bis zum Propeller beträgt {eta} %. Wie viel kg Uran-235 werden verbraucht, wenn das U-Boot {d} Tage ununterbrochen mit dieser Leistung fährt? " + SAB.de)),
          steps: X((w) => [
            w("1. adım — ısıl güç ve fisyon hızı: P<sub>ısıl</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>ısıl</sub> / 3,2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ fisyon/s.",
              "Step 1 — thermal power and fission rate: P<sub>th</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>th</sub> / 3.2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ fissions/s.",
              "Schritt 1 — thermische Leistung und Spaltrate: P<sub>th</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>th</sub> / 3,2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ Spaltungen/s."),
            w("2. adım — {d} günde ({=d*0.0864:3}·10⁷ s) bölünen çekirdek: {=Pth*d*0.0027:3}·10²⁴ = {=Pth*d*0.0045:2} mol; m = {=Pth*d*0.0045:2} · 0,235 kg ≈ {ans:2} kg.",
              "Step 2 — nuclei split in {d} days ({=d*0.0864:3}·10⁷ s): {=Pth*d*0.0027:3}·10²⁴ = {=Pth*d*0.0045:2} mol; m = {=Pth*d*0.0045:2} · 0.235 kg ≈ {ans:2} kg.",
              "Schritt 2 — in {d} Tagen ({=d*0.0864:3}·10⁷ s) gespaltene Kerne: {=Pth*d*0.0027:3}·10²⁴ = {=Pth*d*0.0045:2} mol; m = {=Pth*d*0.0045:2} · 0,235 kg ≈ {ans:2} kg."),
          ]),
        },
        { // k3: ters — günlük U-235 tüketimi + verim → elektrik gücü
          vars: { m: { values: [2.5, 3, 3.5, 4] }, eta: { values: [30, 33, 35] }, Pth: "m * 19200000 / (86400 * 0.235)", ans: "Pth * eta / 100",
            d1: "Pth", d2: "Pth * (1 - eta / 100)", d3: "ans / 2", d4: "Pth * 100 / eta" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: "MW", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir nükleer santralin reaktöründe günde (24 saatte) {m} kg uranyum-235 tükeniyor. Santralin verimi %{eta} olduğuna göre, şebekeye verdiği elektrik gücü kaç MW'tır? " + SAB.tr,
            "In the reactor of a nuclear power plant {m} kg of uranium-235 are used up per day (24 h). If the plant's efficiency is {eta}%, how much electric power does it deliver to the grid, in MW? " + SAB.en,
            "Im Reaktor eines Kernkraftwerks werden pro Tag (24 h) {m} kg Uran-235 verbraucht. Der Wirkungsgrad beträgt {eta} %. Welche elektrische Leistung in MW gibt das Kraftwerk ins Netz ab? " + SAB.de)),
          steps: X((w) => [
            w("1. adım — fisyon hızı: {m} kg = {=m*1000/235:2} mol = {=m*6000/235:2}·10²⁴ çekirdek/gün; saniyede N = {=m*6000/235/0.0864:3}·10¹⁹ fisyon.",
              "Step 1 — fission rate: {m} kg = {=m*1000/235:2} mol = {=m*6000/235:2}·10²⁴ nuclei per day; per second N = {=m*6000/235/0.0864:3}·10¹⁹ fissions.",
              "Schritt 1 — Spaltrate: {m} kg = {=m*1000/235:2} mol = {=m*6000/235:2}·10²⁴ Kerne pro Tag; pro Sekunde N = {=m*6000/235/0.0864:3}·10¹⁹ Spaltungen."),
            w("2. adım — güçler: P<sub>ısıl</sub> = N · 3,2·10⁻¹¹ J ≈ {Pth:0} MW; P<sub>e</sub> = η·P<sub>ısıl</sub> = {=eta/100:2} · {Pth:0} ≈ {ans:0} MW.",
              "Step 2 — powers: P<sub>th</sub> = N · 3.2·10⁻¹¹ J ≈ {Pth:0} MW; P<sub>e</sub> = η·P<sub>th</sub> = {=eta/100:2} · {Pth:0} ≈ {ans:0} MW.",
              "Schritt 2 — Leistungen: P<sub>th</sub> = N · 3,2·10⁻¹¹ J ≈ {Pth:0} MW; P<sub>e</sub> = η·P<sub>th</sub> = {=eta/100:2} · {Pth:0} ≈ {ans:0} MW."),
          ]),
        },
        { // k4: uzay aracı — elektrik gücü (kW) + verim → fisyon/s → 10 yılda harcanan U-235 (g)
          vars: { Pe: { values: [1, 2, 4, 10] }, eta: { values: [25, 30] }, Pth: "Pe * 100 / eta",
            ans: "Pth * 1000 * 315360000 * 235 / 19200000000000", d1: "ans * eta / 100", d2: "ans * (1 - eta / 100)", d3: "ans / 10", d4: "ans * 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "g", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir uzay aracının fisyon reaktörü, ısıyı %{eta} verimle elektriğe çevirerek araca {Pe} kW elektrik gücü sağlıyor. Araç 10 yıl (1 yıl = 365 gün) boyunca bu güçle çalışırsa reaktörde kaç gram uranyum-235 tükenir? " + SAB.tr,
            "The fission reactor of a spacecraft converts heat into electricity with {eta}% efficiency and supplies {Pe} kW of electric power. If the spacecraft runs at this power for 10 years (1 year = 365 days), how many grams of uranium-235 are used up in the reactor? " + SAB.en,
            "Der Spaltreaktor einer Raumsonde wandelt Wärme mit {eta} % Wirkungsgrad in Strom um und liefert {Pe} kW elektrische Leistung. Wie viel Gramm Uran-235 werden verbraucht, wenn die Sonde 10 Jahre (1 Jahr = 365 Tage) mit dieser Leistung arbeitet? " + SAB.de)),
          steps: X((w) => [
            w("1. adım — ısıl güç ve fisyon hızı: P<sub>ısıl</sub> = {Pe} / {=eta/100:2} = {Pth:2} kW; N = {Pth:2}·10³ W / 3,2·10⁻¹¹ J = {=Pth*3.125:2}·10¹³ fisyon/s.",
              "Step 1 — thermal power and fission rate: P<sub>th</sub> = {Pe} / {=eta/100:2} = {Pth:2} kW; N = {Pth:2}·10³ W / 3.2·10⁻¹¹ J = {=Pth*3.125:2}·10¹³ fissions/s.",
              "Schritt 1 — thermische Leistung und Spaltrate: P<sub>th</sub> = {Pe} / {=eta/100:2} = {Pth:2} kW; N = {Pth:2}·10³ W / 3,2·10⁻¹¹ J = {=Pth*3.125:2}·10¹³ Spaltungen/s."),
            w("2. adım — 10 yıl = 3,15·10⁸ s; bölünen çekirdek {=Pth*3.125*3.1536:2}·10²¹ = {=Pth*3.125*3.1536/600:4} mol; m = {=Pth*3.125*3.1536/600:4} · 235 g ≈ {ans:1} g.",
              "Step 2 — 10 years = 3.15·10⁸ s; nuclei split {=Pth*3.125*3.1536:2}·10²¹ = {=Pth*3.125*3.1536/600:4} mol; m = {=Pth*3.125*3.1536/600:4} · 235 g ≈ {ans:1} g.",
              "Schritt 2 — 10 Jahre = 3,15·10⁸ s; gespaltene Kerne {=Pth*3.125*3.1536:2}·10²¹ = {=Pth*3.125*3.1536/600:4} mol; m = {=Pth*3.125*3.1536/600:4} · 235 g ≈ {ans:1} g."),
          ]),
        },
        { // k5: buzkıran — yakıttaki U-235 kaç gün yeter (ters, süre)
          vars: { Pm: { values: [40, 50, 60] }, eta: { values: [25, 30] }, m: { values: [50, 75, 100] }, Pth: "Pm * 100 / eta",
            gun: "Pth * 86400 * 0.235 / 19200000", ans: "m / gun", d1: "ans * 100 / eta", d2: "ans * eta / 100", d3: "ans / 2", d4: "ans * 24" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0), yd("ans", 0)],
          answer: "ans", unit: X((w) => w("gün", "days", "Tage")), decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir nükleer buzkıranın türbinleri pervanelere {Pm} MW güç aktarıyor; reaktör ısısından pervane gücüne dönüşüm verimi %{eta} olarak alınıyor. Reaktöre yüklenen yakıtta tüketilebilecek {m} kg uranyum-235 varsa, gemi bu güçle kaç gün kesintisiz çalışabilir? " + SAB.tr,
            "The turbines of a nuclear icebreaker deliver {Pm} MW to the propellers; the efficiency from reactor heat to propeller power is {eta}%. If the fuel loaded into the reactor contains {m} kg of usable uranium-235, for how many days can the ship operate continuously at this power? " + SAB.en,
            "Die Turbinen eines Atomeisbrechers geben {Pm} MW an die Propeller ab; der Wirkungsgrad von der Reaktorwärme bis zum Propeller beträgt {eta} %. Der geladene Brennstoff enthält {m} kg nutzbares Uran-235. Wie viele Tage kann das Schiff ununterbrochen mit dieser Leistung fahren? " + SAB.de)),
          steps: X((w) => [
            w("1. adım — ısıl güç ve fisyon hızı: P<sub>ısıl</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>ısıl</sub> / 3,2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ fisyon/s.",
              "Step 1 — thermal power and fission rate: P<sub>th</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>th</sub> / 3.2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ fissions/s.",
              "Schritt 1 — thermische Leistung und Spaltrate: P<sub>th</sub> = {Pm} / {=eta/100:2} = {Pth:1} MW; N = P<sub>th</sub> / 3,2·10⁻¹¹ J = {=Pth/32:3}·10¹⁸ Spaltungen/s."),
            w("2. adım — günlük tüketim: {=Pth*0.0027:3}·10²⁴ çekirdek = {=Pth*0.0045:3} mol → {gun:3} kg/gün; süre = {m} / {gun:3} ≈ {ans:0} gün.",
              "Step 2 — daily use: {=Pth*0.0027:3}·10²⁴ nuclei = {=Pth*0.0045:3} mol → {gun:3} kg/day; time = {m} / {gun:3} ≈ {ans:0} days.",
              "Schritt 2 — Tagesverbrauch: {=Pth*0.0027:3}·10²⁴ Kerne = {=Pth*0.0045:3} mol → {gun:3} kg/Tag; Dauer = {m} / {gun:3} ≈ {ans:0} Tage."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-fuzyon-kutle-zor: (1) kütle açığı → açığa çıkan enerji (1 u = 931,5 MeV), (2) güç/süre/yakıt/sürat ----------
  { // aile atom-fuzyon-kutle
    // kütle tablosu: başlık satırı + değer satırı
    const kutleTablo = (f, s, x, y, ad, m, w = 70) => s.add(f.table(x, y, ad.map(() => w), 24, [ad, m.map((v) => f.n(v, 5))]), f.text(x + ad.length * w + 6, y + 36, "(u)", { a: "start", cls: "mut" }));
    const cekirdek = (f, x, y, ad, r = 13, cls = "obj") => f.circle(x, y, r, cls) + f.text(x, y, ad, { size: 11, cls: "b" });
    const figs = {
      1: (v, f) => { // tokamak + D–T tepkimesi + kütle tablosu
        const s = f.svg(340, 196);
        s.add(f.rect(14, 36, 160, 84, "obj", 42), f.rect(64, 64, 60, 28, "obj", 14), f.yorunge(94, 78, 64, 30));
        s.add(f.text(94, 18, "tokamak", { cls: "mut" }));
        s.add(cekirdek(f, 200, 52, "²H"), f.text(220, 52, "+"), cekirdek(f, 240, 52, "³H"), f.arrow(258, 52, 276, 52, "ln", 6), cekirdek(f, 292, 40, "⁴He", 14, "lamp"), cekirdek(f, 300, 70, "n", 10));
        lejant(f, s, 200, 100, ["P = " + f.$("P") + " MW"], 20);
        kutleTablo(f, s, 20, 140, ["²H", "³H", "⁴He", "n"], [2.0141, 3.01605, 4.0026, 1.00867]);
        return s;
      },
      2: (v, f) => { // yıldız çekirdeğinde üçlü alfa
        const s = f.svg(340, 190);
        s.add(f.gezegen(62, 70, 40, "", { yildiz: true }), f.text(62, 70, FC(f, "yıldız", "star", "Stern"), { cls: "b", halo: true }));
        s.add(cekirdek(f, 140, 46, "⁴He", 14, "lamp"), cekirdek(f, 140, 76, "⁴He", 14, "lamp"), cekirdek(f, 140, 106, "⁴He", 14, "lamp"),
          f.arrow(160, 76, 196, 76, "ln", 7), cekirdek(f, 220, 76, "¹²C", 18));
        lejant(f, s, 252, 70, ["m = " + f.$("mC") + " kg C"], 20, 12);
        kutleTablo(f, s, 60, 140, ["⁴He", "¹²C"], [4.0026, 12], 90);
        return s;
      },
      3: (v, f) => { // Ay'dan helyum-3 → şehir
        const s = f.svg(340, 196);
        s.add(f.gezegen(40, 54, 28, FC(f, "Ay", "Moon", "Mond")), f.rect(84, 42, 22, 30, "lamp", 4), f.text(95, 84, "³He", { size: 11, cls: "b" }), f.arrow(112, 56, 168, 56, "acc", 7));
        [[180, 40], [198, 24], [216, 46], [234, 30], [252, 50]].forEach(([x, y]) => s.add(f.rect(x, y, 16, 86 - y, "obj")));
        s.add(f.ground(172, 276, 86), f.text(226, 104, "P = " + f.$("Pc") + " MW", { halo: true }), f.text(40, 104, "m = " + f.$("m") + " kg", { halo: true }));
        kutleTablo(f, s, 20, 132, ["²H", "³He", "⁴He", "¹H"], [2.0141, 3.01603, 4.0026, 1.00783]);
        return s;
      },
      4: (v, f) => { // hızlandırıcı demeti hedefe; alfa parçacıkları saçılıyor
        const s = f.svg(340, 196), k = v.k, tx = 150, ty = 66;
        const gelen = v.sw === 2 ? "²H" : "¹H", hedef = v.sw === 1 ? "⁷Li" : v.sw === 2 ? "⁶Li" : "¹¹B";
        s.add(f.arrow(14, ty, tx - 20, ty, "acc", 8), f.text(60, ty - 14, gelen, { cls: "b", halo: true }), f.rect(tx - 8, ty - 40, 12, 80, "thead"), f.rect(tx - 8, ty - 40, 12, 80, "ln"),
          f.text(tx - 2, ty + 54, hedef, { cls: "b" }));
        const A = k === 2 ? [-40, 40] : [-50, 10, 70];
        A.forEach((d) => { const a = (d * Math.PI) / 180, x2 = tx + 18 + 80 * Math.cos(a), y2 = ty + 80 * Math.sin(a) * 0.7; s.add(f.arrow(tx + 18, ty, x2, y2, "ln", 7), cekirdek(f, x2 + 12 * Math.cos(a), y2 + 10 * Math.sin(a), "α", 9, "lamp")); });
        const ad = [gelen, hedef, "⁴He"], m = [v.sw === 2 ? 2.0141 : 1.00783, v.sw === 1 ? 7.016 : v.sw === 2 ? 6.01512 : 11.00931, 4.0026];
        kutleTablo(f, s, 40, 144, ad, m, 80);
        return s;
      },
      5: (v, f) => { // döteryum tüpü → ampul
        const s = f.svg(340, 196);
        s.add(f.rect(24, 30, 26, 56, "liq", 6), f.rect(24, 30, 26, 56, "ln", 6), f.text(37, 100, "m = " + f.$("m") + " µg", { halo: true, size: 12 }), f.text(37, 18, FC(f, "döteryum", "deuterium", "Deuterium"), { cls: "mut" }));
        s.add(cekirdek(f, 102, 58, "²H"), f.text(122, 58, "+"), cekirdek(f, 142, 58, "²H"), f.arrow(160, 58, 180, 58, "ln", 6), cekirdek(f, 198, 46, "³He", 14, "lamp"), cekirdek(f, 206, 76, "n", 10));
        s.add(f.ampul(282, 52, 18), f.line(276, 70, 276, 84), f.line(288, 70, 288, 84), f.text(282, 100, "P = " + f.$("P") + " W", { halo: true }));
        kutleTablo(f, s, 40, 132, ["²H", "³He", "n"], [2.0141, 3.01603, 1.00867], 80);
        return s;
      },
    };
    const AMU = X((w) => w("1 u kütle 931,5 MeV enerjiye karşılık gelir; 1 MeV = 1,6·10⁻¹³ J", "1 u of mass corresponds to 931.5 MeV; 1 MeV = 1.6·10⁻¹³ J", "1 u Masse entspricht 931,5 MeV; 1 MeV = 1,6·10⁻¹³ J"));
    QB.add({
      id: "fiz12-atom-fuzyon-kutle-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-fuzyon-kutle", outcome: "FİZ.12.4.8",
      celdiriciIsaret: true,
      unit: "× 10²⁰", decimals: 2,
      scenarios: [
        { // k1: tokamak D–T — kütle açığından Q, füzyon gücünden saniyedeki tepkime sayısı
          vars: { P: { values: [300, 400, 500, 600] }, dm: "2.01410 + 3.01605 - 4.00260 - 1.00867", Q: "dm * 931.5", ans: "P / (Q * 16)",
            d1: "P / (dm * 16)", d2: "P / (Q * 1.6)", d3: "P * Q / 16", d4: "P / (Q * 32)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10²⁰", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir tokamak füzyon reaktöründe döteryum ve trityum çekirdekleri kaynaşıyor: ²H + ³H → ⁴He + n. Çekirdeklerin kütleleri tabloda verilmiştir. Reaktörün füzyon gücü {P} MW olduğuna göre, saniyede kaç tepkime gerçekleşir? (" + AMU.tr + ")",
            "In a tokamak fusion reactor deuterium and tritium nuclei fuse: ²H + ³H → ⁴He + n. The masses of the particles are given in the table. If the fusion power of the reactor is {P} MW, how many reactions take place per second? (" + AMU.en + ")",
            "In einem Tokamak-Fusionsreaktor verschmelzen Deuterium- und Tritiumkerne: ²H + ³H → ⁴He + n. Die Massen stehen in der Tabelle. Wie viele Reaktionen finden pro Sekunde statt, wenn die Fusionsleistung {P} MW beträgt? (" + AMU.de + ")")),
          steps: X((w) => [
            w("1. adım — kütle açığı ve enerji: Δm = (2,01410 + 3,01605) − (4,00260 + 1,00867) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV = {=Q*1.6:2}·10⁻¹³ J.",
              "Step 1 — mass defect and energy: Δm = (2.01410 + 3.01605) − (4.00260 + 1.00867) = {dm:5} u; Q = {dm:5} · 931.5 ≈ {Q:2} MeV = {=Q*1.6:2}·10⁻¹³ J.",
              "Schritt 1 — Massendefekt und Energie: Δm = (2,01410 + 3,01605) − (4,00260 + 1,00867) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV = {=Q*1.6:2}·10⁻¹³ J."),
            w("2. adım — tepkime hızı: N = P / Q = {P}·10⁶ W / {=Q*1.6:2}·10⁻¹³ J ≈ {ans:2}·10²⁰ tepkime/s.",
              "Step 2 — reaction rate: N = P / Q = {P}·10⁶ W / {=Q*1.6:2}·10⁻¹³ J ≈ {ans:2}·10²⁰ reactions/s.",
              "Schritt 2 — Reaktionsrate: N = P / Q = {P}·10⁶ W / {=Q*1.6:2}·10⁻¹³ J ≈ {ans:2}·10²⁰ Reaktionen/s."),
          ]),
        },
        { // k2: yıldız çekirdeğinde üçlü alfa — Q, m kg karbon oluşurken açığa çıkan enerji
          vars: { mC: { values: [1, 2, 5, 10] }, dm: "3 * 4.00260 - 12", Q: "dm * 931.5", ans: "mC * 0.8 * Q",
            d1: "ans * 3", d2: "ans / 3", d3: "ans * 12", d4: "ans / 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹³ J", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Yaşlı bir yıldızın çekirdeğinde üç helyum-4 çekirdeği kaynaşarak bir karbon-12 çekirdeği oluşturur: 3 ⁴He → ¹²C. Kütleler tabloda verilmiştir. Bu yolla {mC} kg karbon oluştuğunda kaç joule enerji açığa çıkar? (" + AMU.tr + "; N<sub>A</sub> = 6·10²³ mol⁻¹, karbonun mol kütlesi 12 g/mol)",
            "In the core of an old star three helium-4 nuclei fuse into one carbon-12 nucleus: 3 ⁴He → ¹²C. The masses are given in the table. How much energy, in joules, is released when {mC} kg of carbon is formed in this way? (" + AMU.en + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molar mass of carbon 12 g/mol)",
            "Im Kern eines alten Sterns verschmelzen drei Helium-4-Kerne zu einem Kohlenstoff-12-Kern: 3 ⁴He → ¹²C. Die Massen stehen in der Tabelle. Wie viel Energie in Joule wird frei, wenn auf diese Weise {mC} kg Kohlenstoff entstehen? (" + AMU.de + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molare Masse von Kohlenstoff 12 g/mol)")),
          steps: X((w) => [
            w("1. adım — bir tepkimenin enerjisi: Δm = 3 · 4,00260 − 12,00000 = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:3} MeV.",
              "Step 1 — energy of one reaction: Δm = 3 · 4.00260 − 12.00000 = {dm:5} u; Q = {dm:5} · 931.5 ≈ {Q:3} MeV.",
              "Schritt 1 — Energie einer Reaktion: Δm = 3 · 4,00260 − 12,00000 = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:3} MeV."),
            w("2. adım — {mC} kg karbon = {=mC*1000/12:2} mol = {=mC*5:1}·10²⁵ çekirdek (her biri bir tepkime); E = {=mC*5:1}·10²⁵ · {Q:3} · 1,6·10⁻¹³ J ≈ {ans:2}·10¹³ J.",
              "Step 2 — {mC} kg of carbon = {=mC*1000/12:2} mol = {=mC*5:1}·10²⁵ nuclei (one reaction each); E = {=mC*5:1}·10²⁵ · {Q:3} · 1.6·10⁻¹³ J ≈ {ans:2}·10¹³ J.",
              "Schritt 2 — {mC} kg Kohlenstoff = {=mC*1000/12:2} mol = {=mC*5:1}·10²⁵ Kerne (je eine Reaktion); E = {=mC*5:1}·10²⁵ · {Q:3} · 1,6·10⁻¹³ J ≈ {ans:2}·10¹³ J."),
          ]),
        },
        { // k3: Ay'dan getirilen ³He + D füzyonu — Q, bir şehrin enerji ihtiyacını kaç gün karşılar
          vars: { m: { values: [0.5, 1, 2] }, Pc: { values: [500, 1000, 2000] }, dm: "2.01410 + 3.01603 - 4.00260 - 1.00783", Q: "dm * 931.5",
            ans: "m * Q * 32000000000000 / (Pc * 86400000000)", d1: "ans * 24", d2: "ans * 0.6", d3: "ans * 3", d4: "ans / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: X((w) => w("gün", "days", "Tage")), decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Ay toprağından çıkarılacak helyum-3, gelecekte füzyon yakıtı olarak düşünülüyor: ²H + ³He → ⁴He + ¹H. Kütleler tabloda verilmiştir. {m} kg helyum-3'ün tamamı yeterli döteryumla tepkimeye girerse, açığa çıkan enerji {Pc} MW güç harcayan bir şehrin ihtiyacını kaç gün karşılar? (" + AMU.tr + "; N<sub>A</sub> = 6·10²³ mol⁻¹, ³He'nin mol kütlesi 3 g/mol)",
            "Helium-3 mined from lunar soil is considered as a future fusion fuel: ²H + ³He → ⁴He + ¹H. The masses are given in the table. If all of {m} kg of helium-3 reacts with enough deuterium, for how many days can the released energy supply a city that uses {Pc} MW? (" + AMU.en + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molar mass of ³He 3 g/mol)",
            "Helium-3 aus dem Mondboden gilt als künftiger Fusionsbrennstoff: ²H + ³He → ⁴He + ¹H. Die Massen stehen in der Tabelle. Wie viele Tage kann die Energie aus {m} kg Helium-3, das vollständig mit genügend Deuterium reagiert, eine Stadt mit {Pc} MW Leistungsbedarf versorgen? (" + AMU.de + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molare Masse von ³He 3 g/mol)")),
          steps: X((w) => [
            w("1. adım — bir tepkimenin enerjisi: Δm = (2,01410 + 3,01603) − (4,00260 + 1,00783) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV.",
              "Step 1 — energy of one reaction: Δm = (2.01410 + 3.01603) − (4.00260 + 1.00783) = {dm:5} u; Q = {dm:5} · 931.5 ≈ {Q:2} MeV.",
              "Schritt 1 — Energie einer Reaktion: Δm = (2,01410 + 3,01603) − (4,00260 + 1,00783) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV."),
            w("2. adım — {m} kg ³He = {=m*1000/3:1} mol = {=m*2:0}·10²⁶ çekirdek; E = {=m*2:0}·10²⁶ · {Q:2} · 1,6·10⁻¹³ J ≈ {=m*Q*3.2:1}·10¹³ J; t = E / P = {=m*Q*3.2:1}·10¹³ J / {Pc}·10⁶ W ≈ {ans:1} gün.",
              "Step 2 — {m} kg of ³He = {=m*1000/3:1} mol = {=m*2:0}·10²⁶ nuclei; E = {=m*2:0}·10²⁶ · {Q:2} · 1.6·10⁻¹³ J ≈ {=m*Q*3.2:1}·10¹³ J; t = E / P = {=m*Q*3.2:1}·10¹³ J / {Pc}·10⁶ W ≈ {ans:1} days.",
              "Schritt 2 — {m} kg ³He = {=m*1000/3:1} mol = {=m*2:0}·10²⁶ Kerne; E = {=m*2:0}·10²⁶ · {Q:2} · 1,6·10⁻¹³ J ≈ {=m*Q*3.2:1}·10¹³ J; t = E / P = {=m*Q*3.2:1}·10¹³ J / {Pc}·10⁶ W ≈ {ans:1} Tage."),
          ]),
        },
        { // k4: hızlandırıcıda hafif çekirdek hedefi — Q, alfa parçacıklarının sürati
          vars: { sw: { values: [1, 2, 3] }, k: "pick(sw, 2, 2, 3)",
            dm: "pick(sw, 1.00783 + 7.01600 - 2 * 4.00260, 2.01410 + 6.01512 - 2 * 4.00260, 1.00783 + 11.00931 - 3 * 4.00260)",
            Q: "dm * 931.5", ans: "sqrt(Q / k * 3.2 / 6.64)", d1: "ans * sqrt(k)", d2: "ans * 2", d3: "ans / sqrt(2)", d4: "ans * sqrt(2)", d5: "ans / 2" },
          answer: "ans", unit: "× 10⁷ m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4", "d5"],
          figure: figs[4],
          text: X((w) => w("Bir hızlandırıcıda düşük enerjili {if:sw == 2|döteronlar (²H)|protonlar (¹H)} {if:sw == 1|lityum-7|{if:sw == 2|lityum-6|bor-11}} hedefine çarptırılıyor ve tepkime sonunda {if:sw == 3|üç|iki} alfa parçacığı (⁴He) oluşuyor. Kütleler tabloda verilmiştir. Gelen parçacığın kinetik enerjisi ihmal edilirse ve açığa çıkan enerji alfa parçacıkları arasında eşit paylaşılırsa, bir alfa parçacığının sürati kaç m/s olur? (" + AMU.tr + "; m<sub>α</sub> = 6,64·10⁻²⁷ kg)",
            "In an accelerator low-energy {if:sw == 2|deuterons (²H)|protons (¹H)} strike a {if:sw == 1|lithium-7|{if:sw == 2|lithium-6|boron-11}} target and the reaction produces {if:sw == 3|three|two} alpha particles (⁴He). The masses are given in the table. Neglecting the kinetic energy of the incoming particle and assuming the released energy is shared equally among the alpha particles, what is the speed of one alpha particle, in m/s? (" + AMU.en + "; m<sub>α</sub> = 6.64·10⁻²⁷ kg)",
            "In einem Beschleuniger treffen langsame {if:sw == 2|Deuteronen (²H)|Protonen (¹H)} auf ein Target aus {if:sw == 1|Lithium-7|{if:sw == 2|Lithium-6|Bor-11}}; dabei entstehen {if:sw == 3|drei|zwei} Alphateilchen (⁴He). Die Massen stehen in der Tabelle. Die kinetische Energie des einfallenden Teilchens wird vernachlässigt, die freigesetzte Energie verteilt sich gleichmäßig auf die Alphateilchen. Wie schnell ist ein Alphateilchen in m/s? (" + AMU.de + "; m<sub>α</sub> = 6,64·10⁻²⁷ kg)")),
          steps: X((w) => [
            w("1. adım — açığa çıkan enerji: Δm = (giren kütleler) − {k} · 4,00260 = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV; bir alfa parçacığına {=Q/k:2} MeV = {=Q/k*1.6:3}·10⁻¹³ J düşer.",
              "Step 1 — released energy: Δm = (incoming masses) − {k} · 4.00260 = {dm:5} u; Q = {dm:5} · 931.5 ≈ {Q:2} MeV; each alpha particle gets {=Q/k:2} MeV = {=Q/k*1.6:3}·10⁻¹³ J.",
              "Schritt 1 — freigesetzte Energie: Δm = (Ausgangsmassen) − {k} · 4,00260 = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:2} MeV; jedes Alphateilchen erhält {=Q/k:2} MeV = {=Q/k*1.6:3}·10⁻¹³ J."),
            w("2. adım — sürat: ½·m<sub>α</sub>·v² = E<sub>k</sub> ⇒ v = √(2 · {=Q/k*1.6:3}·10⁻¹³ / 6,64·10⁻²⁷) ≈ {ans:2}·10⁷ m/s.",
              "Step 2 — speed: ½·m<sub>α</sub>·v² = E<sub>k</sub> ⇒ v = √(2 · {=Q/k*1.6:3}·10⁻¹³ / 6.64·10⁻²⁷) ≈ {ans:2}·10⁷ m/s.",
              "Schritt 2 — Geschwindigkeit: ½·m<sub>α</sub>·v² = E<sub>k</sub> ⇒ v = √(2 · {=Q/k*1.6:3}·10⁻¹³ / 6,64·10⁻²⁷) ≈ {ans:2}·10⁷ m/s."),
          ]),
        },
        { // k5: döteryum–döteryum füzyonu — Q, birkaç mikrogram döteryumun bir ampulü yakma süresi
          vars: { m: { values: [5, 10, 20] }, P: { values: [40, 60, 100] }, dm: "2 * 2.01410 - 3.01603 - 1.00867", Q: "dm * 931.5",
            ans: "m * Q * 24000 / (P * 3600)", d1: "ans * 2", d2: "ans * 60", d3: "ans / 2", d4: "ans * 4" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: X((w) => w("saat", "h", "h")), decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Döteryum çekirdekleri ikişer ikişer kaynaşıyor: ²H + ²H → ³He + n. Kütleler tabloda verilmiştir. {m} µg döteryumun tamamı bu tepkimeyle kaynaşırsa, açığa çıkan enerji {P} W'lık bir ampulü kaç saat yakabilir? (" + AMU.tr + "; N<sub>A</sub> = 6·10²³ mol⁻¹, döteryumun mol kütlesi 2 g/mol, 1 µg = 10⁻⁶ g)",
            "Deuterium nuclei fuse in pairs: ²H + ²H → ³He + n. The masses are given in the table. If all of {m} µg of deuterium fuses by this reaction, for how many hours can the released energy run a {P} W lamp? (" + AMU.en + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molar mass of deuterium 2 g/mol, 1 µg = 10⁻⁶ g)",
            "Deuteriumkerne verschmelzen paarweise: ²H + ²H → ³He + n. Die Massen stehen in der Tabelle. Wie viele Stunden kann die Energie aus {m} µg Deuterium, das vollständig so verschmilzt, eine {P}-W-Lampe betreiben? (" + AMU.de + "; N<sub>A</sub> = 6·10²³ mol⁻¹, molare Masse von Deuterium 2 g/mol, 1 µg = 10⁻⁶ g)")),
          steps: X((w) => [
            w("1. adım — bir tepkimenin enerjisi: Δm = 2 · 2,01410 − (3,01603 + 1,00867) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:3} MeV.",
              "Step 1 — energy of one reaction: Δm = 2 · 2.01410 − (3.01603 + 1.00867) = {dm:5} u; Q = {dm:5} · 931.5 ≈ {Q:3} MeV.",
              "Schritt 1 — Energie einer Reaktion: Δm = 2 · 2,01410 − (3,01603 + 1,00867) = {dm:5} u; Q = {dm:5} · 931,5 ≈ {Q:3} MeV."),
            w("2. adım — {m} µg döteryumda {=m*3:0}·10¹⁷ çekirdek, yani {=m*1.5:1}·10¹⁷ tepkime; E = {=m*1.5:1}·10¹⁷ · {Q:3} · 1,6·10⁻¹³ J ≈ {=m*Q*24:0} J; t = E / P = {=m*Q*24:0} J / {P} W ≈ {ans:2} saat.",
              "Step 2 — {m} µg of deuterium contain {=m*3:0}·10¹⁷ nuclei, i.e. {=m*1.5:1}·10¹⁷ reactions; E = {=m*1.5:1}·10¹⁷ · {Q:3} · 1.6·10⁻¹³ J ≈ {=m*Q*24:0} J; t = E / P = {=m*Q*24:0} J / {P} W ≈ {ans:2} h.",
              "Schritt 2 — {m} µg Deuterium enthalten {=m*3:0}·10¹⁷ Kerne, also {=m*1.5:1}·10¹⁷ Reaktionen; E = {=m*1.5:1}·10¹⁷ · {Q:3} · 1,6·10⁻¹³ J ≈ {=m*Q*24:0} J; t = E / P = {=m*Q*24:0} J / {P} W ≈ {ans:2} h."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-lazer-foton-zor: (1) iki düzey arası geçiş enerjisi → foton enerjisi / dalga boyu, (2) güç ↔ saniyedeki foton sayısı ----------
  { // aile atom-lazer-foton
    const HC = X((w) => w("h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J", "h·c = 1240 eV·nm, 1 eV = 1.6·10⁻¹⁹ J", "h·c = 1240 eV·nm, 1 eV = 1,6·10⁻¹⁹ J"));
    // kesik eksenli düzey diyagramı: üstte ölçekli düzeyler [E, ad], altta "temel" (0) — arada kırık işareti
    const kirikDiyagram = (f, s, x, y, w, h, D, Emin, Emax, gec) => {
      s.add(f.enerjiDuzeyleri({ x, y, w, h, duzeyler: D, Emin, Emax, gecisler: gec }));
      const yb = y + h + 34;
      s.add(f.line(x, yb, x + w, yb), f.text(x - 6, yb, "0 eV", { cls: "mut", a: "end" }), f.text(x + w + 6, yb, FC(f, "temel", "ground", "Grund"), { a: "start" }),
        f.line(x + 6, y + h + 12, x + 16, y + h + 8, "thin"), f.line(x + 6, y + h + 18, x + 16, y + h + 14, "thin"));
    };
    const figs = {
      1: (v, f) => { // He-Ne: neon düzeyleri + lazer tüpü
        const s = f.svg(340, 200);
        kirikDiyagram(f, s, 70, 30, 70, 110, [[v.EL, "E_1"], [20.66, "E_2"]], 18, 21, [[1, 0, ""]]);
        const ty = 40;
        s.add(f.rect(204, ty, 90, 26, "ghost", 13), f.line(206, ty - 6, 206, ty + 32, "mirror"), f.line(292, ty - 6, 292, ty + 32, "mirror"), f.text(249, ty + 13, "He-Ne", { size: 11 }),
          f.arrow(296, ty + 13, 334, ty + 13, "acc", 7));
        lejant(f, s, 210, 104, ["P = " + f.$("P") + " mW"], 20);
        return s;
      },
      2: (v, f) => { // lazer işaretçi → ışık sensörü
        const s = f.svg(340, 150), y = 60;
        s.add(f.rect(20, y - 10, 110, 20, "obj", 8), f.rect(30, y - 14, 18, 6, "obj", 2), f.rect(130, y - 6, 8, 12, "obj", 1), f.arrow(140, y, 252, y, "acc", 8),
          f.rect(256, y - 30, 16, 60, "thead"), f.rect(256, y - 30, 16, 60, "ln"), f.text(264, y + 44, FC(f, "sensör", "sensor", "Sensor"), { cls: "mut" }));
        lejant(f, s, 20, 108, ["P = " + f.$("P") + " mW", "N = " + f.$("N", 2) + "·10¹⁵ " + FC(f, "foton/s", "photons/s", "Photonen/s")], 22, 12);
        return s;
      },
      3: (v, f) => { // cıva düzeyleri + floresan tüp
        const s = f.svg(340, 200);
        s.add(f.enerjiDuzeyleri({ x: 80, y: 24, w: 72, h: 150, duzeyler: [[-10.44, "E_1"], [-5.55, "E_2"], [-3.73, "E_3"]], Emin: -10.44, Emax: -2.5, gecisler: [[1, 0, "UV"]] }));
        s.add(f.rect(206, 70, 120, 24, "obj", 12), f.line(214, 76, 214, 88, "ln thick"), f.line(318, 76, 318, 88, "ln thick"), f.line(206, 82, 196, 82), f.line(326, 82, 336, 82),
          f.text(266, 54, FC(f, "floresan lamba", "fluorescent lamp", "Leuchtstofflampe"), { cls: "mut" }));
        lejant(f, s, 210, 120, ["P = " + f.$("P") + " W", "UV: " + yz(f, "fr")], 22, 12);
        return s;
      },
      4: (v, f) => { // oksijen düzeyleri + kutup ışığı perdesi ve fotometre
        const s = f.svg(340, 200);
        const yes = v.sw === 1;
        s.add(f.enerjiDuzeyleri({ x: 60, y: 30, w: 80, h: 140, duzeyler: [[0, "E_1"], [1.97, "E_2"], [4.19, "E_3"]], gecisler: yes ? [[2, 1, ""]] : [[1, 0, ""]] }));
        s.add(f.text(100, 14, FC(f, "oksijen atomu", "oxygen atom", "Sauerstoffatom"), { cls: "b" }));
        for (let i = 0; i < 4; i++) s.add(f.wave(190 + i * 10, 40 + i * 6, 40, 6, 120 - i * 20));
        s.add(f.text(260, 20, yes ? FC(f, "yeşil çizgi", "green line", "grüne Linie") : FC(f, "kırmızı çizgi", "red line", "rote Linie"), { cls: "mut" }),
          f.path("M 180 150 Q 260 132 336 150", "ln"), f.rect(232, 112, 20, 26, "obj", 3), f.text(242, 164, FC(f, "fotometre", "photometer", "Photometer"), { cls: "mut", size: 11 }));
        lejant(f, s, 186, 186, ["N = " + f.$("N") + "·10⁶ " + FC(f, "foton/s", "photons/s", "Photonen/s")], 20, 12);
        return s;
      },
      5: (v, f) => { // yakut lazeri: üç düzeyli sistem + flaş lambası
        const s = f.svg(340, 200), x = 60, y = 30, w = 90, h = 150;
        s.add(f.enerjiDuzeyleri({ x, y, w, h, duzeyler: [[0, "E_1"], [1.79, "E_2"], [2.25, "E_3"]], gecisler: [[0, 2, ""], [1, 0, ""]] }));
        const Y = (E) => y + h - (E / 2.25) * h;
        s.add(f.line(x + w * 0.42, Y(2.25) + 2, x + w * 0.58, Y(1.79) - 2, "dash"));
        s.add(f.rect(200, 70, 100, 22, "liq2", 4), f.rect(200, 70, 100, 22, "ln", 4), f.text(250, 58, FC(f, "yakut çubuk", "ruby rod", "Rubinstab"), { cls: "mut" }),
          f.rect(204, 100, 92, 10, "lamp", 5), f.text(250, 124, FC(f, "flaş lambası", "flash lamp", "Blitzlampe"), { cls: "mut", size: 11 }), f.arrow(302, 81, 336, 81, "acc", 7));
        lejant(f, s, 204, 156, ["E_{" + FC(f, "atım", "pulse", "Puls") + "} = " + f.$("Ep") + " J"], 20);
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-lazer-foton-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-lazer-foton", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "× 10¹⁵", decimals: 2,
      scenarios: [
        { // k1: He-Ne lazer — neon düzeyleri arası geçiş → foton enerjisi/dalga boyu; güçten foton sayısı
          vars: { sw: { values: [1, 2, 3] }, P: { values: [0.5, 1, 2, 5] }, EL: "pick(sw, 18.70, 18.57, 18.38)", dE: "20.66 - EL", lam: "1240 / dE",
            ans: "6.25 * P / dE", d1: "6.25 * P / 20.66", d2: "6.25 * P / EL", d3: "ans * 10", d4: "6.25 * P * dE" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹⁵", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir helyum-neon lazerinde ışık, neon atomlarının şekildeki E<sub>2</sub> = 20,66 eV düzeyinden E<sub>1</sub> = {EL:2} eV düzeyine geçişiyle yayılır. Lazerin ışık gücü {P} mW olduğuna göre, lazer saniyede kaç foton yayar? (" + HC.tr + ")",
            "In a helium-neon laser the light is emitted when neon atoms go from the level E<sub>2</sub> = 20.66 eV to the level E<sub>1</sub> = {EL:2} eV shown in the figure. If the light output of the laser is {P} mW, how many photons does it emit per second? (" + HC.en + ")",
            "In einem Helium-Neon-Laser entsteht das Licht beim Übergang der Neonatome vom Niveau E<sub>2</sub> = 20,66 eV auf das Niveau E<sub>1</sub> = {EL:2} eV (Abbildung). Die Lichtleistung beträgt {P} mW. Wie viele Photonen sendet der Laser pro Sekunde aus? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — geçiş: E<sub>foton</sub> = 20,66 − {EL:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; dalga boyu λ = 1240 / {dE:2} ≈ {lam:1} nm.",
              "Step 1 — transition: E<sub>photon</sub> = 20.66 − {EL:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; wavelength λ = 1240 / {dE:2} ≈ {lam:1} nm.",
              "Schritt 1 — Übergang: E<sub>Photon</sub> = 20,66 − {EL:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; Wellenlänge λ = 1240 / {dE:2} ≈ {lam:1} nm."),
            w("2. adım — foton sayısı: N = P / E<sub>foton</sub> = {P}·10⁻³ W / {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁵ foton/s.",
              "Step 2 — number of photons: N = P / E<sub>photon</sub> = {P}·10⁻³ W / {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁵ photons/s.",
              "Schritt 2 — Photonenzahl: N = P / E<sub>Photon</sub> = {P}·10⁻³ W / {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10¹⁵ Photonen/s."),
          ]),
        },
        { // k2: lazer işaretçi — güç ve foton sayısından geçiş enerjisi, oradan dalga boyu (ters)
          vars: { P: { values: [1, 2, 4, 5] }, r: { values: [2.05, 2.7, 3.2, 3.3] }, N: "P * r", ans: "198.4 * r",
            d1: "ans * 6.25", d2: "ans / 6.25", d3: "ans * 2", d4: "ans / 2" },
          where: [yd("ans", 0)],
          answer: "ans", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Gücü {P} mW olan bir lazer işaretçinin ışığı, içindeki yarı iletkende iki enerji düzeyi arasındaki geçişle oluşur. Işık sensörü, işaretçinin saniyede {N:2}·10¹⁵ foton yaydığını ölçüyor. Işığın dalga boyu kaç nm'dir? (" + HC.tr + ")",
            "The light of a {P} mW laser pointer is produced by a transition between two energy levels in its semiconductor. A light sensor measures that the pointer emits {N:2}·10¹⁵ photons per second. What is the wavelength of the light, in nm? (" + HC.en + ")",
            "Das Licht eines Laserpointers mit {P} mW entsteht durch einen Übergang zwischen zwei Energieniveaus in seinem Halbleiter. Ein Lichtsensor misst, dass der Pointer pro Sekunde {N:2}·10¹⁵ Photonen aussendet. Welche Wellenlänge in nm hat das Licht? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — bir fotonun enerjisi (geçiş enerjisi): E = P / N = {P}·10⁻³ W / {N:2}·10¹⁵ s⁻¹ = {=1/r:4}·10⁻¹⁸ J = {=6.25/r:3} eV.",
              "Step 1 — energy of one photon (transition energy): E = P / N = {P}·10⁻³ W / {N:2}·10¹⁵ s⁻¹ = {=1/r:4}·10⁻¹⁸ J = {=6.25/r:3} eV.",
              "Schritt 1 — Energie eines Photons (Übergangsenergie): E = P / N = {P}·10⁻³ W / {N:2}·10¹⁵ s⁻¹ = {=1/r:4}·10⁻¹⁸ J = {=6.25/r:3} eV."),
            w("2. adım — dalga boyu: λ = h·c / E = 1240 / {=6.25/r:3} ≈ {ans:0} nm.",
              "Step 2 — wavelength: λ = h·c / E = 1240 / {=6.25/r:3} ≈ {ans:0} nm.",
              "Schritt 2 — Wellenlänge: λ = h·c / E = 1240 / {=6.25/r:3} ≈ {ans:0} nm."),
          ]),
        },
        { // k3: floresan lamba — cıvanın UV geçişi, lambanın UV gücünden saniyedeki UV foton sayısı
          vars: { P: { values: [18, 36, 58] }, fr: { values: [50, 60, 65] }, Puv: "P * fr / 100", ans: "Puv / (4.89 * 1.6)",
            d1: "P / (4.89 * 1.6)", d2: "Puv / (10.44 * 1.6)", d3: "Puv / (5.55 * 1.6)", d4: "ans * 10" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹⁹", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("{P} W'lık bir floresan lambada harcanan gücün %{fr} kadarı, cıva atomlarının şekildeki E<sub>2</sub> = −5,55 eV düzeyinden E<sub>1</sub> = −10,44 eV düzeyine geçişiyle morötesi (UV) ışığa dönüşüyor. Lamba saniyede kaç UV fotonu üretir? (" + HC.tr + ")",
            "In a {P} W fluorescent lamp, {fr}% of the power is turned into ultraviolet (UV) light by mercury atoms going from the level E<sub>2</sub> = −5.55 eV to the level E<sub>1</sub> = −10.44 eV shown in the figure. How many UV photons does the lamp produce per second? (" + HC.en + ")",
            "In einer Leuchtstofflampe mit {P} W werden {fr} % der Leistung durch den Übergang von Quecksilberatomen vom Niveau E<sub>2</sub> = −5,55 eV auf das Niveau E<sub>1</sub> = −10,44 eV (Abbildung) in ultraviolettes (UV-)Licht umgewandelt. Wie viele UV-Photonen erzeugt die Lampe pro Sekunde? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — geçiş: E<sub>foton</sub> = −5,55 − (−10,44) = 4,89 eV = 7,824·10⁻¹⁹ J; λ = 1240 / 4,89 ≈ 253,6 nm (morötesi).",
              "Step 1 — transition: E<sub>photon</sub> = −5.55 − (−10.44) = 4.89 eV = 7.824·10⁻¹⁹ J; λ = 1240 / 4.89 ≈ 253.6 nm (ultraviolet).",
              "Schritt 1 — Übergang: E<sub>Photon</sub> = −5,55 − (−10,44) = 4,89 eV = 7,824·10⁻¹⁹ J; λ = 1240 / 4,89 ≈ 253,6 nm (ultraviolett)."),
            w("2. adım — UV gücü {=P*fr/100:1} W; N = {=P*fr/100:1} W / 7,824·10⁻¹⁹ J ≈ {ans:2}·10¹⁹ foton/s.",
              "Step 2 — UV power {=P*fr/100:1} W; N = {=P*fr/100:1} W / 7.824·10⁻¹⁹ J ≈ {ans:2}·10¹⁹ photons/s.",
              "Schritt 2 — UV-Leistung {=P*fr/100:1} W; N = {=P*fr/100:1} W / 7,824·10⁻¹⁹ J ≈ {ans:2}·10¹⁹ Photonen/s."),
          ]),
        },
        { // k4: kutup ışığı — oksijenin yeşil/kırmızı çizgisi; fotometrenin saydığı foton sayısından ışık gücü
          vars: { sw: { values: [1, 2] }, N: { values: [2, 4, 5, 8] }, Eup: "pick(sw, 4.19, 1.97)", Elo: "pick(sw, 1.97, 0)", dE: "Eup - Elo", lam: "1240 / dE",
            ans: "N * dE * 1.6", d1: "N * Eup * 1.6", d2: "N * 1.6 / dE", d3: "N * dE * 16", d4: "N * dE", d5: "N * dE * 0.16" },
          answer: "ans", unit: "× 10⁻¹³ W", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4", "d5"],
          figure: figs[4],
          text: X((w) => w("Kutup ışıklarının {if:sw == 1|yeşil|kırmızı} rengi, oksijen atomlarının şekildeki {if:sw == 1|E<sub>3</sub> = 4,19 eV düzeyinden E<sub>2</sub> = 1,97 eV|E<sub>2</sub> = 1,97 eV düzeyinden E<sub>1</sub> = 0 temel} düzeyine geçişiyle oluşur. Yalnız bu ışığı geçiren bir süzgeçli fotometre saniyede {N}·10⁶ foton sayıyor. Fotometreye ulaşan ışık gücü kaç W'tır? (" + HC.tr + ")",
            "The {if:sw == 1|green|red} colour of the aurora comes from oxygen atoms going from the level {if:sw == 1|E<sub>3</sub> = 4.19 eV to the level E<sub>2</sub> = 1.97 eV|E<sub>2</sub> = 1.97 eV to the ground level E<sub>1</sub> = 0} shown in the figure. A photometer with a filter that passes only this light counts {N}·10⁶ photons per second. What light power reaches the photometer, in W? (" + HC.en + ")",
            "Die {if:sw == 1|grüne|rote} Farbe des Polarlichts entsteht beim Übergang von Sauerstoffatomen vom Niveau {if:sw == 1|E<sub>3</sub> = 4,19 eV auf das Niveau E<sub>2</sub> = 1,97 eV|E<sub>2</sub> = 1,97 eV auf das Grundniveau E<sub>1</sub> = 0} (Abbildung). Ein Photometer mit einem Filter, das nur dieses Licht durchlässt, zählt {N}·10⁶ Photonen pro Sekunde. Welche Lichtleistung in W erreicht das Photometer? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — geçiş: E<sub>foton</sub> = {Eup:2} − {Elo:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; λ = 1240 / {dE:2} ≈ {lam:1} nm.",
              "Step 1 — transition: E<sub>photon</sub> = {Eup:2} − {Elo:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; λ = 1240 / {dE:2} ≈ {lam:1} nm.",
              "Schritt 1 — Übergang: E<sub>Photon</sub> = {Eup:2} − {Elo:2} = {dE:2} eV = {=dE*1.6:3}·10⁻¹⁹ J; λ = 1240 / {dE:2} ≈ {lam:1} nm."),
            w("2. adım — güç: P = N · E<sub>foton</sub> = {N}·10⁶ s⁻¹ · {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10⁻¹³ W.",
              "Step 2 — power: P = N · E<sub>photon</sub> = {N}·10⁶ s⁻¹ · {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10⁻¹³ W.",
              "Schritt 2 — Leistung: P = N · E<sub>Photon</sub> = {N}·10⁶ s⁻¹ · {=dE*1.6:3}·10⁻¹⁹ J ≈ {ans:2}·10⁻¹³ W."),
          ]),
        },
        { // k5: yakut lazeri — üç düzeyli sistemde lazer geçişi; bir atımın enerjisinden foton sayısı
          vars: { Ep: { values: [0.5, 1, 2, 3] }, ans: "Ep / (1.79 * 0.16)", d1: "Ep / (2.25 * 0.16)", d2: "Ep / (0.46 * 0.16)", d3: "Ep / (1.79 * 1.6)", d4: "Ep * 1.79 / 0.16" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "× 10¹⁸", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir yakut lazerinde krom iyonları flaş lambasının ışığıyla E<sub>3</sub> = 2,25 eV düzeyine çıkarılır, ışık yaymadan E<sub>2</sub> = 1,79 eV düzeyine iner ve lazer ışığı E<sub>2</sub> → E<sub>1</sub> (temel, 0 eV) geçişiyle yayılır. Lazerin bir atımının enerjisi {Ep} J olduğuna göre, bir atımda kaç foton vardır? (" + HC.tr + ")",
            "In a ruby laser the chromium ions are raised to the level E<sub>3</sub> = 2.25 eV by the light of a flash lamp, drop without emitting light to the level E<sub>2</sub> = 1.79 eV, and the laser light is emitted in the transition E<sub>2</sub> → E<sub>1</sub> (ground, 0 eV). If one pulse of the laser carries {Ep} J, how many photons are in one pulse? (" + HC.en + ")",
            "In einem Rubinlaser werden Chromionen durch das Licht einer Blitzlampe auf das Niveau E<sub>3</sub> = 2,25 eV gehoben, gehen ohne Lichtaussendung auf E<sub>2</sub> = 1,79 eV über, und das Laserlicht entsteht beim Übergang E<sub>2</sub> → E<sub>1</sub> (Grundzustand, 0 eV). Ein Laserpuls hat die Energie {Ep} J. Wie viele Photonen enthält ein Puls? (" + HC.de + ")")),
          steps: X((w) => [
            w("1. adım — lazer geçişi: E<sub>foton</sub> = 1,79 − 0 = 1,79 eV = 2,864·10⁻¹⁹ J; λ = 1240 / 1,79 ≈ 692,7 nm (kırmızı).",
              "Step 1 — laser transition: E<sub>photon</sub> = 1.79 − 0 = 1.79 eV = 2.864·10⁻¹⁹ J; λ = 1240 / 1.79 ≈ 692.7 nm (red).",
              "Schritt 1 — Laserübergang: E<sub>Photon</sub> = 1,79 − 0 = 1,79 eV = 2,864·10⁻¹⁹ J; λ = 1240 / 1,79 ≈ 692,7 nm (rot)."),
            w("2. adım — foton sayısı: N = E<sub>atım</sub> / E<sub>foton</sub> = {Ep} J / 2,864·10⁻¹⁹ J ≈ {ans:2}·10¹⁸.",
              "Step 2 — number of photons: N = E<sub>pulse</sub> / E<sub>photon</sub> = {Ep} J / 2.864·10⁻¹⁹ J ≈ {ans:2}·10¹⁸.",
              "Schritt 2 — Photonenzahl: N = E<sub>Puls</sub> / E<sub>Photon</sub> = {Ep} J / 2,864·10⁻¹⁹ J ≈ {ans:2}·10¹⁸."),
          ]),
        },
      ],
    });
  }
})();
