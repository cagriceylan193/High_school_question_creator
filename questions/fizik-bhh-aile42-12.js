// FİZİK · bhh (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile42-12.js) yeniden hesaplar.
(function () {
  "use strict";
  // çeldiriciler (ve cevap) k ondalıkta birbirinden ayrı olsun
  const ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };

  // ---------- fiz12-bhh-salinim-sayma-kolay: sayılan salınımdan periyot/frekans ya da bilinen periyottan salınım sayısı ----------
  { // aile bhh-salinim-sayma
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // amortisörü bozuk otomobil gövdesi yaylar üzerinde salınıyor + kronometre
        const s = f.svg(340, 214);
        const govde = (dy, cls) => f.path(`M 20 ${90 + dy} L 48 ${90 + dy} L 78 ${56 + dy} L 186 ${56 + dy} L 216 ${90 + dy} L 244 ${90 + dy} L 244 ${114 + dy} L 20 ${114 + dy} Z`, cls);
        s.add(govde(-14, "ghost"), govde(0, "obj"),
          f.yayCiz(66, 114, 66, 150, 6, 7), f.yayCiz(198, 114, 198, 150, 6, 7), f.line(46, 152, 86, 152, "ln thick"), f.line(178, 152, 218, 152, "ln thick"),
          f.circle(66, 166, 14), f.circle(198, 166, 14), f.ground(10, 330, 180),
          f.arrow(276, 100, 276, 76, "ln", 7), f.arrow(276, 100, 276, 124, "ln", 7),
          f.ekran(258, 8, 76, 50, f.n(v.t) + " s", FC(f, "kronometre", "stopwatch", "Stoppuhr")),
          f.text(170, 200, FC(f, "sayılan: ", "counted: ", "gezählt: ") + f.n(v.N) + FC(f, " tam salınım", " full oscillations", " volle Schwingungen"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // sarkaçlı duvar saati: uçlarda "tık", ardışık tıklar arası τ
        const s = f.svg(340, 220), px = 170, py = 92, L = 84, a = (14 * Math.PI) / 180, bx = L * Math.sin(a), by = py + L * Math.cos(a);
        s.add(f.rect(120, 8, 100, 204, "obj", 8), f.circle(170, 48, 28, "thead"), f.circle(170, 48, 28, "ghost"), f.line(170, 48, 170, 30), f.line(170, 48, 184, 55), f.dot(170, 48, 2),
          f.rect(132, 84, 76, 120, "thead", 4), f.line(px, py, px, 196, "dash"),
          f.line(px, py, px - bx, by, "ghost"), f.circle(px - bx, by, 9, "ghost"), f.line(px, py, px + bx, by), f.circle(px + bx, by, 9, "obj"), f.dot(px, py, 2.5),
          f.text(112, by, FC(f, "tık", "tick", "Tick"), { a: "end", halo: true }), f.text(228, by, FC(f, "tık", "tick", "Tick"), { a: "start", halo: true }),
          f.text(228, 120, "τ = " + f.n(v.tau) + " s", { a: "start", halo: true }),
          f.text(112, 40, "t = " + f.n(v.t) + FC(f, " dk", " min", " min"), { a: "end", halo: true }));
        return s;
      },
      3: (v, f) => { // dalış tahtasının serbest ucu titreşiyor
        const s = f.svg(340, 200), yb = 92;
        s.add(f.rect(10, 96, 70, 94, "obj"), f.rect(80, 150, 250, 40, "liq"), f.su(80, 330, 150),
          f.rect(102, yb + 3, 16, 150 - yb - 3, "obj"),
          f.line(30, yb, 250, yb, "ln thick"), f.dot(34, yb, 3),
          f.path(`M 110 ${yb} Q 190 ${yb} 250 ${yb - 22}`, "dash"), f.path(`M 110 ${yb} Q 190 ${yb} 250 ${yb + 22}`, "dash"),
          f.arrow(266, yb, 266, yb - 22, "ln", 7), f.arrow(266, yb, 266, yb + 22, "ln", 7), f.text(278, yb, "f = ?", { a: "start", halo: true }),
          f.text(190, 26, "t = " + f.n(v.t) + " s", { halo: true }),
          f.text(190, 46, FC(f, "sayılan: ", "counted: ", "gezählt: ") + f.n(v.N) + FC(f, " tam salınım", " full oscillations", " volle Schwingungen"), { halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // kol saatindeki diyapazon biçimli kuartz kristali
        const s = f.svg(340, 190);
        s.add(f.rect(126, 24, 88, 110, "ghost", 16), f.rect(152, 40, 12, 66, "obj", 3), f.rect(176, 40, 12, 66, "obj", 3), f.rect(148, 104, 44, 14, "obj"),
          f.line(156, 134, 156, 176), f.line(184, 134, 184, 176), f.line(170, 118, 170, 134),
          f.arrow(146, 52, 132, 52, "ln", 6), f.arrow(194, 52, 208, 52, "ln", 6),
          f.text(116, 62, "f = 32 768 Hz", { a: "end", halo: true }), f.text(116, 92, "t = " + f.n(v.t) + " ms", { a: "end", halo: true }),
          f.text(222, 82, FC(f, "kuartz kristali", "quartz crystal", "Quarzkristall"), { a: "start", cls: "mut", size: 11 }), f.text(222, 104, "N = ?", { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // liman vincinde sarkaç gibi salınan konteyner; denge geçişleri sayılıyor
        const s = f.svg(340, 220), px = 200, py = 34, L = 118, a = (10 * Math.PI) / 180, dx = L * Math.sin(a), yc = py + L * Math.cos(a);
        const kont = (x, cls) => f.rect(x - 30, yc, 60, 32, cls, 2) + (cls === "obj" ? [-15, 0, 15].map((d) => f.line(x + d, yc + 4, x + d, yc + 28, "thin")).join("") : "");
        s.add(f.rect(24, 20, 14, 188, "obj"), f.ground(10, 330, 208), f.line(31, 28, 250, 28, "ln thick"), f.rect(190, 24, 20, 10, "obj"),
          f.line(px, py, px, 200, "dash"), f.line(px, py, px - dx, yc, "ghost"), kont(px - dx, "ghost"), f.line(px, py, px + dx, yc), kont(px + dx, "obj"),
          f.ekran(258, 44, 76, 48, f.n(v.t) + " s", FC(f, "kronometre", "stopwatch", "Stoppuhr")), f.text(274, 112, "T = ?", { a: "start", halo: true }),
          f.text(110, 116, "n = " + f.n(v.n), { halo: true }), f.text(110, 136, FC(f, "(denge geçişi)", "(equilibrium passes)", "(Durchgänge)"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-salinim-sayma-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-salinim-sayma",
      celdiriciIsaret: true,
      unit: "s", decimals: 2,
      scenarios: [
        { // k1: amortisörü bozuk otomobil — N tam salınımın süresi ölçülüyor → T
          vars: { N: { values: [4, 5, 6] }, T: { values: [0.8, 0.9, 1, 1.1, 1.2, 1.25] }, t: "N * T" },
          where: [...ayri(["T", "1 / T", "t / (2 * N)", "t / (N - 1)", "N * t"], 2)],
          answer: "T", unit: "s", decimals: 2,
          distractors: ["1 / T", "t / (2 * N)", "t / (N - 1)", "N * t"],
          figure: figs[1],
          text: X((w) => w("Amortisörleri bozulmuş bir otomobil bir tümsekten geçtikten sonra gövdesi süspansiyon yayları üzerinde aşağı yukarı salınmaya başlıyor. Bir öğrenci, gövdenin {N} tam salınımı t = {t} s sürede tamamladığını kronometreyle ölçüyor. Gövdenin salınım periyodu kaç s'dir?",
            "A car with worn-out shock absorbers goes over a bump, and its body starts bouncing up and down on the suspension springs. With a stopwatch, a student finds that the body completes {N} full oscillations in t = {t} s. What is the period of the body's oscillation, in s?",
            "Ein Auto mit verschlissenen Stoßdämpfern fährt über eine Bodenwelle; danach schwingt die Karosserie auf den Federn auf und ab. Eine Schülerin misst mit der Stoppuhr, dass die Karosserie {N} volle Schwingungen in t = {t} s ausführt. Wie groß ist die Periodendauer der Schwingung in s?")),
          steps: X((w) => [
            w("Periyot, bir tam salınımın süresidir; ölçülen t süresi {N} tam salınıma aittir.", "The period is the time of one full oscillation; the measured time t belongs to {N} full oscillations.", "Die Periodendauer ist die Dauer einer vollen Schwingung; die gemessene Zeit t gehört zu {N} vollen Schwingungen."),
            w("T = t / N = {t} / {N} = {T:2} s.", "T = t / N = {t} / {N} = {T:2} s.", "T = t / N = {t} / {N} = {T:2} s."),
          ]),
        },
        { // k2: sarkaçlı duvar saati — ardışık tıklar arası (yarım periyot) bilinir, t dakikada salınım sayısı
          vars: { tau: { values: [0.5, 0.75, 1, 1.25, 1.5] }, t: { values: [1, 2, 3, 5] }, N: "60 * t / (2 * tau)" },
          where: [...ayri(["N", "2 * N", "N / 2", "120 * t * tau", "2 * N + 1"], 0)],
          answer: "N", unit: "", decimals: 0,
          distractors: ["2 * N", "N / 2", "120 * t * tau", "2 * N + 1"],
          figure: figs[2],
          text: X((w) => w("Sarkaçlı bir duvar saatinin sarkacı, bir uçtan öbür uca her gidişinde bir \"tık\" sesi çıkarıyor. Art arda iki tık arasındaki süre τ = {tau} s'dir. Sarkaç t = {t} dakikada kaç tam salınım yapar?",
            "The pendulum of a wall clock makes a \"tick\" each time it swings from one end to the other. The time between two successive ticks is τ = {tau} s. How many full oscillations does the pendulum make in t = {t} min?",
            "Das Pendel einer Wanduhr macht bei jedem Schwung von einem Ende zum anderen ein „Tick“. Zwischen zwei aufeinanderfolgenden Ticks vergeht τ = {tau} s. Wie viele volle Schwingungen führt das Pendel in t = {t} min aus?")),
          steps: X((w) => [
            w("Bir uçtan öbür uca gidiş yarım salınımdır; tam salınım (gidip geri gelme) iki tık sürer: T = 2τ = {=2*tau} s.", "Going from one end to the other is half an oscillation; a full oscillation (there and back) lasts two ticks: T = 2τ = {=2*tau} s.", "Der Weg von einem Ende zum anderen ist eine halbe Schwingung; eine volle Schwingung (hin und zurück) dauert zwei Ticks: T = 2τ = {=2*tau} s."),
            w("t = {t} dk = {=60*t} s ⇒ N = t / T = {=60*t} / {=2*tau} = {N:0} tam salınım.", "t = {t} min = {=60*t} s ⇒ N = t / T = {=60*t} / {=2*tau} = {N:0} full oscillations.", "t = {t} min = {=60*t} s ⇒ N = t / T = {=60*t} / {=2*tau} = {N:0} volle Schwingungen."),
          ]),
        },
        { // k3: dalış tahtasının ucu — sayılan salınım ve süre → frekans
          vars: { N: { values: [6, 8, 9, 10, 12, 15] }, t: { values: [4, 5, 6, 8] }, fr: "N / t" },
          where: ["fr > 1.05", "fr <= 3", ...ayri(["fr", "t / N", "2 * N / t", "N / (2 * t)", "N * t"], 2)],
          answer: "fr", unit: "Hz", decimals: 2,
          distractors: ["t / N", "2 * N / t", "N / (2 * t)", "N * t"],
          figure: figs[3],
          text: X((w) => w("Bir yüzücü yüksek dalış tahtasının ucundan suya atladıktan sonra tahtanın serbest ucu aşağı yukarı titreşmeye başlıyor. Havuz kenarındaki antrenör, tahta ucunun t = {t} s içinde {N} tam salınım yaptığını sayıyor. Tahta ucunun titreşim frekansı kaç Hz'dir?",
            "After a swimmer dives from the end of a springboard, the free end of the board starts vibrating up and down. The coach at the poolside counts {N} full oscillations of the board's end in t = {t} s. What is the vibration frequency of the board's end, in Hz?",
            "Nachdem eine Schwimmerin vom Ende eines Sprungbretts gesprungen ist, schwingt das freie Brettende auf und ab. Der Trainer am Beckenrand zählt {N} volle Schwingungen des Brettendes in t = {t} s. Wie groß ist die Schwingungsfrequenz des Brettendes in Hz?")),
          steps: X((w) => [
            w("Frekans, birim zamanda yapılan tam salınım sayısıdır (periyodun tersidir).", "Frequency is the number of full oscillations per unit time (the reciprocal of the period).", "Die Frequenz ist die Anzahl voller Schwingungen pro Zeiteinheit (der Kehrwert der Periodendauer)."),
            w("f = N / t = {N} / {t} = {fr:2} Hz.", "f = N / t = {N} / {t} = {fr:2} Hz.", "f = N / t = {N} / {t} = {fr:2} Hz."),
          ]),
        },
        { // k4: kol saatindeki kuartz kristali (32 768 Hz) — ms cinsinden sürede titreşim sayısı
          vars: { t: { values: [125, 250, 375, 500, 625, 750] }, N: "32768 * t / 1000" },
          where: [...ayri(["N", "32768 * t", "N / 2", "2 * N", "32768000 / t"], 0)],
          answer: "N", unit: "", decimals: 0,
          distractors: ["32768 * t", "N / 2", "2 * N", "32768000 / t"],
          figure: figs[4],
          text: X((w) => w("Bir kol saatinin içindeki diyapazon biçimli kuartz kristali saniyede 32 768 kez titreşir (f = 32 768 Hz); saatin devresi bu titreşimleri sayarak zamanı ölçer. Kristal t = {t} ms sürede kaç tam titreşim yapar?",
            "The tuning-fork-shaped quartz crystal inside a wristwatch vibrates 32 768 times per second (f = 32 768 Hz); the watch circuit measures time by counting these vibrations. How many full vibrations does the crystal make in t = {t} ms?",
            "Der stimmgabelförmige Quarzkristall in einer Armbanduhr schwingt 32 768-mal pro Sekunde (f = 32 768 Hz); die Uhrenschaltung misst die Zeit, indem sie diese Schwingungen zählt. Wie viele volle Schwingungen führt der Kristall in t = {t} ms aus?")),
          steps: X((w) => [
            w("Süre saniyeye çevrilir: t = {t} ms = {=t/1000} s.", "Convert the time to seconds: t = {t} ms = {=t/1000} s.", "Zeit in Sekunden: t = {t} ms = {=t/1000} s."),
            w("N = f·t = 32 768 · {=t/1000} = {N:0} titreşim.", "N = f·t = 32 768 · {=t/1000} = {N:0} vibrations.", "N = f·t = 32 768 · {=t/1000} = {N:0} Schwingungen."),
          ]),
        },
        { // k5: liman vincindeki konteyner — denge konumundan geçişler sayılıyor (her geçiş yarım periyot) → T
          vars: { T: { values: [5, 6, 7, 8] }, n: { values: [6, 8, 10, 12] }, t: "n * T / 2" },
          where: [...ayri(["T", "t / n", "t / (2 * n)", "2 * t / (n + 1)", "n / t"], 1)],
          answer: "T", unit: "s", decimals: 1,
          distractors: ["t / n", "t / (2 * n)", "2 * t / (n + 1)", "n / t"],
          figure: figs[5],
          text: X((w) => w("Bir liman vincinin uzun halatının ucundaki konteyner, rüzgârın etkisiyle sarkaç gibi küçük salınımlar yapıyor. Bir gözlemci, konteyner denge konumundan (en alt noktadan) geçerken kronometreyi başlatıp \"sıfır\" diyor; sonra konteynerin denge konumundan her geçişini sayıyor ve sayı n = {n} olduğunda kronometreyi durduruyor. Kronometre t = {t} s gösterdiğine göre salınımın periyodu kaç s'dir?",
            "A container hanging from the long cable of a harbour crane makes small pendulum-like swings in the wind. An observer starts a stopwatch as the container passes its equilibrium position (lowest point) and says \"zero\"; then the observer counts each further pass through the equilibrium position and stops the stopwatch when the count reaches n = {n}. The stopwatch reads t = {t} s. What is the period of the swing, in s?",
            "Ein Container am langen Seil eines Hafenkrans schwingt im Wind wie ein Pendel mit kleinen Ausschlägen. Ein Beobachter startet die Stoppuhr, als der Container die Gleichgewichtslage (tiefster Punkt) durchläuft, und sagt „null“; dann zählt er jeden weiteren Durchgang durch die Gleichgewichtslage und stoppt die Uhr, als die Zählung n = {n} erreicht. Die Stoppuhr zeigt t = {t} s. Wie groß ist die Periodendauer der Schwingung in s?")),
          steps: X((w) => [
            w("Bir tam salınımda konteyner denge konumundan iki kez geçer; ardışık iki geçiş arasındaki süre T/2'dir.", "In one full oscillation the container passes the equilibrium position twice; the time between two successive passes is T/2.", "Bei einer vollen Schwingung durchläuft der Container die Gleichgewichtslage zweimal; zwischen zwei Durchgängen vergeht T/2."),
            w("Sıfırdan sonraki n geçiş n·T/2 sürer: T = 2t / n = 2 · {t} / {n} = {T:1} s.", "The n passes after the zero take n·T/2: T = 2t / n = 2 · {t} / {n} = {T:1} s.", "Die n Durchgänge nach der Null dauern n·T/2: T = 2t / n = 2 · {t} / {n} = {T:1} s."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-bhh-genlik-yol-kolay: genlik ve süreden alınan yol / yer değiştirme; tersi: yoldan genlik ----------
  { // aile bhh-genlik-yol
    const { X, FC } = QB.ORTAK;
    const figs = {
      1: (v, f) => { // yatay yayda blok, ±A hayaletleri
        const s = f.svg(340, 150), k = 6, xO = 160;
        s.add(f.yatayYay({ xW: 20, yZ: 100, xc: xO + v.A * k, bw: 40, bh: 28, tur: "block", ad: "m", zemin: "plain", xEnd: 330, xO, adO: "O", A: v.A * k, adA: "A", iki: true }),
          f.text(60, 18, "A = " + f.n(v.A) + " cm", { halo: true }), f.text(170, 18, "T = " + f.n(v.T) + " s", { halo: true }), f.text(280, 18, "t = " + f.n(v.t) + " s", { halo: true }),
          f.text(250, 134, FC(f, "sürtünmesiz zemin", "frictionless floor", "reibungsfreier Boden"), { cls: "mut", size: 11 }));
        return s;
      },
      2: (v, f) => { // tavandan düşey yay; cisim en alttan (başlangıç) bırakılıyor
        const s = f.svg(340, 200), k = 6, yO = 104, yc = yO + v.A * k;
        s.add(f.duseyYay({ cx: 150, yT: 12, yc, bw: 34, bh: 28, tur: "weight", ad: "m", yO, A: v.A * k, adA: "A", adO: "O" }),
          f.text(96, yc + 16, FC(f, "başlangıç", "start", "Start"), { a: "end", cls: "mut", size: 11 }),
          f.text(236, 70, "A = " + f.n(v.A) + " cm", { a: "start", halo: true }), f.text(236, 94, "T = " + f.n(v.T) + " s", { a: "start", halo: true }),
          f.text(236, 118, "t = " + f.n(v.t) + " s", { a: "start", halo: true }));
        return s;
      },
      3: (v, f) => { // küçük açılı sarkaç; yay uzunluğu ≈ genlik
        const s = f.svg(340, 214), px = 150, py = 14, L = 150, a = (12 * Math.PI) / 180, bx = L * Math.sin(a), by = py + L * Math.cos(a);
        s.add(f.sarkac({ px, py, L, aci: 12, r: 10, iki: true, tavanW: 40 }),
          f.path(`M ${(px - bx).toFixed(1)} ${(by + 14).toFixed(1)} A ${L + 14} ${L + 14} 0 0 0 ${(px + bx).toFixed(1)} ${(by + 14).toFixed(1)}`, "thin"),
          f.text(px + 20, by + 34, "A = ?", { halo: true }),
          f.text(222, 60, "T = " + f.n(v.T) + " s", { a: "start", halo: true }), f.text(222, 84, "t = " + f.n(v.t) + " s", { a: "start", halo: true }),
          f.text(222, 108, FC(f, "yol: ", "path: ", "Weg: ") + f.n(v.s) + " cm", { a: "start", halo: true }));
        return s;
      },
      4: (v, f) => { // masa kenarına bastırılmış titreşen cetvel
        const s = f.svg(340, 180), k = 10, yr = 86, tip = 250, A = v.A * k;
        s.add(f.rect(10, 90, 110, 14, "obj"), f.line(28, 104, 28, 166), f.line(102, 104, 102, 166), f.ground(10, 330, 166),
          f.rect(50, yr - 3, tip - 50, 6, "obj", 1), f.arrow(94, 46, 94, 80, "ln", 7), f.text(94, 34, FC(f, "bastırılıyor", "pressed down", "angedrückt"), { cls: "mut", size: 11 }),
          f.path(`M 120 ${yr} Q 190 ${yr} ${tip} ${yr - A}`, "dash"), f.path(`M 120 ${yr} Q 190 ${yr} ${tip} ${yr + A}`, "dash"),
          f.dimV(270, yr - A, yr, "A", false, true),
          f.text(200, 130, "A = " + f.n(v.A) + " cm", { a: "start", halo: true }), f.text(200, 150, "f = " + f.n(v.fr) + " Hz", { a: "start", halo: true }),
          f.text(286, 150, "t = " + f.n(v.t) + " s", { a: "start", halo: true }));
        return s;
      },
      5: (v, f) => { // kompresör pistonu: iki ölü nokta arası strok d, krank devri
        const s = f.svg(340, 190), k = 6, x1 = 70, D = v.d * k, ym = 85, R = D / 2, cx = 280, aa = Math.PI / 3, pin = [cx - R * Math.cos(aa), ym - R * Math.sin(aa)], xp = x1 + D * 0.25;
        s.add(f.line(30, 60, 200, 60), f.line(30, 110, 200, 110), f.line(30, 60, 30, 110, "ln thick"),
          f.line(x1, 62, x1, 132, "dash"), f.line(x1 + D, 62, x1 + D, 132, "dash"),
          f.rect(xp - 13, 62, 26, 46, "obj"), f.line(xp, ym, pin[0], pin[1]),
          f.circle(cx, ym, R, "ghost"), f.line(cx, ym, pin[0], pin[1], "ln thick"), f.dot(cx, ym, 3), f.dot(pin[0], pin[1], 3),
          f.dimH(x1, x1 + D, 132, "d = " + f.n(v.d) + " cm", true, true),
          f.text(cx, 146, f.n(v.rpm) + FC(f, " devir/dk", " rpm", " U/min"), { halo: true }), f.text(cx, 168, "t = " + f.n(v.t) + " s", { halo: true }),
          f.text(115, 34, FC(f, "silindir", "cylinder", "Zylinder"), { cls: "mut", size: 11 }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-genlik-yol-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-genlik-yol",
      celdiriciIsaret: true,
      unit: "cm", decimals: 0,
      scenarios: [
        { // k1: yatay yayda blok uçtan bırakılıyor; T/4'ün katı sürede alınan yol
          vars: { A: { values: [4, 5, 6, 8, 10] }, T: { values: [0.4, 0.8, 1.2, 1.6, 2] }, q: { values: [3, 5, 6, 7, 9, 10] }, t: "q * T / 4", s: "q * A" },
          where: [...ayri(["s", "2 * q * A", "q * A / 4", "q * A / 2", "A"], 0)],
          answer: "s", unit: "cm", decimals: 0,
          distractors: ["2 * q * A", "q * A / 4", "q * A / 2", "A"],
          figure: figs[1],
          text: X((w) => w("Sürtünmesiz yatay bir zeminde, duvara bağlı bir yayın ucundaki blok denge konumundan A = {A} cm uzaklığa çekilip serbest bırakılıyor ve periyodu T = {T} s olan basit harmonik hareket yapıyor. Blok, serbest bırakıldığı andan itibaren t = {t} s içinde toplam kaç cm yol alır?",
            "On a frictionless horizontal floor, a block on the end of a spring fixed to a wall is pulled A = {A} cm from equilibrium and released; it performs simple harmonic motion with period T = {T} s. What total distance, in cm, does the block travel in the first t = {t} s after release?",
            "Auf einem reibungsfreien waagerechten Boden wird ein Block am Ende einer an der Wand befestigten Feder um A = {A} cm aus der Gleichgewichtslage gezogen und losgelassen; er schwingt harmonisch mit der Periodendauer T = {T} s. Welchen Gesamtweg in cm legt der Block in den ersten t = {t} s nach dem Loslassen zurück?")),
          steps: X((w) => [
            w("Bir çeyrek periyotta (T/4 = {=T/4} s) blok bir uçtan dengeye ya da dengeden bir uca gider, yani A kadar yol alır.", "In a quarter period (T/4 = {=T/4} s) the block goes from an end to equilibrium or from equilibrium to an end, i.e. it travels a distance A.", "In einer Viertelperiode (T/4 = {=T/4} s) läuft der Block von einem Umkehrpunkt zur Gleichgewichtslage oder umgekehrt, legt also den Weg A zurück."),
            w("t / (T/4) = {t} / {=T/4} = {q} çeyrek periyot ⇒ yol = {q} · A = {q} · {A} = {s:0} cm.", "t / (T/4) = {t} / {=T/4} = {q} quarter periods ⇒ distance = {q} · A = {q} · {A} = {s:0} cm.", "t / (T/4) = {t} / {=T/4} = {q} Viertelperioden ⇒ Weg = {q} · A = {q} · {A} = {s:0} cm."),
          ]),
        },
        { // k2: düşey yay, en alttan bırakılıyor — yer değiştirmenin büyüklüğü (yol değil)
          vars: { A: { values: [2, 3, 4, 5, 6] }, T: { values: [0.5, 0.6, 0.8, 1] }, q: { values: [3, 5, 6, 7, 10] }, t: "q * T / 4", d: "A * (1 - cos(90 * q))", o: "3 * A - d", s: "q * A" },
          where: [...ayri(["d", "s", "o", "q * A / 2", "2 * s"], 0)],
          answer: "d", unit: "cm", decimals: 0,
          distractors: ["s", "o", "q * A / 2", "2 * s"],
          figure: figs[2],
          text: X((w) => w("Tavana asılı düşey bir yayın ucundaki cisim, denge konumundan A = {A} cm aşağı çekilip serbest bırakılıyor; cisim periyodu T = {T} s olan basit harmonik hareket yapıyor. Serbest bırakıldıktan t = {t} s sonra cismin başlangıç konumuna göre yer değiştirmesinin büyüklüğü kaç cm'dir?",
            "A body on the end of a vertical spring hanging from the ceiling is pulled A = {A} cm below its equilibrium position and released; it performs simple harmonic motion with period T = {T} s. What is the magnitude of the body's displacement from its starting position t = {t} s after release, in cm?",
            "Ein Körper am Ende einer senkrechten, an der Decke hängenden Feder wird um A = {A} cm unter die Gleichgewichtslage gezogen und losgelassen; er schwingt harmonisch mit der Periodendauer T = {T} s. Wie groß ist der Betrag seiner Verschiebung gegenüber der Startposition t = {t} s nach dem Loslassen, in cm?")),
          steps: X((w) => [
            w("t / (T/4) = {t} / {=T/4} = {q} çeyrek periyot. En alttan başlayan cisim çeyrek periyotlarda sırasıyla denge, en üst, denge, en alt konumlarına ulaşır.", "t / (T/4) = {t} / {=T/4} = {q} quarter periods. Starting at the bottom, after successive quarter periods the body is at equilibrium, at the top, at equilibrium, at the bottom.", "t / (T/4) = {t} / {=T/4} = {q} Viertelperioden. Vom tiefsten Punkt aus ist der Körper nach den Viertelperioden der Reihe nach in der Gleichgewichtslage, oben, in der Gleichgewichtslage, unten."),
            w("{q} çeyrek periyot sonra cisim {if:q % 4 == 2|en üst noktadadır: yer değiştirme 2A|denge konumundadır: yer değiştirme A} = {d:0} cm (alınan yol {s:0} cm ile karıştırılmamalı).", "After {q} quarter periods the body is {if:q % 4 == 2|at the top: displacement 2A|at equilibrium: displacement A} = {d:0} cm (not to be confused with the distance travelled, {s:0} cm).", "Nach {q} Viertelperioden ist der Körper {if:q % 4 == 2|oben: Verschiebung 2A|in der Gleichgewichtslage: Verschiebung A} = {d:0} cm (nicht mit dem Weg {s:0} cm verwechseln)."),
          ]),
        },
        { // k3: küçük açılı sarkaç — alınan yoldan genlik (ters)
          vars: { A: { values: [3, 4, 5, 6, 8] }, T: { values: [1, 1.2, 1.6, 2, 2.4] }, q: { values: [6, 8, 10, 12, 14] }, t: "q * T / 4", s: "q * A" },
          where: [...ayri(["A", "4 * A", "2 * A", "A / 2", "s"], 0)],
          answer: "A", unit: "cm", decimals: 0,
          distractors: ["4 * A", "2 * A", "A / 2", "s"],
          figure: figs[3],
          text: X((w) => w("Küçük açılarla salınan basit bir sarkacın periyodu T = {T} s'dir. Cisim bir uç noktadan serbest bırakıldıktan sonra t = {t} s içinde yay boyunca toplam {s} cm yol alıyor. Cismin uç noktadan denge konumuna kadar olan yay uzunluğu genlik kabul edildiğine göre genlik kaç cm'dir?",
            "A simple pendulum swinging through small angles has period T = {T} s. After being released from one end point, the bob travels a total of {s} cm along its arc in t = {t} s. Taking the arc length from an end point to the equilibrium position as the amplitude, what is the amplitude, in cm?",
            "Ein Fadenpendel mit kleinen Ausschlägen hat die Periodendauer T = {T} s. Nachdem der Pendelkörper an einem Umkehrpunkt losgelassen wurde, legt er in t = {t} s insgesamt {s} cm auf seinem Bogen zurück. Die Bogenlänge vom Umkehrpunkt bis zur Gleichgewichtslage gilt als Amplitude. Wie groß ist die Amplitude in cm?")),
          steps: X((w) => [
            w("t / (T/4) = {t} / {=T/4} = {q} çeyrek periyot; her çeyrek periyotta cisim A kadar yol alır.", "t / (T/4) = {t} / {=T/4} = {q} quarter periods; in each quarter period the bob travels a distance A.", "t / (T/4) = {t} / {=T/4} = {q} Viertelperioden; in jeder Viertelperiode legt der Körper den Weg A zurück."),
            w("{q} · A = {s} cm ⇒ A = {s} / {q} = {A:0} cm.", "{q} · A = {s} cm ⇒ A = {s} / {q} = {A:0} cm.", "{q} · A = {s} cm ⇒ A = {s} / {q} = {A:0} cm."),
          ]),
        },
        { // k4: masa kenarında titreşen cetvel — frekans ve genlikten belli sürede yol (m)
          vars: { A: { values: [1, 1.5, 2, 2.5] }, fr: { values: [8, 10, 12, 15, 20] }, t: { values: [0.5, 1, 1.5, 2] }, s: "4 * A * fr * t / 100" },
          where: [...ayri(["s", "A * fr * t / 100", "2 * A * fr * t / 100", "4 * A * fr * t", "4 * A * fr * t / 1000"], 2)],
          answer: "s", unit: "m", decimals: 2,
          distractors: ["A * fr * t / 100", "2 * A * fr * t / 100", "4 * A * fr * t", "4 * A * fr * t / 1000"],
          figure: figs[4],
          text: X((w) => w("Masanın kenarına bir ucu bastırılan plastik bir cetvelin serbest ucu çekilip bırakılınca, uç f = {fr} Hz frekans ve A = {A} cm genlikle titreşiyor (sönüm ihmal ediliyor). Cetvelin ucu t = {t} s içinde toplam kaç m yol alır?",
            "A plastic ruler is pressed against the edge of a table at one end; its free end is pulled and released and vibrates with frequency f = {fr} Hz and amplitude A = {A} cm (damping is neglected). What total distance, in m, does the end of the ruler travel in t = {t} s?",
            "Ein Kunststofflineal wird mit einem Ende an die Tischkante gedrückt; sein freies Ende wird ausgelenkt, losgelassen und schwingt mit der Frequenz f = {fr} Hz und der Amplitude A = {A} cm (Dämpfung vernachlässigt). Welchen Gesamtweg in m legt das Linealende in t = {t} s zurück?")),
          steps: X((w) => [
            w("Bir tam titreşimde uç 4A = {=4*A} cm yol alır; t sürede f·t = {fr} · {t} = {=fr*t} tam titreşim yapar.", "In one full vibration the end travels 4A = {=4*A} cm; in time t it makes f·t = {fr} · {t} = {=fr*t} full vibrations.", "Bei einer vollen Schwingung legt das Ende 4A = {=4*A} cm zurück; in der Zeit t macht es f·t = {fr} · {t} = {=fr*t} volle Schwingungen."),
            w("Yol = {=fr*t} · {=4*A} cm = {=4*A*fr*t} cm = {s:2} m.", "Distance = {=fr*t} · {=4*A} cm = {=4*A*fr*t} cm = {s:2} m.", "Weg = {=fr*t} · {=4*A} cm = {=4*A*fr*t} cm = {s:2} m."),
          ]),
        },
        { // k5: kompresör pistonu — strok (2A) ve krank devrinden yol (m)
          vars: { d: { values: [6, 8, 10, 12] }, rpm: { values: [600, 900, 1200, 1500, 1800] }, t: { values: [1, 2, 3] }, s: "2 * d * rpm / 60 * t / 100" },
          where: [...ayri(["s", "s / 2", "2 * s", "60 * s", "s / 4"], 1)],
          answer: "s", unit: "m", decimals: 1,
          distractors: ["s / 2", "2 * s", "60 * s", "s / 4"],
          figure: figs[5],
          text: X((w) => w("Bir kompresörün krank mili dakikada {rpm} devir yapıyor; piston, iki ölü nokta arasındaki uzaklık (strok) d = {d} cm olan basit harmonik hareket yapıyor (krankın bir devri pistonun bir tam salınımıdır). Piston t = {t} s içinde toplam kaç m yol alır?",
            "The crankshaft of a compressor turns at {rpm} revolutions per minute; the piston performs simple harmonic motion whose stroke (the distance between the two dead centres) is d = {d} cm (one revolution of the crank is one full oscillation of the piston). What total distance, in m, does the piston travel in t = {t} s?",
            "Die Kurbelwelle eines Kompressors dreht sich mit {rpm} Umdrehungen pro Minute; der Kolben schwingt harmonisch, sein Hub (Abstand der beiden Totpunkte) ist d = {d} cm (eine Kurbelumdrehung ist eine volle Kolbenschwingung). Welchen Gesamtweg in m legt der Kolben in t = {t} s zurück?")),
          steps: X((w) => [
            w("Genlik strokun yarısıdır: A = d / 2 = {=d/2} cm; bir tam salınımda yol 4A = 2d = {=2*d} cm.", "The amplitude is half the stroke: A = d / 2 = {=d/2} cm; in one full oscillation the distance is 4A = 2d = {=2*d} cm.", "Die Amplitude ist der halbe Hub: A = d / 2 = {=d/2} cm; bei einer vollen Schwingung ist der Weg 4A = 2d = {=2*d} cm."),
            w("f = {rpm} / 60 = {=rpm/60} Hz; t sürede {=rpm/60*t} salınım ⇒ yol = {=rpm/60*t} · {=2*d} cm = {s:1} m.", "f = {rpm} / 60 = {=rpm/60} Hz; in time t there are {=rpm/60*t} oscillations ⇒ distance = {=rpm/60*t} · {=2*d} cm = {s:1} m.", "f = {rpm} / 60 = {=rpm/60} Hz; in der Zeit t sind es {=rpm/60*t} Schwingungen ⇒ Weg = {=rpm/60*t} · {=2*d} cm = {s:1} m."),
          ]),
        },
      ],
    });
  }
})();
