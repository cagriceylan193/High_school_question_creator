// FİZİK · dalga (12. sınıf) — çoktan seçmeli kalıplar (#111, aile44-12).
//   Young çift yarıkta saçak aralığı Δx = L·λ/d (doğrudan ve ters); eş fazlı iki radyo/mikrodalga vericisinde yol farkı ve girişim;
//   çift yarıkta tek yarık kırınımı zarfı ile kayıp (eksik) saçaklar (a·sinθ = λ, d/a, merkezî zarftaki saçak sayısı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile44-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  // ayri: ifadelerin k ondalığa yuvarlanmış değerleri birbirinden farklı olsun (şıklar çakışmasın)
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  // yd: cevap yuvarlama sınırında (…5) olmasın
  const yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;

  // ---- ortak: çift yarık düzeneği, yandan görünüş (YC: merkez doğrusu) ----
  // o: {kaynak: "isaretci" | "lazer" | "lamba" | "led", xs (perde x), duvar (true: taramalı duvar), lamEt, dEt, LEt, perdeEt,
  //     per (aydınlık saçak aralığı px; 0 → saçak çizilmez), m (kayıp sıra: m'nin katları çizilmez; 0 → yok)}
  const YC = 98, XB = 120;
  const yandan = (f, o) => {
    const s = f.svg(340, 204), xs = o.xs, g = 7;
    if (o.kaynak === "isaretci") s.add(f.rect(10, YC - 6, 60, 12, "obj", 6), f.rect(30, YC - 9, 10, 3, "obj", 1));
    else if (o.kaynak === "lamba") s.add(f.ampul(24, YC, 13), f.rect(48, YC - 16, 8, 32, "lamp", 2), f.rect(62, YC - 20, 6, 40, "obj", 1));
    else if (o.kaynak === "led") s.add(f.path(`M 14 ${YC + 9} L 14 ${YC - 3} A 9 9 0 0 1 32 ${YC - 3} L 32 ${YC + 9} Z`, "obj"), f.line(19, YC + 9, 19, YC + 22), f.line(27, YC + 9, 27, YC + 18),
      f.rect(50, YC - 18, 8, 36, "lamp", 2));
    else s.add(f.rect(8, YC - 10, 54, 20, "obj", 3), f.rect(62, YC - 4, 6, 8, "obj", 1));
    s.add(f.arrow(o.kaynak === "isaretci" ? 74 : 72, YC, XB - 5, YC, "acc", 7));
    s.add(f.line(XB, 30, XB, YC - g - 2, "ln thick"), f.line(XB, YC - g + 2, XB, YC + g - 2, "ln thick"), f.line(XB, YC + g + 2, XB, 166, "ln thick"));
    s.add(o.duvar ? f.duvar(xs, 30, 166, 1) : f.line(xs, 30, xs, 166, "screen"), f.dashed(XB, YC, xs - 18, YC));
    if (o.per) for (let j = -12; j <= 12; j++) {
      const y = YC + j * o.per; if (y < 34 || y > 162) continue;
      if (o.m && j !== 0 && j % o.m === 0) continue;
      s.add(f.line(xs - 3, y, xs - 15, y, "plot"));
    }
    if (o.lamEt) s.add(f.text(40, YC - 28, o.lamEt, { halo: true, size: 12 }));
    if (o.dEt) s.add(f.text(XB, 18, o.dEt, { halo: true, size: 12 }));
    if (o.LEt) s.add(f.dimH(XB, xs, 192, o.LEt, false, true));
    if (o.perdeEt) s.add(f.text(xs, 18, o.perdeEt, { cls: "mut", size: 11, halo: true }));
    return s;
  };

  // ---------- fiz12-dalga-young-sacak-arasi-kolay: Young çift yarıkta Δx = L·λ/d (doğrudan ve ters) ----------
  { // aile dalga-young-sacak
    const pxDx = (dx) => Math.max(8, Math.min(22, 4 + 1.7 * dx)); // saçak aralığı mm → px (ölçekli, sınırlı)
    const figs = {
      1: (v, f) => { // kırmızı lazer işaretçi, sınıf duvarı
        const xs = 170 + 24 * v.L, per = pxDx(v.ans), s = yandan(f, { kaynak: "isaretci", xs, duvar: true, per, lamEt: "λ = " + f.n(v.lam) + " nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "duvar", "wall", "Wand") });
        s.add(f.dimV(xs + 18, YC, YC + per, "Δx = ?"));
        return s;
      },
      2: (v, f) => { // yeşil lazer + perde: Δx ölçülmüş, d soruluyor
        const xs = 160 + 30 * v.L, per = pxDx(v.dx), s = yandan(f, { kaynak: "lazer", xs, per, lamEt: "λ = 532 nm", dEt: "d = ?", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.dimV(xs + 10, YC, YC + per, "Δx"), f.text(xs + 4, YC + per + 30, "Δx = " + f.n(v.dx, 2) + " mm", { a: "start", halo: true, size: 12 }));
        return s;
      },
      3: (v, f) => { // sodyum lambası + çift yarık slaytı: perde uzaklığı soruluyor
        const xs = 236, per = pxDx(4 * v.dx), s = yandan(f, { kaynak: "lamba", xs, per, lamEt: "λ = 589 nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = ?", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.dimV(xs + 10, YC, YC + per, "Δx"), f.text(xs + 4, YC + per + 30, "Δx = " + f.n(v.dx) + " mm", { a: "start", halo: true, size: 12 }), f.text(62, YC + 34, FC(f, "filtre", "filter", "Filter"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // mavi LED + filtre: ±n. aydınlık saçaklar arası uzaklık
        const xs = 170 + 30 * v.L, per = Math.min(66 / v.n, pxDx(v.dx)), s = yandan(f, { kaynak: "led", xs, per, lamEt: "λ = 470 nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.dot(xs - 9, YC - v.n * per, 3.5), f.dot(xs - 9, YC + v.n * per, 3.5), f.dimV(xs + 10, YC - v.n * per, YC + v.n * per, "?"),
          f.text(54, YC + 34, FC(f, "filtre", "filter", "Filter"), { cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // etiketsiz lazer: merkez ile N. aydınlık arası cetvelle ölçülüyor
        const per = Math.min(64 / v.N, pxDx(v.y / v.N)), xs = 150 + 20 * v.L, s = yandan(f, { kaynak: "lazer", xs, per, lamEt: "λ = ?", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        s.add(f.dot(xs - 9, YC, 3.5), f.dot(xs - 9, YC - v.N * per, 3.5), f.text(xs - 26, YC, "0", { halo: true, size: 11 }), f.text(xs - 26, YC - v.N * per, v.N + ".", { halo: true, size: 11 }),
          f.dimV(xs + 10, YC - v.N * per, YC, "y = " + f.n(v.y, 2) + " mm"));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-young-sacak-arasi-kolay", subject: "fizik", topic: "dalga", grade: 12, level: 1,
      aile: "dalga-young-sacak", outcome: "FİZ.12.3.3",
      celdiriciIsaret: true,
      unit: "mm", decimals: 2,
      scenarios: [
        { // k1: kırmızı lazer işaretçi + duvar — saçak aralığı
          vars: { lam: { values: [635, 650] }, d: { values: [0.2, 0.25, 0.3] }, L: { values: [2, 2.5, 3] }, ans: "lam * L / (1000 * d)",
            d1: "ans / 2", d2: "2 * ans", d3: "10 * ans", d4: "lam * d / (1000 * L)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "mm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir öğrenci, dalga boyu λ = {lam} nm olan kırmızı lazer işaretçisini, yarıkları arası d = {d} mm olan bir çift yarığa doğrultuyor. Yarıklardan L = {L} m uzaktaki sınıf duvarında aydınlık ve karanlık saçaklar oluşuyor. Duvardaki ardışık iki aydınlık saçağın ortaları arasındaki uzaklık Δx kaç mm'dir?",
            "A student points a red laser pointer of wavelength λ = {lam} nm at a double slit with slit separation d = {d} mm. Bright and dark fringes form on the classroom wall L = {L} m from the slits. What is the distance Δx between the centres of two adjacent bright fringes on the wall, in mm?",
            "Eine Schülerin richtet einen roten Laserpointer der Wellenlänge λ = {lam} nm auf einen Doppelspalt mit dem Spaltabstand d = {d} mm. An der Klassenzimmerwand im Abstand L = {L} m entstehen helle und dunkle Streifen. Wie groß ist der Abstand Δx zwischen den Mitten zweier benachbarter heller Streifen an der Wand in mm?")),
          steps: X((w) => [
            w("Saçak aralığı Δx = L·λ/d; birimleri metreye çevir: λ = {lam}·10⁻⁹ m, d = {d}·10⁻³ m.",
              "Fringe spacing Δx = L·λ/d; convert to metres: λ = {lam}·10⁻⁹ m, d = {d}·10⁻³ m.",
              "Streifenabstand Δx = L·λ/d; in Meter umrechnen: λ = {lam}·10⁻⁹ m, d = {d}·10⁻³ m."),
            w("Δx = {L} · {lam}·10⁻⁹ / ({d}·10⁻³) = {ans:2}·10⁻³ m = {ans:2} mm.",
              "Δx = {L} · {lam}·10⁻⁹ / ({d}·10⁻³) = {ans:2}·10⁻³ m = {ans:2} mm.",
              "Δx = {L} · {lam}·10⁻⁹ / ({d}·10⁻³) = {ans:2}·10⁻³ m = {ans:2} mm."),
          ]),
        },
        { // k2: ters — yeşil lazer + perde, ölçülen Δx'ten yarık aralığı d
          vars: { d: { values: [0.1, 0.15, 0.2, 0.25] }, L: { values: [1.5, 2, 2.5] }, dx: "532 * L / (1000 * d)",
            d1: "2 * d", d2: "d / 2", d3: "10 * d", d4: "1000 * dx / (532 * L)" },
          where: [...ayri(["d", "d1", "d2", "d3", "d4"], 2)],
          answer: "d", unit: "mm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir optik masasında λ = 532 nm'lik yeşil lazer ışığı, yarık aralığı bilinmeyen bir çift yarıktan geçiyor. Yarıklardan L = {L} m uzaktaki perdede ardışık iki aydınlık saçak arası Δx = {dx:2} mm ölçülüyor. Yarıklar arası uzaklık d kaç mm'dir?",
            "On an optical bench, green laser light of λ = 532 nm passes through a double slit of unknown slit separation. On a screen L = {L} m from the slits the distance between two adjacent bright fringes is measured as Δx = {dx:2} mm. What is the slit separation d, in mm?",
            "Auf einer optischen Bank fällt grünes Laserlicht mit λ = 532 nm durch einen Doppelspalt mit unbekanntem Spaltabstand. Auf einem Schirm im Abstand L = {L} m von den Spalten misst man zwischen zwei benachbarten hellen Streifen Δx = {dx:2} mm. Wie groß ist der Spaltabstand d in mm?")),
          steps: X((w) => [
            w("Δx = L·λ/d bağıntısından d = L·λ/Δx.",
              "From Δx = L·λ/d it follows that d = L·λ/Δx.",
              "Aus Δx = L·λ/d folgt d = L·λ/Δx."),
            w("d = {L} · 532·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d:2}·10⁻³ m = {d:2} mm.",
              "d = {L} · 532·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d:2}·10⁻³ m = {d:2} mm.",
              "d = {L} · 532·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d:2}·10⁻³ m = {d:2} mm."),
          ]),
        },
        { // k3: sodyum lambası + çift yarık slaytı — istenen saçak aralığı için perde uzaklığı L
          vars: { d: { values: [0.4, 0.5, 0.6] }, dx: { values: [1, 1.2, 1.5] }, ans: "dx * d * 1000 / 589",
            d1: "2 * ans", d2: "ans / 2", d3: "10 * ans", d4: "dx * 589 / (1000 * d)" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 2), yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir sodyum lambasının sarı ışığı (λ = 589 nm) bir filtre ve yarık aralığı d = {d} mm olan bir çift yarık slaytından geçiriliyor. Perdedeki ardışık aydınlık saçaklar arasındaki uzaklığın Δx = {dx} mm olması isteniyor. Perde çift yarıktan kaç m uzağa konmalıdır?",
            "The yellow light of a sodium lamp (λ = 589 nm) is passed through a filter and a double-slit slide with slit separation d = {d} mm. The distance between adjacent bright fringes on the screen is to be Δx = {dx} mm. How far from the double slit, in metres, must the screen be placed?",
            "Das gelbe Licht einer Natriumdampflampe (λ = 589 nm) fällt durch einen Filter und ein Doppelspalt-Dia mit dem Spaltabstand d = {d} mm. Der Abstand benachbarter heller Streifen auf dem Schirm soll Δx = {dx} mm betragen. In welcher Entfernung in Metern vom Doppelspalt muss der Schirm stehen?")),
          steps: X((w) => [
            w("Δx = L·λ/d bağıntısından L = Δx·d/λ.",
              "From Δx = L·λ/d it follows that L = Δx·d/λ.",
              "Aus Δx = L·λ/d folgt L = Δx·d/λ."),
            w("L = ({dx}·10⁻³)·({d}·10⁻³) / (589·10⁻⁹) = {ans:2} m.",
              "L = ({dx}·10⁻³)·({d}·10⁻³) / (589·10⁻⁹) = {ans:2} m.",
              "L = ({dx}·10⁻³)·({d}·10⁻³) / (589·10⁻⁹) = {ans:2} m."),
          ]),
        },
        { // k4: mavi LED + dar bant filtre — merkezin iki yanındaki n. aydınlık saçaklar arası uzaklık
          vars: { d: { values: [0.2, 0.3] }, L: { values: [1.5, 2] }, n: { values: [2, 3] }, dx: "470 * L / (1000 * d)", ans: "2 * n * dx",
            d1: "n * dx", d2: "(2 * n + 1) * dx", d3: "(2 * n - 1) * dx", d4: "4 * n * dx" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "mm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Mavi bir LED'in ışığı dar bantlı bir filtreden geçirilerek λ = 470 nm'lik ışık elde ediliyor ve yarık aralığı d = {d} mm olan bir çift yarığa gönderiliyor. Yarıklardan L = {L} m uzaktaki perdede, merkezî aydınlık saçağın iki yanındaki {n}. aydınlık saçakların ortaları arasındaki uzaklık kaç mm'dir?",
            "The light of a blue LED is passed through a narrow-band filter to obtain light of λ = 470 nm, which falls on a double slit with slit separation d = {d} mm. On a screen L = {L} m from the slits, what is the distance, in mm, between the centres of the bright fringes of order {n} on the two sides of the central bright fringe?",
            "Das Licht einer blauen LED wird durch einen schmalbandigen Filter geschickt, sodass Licht mit λ = 470 nm entsteht; es fällt auf einen Doppelspalt mit d = {d} mm. Wie groß ist auf einem Schirm im Abstand L = {L} m der Abstand in mm zwischen den Mitten der hellen Streifen {n}. Ordnung auf beiden Seiten des zentralen hellen Streifens?")),
          steps: X((w) => [
            w("Saçak aralığı: Δx = L·λ/d = {L} · 470·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm.",
              "Fringe spacing: Δx = L·λ/d = {L} · 470·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm.",
              "Streifenabstand: Δx = L·λ/d = {L} · 470·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm."),
            w("{n}. aydınlık saçak merkezden {n}·Δx uzaktadır; iki yandakiler arası 2·{n}·Δx = {ans:1} mm.",
              "The bright fringe of order {n} lies {n}·Δx from the centre; the two on either side are 2·{n}·Δx = {ans:1} mm apart.",
              "Der helle Streifen {n}. Ordnung liegt {n}·Δx von der Mitte entfernt; die beiden Streifen beiderseits liegen 2·{n}·Δx = {ans:1} mm auseinander."),
          ]),
        },
        { // k5: ters — etiketi okunmayan lazerin dalga boyu, merkez ile N. aydınlık saçak arası ölçümden
          vars: { lam: { values: [405, 450, 520, 635, 660] }, d: { values: [0.2, 0.25] }, L: { values: [2, 2.5] }, N: { values: [4, 5] }, y: "N * lam * L / (1000 * d)",
            d1: "lam * N / (N + 1)", d2: "lam * N / (N - 1)", d3: "N * lam", d4: "lam / 2" },
          where: [...ayri(["lam", "d1", "d2", "d3", "d4"], 0)],
          answer: "lam", unit: "nm", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Laboratuvarda etiketi silinmiş bir lazerin dalga boyu ölçülmek isteniyor. Lazer ışığı yarık aralığı d = {d} mm olan bir çift yarıktan geçirildiğinde L = {L} m uzaktaki perdede, merkezî aydınlık saçağın ortası ile {N}. aydınlık saçağın ortası arası cetvelle y = {y:2} mm ölçülüyor. Lazerin dalga boyu kaç nm'dir?",
            "In a laboratory the wavelength of a laser whose label has worn off is to be measured. When its light passes through a double slit with d = {d} mm, the distance between the centre of the central bright fringe and the centre of bright fringe number {N} on a screen L = {L} m away is measured with a ruler as y = {y:2} mm. What is the wavelength of the laser, in nm?",
            "Im Labor soll die Wellenlänge eines Lasers mit unleserlichem Etikett bestimmt werden. Fällt sein Licht durch einen Doppelspalt mit d = {d} mm, misst man auf einem Schirm im Abstand L = {L} m mit dem Lineal zwischen der Mitte des zentralen hellen Streifens und der Mitte des {N}. hellen Streifens y = {y:2} mm. Welche Wellenlänge in nm hat der Laser?")),
          steps: X((w) => [
            w("Merkez ile {N}. aydınlık arasında {N} saçak aralığı vardır: Δx = y/{N} = {=y/N:3} mm.",
              "Between the centre and bright fringe number {N} there are {N} fringe spacings: Δx = y/{N} = {=y/N:3} mm.",
              "Zwischen der Mitte und dem {N}. hellen Streifen liegen {N} Streifenabstände: Δx = y/{N} = {=y/N:3} mm."),
            w("λ = Δx·d/L = ({=y/N:3}·10⁻³)·({d}·10⁻³) / {L} ≈ {lam}·10⁻⁹ m = {lam} nm.",
              "λ = Δx·d/L = ({=y/N:3}·10⁻³)·({d}·10⁻³) / {L} ≈ {lam}·10⁻⁹ m = {lam} nm.",
              "λ = Δx·d/L = ({=y/N:3}·10⁻³)·({d}·10⁻³) / {L} ≈ {lam}·10⁻⁹ m = {lam} nm."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-dalga-iki-anten-girisim-orta: eş fazlı iki verici — yol farkı, girişim türü ve sırası ----------
  { // aile dalga-iki-anten
    // ciftKaynakSahne'nin uzak {r1, r2, d} yerleşimi (kaynaklar ve P noktası, px) — süs eklemek için aynı hesap
    const yer = (o) => {
      const { r1: a, r2: b, d } = o.uzak, k = Math.min((o.ys - o.y - 18) / Math.max(a, b), (o.w - 30) / d), dPx = d * k, xm = o.x + o.w / 2;
      const xp = (a * a - b * b + d * d) / (2 * d), yp = Math.sqrt(Math.max(0, a * a - xp * xp));
      return { s1: [xm - dPx / 2, o.ys], s2: [xm + dPx / 2, o.ys], P: [xm - dPx / 2 + xp * k, o.ys - yp * k] };
    };
    const huni = (f, x, y) => f.poly([[x - 6, y + 2], [x - 12, y - 12], [x + 12, y - 12], [x + 6, y + 2]], "obj"); // mikrodalga huni anteni (yukarı açılır)
    const kule = (f, x, yb, h) => f.poly([[x - 11, yb], [x, yb - h], [x + 11, yb]], "obj") + f.line(x - 7, yb - h * 0.35, x + 7, yb - h * 0.35, "thin") + f.line(x - 4, yb - h * 0.65, x + 4, yb - h * 0.65, "thin") +
      f.line(x - 7, yb - h * 0.35, x + 4, yb - h * 0.65, "thin") + f.line(x + 7, yb - h * 0.35, x - 4, yb - h * 0.65, "thin") + f.circle(x, yb - h - 3, 3, "lamp");
    const figs = {
      1: (v, f) => { // FM vericisinin iki anteni, otomobil P'de
        const o = { x: 10, y: 8, w: 320, h: 150, ys: 140, uzak: { r1: v.r1, r2: v.r2, d: 12 } }, Y = yer(o), s = f.svg(340, 196);
        s.add(f.ciftKaynakSahne({ ...o, tur: "anten", ad1: "A_1", ad2: "A_2", dEt: "12 m", P: "P", et1: f.n(v.r1) + " m", et2: f.n(v.r2) + " m" }));
        const [px, py] = Y.P;
        s.add(f.rect(px + 14, py - 6, 26, 10, "obj", 3), f.circle(px + 20, py + 5, 3, "obj"), f.circle(px + 34, py + 5, 3, "obj"),
          f.text(326, 24, "f = 100 MHz", { a: "end", halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // Wi-Fi yönlendiricisi, iki anten, dizüstü bilgisayar
        const s = f.svg(340, 190), x1 = 150, x2 = 190, yt = 112, L = [262, 52];
        s.add(f.rect(128, 140, 84, 22, "obj", 5), f.line(x1, 140, x1, yt), f.line(x2, 140, x2, yt), f.dot(x1, yt, 3), f.dot(x2, yt, 3),
          f.text(x1 - 10, yt + 4, "S_1", { a: "end", cls: "b", halo: true }), f.text(x2 + 10, yt + 4, "S_2", { a: "start", cls: "b", halo: true }),
          f.circle(146, 151, 2.5, "acc-head"), f.circle(156, 151, 2.5, "acc-head"), f.text(170, 176, FC(f, "yönlendirici", "router", "Router"), { cls: "mut", size: 11 }));
        s.add(f.dashed(x1, yt, L[0], L[1] + 16), f.dashed(x2, yt, L[0], L[1] + 16), f.rect(L[0] - 22, L[1] - 6, 44, 22, "obj", 2), f.poly([[L[0] - 28, L[1] + 16], [L[0] + 28, L[1] + 16], [L[0] + 34, L[1] + 24], [L[0] - 34, L[1] + 24]], "obj"),
          f.text(12, 22, "f = " + f.n(v.f) + " GHz", { a: "start", halo: true, size: 12 }), f.text(L[0], L[1] - 20, FC(f, "dizüstü", "laptop", "Laptop"), { cls: "mut", size: 11 }));
        return s;
      },
      3: (v, f) => { // laboratuvar: iki mikrodalga hunisi, dedektör P'de
        const o = { x: 10, y: 8, w: 320, h: 150, ys: 136, uzak: { r1: v.r1, r2: v.r2, d: 20 } }, Y = yer(o), s = f.svg(340, 196);
        s.add(f.ciftKaynakSahne({ ...o, ad1: "S_1", ad2: "S_2", dEt: "d = 20 cm", P: "P", et1: f.n(v.r1) + " cm", et2: f.n(v.r2) + " cm" }));
        s.add(huni(f, Y.s1[0], Y.s1[1] - 4), huni(f, Y.s2[0], Y.s2[1] - 4));
        const [px, py] = Y.P;
        s.add(f.rect(px + 12, py - 8, 20, 14, "obj", 2), f.text(px + 36, py - 1, FC(f, "dedektör", "detector", "Detektor"), { a: "start", cls: "mut", size: 11, halo: true }));
        return s;
      },
      4: (v, f) => { // AM radyo kuleleri aynı doğru üzerinde, uzaktaki şehir
        const s = f.svg(340, 196), yb = 150, xa = 50, xb = 160;
        s.add(f.ground(14, 326, yb), kule(f, xa, yb, 92), kule(f, xb, yb, 92), f.dimH(xa, xb, 172, "d = ?", true, true),
          f.arrow(xb + 22, 104, 262, 104, "acc", 8), f.text(212, 88, FC(f, "şehre", "to the city", "zur Stadt"), { halo: true, size: 12 }));
        [[272, 26, 40], [296, 18, 62], [312, 14, 34]].forEach(([x, w, h]) => s.add(f.rect(x, yb - h, w, h, "obj", 1)));
        s.add(f.text(120, 24, "f = " + f.n(v.f) + " MHz", { halo: true, size: 12 }), f.text(xa, yb + 12, "K_1", { cls: "b", halo: true }), f.text(xb, yb + 12, "K_2", { cls: "b", halo: true }));
        return s;
      },
      5: (v, f) => { // liman girişinde iki işaretçi, gemi B₁'in tam karşısında
        const L = v.L, d = v.dd, o = { x: 10, y: 8, w: 320, h: 150, ys: 132, uzak: { r1: L, r2: v.hyp, d } }, Y = yer(o), s = f.svg(340, 196);
        s.add(f.rect(10, o.ys + 4, 320, 10, "liq"), f.ciftKaynakSahne({ ...o, tur: "anten", ad1: "B_1", ad2: "B_2", dEt: "d = " + f.n(d) + " m", P: "P", et1: "L = " + f.n(L) + " m" }));
        const [px, py] = Y.P;
        s.add(f.poly([[px + 12, py - 4], [px + 52, py - 4], [px + 46, py + 6], [px + 18, py + 6]], "obj"), f.rect(px + 26, py - 12, 14, 8, "obj", 1),
          f.text(326, 24, "f = " + f.n(v.f) + " MHz", { a: "end", halo: true, size: 12 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-iki-anten-girisim-orta", subject: "fizik", topic: "dalga", grade: 12, level: 2,
      aile: "dalga-iki-anten", outcome: "FİZ.12.3.7",
      celdiriciIsaret: true,
      unit: "", decimals: 0,
      scenarios: [
        { // k1: FM radyo vericisinin iki anteni — otomobilin bulunduğu sessiz noktanın sırası
          vars: { r1: { values: [40, 50, 60] }, n: { values: [1, 2, 3, 4] }, r2: "r1 + (n - 0.5) * 3", d1: "n + 1", d2: "n - 1", d3: "2 * n - 1", d4: "2 * n" },
          answer: "n", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir FM radyo istasyonu, aralarında 12 m bulunan iki antenden aynı vericiyle eş fazlı olarak f = 100 MHz frekansında yayın yapıyor. Antenlere {r1} m ve {r2} m uzaklıktaki P noktasında duran bir otomobilin radyosu yayını neredeyse hiç almıyor. Antenler arası doğrunun orta dikmesinden itibaren sayıldığında P noktası kaçıncı söndürücü (sessiz) girişim çizgisi üzerindedir? (c = 3·10⁸ m/s)",
            "An FM radio station broadcasts at f = 100 MHz from two antennas 12 m apart, fed in phase by the same transmitter. A car radio at point P, {r1} m and {r2} m from the antennas, receives almost nothing. Counting from the perpendicular bisector of the antennas, on which destructive (silent) interference line does P lie? (c = 3·10⁸ m/s)",
            "Ein UKW-Sender strahlt mit f = 100 MHz von zwei 12 m voneinander entfernten Antennen ab, die vom selben Sender gleichphasig gespeist werden. Ein Autoradio im Punkt P, {r1} m und {r2} m von den Antennen entfernt, empfängt fast nichts. Auf der wievielten destruktiven (stillen) Interferenzlinie liegt P, von der Mittelsenkrechten der Antennen aus gezählt? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Dalga boyu λ = c/f = 3·10⁸ / 10⁸ = 3 m; yol farkı Δr = {r2} − {r1} = {=r2-r1} m = {=(r2-r1)/3} λ.",
              "Wavelength λ = c/f = 3·10⁸ / 10⁸ = 3 m; path difference Δr = {r2} − {r1} = {=r2-r1} m = {=(r2-r1)/3} λ.",
              "Wellenlänge λ = c/f = 3·10⁸ / 10⁸ = 3 m; Gangunterschied Δr = {r2} − {r1} = {=r2-r1} m = {=(r2-r1)/3} λ."),
            w("Söndürücü çizgilerde Δr = (n − ½)λ olduğundan n − ½ = {=n-0.5} ⇒ P, {n}. sessiz çizgi üzerindedir.",
              "On destructive lines Δr = (n − ½)λ, so n − ½ = {=n-0.5} ⇒ P lies on silent line number {n}.",
              "Auf destruktiven Linien gilt Δr = (n − ½)λ, also n − ½ = {=n-0.5} ⇒ P liegt auf der {n}. stillen Linie."),
          ]),
        },
        { // k2: Wi-Fi yönlendiricisinin iki anteni — n. güçlü ya da zayıf noktadaki yol farkı (cm)
          vars: { f: { values: [2.4, 5] }, t: { values: [1, 2] }, n: { values: [1, 2, 3] }, lam: "30 / f", ans: "if(t == 1, n * lam, (n - 0.5) * lam)",
            d1: "if(t == 1, (n - 0.5) * lam, n * lam)", d2: "n * lam / 2", d3: "(n + 0.5) * lam", d4: "2 * n * lam" },
          answer: "ans", unit: "cm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir Wi-Fi yönlendiricisinin iki anteni aynı sinyali eş fazlı olarak f = {f} GHz frekansında yayınlıyor. Odadaki dizüstü bilgisayar, antenler arası doğrunun orta dikmesinden itibaren sayıldığında {n}. {if:t == 1|güçlendirici (sinyalin en güçlü olduğu)|söndürücü (sinyalin en zayıf olduğu)} girişim çizgisi üzerindedir. Bilgisayarın antenlere uzaklıkları arasındaki fark kaç cm'dir? (c = 3·10⁸ m/s)",
            "The two antennas of a Wi-Fi router emit the same signal in phase at f = {f} GHz. Counting from the perpendicular bisector of the antennas, a laptop in the room lies on {if:t == 1|constructive (strongest signal)|destructive (weakest signal)} interference line number {n}. What is the difference between the laptop's distances from the two antennas, in cm? (c = 3·10⁸ m/s)",
            "Die beiden Antennen eines WLAN-Routers senden dasselbe Signal gleichphasig mit f = {f} GHz. Ein Laptop im Raum liegt, von der Mittelsenkrechten der Antennen aus gezählt, auf der {n}. {if:t == 1|konstruktiven (stärkstes Signal)|destruktiven (schwächstes Signal)} Interferenzlinie. Wie groß ist der Unterschied der Abstände des Laptops von den beiden Antennen in cm? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("λ = c/f = 3·10⁸ / ({f}·10⁹) = {lam:2} cm.",
              "λ = c/f = 3·10⁸ / ({f}·10⁹) = {lam:2} cm.",
              "λ = c/f = 3·10⁸ / ({f}·10⁹) = {lam:2} cm."),
            w("{if:t == 1|Güçlendirici çizgide Δr = n·λ = {n}·{lam:2}|Söndürücü çizgide Δr = (n − ½)·λ = {=n-0.5}·{lam:2}} = {ans:2} cm.",
              "{if:t == 1|On a constructive line Δr = n·λ = {n}·{lam:2}|On a destructive line Δr = (n − ½)·λ = {=n-0.5}·{lam:2}} = {ans:2} cm.",
              "{if:t == 1|Auf einer konstruktiven Linie gilt Δr = n·λ = {n}·{lam:2}|Auf einer destruktiven Linie gilt Δr = (n − ½)·λ = {=n-0.5}·{lam:2}} = {ans:2} cm."),
          ]),
        },
        { // k3: ters — laboratuvarda mikrodalga vericileri, dedektörün sessiz noktasından frekans (GHz)
          vars: { lam: { values: [2.5, 3, 4] }, n: { values: [1, 2, 3] }, r1: { values: [50, 60] }, D: "(n - 0.5) * lam", r2: "r1 + D", ans: "30 / lam",
            d1: "30 * n / D", d2: "30 / D", d3: "30 * (n + 0.5) / D", d4: "60 / lam" },
          answer: "ans", unit: "GHz", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir fizik laboratuvarında aynı osilatörle eş fazlı sürülen iki mikrodalga hunisi arasında d = 20 cm vardır. Bir dedektör, hunilere {r1} cm ve {r2} cm uzaklıktaki P noktasında, orta dikmeden itibaren sayıldığında {n}. en zayıf (minimum) sinyali ölçüyor. Vericilerin frekansı kaç GHz'tir? (c = 3·10⁸ m/s)",
            "In a physics laboratory two microwave horns driven in phase by the same oscillator are d = 20 cm apart. At point P, {r1} cm and {r2} cm from the horns, a detector measures minimum number {n} (weakest signal), counted from the perpendicular bisector. What is the frequency of the transmitters, in GHz? (c = 3·10⁸ m/s)",
            "In einem Physiklabor stehen zwei vom selben Oszillator gleichphasig betriebene Mikrowellenhörner im Abstand d = 20 cm. Im Punkt P, {r1} cm und {r2} cm von den Hörnern entfernt, misst ein Detektor das {n}. Minimum (schwächstes Signal), von der Mittelsenkrechten aus gezählt. Welche Frequenz in GHz haben die Sender? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("Yol farkı Δr = {r2} − {r1} = {D} cm; {n}. minimumda Δr = (n − ½)λ ⇒ λ = {D} / {=n-0.5} = {lam} cm.",
              "Path difference Δr = {r2} − {r1} = {D} cm; at minimum number {n}, Δr = (n − ½)λ ⇒ λ = {D} / {=n-0.5} = {lam} cm.",
              "Gangunterschied Δr = {r2} − {r1} = {D} cm; im {n}. Minimum gilt Δr = (n − ½)λ ⇒ λ = {D} / {=n-0.5} = {lam} cm."),
            w("f = c/λ = 3·10⁸ / ({lam}·10⁻²) = {ans:1}·10⁹ Hz = {ans:1} GHz.",
              "f = c/λ = 3·10⁸ / ({lam}·10⁻²) = {ans:1}·10⁹ Hz = {ans:1} GHz.",
              "f = c/λ = 3·10⁸ / ({lam}·10⁻²) = {ans:1}·10⁹ Hz = {ans:1} GHz."),
          ]),
        },
        { // k4: AM radyo kulesi çifti aynı doğru üzerinde — şehre doğru sönme ya da güçlenme için en küçük kule aralığı (m)
          vars: { f: { values: [0.6, 0.75, 1, 1.2, 1.5] }, t: { values: [1, 2] }, lam: "300 / f", ans: "if(t == 1, lam / 2, lam)",
            d1: "if(t == 1, lam, lam / 2)", d2: "lam / 4", d3: "2 * lam", d4: "1.5 * lam" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 0)],
          answer: "ans", unit: "m", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir AM radyo istasyonu f = {f} MHz frekansındaki yayınını, eş fazlı sürülen iki kuleden (K<sub>1</sub>, K<sub>2</sub>) yapıyor. Kuleler, uzaktaki bir şehre giden doğru üzerinde arka arkaya dizilmiştir; bu doğrultuda iki dalganın yol farkı kuleler arası uzaklık d'ye eşittir. Bu şehre doğru {if:t == 1|yayının sönmesi (söndürücü girişim)|yayının en güçlü olması (güçlendirici girişim)} için d en az kaç metre olmalıdır? (c = 3·10⁸ m/s)",
            "An AM radio station broadcasts at f = {f} MHz from two towers (K<sub>1</sub>, K<sub>2</sub>) driven in phase. The towers stand one behind the other on the line towards a distant city, so in this direction the path difference of the two waves equals the tower separation d. What is the smallest d, in metres, for which the broadcast towards this city {if:t == 1|cancels (destructive interference)|is strongest (constructive interference)}? (c = 3·10⁸ m/s)",
            "Ein Mittelwellensender strahlt mit f = {f} MHz von zwei gleichphasig betriebenen Masten (K<sub>1</sub>, K<sub>2</sub>) ab. Die Masten stehen hintereinander auf der Linie zu einer fernen Stadt, sodass in dieser Richtung der Gangunterschied der beiden Wellen gleich dem Mastabstand d ist. Wie groß muss d mindestens sein (in Metern), damit die Sendung in Richtung dieser Stadt {if:t == 1|ausgelöscht wird (destruktive Interferenz)|am stärksten ist (konstruktive Interferenz)}? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m.",
              "λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m.",
              "λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m."),
            w("{if:t == 1|Sönme için yol farkı (n − ½)λ olmalı; en küçük d = λ/2|Güçlenme için yol farkı n·λ olmalı; sıfırdan farklı en küçük d = λ} = {ans} m.",
              "{if:t == 1|For cancellation the path difference must be (n − ½)λ; smallest d = λ/2|For reinforcement the path difference must be n·λ; smallest non-zero d = λ} = {ans} m.",
              "{if:t == 1|Für Auslöschung muss der Gangunterschied (n − ½)λ sein; kleinstes d = λ/2|Für Verstärkung muss der Gangunterschied n·λ sein; kleinstes d ungleich null = λ} = {ans} m."),
          ]),
        },
        { // k5: liman girişindeki iki radyo işaretçisi — gemi B₁'in karşısında; Pisagor ile yol farkı kaç λ
          vars: { q: { values: [1, 2, 3, 4] }, lam: { values: [2, 2.5, 4] }, L: "pick(q, 40, 80, 120, 60)", dd: "pick(q, 30, 60, 50, 80)", hyp: "pick(q, 50, 100, 130, 100)",
            f: "300 / lam", ans: "(hyp - L) / lam", d1: "dd / lam", d2: "hyp / lam", d3: "2 * ans", d4: "ans / 2" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1)],
          answer: "ans", unit: "λ", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir liman girişindeki iki radyo işaretçisi (B<sub>1</sub>, B<sub>2</sub>) aynı kaynaktan eş fazlı olarak f = {f} MHz frekansında yayın yapıyor; işaretçiler arası d = {dd} m'dir. Bir gemi, B<sub>1</sub> işaretçisinin tam karşısında, işaretçileri birleştiren doğruya dik doğrultuda L = {L} m uzaklıktaki P noktasındadır. P noktasında iki dalganın yol farkı kaç dalga boyudur (kaç λ)? (c = 3·10⁸ m/s)",
            "Two radio beacons (B<sub>1</sub>, B<sub>2</sub>) at a harbour entrance transmit in phase from the same source at f = {f} MHz; they are d = {dd} m apart. A ship is at point P directly opposite beacon B<sub>1</sub>, at distance L = {L} m perpendicular to the line joining the beacons. How many wavelengths (how many λ) is the path difference of the two waves at P? (c = 3·10⁸ m/s)",
            "Zwei Funkbaken (B<sub>1</sub>, B<sub>2</sub>) an einer Hafeneinfahrt senden gleichphasig aus derselben Quelle mit f = {f} MHz; sie sind d = {dd} m voneinander entfernt. Ein Schiff befindet sich im Punkt P genau gegenüber der Bake B<sub>1</sub>, im Abstand L = {L} m senkrecht zur Verbindungslinie der Baken. Wie viele Wellenlängen (wie viele λ) beträgt der Gangunterschied der beiden Wellen in P? (c = 3·10⁸ m/s)")),
          steps: X((w) => [
            w("PB<sub>1</sub> = {L} m; PB<sub>2</sub> = √({L}² + {dd}²) = {hyp} m ⇒ Δr = {hyp} − {L} = {=hyp-L} m.",
              "PB<sub>1</sub> = {L} m; PB<sub>2</sub> = √({L}² + {dd}²) = {hyp} m ⇒ Δr = {hyp} − {L} = {=hyp-L} m.",
              "PB<sub>1</sub> = {L} m; PB<sub>2</sub> = √({L}² + {dd}²) = {hyp} m ⇒ Δr = {hyp} − {L} = {=hyp-L} m."),
            w("λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m; Δr/λ = {=hyp-L} / {lam} = {ans:1} ({if:abs(ans - round(ans)) < 0.01|tam sayı: güçlendirici girişim|buçuklu: söndürücü girişim}).",
              "λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m; Δr/λ = {=hyp-L} / {lam} = {ans:1} ({if:abs(ans - round(ans)) < 0.01|a whole number: constructive interference|a half-integer: destructive interference}).",
              "λ = c/f = 3·10⁸ / ({f}·10⁶) = {lam} m; Δr/λ = {=hyp-L} / {lam} = {ans:1} ({if:abs(ans - round(ans)) < 0.01|ganzzahlig: konstruktive Interferenz|halbzahlig: destruktive Interferenz})."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-dalga-young-eksik-sacak-zor: çift yarıkta tek yarık zarfı — kayıp saçaklar ve merkezî zarftaki saçaklar ----------
  { // aile dalga-eksik-sacak
    const etA = (f, s, t) => s.add(f.text(XB - 8, YC + 24, t, { a: "end", halo: true, size: 12 }));
    const figs = {
      1: (v, f) => { // lazer + slayt (d = 4a): merkezden zarf içindeki en dış aydınlığa uzaklık
        const xs = 180 + 24 * v.L, s = yandan(f, { kaynak: "lazer", xs, lamEt: "λ = " + f.n(v.lam) + " nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        etA(f, s, "a = " + f.n(v.a) + " mm");
        s.add(f.dot(xs - 6, YC, 3.5), f.dot(xs - 6, YC - 54, 3.5), f.dimV(xs + 10, YC - 54, YC, "?"), f.text(xs - 20, YC + 1, "O", { halo: true, size: 11 }));
        return s;
      },
      2: (v, f) => { // sodyum lambası + çift yarık (d = 3a): merkezî zarfın genişliği
        const xs = 172 + 28 * v.L, s = yandan(f, { kaynak: "lamba", xs, lamEt: "λ = 589 nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        etA(f, s, "a = d/3");
        s.add(f.dimV(xs + 10, YC - 52, YC + 52, "W = ?"), f.line(xs - 12, YC - 52, xs + 10, YC - 52, "thin"), f.line(xs - 12, YC + 52, xs + 10, YC + 52, "thin"));
        return s;
      },
      3: (v, f) => { // yeşil lazer: ölçülen merkezî zarf genişliğinden saçak sayısı
        const xs = 172 + 24 * v.L, s = yandan(f, { kaynak: "lazer", xs, lamEt: "λ = 532 nm", dEt: "d = " + f.n(v.d) + " mm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        etA(f, s, "a = ?");
        const h = Math.min(60, 14 + v.W);
        s.add(f.line(xs - 12, YC - h, xs + 10, YC - h, "thin"), f.line(xs - 12, YC + h, xs + 10, YC + h, "thin"), f.dimV(xs + 10, YC - h, YC + h, "W"),
          f.text(xs + 4, YC + h + 22, "W = " + f.n(v.W, 2) + " mm", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // mikrodalga: metal levhada iki yarık, dönen kol üzerinde dedektör (üstten görünüş)
        const s = f.svg(340, 200), xp = 130, yc = 100, R = 90, g = 5;
        s.add(f.rect(14, yc - 10, 30, 20, "obj", 2), f.poly([[44, yc - 5], [62, yc - 16], [62, yc + 16], [44, yc + 5]], "obj"), f.arrow(68, yc, xp - 6, yc, "acc", 7),
          f.text(40, yc - 30, "λ = 3 cm", { halo: true, size: 12 }));
        s.add(f.line(xp, 14, xp, yc - 14 - g, "ln thick"), f.line(xp, yc - 14 + g, xp, yc + 14 - g, "ln thick"), f.line(xp, yc + 14 + g, xp, 186, "ln thick"),
          f.path(`M ${xp} ${yc - R} A ${R} ${R} 0 0 1 ${xp} ${yc + R}`, "dash"), f.dashed(xp, yc, xp + R + 6, yc));
        const t = (35 * Math.PI) / 180, dx = xp + R * Math.cos(t), dy = yc - R * Math.sin(t);
        s.add(f.line(xp, yc, dx, dy), f.rect(dx - 2, dy - 9, 22, 18, "obj", 3), f.text(xp + 34, yc - 10, "θ", { halo: true, size: 12 }),
          f.text(250, 150, FC(f, "dedektör", "detector", "Detektor"), { cls: "mut", size: 11 }), f.line(dx + 20, dy + 9, 248, 140, "thin"),
          f.text(326, 30, "d = " + f.n(v.d) + " cm", { a: "end", halo: true, size: 12 }), f.text(326, 52, "a = " + f.n(v.a) + " cm", { a: "end", halo: true, size: 12 }),
          f.text(xp - 8, 190, FC(f, "metal levha", "metal plate", "Metallplatte"), { a: "end", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // ters: lazer + slayt, m. aydınlık saçak yok; yarık genişliği soruluyor
        const xs = 180 + 24 * v.L, per = Math.min(60 / v.m, 6 + 1.5 * v.dx), s = yandan(f, { kaynak: "lazer", xs, per, m: v.m, lamEt: "λ = 650 nm", LEt: "L = " + f.n(v.L) + " m", perdeEt: FC(f, "perde", "screen", "Schirm") });
        etA(f, s, "a = ?");
        s.add(f.dimV(xs + 10, YC, YC + per, "Δx = " + f.n(v.dx, 2) + " mm"), f.text(xs - 24, YC - v.m * per, "×", { halo: true, size: 13 }),
          f.text(xs - 34, YC - v.m * per, v.m + ".", { a: "end", halo: true, size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-dalga-young-eksik-sacak-zor", subject: "fizik", topic: "dalga", grade: 12, level: 3,
      aile: "dalga-eksik-sacak", outcome: "FİZ.12.3.3",
      celdiriciIsaret: true,
      unit: "mm", decimals: 1,
      scenarios: [
        { // k1: lazer + slayt (d = 4a) — merkezî zarf içindeki en dış aydınlık saçağın merkeze uzaklığı
          vars: { lam: { values: [635, 650] }, a: { values: [0.05, 0.06, 0.08] }, L: { values: [1.5, 2] }, d: "4 * a", dx: "L * lam / (1000 * d)", ans: "3 * dx",
            d1: "4 * dx", d2: "2 * dx", d3: "8 * dx", d4: "6 * dx" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "mm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Dalga boyu λ = {lam} nm olan bir lazer ışığı, her yarığının genişliği a = {a} mm ve yarık merkezleri arası d = {d} mm olan bir çift yarık slaytına gönderiliyor. L = {L} m uzaktaki perdede tek yarık kırınımının merkezî zarfı içinde aydınlık saçaklar görülüyor. Merkezî aydınlık saçağın ortası (O) ile bu zarfın içinde kalan en dıştaki aydınlık saçağın ortası arası kaç mm'dir?",
            "Laser light of wavelength λ = {lam} nm falls on a double-slit slide whose slits each have width a = {a} mm and whose slit centres are d = {d} mm apart. On a screen L = {L} m away, bright fringes are seen inside the central envelope of single-slit diffraction. What is the distance, in mm, between the centre (O) of the central bright fringe and the centre of the outermost bright fringe inside this envelope?",
            "Laserlicht der Wellenlänge λ = {lam} nm fällt auf ein Doppelspalt-Dia mit der Spaltbreite a = {a} mm und dem Mittenabstand d = {d} mm der Spalte. Auf einem Schirm im Abstand L = {L} m sieht man helle Streifen innerhalb der zentralen Einhüllenden der Einzelspaltbeugung. Wie groß ist der Abstand in mm zwischen der Mitte (O) des zentralen hellen Streifens und der Mitte des äußersten hellen Streifens innerhalb dieser Einhüllenden?")),
          steps: X((w) => [
            w("1. adım (tek yarık): zarfın ilk karanlığı a·sinθ = λ'da; aynı açıda çift yarık için d·sinθ = (d/a)·λ = {=d/a}λ olduğundan {=d/a}. aydınlık saçak bu karanlığa düşer ve görünmez. Zarf içinde son görünen aydınlık {=d/a-1}. saçaktır.",
              "Step 1 (single slit): the first dark of the envelope is at a·sinθ = λ; at the same angle d·sinθ = (d/a)·λ = {=d/a}λ for the double slit, so bright fringe number {=d/a} falls on this dark and is missing. The last visible bright fringe in the envelope is number {=d/a-1}.",
              "Schritt 1 (Einzelspalt): Das erste Minimum der Einhüllenden liegt bei a·sinθ = λ; beim selben Winkel gilt für den Doppelspalt d·sinθ = (d/a)·λ = {=d/a}λ, also fällt der {=d/a}. helle Streifen in dieses Minimum und fehlt. Der letzte sichtbare helle Streifen in der Einhüllenden ist der {=d/a-1}."),
            w("2. adım (çift yarık): Δx = L·λ/d = {L}·{lam}·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm; uzaklık = 3·Δx = {ans:1} mm.",
              "Step 2 (double slit): Δx = L·λ/d = {L}·{lam}·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm; distance = 3·Δx = {ans:1} mm.",
              "Schritt 2 (Doppelspalt): Δx = L·λ/d = {L}·{lam}·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm; Abstand = 3·Δx = {ans:1} mm."),
          ]),
        },
        { // k2: sodyum lambası + çift yarık (d = 3a) — merkezî zarfın genişliği
          vars: { d: { values: [0.15, 0.3, 0.45] }, L: { values: [1, 1.5] }, dx: "L * 589 / (1000 * d)", ans: "6 * dx",
            d1: "3 * dx", d2: "2 * dx", d3: "12 * dx", d4: "4 * dx" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "mm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Sodyum lambasının ışığı (λ = 589 nm), yarık merkezleri arası d = {d} mm olan ve her yarığının genişliği a = d/3 olan bir çift yarıktan geçiyor. L = {L} m uzaktaki perdede, tek yarık kırınımının iki birinci karanlığı arasındaki merkezî zarfın genişliği W kaç mm'dir?",
            "The light of a sodium lamp (λ = 589 nm) passes through a double slit with slit centres d = {d} mm apart and slit width a = d/3. On a screen L = {L} m away, what is the width W, in mm, of the central envelope between the two first dark bands of single-slit diffraction?",
            "Das Licht einer Natriumdampflampe (λ = 589 nm) fällt durch einen Doppelspalt mit dem Mittenabstand d = {d} mm und der Spaltbreite a = d/3. Wie breit ist auf einem Schirm im Abstand L = {L} m die zentrale Einhüllende W zwischen den beiden ersten Minima der Einzelspaltbeugung, in mm?")),
          steps: X((w) => [
            w("1. adım (çift yarık): saçak aralığı Δx = L·λ/d = {L}·589·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm.",
              "Step 1 (double slit): fringe spacing Δx = L·λ/d = {L}·589·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm.",
              "Schritt 1 (Doppelspalt): Streifenabstand Δx = L·λ/d = {L}·589·10⁻⁹ / ({d}·10⁻³) = {dx:3} mm."),
            w("2. adım (tek yarık): ilk karanlık a·sinθ = λ ⇔ d·sinθ = 3λ, yani 3. aydınlık saçağın yerindedir (kayıp saçak): merkeze uzaklığı 3·Δx. W = 2·3·Δx = {ans:1} mm.",
              "Step 2 (single slit): the first dark a·sinθ = λ ⇔ d·sinθ = 3λ, i.e. it lies where bright fringe 3 would be (missing fringe): 3·Δx from the centre. W = 2·3·Δx = {ans:1} mm.",
              "Schritt 2 (Einzelspalt): Das erste Minimum a·sinθ = λ ⇔ d·sinθ = 3λ liegt am Ort des 3. hellen Streifens (fehlender Streifen): 3·Δx von der Mitte. W = 2·3·Δx = {ans:1} mm."),
          ]),
        },
        { // k3: yeşil lazer — ölçülen merkezî zarf genişliğinden a, sonra zarftaki aydınlık saçak sayısı
          vars: { L: { values: [1, 1.5, 2] }, a: { values: [0.04, 0.05, 0.08] }, m: { values: [2, 3, 4, 5] }, d: "m * a", W: "2 * L * 532 / (1000 * a)", ans: "2 * m - 1",
            d1: "2 * m + 1", d2: "2 * m", d3: "m", d4: "2 * m - 3" },
          answer: "ans", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("λ = 532 nm'lik yeşil lazer ışığı, yarık merkezleri arası d = {d} mm olan bir çift yarıktan geçiyor; yarık genişliği bilinmiyor. L = {L} m uzaktaki perdede tek yarık kırınımının merkezî zarfının genişliği (iki birinci karanlık arası) W = {W:2} mm ölçülüyor. Merkezî zarfın içinde kaç aydınlık saçak görülür?",
            "Green laser light of λ = 532 nm passes through a double slit with slit centres d = {d} mm apart; the slit width is unknown. On a screen L = {L} m away the width of the central single-slit envelope (between the two first dark bands) is measured as W = {W:2} mm. How many bright fringes are seen inside the central envelope?",
            "Grünes Laserlicht mit λ = 532 nm fällt durch einen Doppelspalt mit dem Mittenabstand d = {d} mm; die Spaltbreite ist unbekannt. Auf einem Schirm im Abstand L = {L} m misst man die Breite der zentralen Einhüllenden (zwischen den beiden ersten Minima) zu W = {W:2} mm. Wie viele helle Streifen sieht man innerhalb der zentralen Einhüllenden?")),
          steps: X((w) => [
            w("1. adım (tek yarık): W = 2·L·λ/a ⇒ a = 2·L·λ/W = 2·{L}·532·10⁻⁹ / ({W:2}·10⁻³) ≈ {a}·10⁻³ m = {a} mm.",
              "Step 1 (single slit): W = 2·L·λ/a ⇒ a = 2·L·λ/W = 2·{L}·532·10⁻⁹ / ({W:2}·10⁻³) ≈ {a}·10⁻³ m = {a} mm.",
              "Schritt 1 (Einzelspalt): W = 2·L·λ/a ⇒ a = 2·L·λ/W = 2·{L}·532·10⁻⁹ / ({W:2}·10⁻³) ≈ {a}·10⁻³ m = {a} mm."),
            w("2. adım (kayıp saçak): d/a = {d}/{a} = {m}; zarfın kenarı {m}. aydınlığın yerindedir ve o saçak görünmez. İçeride −{=m-1}. ile +{=m-1}. arası saçaklar: 2·{=m-1} + 1 = {ans}.",
              "Step 2 (missing fringe): d/a = {d}/{a} = {m}; the envelope edge is where bright fringe {m} would be, so that fringe is missing. Inside lie the fringes of order −{=m-1} to +{=m-1}: 2·{=m-1} + 1 = {ans}.",
              "Schritt 2 (fehlender Streifen): d/a = {d}/{a} = {m}; der Rand der Einhüllenden liegt am Ort des {m}. hellen Streifens, der deshalb fehlt. Innen liegen die Ordnungen −{=m-1} bis +{=m-1}: 2·{=m-1} + 1 = {ans}."),
          ]),
        },
        { // k4: mikrodalga + metal levhada iki yarık (cm ölçeği) — −90°…+90° arasında ölçülen maksimum sayısı
          vars: { c: { values: [1, 2, 3, 4] }, d: "pick(c, 10, 14, 16, 20)", a: "pick(c, 5, 3.5, 4, 5)", m: "d / a", km: "floor(d / 3)", ans: "2 * (km - floor(km / m)) + 1",
            d1: "2 * km + 1", d2: "2 * m - 1", d3: "ans + 2", d4: "ans - 2" },
          answer: "ans", unit: "", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir laboratuvarda λ = 3 cm'lik mikrodalgalar, metal bir levhada açılmış iki yarığa dik olarak gönderiliyor. Her yarığın genişliği a = {a} cm, yarık merkezleri arası d = {d} cm'dir. Levhanın arkasında yarıkların ortası çevresinde dönen bir kol üzerindeki dedektör, θ = −90° ile +90° arasında taranıyor. Dedektör, merkezî maksimum dahil kaç farklı doğrultuda şiddet maksimumu ölçer?",
            "In a laboratory, microwaves of λ = 3 cm are sent perpendicularly onto two slits cut in a metal plate. Each slit has width a = {a} cm and the slit centres are d = {d} cm apart. Behind the plate a detector on an arm rotating about the midpoint of the slits is swept from θ = −90° to +90°. In how many different directions, including the central maximum, does the detector measure an intensity maximum?",
            "In einem Labor treffen Mikrowellen mit λ = 3 cm senkrecht auf zwei Spalte in einer Metallplatte. Jeder Spalt ist a = {a} cm breit, die Spaltmitten sind d = {d} cm voneinander entfernt. Hinter der Platte wird ein Detektor auf einem um die Spaltmitte drehbaren Arm von θ = −90° bis +90° geschwenkt. In wie vielen verschiedenen Richtungen, das zentrale Maximum eingeschlossen, misst der Detektor ein Intensitätsmaximum?")),
          steps: X((w) => [
            w("1. adım (çift yarık): maksimumlar d·sinθ = kλ; sinθ < 1 için k < d/λ = {d}/3 ⇒ her yanda k = 1 … {km}.",
              "Step 1 (double slit): maxima at d·sinθ = kλ; sinθ < 1 requires k < d/λ = {d}/3 ⇒ on each side k = 1 … {km}.",
              "Schritt 1 (Doppelspalt): Maxima bei d·sinθ = kλ; sinθ < 1 verlangt k < d/λ = {d}/3 ⇒ auf jeder Seite k = 1 … {km}."),
            w("2. adım (tek yarık): a·sinθ = λ, 2λ, … karanlıklarında d/a = {m} katı sıradaki maksimumlar kaybolur; her yanda {=floor(km/m)} maksimum eksik. Toplam: 2·({km} − {=floor(km/m)}) + 1 = {ans}.",
              "Step 2 (single slit): at the dark directions a·sinθ = λ, 2λ, … the maxima whose order is a multiple of d/a = {m} vanish; on each side {=floor(km/m)} maximum is missing. Total: 2·({km} − {=floor(km/m)}) + 1 = {ans}.",
              "Schritt 2 (Einzelspalt): In den Minima a·sinθ = λ, 2λ, … fallen die Maxima aus, deren Ordnung ein Vielfaches von d/a = {m} ist; auf jeder Seite fehlt {=floor(km/m)} Maximum. Insgesamt: 2·({km} − {=floor(km/m)}) + 1 = {ans}."),
          ]),
        },
        { // k5: ters — ölçülen saçak aralığı ve ilk kayıp saçağın sırasından yarık genişliği (µm)
          vars: { L: { values: [1, 1.5, 2] }, d: { values: [0.2, 0.25, 0.3, 0.4] }, m: { values: [3, 4, 5] }, dx: "L * 650 / (1000 * d)", ans: "1000 * d / m",
            d1: "1000 * d / (m - 1)", d2: "1000 * d / (m + 1)", d3: "500 * d / m", d4: "1000 * dx / m" },
          where: [...ayri(["ans", "d1", "d2", "d3", "d4"], 1), yd("ans", 1)],
          answer: "ans", unit: "µm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("λ = 650 nm'lik lazer ışığı, yarık aralığı ve yarık genişliği bilinmeyen bir çift yarık slaytından geçiyor. L = {L} m uzaktaki perdede ardışık aydınlık saçaklar arası Δx = {dx:2} mm ölçülüyor ve merkezden sayıldığında ilk görünmeyen (kayıp) aydınlık saçağın {m}. saçak olduğu görülüyor. Yarıkların genişliği a kaç µm'dir?",
            "Laser light of λ = 650 nm passes through a double-slit slide whose slit separation and slit width are unknown. On a screen L = {L} m away the spacing of adjacent bright fringes is measured as Δx = {dx:2} mm, and counting from the centre the first bright fringe that is missing is fringe number {m}. What is the slit width a, in µm?",
            "Laserlicht mit λ = 650 nm fällt durch ein Doppelspalt-Dia mit unbekanntem Spaltabstand und unbekannter Spaltbreite. Auf einem Schirm im Abstand L = {L} m misst man den Abstand benachbarter heller Streifen zu Δx = {dx:2} mm; von der Mitte aus gezählt fehlt als erster der {m}. helle Streifen. Wie groß ist die Spaltbreite a in µm?")),
          steps: X((w) => [
            w("1. adım (çift yarık): d = L·λ/Δx = {L}·650·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d}·10⁻³ m = {d} mm.",
              "Step 1 (double slit): d = L·λ/Δx = {L}·650·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d}·10⁻³ m = {d} mm.",
              "Schritt 1 (Doppelspalt): d = L·λ/Δx = {L}·650·10⁻⁹ / ({dx:2}·10⁻³) ≈ {d}·10⁻³ m = {d} mm."),
            w("2. adım (tek yarık): ilk kayıp saçak tek yarığın ilk karanlığına düşer: d·sinθ = {m}λ ve a·sinθ = λ ⇒ a = d/{m} = {=d/m:5} mm = {ans:1} µm.",
              "Step 2 (single slit): the first missing fringe falls on the first single-slit dark: d·sinθ = {m}λ and a·sinθ = λ ⇒ a = d/{m} = {=d/m:5} mm = {ans:1} µm.",
              "Schritt 2 (Einzelspalt): Der erste fehlende Streifen fällt ins erste Einzelspaltminimum: d·sinθ = {m}λ und a·sinθ = λ ⇒ a = d/{m} = {=d/m:5} mm = {ans:1} µm."),
          ]),
        },
      ],
    });
  }
})();
