// FİZİK · atom (12. sınıf) — çoktan seçmeli kalıplar (#111, aile44-12).
//   Uyarılmış atomun yayınlayabileceği çizgi sayısı / uç foton enerjileri; α bozunmasında Q ve enerji paylaşımı (momentum korunumu);
//   foton yayınlayan/soğuran atomun geri tepmesi (p = E/c = h/λ, v = p/M).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile44-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;

  // ---------- fiz12-atom-spektral-cizgi-sayisi-kolay: uyarılmış atomun yayınlayabileceği farklı fotonlar (düzey çiftleri) ----------
  { // aile atom-cizgi-sayisi
    const HG = [-10.4, -5.5, -3.7, -2.7];            // cıva: n = 1..4 düzey enerjileri (eV)
    const NA = [0, 2.1, 3.19, 3.62, 3.75, 4.12];      // sodyum: temel hâle göre düzey enerjileri (eV): 3s, 3p, 4s, 3d, 4p, 5s
    const NAD = ["3s", "3p", "4s", "3d", "4p", "5s"];
    const figs = {
      1: (v, f) => { // hidrojen lambası: Bohr modeli, elektron n. yörüngede; sağda boşalma tüpü
        const s = f.svg(330, 186), cx = 92, cy = 94, r0 = 12, dr = 13;
        s.add(f.atomModeli(cx, cy, { n: v.n, r0, dr, cekirdek: "+", elektron: [[v.n, 40]] }),
          f.text(cx, 178, "n = " + v.n, { cls: "b", halo: true }));
        const tx = 206, ty = 40;
        s.add(f.rect(tx, ty, 34, 112, "lamp", 14), f.rect(tx, ty, 34, 112, "obj", 14), f.rect(tx + 8, ty - 10, 18, 10, "obj", 2), f.rect(tx + 8, ty + 112, 18, 10, "obj", 2),
          f.text(tx + 17, ty + 56, "H", { cls: "b" }), f.text(tx + 17, 178, FC(f, "hidrojen lambası", "hydrogen lamp", "Wasserstofflampe"), { cls: "mut", size: 11, halo: true }));
        for (let i = 0; i < 3; i++) s.add(f.arrow(tx + 40, ty + 30 + i * 26, tx + 74, ty + 22 + i * 30, "acc", 6));
        s.add(f.text(tx + 92, ty + 56, "?", { cls: "b", size: 18 }));
        return s;
      },
      2: (v, f) => { // cıva buharı lambası: düzey diyagramı, elektronlar u. düzeye uyarılmış
        const s = f.svg(330, 204), x = 96, y = 44, w = 120, h = 146;
        const D = HG.map((E, i) => [E, "n = " + (i + 1)]);
        s.add(f.text(165, 12, FC(f, "Cıva atomu", "Mercury atom", "Quecksilberatom"), { cls: "b" }),
          f.enerjiDuzeyleri({ x, y, w, h, duzeyler: D, Emin: -10.4, Emax: -2.7 }));
        const Y = (E) => y + h - ((E + 10.4) / 7.7) * h;
        s.add(f.dot(x + 30, Y(HG[v.u - 1]), 4.5), f.text(x + 30, Y(HG[v.u - 1]) - 10, "e⁻", { size: 11, halo: true }));
        return s;
      },
      3: (v, f) => { // neon reklam tabelası + düzey tablosu
        const s = f.svg(340, 180), bx = 8, by = 34;
        s.add(f.rect(bx, by, 150, 92, "obj", 8), f.rect(bx + 6, by + 6, 138, 80, "ghost", 6));
        s.add(f.polyline([[bx + 22, by + 64], [bx + 22, by + 26], [bx + 46, by + 64], [bx + 46, by + 26]], "plot"),
          f.polyline([[bx + 80, by + 26], [bx + 60, by + 26], [bx + 60, by + 64], [bx + 80, by + 64]], "plot"), f.line(bx + 60, by + 45, bx + 76, by + 45, "plot"),
          f.circle(bx + 108, by + 45, 18, "plot"));
        s.add(f.line(bx + 40, by, bx + 40, 12), f.line(bx + 110, by, bx + 110, 12), f.line(bx + 20, 12, bx + 130, 12, "ln thick"),
          f.text(bx + 75, by + 108, FC(f, "neon tabela", "neon sign", "Neonschild"), { cls: "mut", size: 11 }));
        const L = [0, 16.6, 18.7, v.E4];
        s.add(f.table(184, 28, [64, 84], 26, [[FC(f, "Düzey", "Level", "Niveau"), "E (eV)"], ...L.map((E, i) => [String(i + 1), f.n(E)])]));
        return s;
      },
      4: (v, f) => { // sodyum buharı + elektron tabancası
        const s = f.svg(340, 196), tx = 8, ty = 60;
        s.add(f.table(206, 8, [44, 82], 26, [[FC(f, "Düzey", "Level", "Niveau"), "E (eV)"], ...NA.map((E, i) => [NAD[i], f.n(E)])]));
        s.add(f.rect(tx, ty, 186, 62, "ghost", 24), f.line(tx + 14, ty + 14, tx + 14, ty + 48, "ln thick"), f.line(tx + 52, ty + 12, tx + 52, ty + 50, "dash"),
          f.arrow(tx + 22, ty + 31, tx + 48, ty + 31, "acc", 6), f.circle(tx + 30, ty + 25, 3, "acc-head"), f.circle(tx + 40, ty + 37, 3, "acc-head"));
        [[tx + 84, ty + 20], [tx + 108, ty + 42], [tx + 128, ty + 22], [tx + 150, ty + 40], [tx + 166, ty + 18]].forEach(([px, py]) => s.add(f.circle(px, py, 5, "lamp")));
        s.add(f.text(tx + 125, ty + 80, "Na", { cls: "b" }), f.text(tx + 34, ty - 14, "K = " + f.n(v.K) + " eV", { halo: true }),
          f.text(tx + 30, ty + 80, FC(f, "elektron tabancası", "electron gun", "Elektronenkanone"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // bilinmeyen gaz tüpü + spektroskop + N çizgili şerit
        const s = f.svg(340, 170), tx = 12, ty = 46;
        s.add(f.rect(tx, ty, 26, 86, "lamp", 11), f.rect(tx, ty, 26, 86, "obj", 11), f.text(tx + 13, ty + 43, "?", { cls: "b" }),
          f.text(tx + 13, ty + 104, FC(f, "gaz tüpü", "gas tube", "Gasröhre"), { cls: "mut", size: 11 }));
        s.add(f.arrow(tx + 30, ty + 43, tx + 66, ty + 43, "acc", 7), f.poly([[tx + 72, ty + 70], [tx + 96, ty + 18], [tx + 120, ty + 70]], "obj"),
          f.text(tx + 96, ty + 88, FC(f, "prizma", "prism", "Prisma"), { cls: "mut", size: 11 }));
        const sx = 160, sw = 168, sy = 54, sh = 60;
        s.add(f.rect(sx, sy, sw, sh, "obj", 3));
        for (let i = 0; i < v.N; i++) { const t = (i + 0.5) / v.N, xx = sx + 8 + (sw - 16) * (0.15 * t + 0.85 * t * t); s.add(f.line(xx, sy + 4, xx, sy + sh - 4, "plot")); }
        s.add(f.arrow(tx + 124, ty + 38, sx - 6, ty + 28, "ln", 7), f.arrow(tx + 124, ty + 48, sx - 6, ty + 58, "ln", 7),
          f.text(sx + sw / 2, sy - 14, FC(f, "gözlenen tayf", "observed spectrum", "beobachtetes Spektrum"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-spektral-cizgi-sayisi-kolay", subject: "fizik", topic: "atom", grade: 12, level: 1,
      aile: "atom-cizgi-sayisi", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "", decimals: 0,
      scenarios: [
        { // k1: hidrojen lambası — n. düzeyden temel hâle tüm olası geçişler
          vars: { n: { values: [4, 5, 6] }, ans: "n * (n - 1) / 2", d1: "n - 1", d2: "n * (n + 1) / 2", d3: "n * (n - 1)", d4: "n" },
          answer: "ans", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir hidrojen lambasında atomların elektronları n = {n} düzeyine uyarılıyor. Elektronlar bu düzeyden doğrudan ya da ara düzeylere uğrayarak temel hâle (n = 1) iniyor. Lambanın tayfında en çok kaç farklı enerjide foton (çizgi) görülebilir?",
            "In a hydrogen lamp the electrons of the atoms are excited to level n = {n}. From this level they return to the ground state (n = 1) either directly or via intermediate levels. At most how many photons of different energies (lines) can appear in the spectrum of the lamp?",
            "In einer Wasserstofflampe werden die Elektronen der Atome auf das Niveau n = {n} angeregt. Von dort kehren sie direkt oder über Zwischenniveaus in den Grundzustand (n = 1) zurück. Wie viele Photonen verschiedener Energie (Linien) können im Spektrum der Lampe höchstens auftreten?")),
          steps: X((w) => [
            w("Her foton iki düzey arasındaki bir geçişe karşılık gelir; n = {n} ile n = 1 arasındaki {n} düzeyden herhangi ikisi bir çizgi verir.",
              "Each photon corresponds to a transition between two levels; any two of the {n} levels from n = {n} down to n = 1 give one line.",
              "Jedes Photon gehört zu einem Übergang zwischen zwei Niveaus; je zwei der {n} Niveaus von n = {n} bis n = 1 ergeben eine Linie."),
            w("Farklı çizgi sayısı = n(n − 1)/2 = {n}·{=n-1}/2 = {ans}.",
              "Number of different lines = n(n − 1)/2 = {n}·{=n-1}/2 = {ans}.",
              "Anzahl verschiedener Linien = n(n − 1)/2 = {n}·{=n-1}/2 = {ans}."),
          ]),
        },
        { // k2: cıva buharı lambası — düzey diyagramından en büyük ya da en küçük foton enerjisi
          vars: { u: { values: [3, 4] }, s: { values: [1, 2] }, Eu: "pick(u - 2, 3.7, 2.7)", mx: "10.4 - Eu", mn: "if(u == 3, 1.8, 1)",
            ans: "if(s == 1, mx, mn)", d1: "if(s == 1, mn, mx)", d2: "Eu", d3: "10.4", d4: "10.4 + Eu" },
          answer: "ans", unit: "eV", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir cıva buharı lambasındaki cıva atomlarının ilk dört enerji düzeyi şekilde verilmiştir. Atomların elektronları n = {u} düzeyine uyarılmıştır ve her olası geçişle temel hâle dönebilir. Bu atomların yayınlayabileceği fotonlardan enerjisi en {if:s == 1|büyük|küçük} olanın enerjisi kaç eV'tur?",
            "The figure shows the first four energy levels of the mercury atoms in a mercury vapour lamp. The electrons of the atoms are excited to level n = {u} and can return to the ground state by every possible transition. What is the energy, in eV, of the {if:s == 1|most|least} energetic photon these atoms can emit?",
            "Die Abbildung zeigt die ersten vier Energieniveaus der Quecksilberatome in einer Quecksilberdampflampe. Die Elektronen der Atome sind auf das Niveau n = {u} angeregt und können über jeden möglichen Übergang in den Grundzustand zurückkehren. Welche Energie in eV hat das {if:s == 1|energiereichste|energieärmste} Photon, das diese Atome aussenden können?")),
          steps: X((w) => [
            w("Foton enerjisi iki düzeyin enerji farkıdır; olası geçişler n = {u} ile altındaki düzeyler ve aradaki düzeyler arasındadır.",
              "A photon's energy is the difference of two level energies; the possible transitions are between n = {u}, the levels below it and the levels in between.",
              "Die Photonenenergie ist die Differenz zweier Niveauenergien; mögliche Übergänge verlaufen zwischen n = {u}, den Niveaus darunter und den Zwischenniveaus."),
            w("{if:s == 1|En büyük fark en üst ile temel düzey arasındadır: −{Eu:1} − (−10,4) = {ans:1} eV.|En küçük fark birbirine en yakın iki komşu düzey arasındadır: {ans:1} eV.}",
              "{if:s == 1|The largest difference is between the top level and the ground level: −{Eu:1} − (−10.4) = {ans:1} eV.|The smallest difference is between the two closest neighbouring levels: {ans:1} eV.}",
              "{if:s == 1|Die größte Differenz liegt zwischen oberstem Niveau und Grundniveau: −{Eu:1} − (−10,4) = {ans:1} eV.|Die kleinste Differenz liegt zwischen den beiden am nächsten benachbarten Niveaus: {ans:1} eV.}"),
          ]),
        },
        { // k3: neon reklam tabelası — düzey tablosundan T eV'tan büyük enerjili çizgi sayısı
          vars: { E4: { values: [19.8, 20.7] }, T: { values: [1.5, 2.5, 10, 18] },
            ans: "if(16.6 > T, 1, 0) + if(18.7 > T, 1, 0) + if(E4 > T, 1, 0) + if(2.1 > T, 1, 0) + if(E4 - 16.6 > T, 1, 0) + if(E4 - 18.7 > T, 1, 0)",
            d1: "6", d2: "6 - ans", d3: "ans + 1", d4: "ans - 1" },
          answer: "ans", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir neon reklam tabelasındaki gazın atomlarına ait dört enerji düzeyi (temel düzeye göre) tabloda verilmiştir. Elektronlar 4. düzeye uyarılıyor ve her olası geçişle temel düzeye iniyor. Yayınlanabilecek farklı fotonlardan kaçının enerjisi {T} eV'tan büyüktür?",
            "The table gives four energy levels (measured from the ground level) of the gas atoms in a neon sign. The electrons are excited to level 4 and return to the ground level by every possible transition. Of the different photons that can be emitted, how many have an energy greater than {T} eV?",
            "Die Tabelle gibt vier Energieniveaus (bezogen auf das Grundniveau) der Gasatome in einem Neonschild an. Die Elektronen werden auf das Niveau 4 angeregt und kehren über jeden möglichen Übergang in das Grundniveau zurück. Wie viele der verschiedenen Photonen, die ausgesendet werden können, haben eine Energie größer als {T} eV?")),
          steps: X((w) => [
            w("Dört düzeyden 6 farklı geçiş olur; enerjileri: 16,6; 18,7; {E4}; 2,1; {=E4-16.6:1} ve {=E4-18.7:1} eV.",
              "Four levels give 6 different transitions; their energies: 16.6, 18.7, {E4}, 2.1, {=E4-16.6:1} and {=E4-18.7:1} eV.",
              "Vier Niveaus ergeben 6 verschiedene Übergänge; ihre Energien: 16,6; 18,7; {E4}; 2,1; {=E4-16.6:1} und {=E4-18.7:1} eV."),
            w("Bunlardan {T} eV'tan büyük olanlar sayılırsa {ans} çizgi bulunur.",
              "Counting those greater than {T} eV gives {ans} lines.",
              "Zählt man die Werte größer als {T} eV, erhält man {ans} Linien."),
          ]),
        },
        { // k4: sodyum buharı + elektron tabancası — çarpışmayla erişilen düzeyler, sonra yayınma çizgileri
          vars: { K: { values: [3.4, 3.7, 4, 4.3] }, m: "if(K > 4.12, 6, if(K > 3.75, 5, if(K > 3.62, 4, 3)))", ans: "m * (m - 1) / 2",
            d1: "m", d2: "m * (m + 1) / 2", d3: "m - 1", d4: "(m - 1) * (m - 1)" },
          answer: "ans", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Temel hâldeki sodyum atomlarından oluşan buhar, kinetik enerjisi K = {K} eV olan elektronlarla bombardıman ediliyor. Sodyumun düzey enerjileri (temel düzeye göre) tabloda verilmiştir. Elektronlar atomları erişebildikleri her düzeye uyarabiliyor; uyarılan atomlar her olası geçişle temel hâle dönüyor. Buhardan en çok kaç farklı enerjide foton yayınlanabilir?",
            "A vapour of ground-state sodium atoms is bombarded with electrons of kinetic energy K = {K} eV. The table gives the level energies of sodium (measured from the ground level). The electrons can excite the atoms to every level they can reach, and the excited atoms return to the ground state by every possible transition. At most how many photons of different energies can the vapour emit?",
            "Ein Dampf aus Natriumatomen im Grundzustand wird mit Elektronen der kinetischen Energie K = {K} eV beschossen. Die Tabelle gibt die Niveauenergien von Natrium (bezogen auf das Grundniveau) an. Die Elektronen können die Atome in jedes erreichbare Niveau anregen; die angeregten Atome kehren über jeden möglichen Übergang in den Grundzustand zurück. Wie viele Photonen verschiedener Energie kann der Dampf höchstens aussenden?")),
          steps: X((w) => [
            w("Elektron, atoma en çok {K} eV aktarabilir; tablodaki enerjisi {K} eV'u geçmeyen düzeyler temel düzeyle birlikte {m} tanedir.",
              "An electron can transfer at most {K} eV to an atom; the levels in the table not above {K} eV, including the ground level, number {m}.",
              "Ein Elektron kann höchstens {K} eV übertragen; die Niveaus der Tabelle bis {K} eV sind einschließlich Grundniveau {m} Stück."),
            w("Bu {m} düzeyin her ikisi arasındaki geçiş bir çizgi verir: {m}·{=m-1}/2 = {ans}.",
              "Each pair of these {m} levels gives one line: {m}·{=m-1}/2 = {ans}.",
              "Jedes Paar dieser {m} Niveaus ergibt eine Linie: {m}·{=m-1}/2 = {ans}."),
          ]),
        },
        { // k5: ters — bilinmeyen gaz tüpünde gözlenen çizgi sayısından en üst düzey
          vars: { n: { values: [3, 4, 5, 6] }, N: "n * (n - 1) / 2", d1: "N", d2: "n + 1", d3: "n - 1", d4: "N + 1" },
          answer: "n", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir öğrenci, hidrojen benzeri bir gazla dolu etiketsiz bir tüpün ışığını prizmalı spektroskopla inceliyor ve {N} farklı yayınma çizgisi sayıyor. Çizgilerin, atomların uyarıldığı en üst düzey ile temel düzey (n = 1) arasındaki tüm olası geçişlerden geldiği biliniyor. Atomlar en çok hangi düzeye (n kaça) uyarılmıştır?",
            "A student examines the light of an unlabelled tube filled with a hydrogen-like gas using a prism spectroscope and counts {N} different emission lines. The lines are known to come from all possible transitions between the highest level the atoms were excited to and the ground level (n = 1). Up to which level (which n) were the atoms excited?",
            "Ein Schüler untersucht das Licht einer unbeschrifteten, mit einem wasserstoffähnlichen Gas gefüllten Röhre mit einem Prismenspektroskop und zählt {N} verschiedene Emissionslinien. Die Linien stammen bekanntlich von allen möglichen Übergängen zwischen dem höchsten angeregten Niveau und dem Grundniveau (n = 1). Bis zu welchem Niveau (welchem n) wurden die Atome angeregt?")),
          steps: X((w) => [
            w("En üst düzey n ise farklı çizgi sayısı n(n − 1)/2 olur: n(n − 1)/2 = {N}.",
              "If the top level is n, the number of different lines is n(n − 1)/2: n(n − 1)/2 = {N}.",
              "Ist n das oberste Niveau, gibt es n(n − 1)/2 verschiedene Linien: n(n − 1)/2 = {N}."),
            w("n(n − 1) = {=2*N} ⇒ n = {n} ({n}·{=n-1} = {=2*N}).",
              "n(n − 1) = {=2*N} ⇒ n = {n} ({n}·{=n-1} = {=2*N}).",
              "n(n − 1) = {=2*N} ⇒ n = {n} ({n}·{=n-1} = {=2*N})."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-alfa-bozunma-enerji-orta: α bozunmasında Q ve momentum korunumuyla enerji paylaşımı ----------
  { // aile atom-alfa-q
    const UST = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
    const nk = (A, X) => String(A).split("").map((c) => UST[c]).join("") + X; // ²²⁶Ra
    // durgun ana çekirdek → (sola) ürün çekirdek + (sağa) α; o: {ana, urun, etU, etA (ok etiketleri)}
    const bozunma = (f, cx, y0, o) => {
      const y1 = y0 + 76;
      return f.circle(cx, y0, 21, "lamp") + f.text(cx, y0, o.ana, { size: 12, cls: "b" }) + f.arrow(cx, y0 + 25, cx, y1 - 26, "ln", 7) +
        f.circle(cx - 24, y1, 19, "obj") + f.text(cx - 24, y1, o.urun, { size: 11, cls: "b" }) + f.arrow(cx - 46, y1, cx - 84, y1, "acc", 7) +
        f.circle(cx + 22, y1, 7, "lamp") + f.text(cx + 22, y1 - 15, "α", { cls: "b", halo: true }) + f.arrow(cx + 32, y1, cx + 74, y1, "acc", 7) +
        (o.etU ? f.text(cx - 66, y1 + 16, o.etU, { halo: true, size: 12 }) : "") + (o.etA ? f.text(cx + 54, y1 + 16, o.etA, { halo: true, size: 12 }) : "");
    };
    const ANA1 = ["Ra", "Ra", "Ra"], M1 = [[226.025410, 222.017578], [224.020212, 220.011394], [223.018502, 219.009480]];
    const n6 = (f, x) => x.toFixed(6).replace(".", f.n(1.5).replace(/\d/g, "")); // 6 ondalık, sondaki sıfırlar korunur
    const figs = {
      1: (v, f) => { // radyum izotopu: atom kütleleri tablosu
        const s = f.svg(340, 180), A = v.A, M = M1[v.p - 1];
        s.add(bozunma(f, 92, 34, { ana: nk(A, "Ra"), urun: nk(A - 4, "Rn"), etA: "K_α = ?" }));
        s.add(f.table(182, 26, [56, 100], 26, [["", FC(f, "kütle (u)", "mass (u)", "Masse (u)")], [nk(A, "Ra"), n6(f, M[0])], [nk(A - 4, "Rn"), n6(f, M[1])], [nk(4, "He"), n6(f, 4.002603)]]),
          f.text(260, 148, "1 u = " + f.n(931.5) + " MeV", { cls: "mut", size: 12 }));
        return s;
      },
      2: (v, f) => { // duman dedektörü iyonlaşma odası: Am kaynağı, levhalar arası α izleri
        const s = f.svg(340, 186), x = 30, y = 40, w = 196, h = 90;
        s.add(f.rect(x - 14, y - 22, w + 28, h + 44, "ghost", 16), f.line(x, y, x + w, y, "ln thick"), f.line(x, y + h, x + w, y + h, "ln thick"),
          f.text(x + w + 8, y, "+", { cls: "b", a: "start" }), f.text(x + w + 8, y + h, "−", { cls: "b", a: "start" }),
          f.rect(x + 2, y + h / 2 - 12, 16, 24, "lamp", 2), f.text(x + 30, y + h + 12, nk(241, "Am"), { size: 12, cls: "b", halo: true, a: "start" }));
        [[-26, 0.95], [-8, 1], [10, 0.92], [26, 0.85]].forEach(([dy, k]) => s.add(f.arrow(x + 22, y + h / 2 + dy * 0.2, x + 22 + 150 * k, y + h / 2 + dy, "acc", 6)));
        [[x + 70, y + 16], [x + 118, y + 72], [x + 150, y + 20], [x + 96, y + 30]].forEach(([px, py]) => s.add(f.circle(px, py, 3, "obj")));
        s.add(f.text(x + 100, y - 30, FC(f, "duman dedektörü", "smoke detector", "Rauchmelder"), { cls: "mut", size: 11, halo: true }),
          f.text(x + w + 22, y + h / 2 - 12, "K_α =", { a: "start", halo: true, size: 12 }), f.text(x + w + 22, y + h / 2 + 8, f.n(v.Ka) + " MeV", { a: "start", halo: true, size: 12 }),
          f.text(170, 176, nk(241, "Am") + " → " + nk(237, "Np") + " + α", { size: 13 }));
        return s;
      },
      3: (v, f) => { // radon zincirindeki polonyum: durgun çekirdek, sağda α sayacı
        const s = f.svg(340, 176);
        s.add(bozunma(f, 150, 30, { ana: nk(v.A, "Po"), urun: nk(v.A - 4, "Pb"), etU: "K_{Pb} = ?" }));
        s.add(f.rect(264, 92, 54, 30, "obj", 4), f.line(256, 98, 264, 98), f.line(256, 116, 264, 116), f.text(291, 107, FC(f, "sayaç", "counter", "Zähler"), { size: 11 }),
          f.text(250, 28, "Q = " + f.n(v.Q) + " MeV", { halo: true }), f.text(150, 160, nk(v.A, "Po") + " → " + nk(v.A - 4, "Pb") + " + α", { size: 13 }));
        return s;
      },
      4: (v, f) => { // mika kristalinde pleokroik hale: uranyum kapanımı çevresinde α halkaları
        const s = f.svg(340, 184), cx = 92, cy = 94, R = [28, 34, 37, 58], k = [0, 2, 1][v.p - 1];
        s.add(f.poly([[cx - 56, cy - 82], [cx + 56, cy - 82], [cx + 84, cy], [cx + 56, cy + 82], [cx - 56, cy + 82], [cx - 84, cy]], "obj"));
        R.forEach((r, i) => s.add(f.circle(cx, cy, r, i === k ? "plot" : "ghost")));
        s.add(f.dot(cx, cy, 4),
          f.text(260, 26, FC(f, "mika kristali", "mica crystal", "Glimmerkristall"), { cls: "mut", size: 11 }),
          f.text(260, 86, nk(v.A, v.p === 3 ? "Th" : "U") + " → " + nk(v.A - 4, v.p === 3 ? "Ra" : "Th") + " + α", { size: 13 }),
          f.text(260, 112, "Q = " + f.n(v.Q) + " MeV", { halo: true }), f.line(cx + R[k] * 0.71, cy - R[k] * 0.71, 196, 64, "thin"),
          f.text(198, 58, "K_α = ?", { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // uzay sondası RTG: kanatçıklı silindir, içinde Pu-238 yakıt
        const s = f.svg(340, 186), x = 40, y = 36, w = 64, h = 118;
        for (let i = 0; i < 4; i++) s.add(f.rect(x - 22, y + 10 + i * 28, w + 44, 6, "obj", 1));
        s.add(f.rect(x, y, w, h, "obj", 6), f.rect(x + 16, y + 20, w - 32, h - 40, "lamp", 3), f.text(x + w / 2, y + h / 2, nk(238, "Pu"), { size: 11, cls: "b" }),
          f.text(x + w / 2, y + h + 18, "RTG", { cls: "mut", size: 11 }), f.line(x + w / 2, y, x + w / 2, y - 22), f.rect(x + w / 2 - 30, y - 30, 60, 8, "obj", 2));
        s.add(f.text(242, 46, nk(238, "Pu") + " → " + nk(234, "U") + " + α", { size: 13 }), f.text(242, 74, "Q = " + f.n(v.Q) + " MeV", { halo: true }),
          f.circle(196, 124, 14, "obj"), f.text(196, 124, nk(234, "U"), { size: 10, cls: "b" }), f.arrow(182, 124, 156, 124, "acc", 6),
          f.circle(222, 124, 6, "lamp"), f.arrow(230, 124, 270, 124, "acc", 6), f.text(222, 108, "α", { cls: "b", halo: true }),
          f.text(v.s === 1 ? 252 : 168, 144, v.s === 1 ? "K_α = ?" : "K_U = ?", { halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-atom-alfa-bozunma-enerji-orta", subject: "fizik", topic: "atom", grade: 12, level: 2,
      aile: "atom-alfa-q", outcome: "FİZ.12.4.8",
      celdiriciIsaret: true,
      unit: "MeV", decimals: 2,
      scenarios: [
        { // k1: radyum izotopu — atom kütlelerinden Q, sonra α'nın payı
          vars: { p: { values: [1, 2, 3] }, A: "pick(p, 226, 224, 223)", MP: "pick(p, 226.025410, 224.020212, 223.018502)", MD: "pick(p, 222.017578, 220.011394, 219.009480)",
            Q: "(MP - MD - 4.002603) * 931.5", ans: "Q * (A - 4) / A", d1: "Q", d2: "Q * 4 / A", d3: "Q * A / (A - 4)", d4: "Q / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Durgun bir radyum-{A} çekirdeği α parçacığı yayınlayarak radon-{=A-4} çekirdeğine dönüşüyor. Atom kütleleri tabloda verilmiştir (1 u = 931,5 MeV). Açığa çıkan enerjinin tamamı iki parçacığın kinetik enerjisine dönüştüğüne ve kütlelerin kütle numaralarıyla orantılı olduğuna göre, α parçacığının kinetik enerjisi K<sub>α</sub> kaç MeV'tir?",
            "A radium-{A} nucleus at rest emits an alpha particle and becomes a radon-{=A-4} nucleus. The atomic masses are given in the table (1 u = 931.5 MeV). All the released energy becomes kinetic energy of the two particles, and the masses may be taken proportional to the mass numbers. What is the kinetic energy K<sub>α</sub> of the alpha particle, in MeV?",
            "Ein ruhender Radium-{A}-Kern sendet ein Alphateilchen aus und wird zu einem Radon-{=A-4}-Kern. Die Atommassen stehen in der Tabelle (1 u = 931,5 MeV). Die gesamte frei werdende Energie wird zur kinetischen Energie der beiden Teilchen; die Massen dürfen proportional zu den Massenzahlen angenommen werden. Wie groß ist die kinetische Energie K<sub>α</sub> des Alphateilchens in MeV?")),
          steps: X((w) => [
            w("Kütle farkı: Δm = {MP:6} − {MD:6} − 4,002603 = {=MP-MD-4.002603:6} u ⇒ Q = Δm · 931,5 = {Q:2} MeV.",
              "Mass defect: Δm = {MP:6} − {MD:6} − 4.002603 = {=MP-MD-4.002603:6} u ⇒ Q = Δm · 931.5 = {Q:2} MeV.",
              "Massendefekt: Δm = {MP:6} − {MD:6} − 4,002603 = {=MP-MD-4.002603:6} u ⇒ Q = Δm · 931,5 = {Q:2} MeV."),
            w("Momentumlar eşit büyüklükte ve zıt yönlü olduğundan K = p²/2m kütleyle ters orantılıdır: K<sub>α</sub> = Q · {=A-4}/{A} = {ans:2} MeV.",
              "The momenta are equal in size and opposite, so K = p²/2m is inversely proportional to mass: K<sub>α</sub> = Q · {=A-4}/{A} = {ans:2} MeV.",
              "Die Impulse sind gleich groß und entgegengesetzt, daher ist K = p²/2m umgekehrt proportional zur Masse: K<sub>α</sub> = Q · {=A-4}/{A} = {ans:2} MeV."),
          ]),
        },
        { // k2: ters — duman dedektöründe ölçülen K_α'dan bozunmanın toplam kinetik enerjisi
          vars: { Ka: { values: [5.39, 5.44, 5.49] }, ans: "Ka * 241 / 237", d1: "Ka", d2: "Ka * 237 / 241", d3: "Ka * 4 / 237", d4: "Ka * 245 / 237" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir duman dedektörünün iyonlaşma odasında amerikyum-241 kaynağı bulunur. Durgun bir Am-241 çekirdeği α parçacığı yayınlayıp neptünyum-237 çekirdeğine dönüşüyor ve α parçacığının kinetik enerjisi K<sub>α</sub> = {Ka} MeV ölçülüyor. Kütleler kütle numaralarıyla orantılı alınırsa, bu bozunmada iki parçacığa aktarılan toplam kinetik enerji kaç MeV'tir?",
            "The ionisation chamber of a smoke detector contains an americium-241 source. An Am-241 nucleus at rest emits an alpha particle and becomes a neptunium-237 nucleus; the kinetic energy of the alpha particle is measured as K<sub>α</sub> = {Ka} MeV. Taking the masses proportional to the mass numbers, what is the total kinetic energy, in MeV, given to the two particles in this decay?",
            "In der Ionisationskammer eines Rauchmelders befindet sich eine Americium-241-Quelle. Ein ruhender Am-241-Kern sendet ein Alphateilchen aus und wird zu einem Neptunium-237-Kern; die kinetische Energie des Alphateilchens wird zu K<sub>α</sub> = {Ka} MeV gemessen. Wie groß ist die gesamte kinetische Energie in MeV, die bei diesem Zerfall auf die beiden Teilchen übergeht, wenn die Massen proportional zu den Massenzahlen sind?")),
          steps: X((w) => [
            w("Momentum korunumu: p<sub>Np</sub> = p<sub>α</sub>; K = p²/2m olduğundan K<sub>Np</sub> = K<sub>α</sub> · 4/237 = {=Ka*4/237:3} MeV.",
              "Momentum conservation: p<sub>Np</sub> = p<sub>α</sub>; since K = p²/2m, K<sub>Np</sub> = K<sub>α</sub> · 4/237 = {=Ka*4/237:3} MeV.",
              "Impulserhaltung: p<sub>Np</sub> = p<sub>α</sub>; wegen K = p²/2m ist K<sub>Np</sub> = K<sub>α</sub> · 4/237 = {=Ka*4/237:3} MeV."),
            w("Toplam: K<sub>α</sub> + K<sub>Np</sub> = {Ka} + {=Ka*4/237:3} = {ans:2} MeV (= K<sub>α</sub> · 241/237).",
              "Total: K<sub>α</sub> + K<sub>Np</sub> = {Ka} + {=Ka*4/237:3} = {ans:2} MeV (= K<sub>α</sub> · 241/237).",
              "Gesamt: K<sub>α</sub> + K<sub>Np</sub> = {Ka} + {=Ka*4/237:3} = {ans:2} MeV (= K<sub>α</sub> · 241/237)."),
          ]),
        },
        { // k3: radon zincirindeki polonyum — Q verili, kurşun çekirdeğin geri tepme enerjisi (keV)
          vars: { p: { values: [1, 2, 3] }, A: "pick(p, 210, 214, 218)", Q: "pick(p, 5.41, 7.83, 6.11)", ans: "4000 * Q / A",
            d1: "4000 * Q / (A - 4)", d2: "1000 * Q / A", d3: "500 * Q", d4: "4000 * Q / (A + 4)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "keV", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Evlerdeki radon gazını ölçen bir α sayacı, radon zincirindeki polonyum çekirdeklerinin bozunmalarını kaydediyor. Durgun bir polonyum-{A} çekirdeği α parçacığı yayınlayarak kurşun-{=A-4} çekirdeğine dönüşüyor; açığa çıkan enerji Q = {Q} MeV'tir. Kütleler kütle numaralarıyla orantılı alınırsa, geri tepen kurşun çekirdeğinin kinetik enerjisi kaç keV'tur?",
            "An alpha counter measuring radon gas in homes records the decays of polonium nuclei in the radon chain. A polonium-{A} nucleus at rest emits an alpha particle and becomes a lead-{=A-4} nucleus; the released energy is Q = {Q} MeV. Taking the masses proportional to the mass numbers, what is the kinetic energy of the recoiling lead nucleus, in keV?",
            "Ein Alphazähler, der Radongas in Wohnungen misst, registriert die Zerfälle von Poloniumkernen der Radonkette. Ein ruhender Polonium-{A}-Kern sendet ein Alphateilchen aus und wird zu einem Blei-{=A-4}-Kern; die frei werdende Energie beträgt Q = {Q} MeV. Wie groß ist die kinetische Energie des zurückgestoßenen Bleikerns in keV, wenn die Massen proportional zu den Massenzahlen sind?")),
          steps: X((w) => [
            w("Momentumlar eşit büyüklükte olduğundan kinetik enerjiler kütlelerle ters orantılı paylaşılır: K<sub>Pb</sub> : K<sub>α</sub> = 4 : {=A-4}.",
              "The momenta are equal in size, so the kinetic energies are shared in inverse proportion to the masses: K<sub>Pb</sub> : K<sub>α</sub> = 4 : {=A-4}.",
              "Die Impulse sind gleich groß, daher teilen sich die kinetischen Energien umgekehrt zu den Massen auf: K<sub>Pb</sub> : K<sub>α</sub> = 4 : {=A-4}."),
            w("K<sub>Pb</sub> = Q · 4/{A} = {Q} MeV · 4/{A} = {=Q*4/A:4} MeV = {ans:1} keV.",
              "K<sub>Pb</sub> = Q · 4/{A} = {Q} MeV · 4/{A} = {=Q*4/A:4} MeV = {ans:1} keV.",
              "K<sub>Pb</sub> = Q · 4/{A} = {Q} MeV · 4/{A} = {=Q*4/A:4} MeV = {ans:1} keV."),
          ]),
        },
        { // k4: mikada pleokroik hale — uranyum zincirinin bir üyesi, Q'dan α enerjisi
          vars: { p: { values: [1, 2, 3] }, A: "pick(p, 238, 234, 230)", Q: "pick(p, 4.27, 4.86, 4.77)", ans: "Q * (A - 4) / A",
            d1: "Q", d2: "Q * 4 / A", d3: "Q * A / (A - 4)", d4: "Q / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "MeV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir granit örneğindeki mika kristalinde, uranyum içeren minik bir kapanımın çevresinde koyu halkalar (pleokroik hale) görülür; her halka bir α yayıcısının α parçacıklarının kristalde durduğu uzaklığı gösterir. İşaretli halkayı, durgun {if:p == 3|toryum|uranyum}-{A} çekirdeklerinin {if:p == 3|radyum|toryum}-{=A-4} çekirdeğine bozunmasında çıkan α parçacıkları oluşturur (Q = {Q} MeV). Kütleler kütle numaralarıyla orantılı alınırsa, bu α parçacıklarının kinetik enerjisi kaç MeV'tir?",
            "In a mica crystal of a granite sample, dark rings (a pleochroic halo) surround a tiny uranium-bearing inclusion; each ring shows how far the alpha particles of one emitter travel in the crystal. The marked ring is made by alpha particles from the decay of {if:p == 3|thorium|uranium}-{A} nuclei at rest into {if:p == 3|radium|thorium}-{=A-4} (Q = {Q} MeV). Taking the masses proportional to the mass numbers, what is the kinetic energy of these alpha particles, in MeV?",
            "In einem Glimmerkristall einer Granitprobe umgeben dunkle Ringe (ein pleochroitischer Hof) einen winzigen uranhaltigen Einschluss; jeder Ring zeigt, wie weit die Alphateilchen eines Strahlers im Kristall fliegen. Der markierte Ring stammt von Alphateilchen aus dem Zerfall ruhender {if:p == 3|Thorium|Uran}-{A}-Kerne in {if:p == 3|Radium|Thorium}-{=A-4} (Q = {Q} MeV). Wie groß ist die kinetische Energie dieser Alphateilchen in MeV, wenn die Massen proportional zu den Massenzahlen sind?")),
          steps: X((w) => [
            w("Ana çekirdek durgun olduğundan ürün çekirdek ile α zıt yönde eşit momentumla ayrılır; K = p²/2m ile K<sub>α</sub> : K<sub>ürün</sub> = {=A-4} : 4.",
              "The parent is at rest, so the daughter and the alpha fly apart with equal and opposite momenta; with K = p²/2m, K<sub>α</sub> : K<sub>daughter</sub> = {=A-4} : 4.",
              "Der Mutterkern ruht, also fliegen Tochterkern und Alphateilchen mit gleich großen, entgegengesetzten Impulsen auseinander; mit K = p²/2m gilt K<sub>α</sub> : K<sub>Tochter</sub> = {=A-4} : 4."),
            w("K<sub>α</sub> = Q · {=A-4}/{A} = {Q} · {=A-4}/{A} = {ans:2} MeV.",
              "K<sub>α</sub> = Q · {=A-4}/{A} = {Q} · {=A-4}/{A} = {ans:2} MeV.",
              "K<sub>α</sub> = Q · {=A-4}/{A} = {Q} · {=A-4}/{A} = {ans:2} MeV."),
          ]),
        },
        { // k5: uzay sondası RTG'sinde Pu-238 — α ya da geri tepen U-234 çekirdeğinin enerjisi
          vars: { s: { values: [1, 2] }, Q: 5.59, ans: "if(s == 1, Q * 234 / 238, Q * 4 / 238)", d1: "if(s == 1, Q * 4 / 238, Q * 234 / 238)", d2: "Q", d3: "Q / 2",
            d4: "if(s == 1, Q * 238 / 234, Q * 4 / 234)" },
          answer: "ans", unit: "MeV", decimals: 3,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir uzay sondasının radyoizotop termoelektrik üretecinde (RTG) plütonyum-238 yakıtı bulunur. Durgun bir Pu-238 çekirdeği α parçacığı yayınlayarak uranyum-234 çekirdeğine dönüşüyor; açığa çıkan enerji Q = {Q} MeV'tir. Kütleler kütle numaralarıyla orantılı alınırsa, {if:s == 1|α parçacığının|geri tepen uranyum-234 çekirdeğinin} kinetik enerjisi kaç MeV'tir?",
            "The radioisotope thermoelectric generator (RTG) of a space probe contains plutonium-238 fuel. A Pu-238 nucleus at rest emits an alpha particle and becomes a uranium-234 nucleus; the released energy is Q = {Q} MeV. Taking the masses proportional to the mass numbers, what is the kinetic energy, in MeV, of {if:s == 1|the alpha particle|the recoiling uranium-234 nucleus}?",
            "Der Radionuklidgenerator (RTG) einer Raumsonde enthält Plutonium-238 als Brennstoff. Ein ruhender Pu-238-Kern sendet ein Alphateilchen aus und wird zu einem Uran-234-Kern; die frei werdende Energie beträgt Q = {Q} MeV. Wie groß ist die kinetische Energie {if:s == 1|des Alphateilchens|des zurückgestoßenen Uran-234-Kerns} in MeV, wenn die Massen proportional zu den Massenzahlen sind?")),
          steps: X((w) => [
            w("Momentum korunumu: m<sub>α</sub>v<sub>α</sub> = m<sub>U</sub>v<sub>U</sub>; K = p²/2m olduğundan K<sub>α</sub> : K<sub>U</sub> = 234 : 4 ve K<sub>α</sub> + K<sub>U</sub> = Q.",
              "Momentum conservation: m<sub>α</sub>v<sub>α</sub> = m<sub>U</sub>v<sub>U</sub>; since K = p²/2m, K<sub>α</sub> : K<sub>U</sub> = 234 : 4 and K<sub>α</sub> + K<sub>U</sub> = Q.",
              "Impulserhaltung: m<sub>α</sub>v<sub>α</sub> = m<sub>U</sub>v<sub>U</sub>; wegen K = p²/2m gilt K<sub>α</sub> : K<sub>U</sub> = 234 : 4 und K<sub>α</sub> + K<sub>U</sub> = Q."),
            w("{if:s == 1|K<sub>α</sub> = Q · 234/238|K<sub>U</sub> = Q · 4/238} = {Q} · {if:s == 1|234|4}/238 = {ans:3} MeV.",
              "{if:s == 1|K<sub>α</sub> = Q · 234/238|K<sub>U</sub> = Q · 4/238} = {Q} · {if:s == 1|234|4}/238 = {ans:3} MeV.",
              "{if:s == 1|K<sub>α</sub> = Q · 234/238|K<sub>U</sub> = Q · 4/238} = {Q} · {if:s == 1|234|4}/238 = {ans:3} MeV."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-atom-foton-geri-tepme-zor: foton momentumu (p = E/c = h/λ) → atomun geri tepmesi (momentum korunumu) ----------
  { // aile atom-geri-tepme
    // foton: xa'dan xb'ye giden dalgalı ok (yatay)
    const foton = (f, xa, y, xb, et) => {
      const d = xb > xa ? 1 : -1, L = Math.abs(xb - xa) - 10;
      return f.wave(Math.min(xa, xb - d * 10), y, 12, 4, L) + f.arrow(xb - d * 11, y, xb, y, "acc", 8) + (et ? f.text((xa + xb) / 2, y - 14, et, { halo: true, size: 12 }) : "");
    };
    const atom = (f, x, y, r, et) => f.circle(x, y, r, "lamp") + f.text(x, y, et, { size: r > 13 ? 12 : 10, cls: "b" });
    const UST = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
    const nk = (A, X) => String(A).split("").map((c) => UST[c]).join("") + X;
    const figs = {
      1: (v, f) => { // hidrojen düzeyleri: n → 1 yayınma; sağda geri tepen atom ve foton
        const s = f.svg(340, 190), x = 84, y = 20, w = 92, h = 150;
        const D = [[-13.6, "n = 1"], [-3.4, "n = 2"]]; if (v.n > 2) D.push([Math.round(-1360 / (v.n * v.n)) / 100, "n = " + v.n]); // yalnız ilgili düzeyler (n = 3, 4 ölçekte üst üste biner)
        s.add(f.enerjiDuzeyleri({ x, y, w, h, duzeyler: D, gecisler: [[D.length - 1, 0, ""]], Emin: -13.6, Emax: -0.85 }));
        s.add(atom(f, 262, 120, 15, "H"), foton(f, 280, 120, 334), f.arrow(244, 120, 212, 120, "ln", 8), f.text(226, 102, "v = ?", { halo: true, size: 12 }),
          f.text(266, 70, FC(f, "durgun atom", "atom at rest", "ruhendes Atom"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // sodyum lambası; tek atom foton yayınlıyor
        const s = f.svg(340, 170);
        s.add(f.circle(54, 82, 30, "lamp"), f.rect(42, 112, 24, 22, "obj", 3), f.text(54, 152, FC(f, "sodyum lambası", "sodium lamp", "Natriumlampe"), { cls: "mut", size: 11 }),
          f.line(84, 82, 110, 82, "thin"), f.circle(178, 82, 46, "ghost"));
        s.add(atom(f, 178, 82, 14, nk(23, "Na")), foton(f, 196, 82, 290, "λ = " + f.n(v.lam) + " nm"), f.arrow(160, 82, 132, 82, "ln", 8), f.text(146, 64, "v = ?", { halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // lazer soğutma: atom lazere doğru v₀ ile gidiyor, fotonları karşıdan soğuruyor
        const s = f.svg(340, 170);
        s.add(f.rect(10, 30, 240, 110, "ghost", 10), f.text(130, 156, FC(f, "vakum odası", "vacuum chamber", "Vakuumkammer"), { cls: "mut", size: 11 }));
        s.add(atom(f, 70, 86, 14, nk(87, "Rb")), f.arrow(88, 86, 130, 86, "ln", 8), f.text(110, 68, "v_0 = " + f.n(v.v0) + " m/s", { halo: true, size: 12 }));
        s.add(f.rect(262, 72, 66, 28, "obj", 4), f.text(295, 86, FC(f, "lazer", "laser", "Laser"), { size: 11 }), foton(f, 258, 86, 150),
          f.text(296, 56, "λ = " + f.n(780) + " nm", { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // Mössbauer: serbest kaynak çekirdek, gama fotonu soğurucuya ve dedektöre
        const s = f.svg(340, 160), A = v.A, X = v.p === 1 ? "Fe" : v.p === 2 ? "Sn" : "Kr";
        s.add(atom(f, 70, 74, 16, nk(A, X)), foton(f, 90, 74, 210, "E_γ = " + f.n(v.E) + " keV"), f.arrow(50, 74, 18, 74, "ln", 8), f.text(34, 104, "E_R = ?", { halo: true, size: 12 }),
          f.rect(220, 44, 12, 60, "obj", 2), f.text(226, 120, FC(f, "soğurucu", "absorber", "Absorber"), { cls: "mut", size: 11 }),
          f.rect(262, 52, 58, 44, "obj", 6), f.text(291, 74, FC(f, "dedektör", "detector", "Detektor"), { size: 10 }), f.line(232, 74, 262, 74, "dash"),
          f.text(70, 26, FC(f, "serbest atom", "free atom", "freies Atom"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // cıva atomu: temel hâlden n. düzeye soğurma; foton soldan gelir
        const s = f.svg(340, 180), x = 78, y = 24, w = 96, h = 140;
        s.add(f.enerjiDuzeyleri({ x, y, w, h, duzeyler: [[-10.4, "n = 1"], [-5.5, "n = 2"], [-3.7, "n = 3"]], gecisler: [[0, v.n - 1, ""]], Emin: -10.4, Emax: -3.7 }));
        s.add(foton(f, 222, 112, 264), atom(f, 282, 112, 15, nk(v.A, "Hg")), f.arrow(300, 112, 332, 112, "ln", 8), f.text(316, 94, "v = ?", { halo: true, size: 12 }),
          f.text(282, 62, FC(f, "başta durgun", "initially at rest", "anfangs in Ruhe"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    // ortak sabitler (metinde verilir): h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s, 1 eV = 1,6·10⁻¹⁹ J, 1 u = 1,66·10⁻²⁷ kg
    const SAB = ["(h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s, 1 eV = 1,6·10⁻¹⁹ J, 1 u = 1,66·10⁻²⁷ kg)", "(h = 6.63·10⁻³⁴ J·s, c = 3·10⁸ m/s, 1 eV = 1.6·10⁻¹⁹ J, 1 u = 1.66·10⁻²⁷ kg)", "(h = 6,63·10⁻³⁴ J·s, c = 3·10⁸ m/s, 1 eV = 1,6·10⁻¹⁹ J, 1 u = 1,66·10⁻²⁷ kg)"];
    QB.add({
      id: "fiz12-atom-foton-geri-tepme-zor", subject: "fizik", topic: "atom", grade: 12, level: 3,
      aile: "atom-geri-tepme", outcome: "FİZ.12.4.7",
      celdiriciIsaret: true,
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1: hidrojen Lyman çizgisi — düzey farkı → foton momentumu → atomun geri tepme sürati
          vars: { n: { values: [2, 3, 4] }, E: "13.6 * (1 - 1 / (n * n))", p27: "E * 1.6e-19 / 3e8 * 1e27", ans: "p27 / 1.66",
            d1: "2 * ans", d2: "ans / 2", d3: "sqrt(2 * E * 1.6e-19 / 1.66e-27)", d4: "13.6 / (n * n) * 1.6e-19 / 3e8 / 1.66e-27" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Yıldızlararası gazdaki durgun bir hidrojen atomunun elektronu n = {n} düzeyinden doğrudan temel hâle (n = 1) inerek tek bir foton yayınlıyor (E<sub>n</sub> = −13,6/n² eV). Hidrojen atomunun kütlesi 1 u alınırsa atom, fotonun ters yönünde kaç m/s süratle geri teper? " + SAB[0],
            "The electron of a hydrogen atom at rest in interstellar gas drops directly from level n = {n} to the ground state (n = 1) and emits a single photon (E<sub>n</sub> = −13.6/n² eV). Taking the mass of the hydrogen atom as 1 u, with what speed, in m/s, does the atom recoil opposite to the photon? " + SAB[1],
            "Das Elektron eines ruhenden Wasserstoffatoms im interstellaren Gas fällt direkt vom Niveau n = {n} in den Grundzustand (n = 1) und sendet ein einzelnes Photon aus (E<sub>n</sub> = −13,6/n² eV). Mit welcher Geschwindigkeit in m/s rückt das Atom entgegen dem Photon zurück, wenn seine Masse 1 u beträgt? " + SAB[2])),
          steps: X((w) => [
            w("1. adım (foton): E = 13,6·(1 − 1/{n}²) = {E:2} eV = {=E*1.6:3}·10⁻¹⁹ J; momentumu p = E/c = {p27:3}·10⁻²⁷ kg·m/s.",
              "Step 1 (photon): E = 13.6·(1 − 1/{n}²) = {E:2} eV = {=E*1.6:3}·10⁻¹⁹ J; its momentum is p = E/c = {p27:3}·10⁻²⁷ kg·m/s.",
              "Schritt 1 (Photon): E = 13,6·(1 − 1/{n}²) = {E:2} eV = {=E*1.6:3}·10⁻¹⁹ J; Impuls p = E/c = {p27:3}·10⁻²⁷ kg·m/s."),
            w("2. adım (momentum korunumu): başta toplam momentum sıfır, atomun momentumu fotonunkine eşit ve zıt: v = p/M = {p27:3}·10⁻²⁷ / 1,66·10⁻²⁷ = {ans:2} m/s.",
              "Step 2 (momentum conservation): the total momentum is zero at first, so the atom's momentum is equal and opposite to the photon's: v = p/M = {p27:3}·10⁻²⁷ / 1.66·10⁻²⁷ = {ans:2} m/s.",
              "Schritt 2 (Impulserhaltung): Der Gesamtimpuls ist anfangs null, der Impuls des Atoms ist gleich groß und entgegengesetzt: v = p/M = {p27:3}·10⁻²⁷ / 1,66·10⁻²⁷ = {ans:2} m/s."),
          ]),
        },
        { // k2: sodyum lambası çizgisi — dalga boyundan momentum, sodyum-23 atomunun geri tepmesi (cm/s)
          vars: { lam: { values: [330, 589, 819] }, p27: "6.63e-34 / (lam * 1e-9) * 1e27", ans: "p27 / (23 * 1.66) * 100",
            d1: "2 * ans", d2: "ans / 2", d3: "23 * ans", d4: "100 * sqrt(2 * 1240 / lam * 1.6e-19 / (23 * 1.66e-27))" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "cm/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir sodyum buharı lambasında durgun kabul edilen bir sodyum-23 atomu, tayftaki λ = {lam} nm'lik çizgiye ait tek bir foton yayınlıyor. Atomun kütlesi 23 u olduğuna göre atom kaç cm/s süratle geri teper? " + SAB[0],
            "In a sodium vapour lamp a sodium-23 atom, taken to be at rest, emits a single photon of the λ = {lam} nm line of the spectrum. The mass of the atom is 23 u. With what speed, in cm/s, does the atom recoil? " + SAB[1],
            "In einer Natriumdampflampe sendet ein als ruhend angenommenes Natrium-23-Atom ein einzelnes Photon der Spektrallinie λ = {lam} nm aus. Die Masse des Atoms beträgt 23 u. Mit welcher Geschwindigkeit in cm/s rückt das Atom zurück? " + SAB[2])),
          steps: X((w) => [
            w("1. adım (foton): p = h/λ = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {p27:3}·10⁻²⁷ kg·m/s.",
              "Step 1 (photon): p = h/λ = 6.63·10⁻³⁴ / ({lam}·10⁻⁹) = {p27:3}·10⁻²⁷ kg·m/s.",
              "Schritt 1 (Photon): p = h/λ = 6,63·10⁻³⁴ / ({lam}·10⁻⁹) = {p27:3}·10⁻²⁷ kg·m/s."),
            w("2. adım (momentum korunumu): M = 23·1,66·10⁻²⁷ = {=23*1.66:2}·10⁻²⁷ kg; v = p/M = {=ans/100:4} m/s = {ans:2} cm/s.",
              "Step 2 (momentum conservation): M = 23·1.66·10⁻²⁷ = {=23*1.66:2}·10⁻²⁷ kg; v = p/M = {=ans/100:4} m/s = {ans:2} cm/s.",
              "Schritt 2 (Impulserhaltung): M = 23·1,66·10⁻²⁷ = {=23*1.66:2}·10⁻²⁷ kg; v = p/M = {=ans/100:4} m/s = {ans:2} cm/s."),
          ]),
        },
        { // k3: lazer soğutma — her soğurmada hız değişimi, durdurmak için gereken foton sayısı
          vars: { v0: { values: [150, 200, 250, 300] }, dv: "6.63e-34 / (780e-9 * 87 * 1.66e-27)", ans: "v0 / dv / 1e4",
            d1: "ans / 2", d2: "2 * ans", d3: "ans * 85 / 87", d4: "1000 * ans" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: { tr: "· 10⁴ foton", en: "· 10⁴ photons", de: "· 10⁴ Photonen" }, decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir lazer soğutma deneyinde v<sub>0</sub> = {v0} m/s süratle giden bir rubidyum-87 atomuna, tam karşıdan λ = 780 nm'lik lazer ışığı gönderiliyor. Atom her soğurduğu fotonun momentumunu alır; sonradan rastgele yönlerde yayınladığı fotonların ortalama etkisi sıfırdır. Atomu durdurmak için yaklaşık kaç foton soğurması gerekir? (Atomun kütlesi 87 u) " + SAB[0],
            "In a laser cooling experiment, laser light of λ = 780 nm is sent head-on against a rubidium-87 atom moving at v<sub>0</sub> = {v0} m/s. The atom takes up the momentum of every photon it absorbs; the photons it later emits in random directions have no net effect on average. About how many photons must the atom absorb to stop? (Mass of the atom: 87 u) " + SAB[1],
            "In einem Laserkühlungsexperiment wird Laserlicht mit λ = 780 nm frontal auf ein Rubidium-87-Atom gerichtet, das sich mit v<sub>0</sub> = {v0} m/s bewegt. Das Atom übernimmt den Impuls jedes absorbierten Photons; die später in zufällige Richtungen ausgesandten Photonen wirken im Mittel nicht. Wie viele Photonen muss das Atom etwa absorbieren, um zum Stillstand zu kommen? (Masse des Atoms: 87 u) " + SAB[2])),
          steps: X((w) => [
            w("1. adım (tek soğurma): p = h/λ = 6,63·10⁻³⁴ / 780·10⁻⁹ = {=6.63/7.8:3}·10⁻²⁷ kg·m/s; M = 87·1,66·10⁻²⁷ kg olduğundan her fotonda hız Δv = p/M = {=dv*1000:2}·10⁻³ m/s azalır.",
              "Step 1 (one absorption): p = h/λ = 6.63·10⁻³⁴ / 780·10⁻⁹ = {=6.63/7.8:3}·10⁻²⁷ kg·m/s; with M = 87·1.66·10⁻²⁷ kg each photon lowers the speed by Δv = p/M = {=dv*1000:2}·10⁻³ m/s.",
              "Schritt 1 (eine Absorption): p = h/λ = 6,63·10⁻³⁴ / 780·10⁻⁹ = {=6.63/7.8:3}·10⁻²⁷ kg·m/s; mit M = 87·1,66·10⁻²⁷ kg sinkt die Geschwindigkeit pro Photon um Δv = p/M = {=dv*1000:2}·10⁻³ m/s."),
            w("2. adım (durma): N = v<sub>0</sub>/Δv = {v0} / {=dv*1000:2}·10⁻³ ≈ {ans:2}·10⁴ foton.",
              "Step 2 (stopping): N = v<sub>0</sub>/Δv = {v0} / {=dv*1000:2}·10⁻³ ≈ {ans:2}·10⁴ photons.",
              "Schritt 2 (Stillstand): N = v<sub>0</sub>/Δv = {v0} / {=dv*1000:2}·10⁻³ ≈ {ans:2}·10⁴ Photonen."),
          ]),
        },
        { // k4: Mössbauer gama kaynağı — serbest çekirdeğin geri tepme kinetik enerjisi (10⁻³ eV)
          vars: { p: { values: [1, 2, 3] }, A: "pick(p, 57, 119, 83)", E: "pick(p, 14.4, 23.9, 9.4)", p24: "E * 1000 * 1.6e-19 / 3e8 * 1e24",
            ans: "(p24 * 1e-24) ^ 2 / (2 * A * 1.66e-27) / 1.6e-19 * 1000", d1: "2 * ans", d2: "ans / 2", d3: "A * ans", d4: "1000 * ans" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "meV", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Mössbauer spektroskopisinde kullanılan serbest ve durgun bir {if:p == 1|demir|{if:p == 2|kalay|kripton}}-{A} atomunun çekirdeği E<sub>γ</sub> = {E} keV enerjili bir gama fotonu yayınlıyor. Atomun kütlesi {A} u olduğuna göre geri tepen atomun kinetik enerjisi kaç meV'tur (1 meV = 10⁻³ eV)? " + SAB[0],
            "In Mössbauer spectroscopy, the nucleus of a free {if:p == 1|iron|{if:p == 2|tin|krypton}}-{A} atom at rest emits a gamma photon of energy E<sub>γ</sub> = {E} keV. The mass of the atom is {A} u. What is the kinetic energy of the recoiling atom, in meV (1 meV = 10⁻³ eV)? " + SAB[1],
            "In der Mößbauer-Spektroskopie sendet der Kern eines freien, ruhenden {if:p == 1|Eisen|{if:p == 2|Zinn|Krypton}}-{A}-Atoms ein Gammaphoton der Energie E<sub>γ</sub> = {E} keV aus. Die Masse des Atoms beträgt {A} u. Wie groß ist die kinetische Energie des zurückgestoßenen Atoms in meV (1 meV = 10⁻³ eV)? " + SAB[2])),
          steps: X((w) => [
            w("1. adım (foton): E<sub>γ</sub> = {E}·10³ eV = {=E*1.6:3}·10⁻¹⁶ J; p = E<sub>γ</sub>/c = {p24:3}·10⁻²⁴ kg·m/s. Atom aynı büyüklükte momentumla geri teper.",
              "Step 1 (photon): E<sub>γ</sub> = {E}·10³ eV = {=E*1.6:3}·10⁻¹⁶ J; p = E<sub>γ</sub>/c = {p24:3}·10⁻²⁴ kg·m/s. The atom recoils with a momentum of the same size.",
              "Schritt 1 (Photon): E<sub>γ</sub> = {E}·10³ eV = {=E*1.6:3}·10⁻¹⁶ J; p = E<sub>γ</sub>/c = {p24:3}·10⁻²⁴ kg·m/s. Das Atom erhält einen gleich großen Rückstoßimpuls."),
            w("2. adım (geri tepme enerjisi): E<sub>R</sub> = p²/2M = ({p24:3}·10⁻²⁴)² / (2·{A}·1,66·10⁻²⁷) = {=ans*1.6:3}·10⁻²² J = {ans:2}·10⁻³ eV = {ans:2} meV.",
              "Step 2 (recoil energy): E<sub>R</sub> = p²/2M = ({p24:3}·10⁻²⁴)² / (2·{A}·1.66·10⁻²⁷) = {=ans*1.6:3}·10⁻²² J = {ans:2}·10⁻³ eV = {ans:2} meV.",
              "Schritt 2 (Rückstoßenergie): E<sub>R</sub> = p²/2M = ({p24:3}·10⁻²⁴)² / (2·{A}·1,66·10⁻²⁷) = {=ans*1.6:3}·10⁻²² J = {ans:2}·10⁻³ eV = {ans:2} meV."),
          ]),
        },
        { // k5: cıva atomu UV fotonu soğuruyor — düzey farkından momentum, atom fotonun yönünde hareket eder (mm/s)
          vars: { n: { values: [2, 3] }, A: { values: [198, 200, 202] }, E: "pick(n - 1, 4.9, 6.7)", Eu: "pick(n - 1, 5.5, 3.7)", p27: "E * 1.6e-19 / 3e8 * 1e27",
            ans: "p27 / (A * 1.66) * 1000", d1: "2 * ans", d2: "ans / 2", d3: "ans * Eu / E", d4: "ans * 10.4 / E" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "mm/s", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Mikrop öldürücü bir UV lambasının ışığı, durgun ve temel hâldeki bir cıva-{A} atomuna geliyor. Atom bir fotonu soğurarak şekildeki n = 1 düzeyinden n = {n} düzeyine uyarılıyor. Atomun kütlesi {A} u olduğuna göre soğurmadan sonra atom fotonun geliş yönünde kaç mm/s süratle hareket eder? " + SAB[0],
            "The light of a germicidal UV lamp falls on a mercury-{A} atom at rest in its ground state. By absorbing one photon the atom is excited from level n = 1 to level n = {n} shown in the figure. The mass of the atom is {A} u. With what speed, in mm/s, does the atom move in the photon's direction after the absorption? " + SAB[1],
            "Das Licht einer keimtötenden UV-Lampe trifft auf ein ruhendes Quecksilber-{A}-Atom im Grundzustand. Durch Absorption eines Photons wird das Atom vom Niveau n = 1 auf das Niveau n = {n} der Abbildung angeregt. Die Masse des Atoms beträgt {A} u. Mit welcher Geschwindigkeit in mm/s bewegt sich das Atom nach der Absorption in Richtung des Photons? " + SAB[2])),
          steps: X((w) => [
            w("1. adım (foton): soğurulan enerji düzey farkıdır: E = −{Eu} − (−10,4) = {E} eV = {=E*1.6:2}·10⁻¹⁹ J; p = E/c = {p27:3}·10⁻²⁷ kg·m/s.",
              "Step 1 (photon): the absorbed energy is the level difference: E = −{Eu} − (−10.4) = {E} eV = {=E*1.6:2}·10⁻¹⁹ J; p = E/c = {p27:3}·10⁻²⁷ kg·m/s.",
              "Schritt 1 (Photon): Die absorbierte Energie ist die Niveaudifferenz: E = −{Eu} − (−10,4) = {E} eV = {=E*1.6:2}·10⁻¹⁹ J; p = E/c = {p27:3}·10⁻²⁷ kg·m/s."),
            w("2. adım (momentum korunumu): fotonun momentumu atoma geçer: v = p/M = {p27:3}·10⁻²⁷ / ({A}·1,66·10⁻²⁷) = {=ans/1000:5} m/s = {ans:2} mm/s.",
              "Step 2 (momentum conservation): the photon's momentum passes to the atom: v = p/M = {p27:3}·10⁻²⁷ / ({A}·1.66·10⁻²⁷) = {=ans/1000:5} m/s = {ans:2} mm/s.",
              "Schritt 2 (Impulserhaltung): Der Photonenimpuls geht auf das Atom über: v = p/M = {p27:3}·10⁻²⁷ / ({A}·1,66·10⁻²⁷) = {=ans/1000:5} m/s = {ans:2} mm/s."),
          ]),
        },
      ],
    });
  }
})();
