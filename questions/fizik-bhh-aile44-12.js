// FİZİK · basit harmonik hareket (12. sınıf) — çoktan seçmeli kalıplar (#111, aile44-12).
//   Basit sarkaç T = 2π√(L/g): kronometre ölçümünden ip boyu, başka gezegende g, saat ayarı (boy değişimi),
//   merdiven boşluğu yüksekliği, T²–L grafiğinin eğiminden g. Hesaplarda π² ≈ 10 alınır.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile44-12.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC } = QB.ORTAK;
  const B44_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
  const B44_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;

  // ---------- fiz12-bhh-sarkac-uzunluk-olcum-kolay: T = 2π√(L/g) ile ölçümden uzunluk ya da g ----------
  { // aile bhh-sarkac-uzunluk
    const figs = {
      1: (v, f) => { // laboratuvar sarkacı + kronometre
        const s = f.svg(340, 180), Lp = 60 + 0.9 * v.ans;
        s.add(f.sarkac({ px: 110, py: 16, L: Lp, aci: 12, r: 8, iki: true, adL: "L = ?", tavanW: 40 }));
        s.add(f.circle(262, 96, 30, "obj"), f.rect(256, 58, 12, 8, "obj", 2), f.line(262, 96, 262, 74), f.dot(262, 96, 2.5),
          f.text(262, 112, f.n(v.t) + " s", { halo: true, size: 12 }), f.text(262, 146, v.N + " " + FC(f, "tam salınım", "full oscillations", "volle Schwingungen"), { halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // başka bir gezegende sehpaya asılı sarkaç + periyot ölçer ekranı
        const s = f.svg(340, 190), yz = 172, px = 120, py = 30, Lp = 120 * v.L;
        s.add(f.line(px - 50, yz, px, py - 4), f.line(px + 50, yz, px, py - 4), f.line(px - 30, py - 4, px + 30, py - 4, "ln thick"));
        s.add(f.path(`M 10 ${yz} L 60 ${yz} Q 72 ${yz - 6} 84 ${yz} L 240 ${yz} Q 256 ${yz - 8} 272 ${yz} L 330 ${yz}`), f.circle(300, yz + 6, 4, "thin"), f.circle(40, yz + 7, 3, "thin"));
        s.add(f.line(px, py, px + Lp * Math.sin(0.2), py + Lp * Math.cos(0.2)), f.circle(px + Lp * Math.sin(0.2), py + Lp * Math.cos(0.2), 7, "obj"), f.dot(px, py, 2.5),
          f.dashed(px, py, px, py + Lp + 10), f.text(px - 14, py + Lp / 2, "L = " + f.n(v.L) + " m", { a: "end", halo: true, size: 12 }));
        s.add(f.rect(222, 44, 96, 44, "obj", 4), f.rect(230, 52, 80, 28, "thin", 2), f.text(270, 66, "T = " + f.n(v.T) + " s", { halo: true, size: 12 }),
          f.text(270, 102, FC(f, "periyot ölçer", "period timer", "Periodenmesser"), { cls: "mut", size: 11, halo: true }));
        return s;
      },
      3: (v, f) => { // sarkaçlı duvar saati (kasa, kadran, sarkaç)
        const s = f.svg(340, 196), cx = 110;
        s.add(f.rect(cx - 40, 8, 80, 182, "obj", 6), f.circle(cx, 46, 28, "obj"), f.line(cx, 46, cx, 28), f.line(cx, 46, cx + 14, 52), f.dot(cx, 46, 2.5),
          f.rect(cx - 30, 82, 60, 100, "ghost"));
        const Lp = 82;
        s.add(f.line(cx, 84, cx + 10, 84 + Lp), f.circle(cx + 10, 84 + Lp, 9, "obj"), f.dot(cx, 84, 2), f.dashed(cx, 84, cx, 178));
        s.add(f.text(170, 40, FC(f, "doğru çalışırken", "running correctly", "bei richtigem Gang") + ":", { a: "start", cls: "mut", size: 11 }),
          f.text(170, 60, "T = 2 s", { a: "start", halo: true, size: 12 }),
          f.text(170, 90, FC(f, "ölçülen", "measured", "gemessen") + ": T_1 = " + f.n(v.T1) + " s", { a: "start", halo: true, size: 12 }),
          f.text(170, 120, "ΔL = ?", { a: "start", halo: true, size: 12 }));
        return s;
      },
      4: (v, f) => { // merdiven boşluğu: tavandan yere yakın sarkan uzun sarkaç
        const s = f.svg(340, 200), yz = 190, k = 10.5, yt = yz - k * v.ans, xp = 170, yb = yz - v.hb * k - 5;
        s.add(f.ground(40, 300, yz), f.tavan(40, 300, yt), f.line(40, yt, 40, yz), f.line(300, yt, 300, yz));
        const mp = [[300, yz]]; for (let x = 300, y = yz; x - 22 > 196 && y - 14 > yt + 16;) { y -= 14; mp.push([x, y]); x -= 22; mp.push([x, y]); }
        s.add(f.polyline(mp, "thin"));
        s.add(f.line(xp, yt, xp, yb - 5), f.circle(xp, yb, 5, "obj"), f.dot(xp, yt, 2.5), f.dimV(64, yz, yt, "H = ?", false, true),
          f.text(xp + 12, yb - 2, "h = " + f.n(v.hb) + " m", { a: "start", halo: true, size: 12 }),
          f.text(xp + 10, (yt + yb) / 2, "T = " + f.n(v.T) + " s", { a: "start", halo: true, size: 12 }));
        return s;
      },
      5: (v, f) => { // T²–L grafiği: dört ölçüm noktası ve doğru
        const s = f.svg(340, 196), o = { x: 56, y: 32, w: 210, h: 130, xmax: 1.2, ymax: 5.2 };
        const Xp = (t) => o.x + (t / o.xmax) * o.w, Yp = (q) => o.y + o.h - (q / o.ymax) * o.h;
        s.add(f.graph({ ...o, xticks: [0.5, 1], yticks: [v.k / 2, v.k], pts: [[0, 0], [1.1, 1.1 * v.k]], fx: (t) => f.n(t), fy: (q) => f.n(q, 2), xLabel: "L (m)", yLabel: "T² (s²)" }));
        [0.25, 0.5, 0.75, 1].forEach((t) => s.add(f.circle(Xp(t), Yp(t * v.k), 3.5, "obj")));
        return s;
      },
    };
    QB.add({
      id: "fiz12-bhh-sarkac-uzunluk-olcum-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
      aile: "bhh-sarkac-uzunluk",
      celdiriciIsaret: true,
      unit: "cm", decimals: 1,
      scenarios: [
        { // k1: kronometreyle N salınımın süresi — ip boyu
          vars: { N: { values: [10, 20] }, T: { values: [1.2, 1.4, 1.6, 1.8, 2] }, t: "N * T", ans: "100 * 10 * T ^ 2 / (4 * 10)",
            d1: "ans / 4", d2: "100 * T / 4", d3: "2 * ans", d4: "4 * ans" },
          where: [...B44_ayri(["ans", "d1", "d2", "d3", "d4"], 1)],
          answer: "ans", unit: "cm", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir fizik laboratuvarında öğrenciler, boyunu bilmedikleri bir basit sarkacı küçük açıyla salındırıyor ve kronometreyle {N} tam salınımın {t} s sürdüğünü ölçüyor. Sarkacın ip boyu L kaç cm'dir? (g = 10 m/s², π² ≈ 10)",
            "In a physics laboratory students set a simple pendulum of unknown length swinging through a small angle and measure with a stopwatch that {N} full oscillations take {t} s. What is the length L of the pendulum, in cm? (g = 10 m/s², π² ≈ 10)",
            "In einem Physiklabor lassen Schülerinnen und Schüler ein Fadenpendel unbekannter Länge mit kleinem Ausschlag schwingen und messen mit der Stoppuhr, dass {N} volle Schwingungen {t} s dauern. Wie groß ist die Pendellänge L in cm? (g = 10 m/s², π² ≈ 10)")),
          steps: X((w) => [
            w("Periyot bir tam salınımın süresidir: T = {t}/{N} = {T} s.",
              "The period is the time of one full oscillation: T = {t}/{N} = {T} s.",
              "Die Periode ist die Dauer einer vollen Schwingung: T = {t}/{N} = {T} s."),
            w("T = 2π√(L/g) ⇒ L = g·T²/(4π²) = 10·{T}²/40 = {=T^2/4:4} m = {ans:1} cm.",
              "T = 2π√(L/g) ⇒ L = g·T²/(4π²) = 10·{T}²/40 = {=T^2/4:4} m = {ans:1} cm.",
              "T = 2π√(L/g) ⇒ L = g·T²/(4π²) = 10·{T}²/40 = {=T^2/4:4} m = {ans:1} cm."),
          ]),
        },
        { // k2: ters — başka bir gezegende bilinen boyda sarkacın periyodundan çekim ivmesi
          vars: { L: { values: [0.4, 0.5, 0.6, 0.8] }, T: { values: [1.5, 2, 2.5, 3] }, ans: "40 * L / T ^ 2",
            d1: "40 * L / T", d2: "10 * L / T ^ 2", d3: "T ^ 2 / (40 * L)", d4: "2 * sqrt(10) * L / T ^ 2" },
          where: ["ans >= 1.5", "ans <= 12", ...B44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B44_yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir gezegene inen keşif aracındaki deney düzeneğinde L = {L} m boyunda bir sarkaç sehpaya asılıp küçük açıyla salındırılıyor. Periyot ölçerin gösterdiği periyot T = {T} s'dir. Bu gezegenin yüzeyindeki çekim ivmesi kaç m/s²'dir? (π² ≈ 10)",
            "In an experiment on board a lander on a planet, a pendulum of length L = {L} m hangs from a stand and swings through a small angle. The period timer shows T = {T} s. What is the gravitational acceleration at the surface of this planet, in m/s²? (π² ≈ 10)",
            "Bei einem Versuch an Bord eines Landers auf einem Planeten hängt ein Pendel der Länge L = {L} m an einem Gestell und schwingt mit kleinem Ausschlag. Der Periodenmesser zeigt T = {T} s. Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s²? (π² ≈ 10)")),
          steps: X((w) => [
            w("T = 2π√(L/g) ⇒ T² = 4π²·L/g ⇒ g = 4π²·L/T².",
              "T = 2π√(L/g) ⇒ T² = 4π²·L/g ⇒ g = 4π²·L/T².",
              "T = 2π√(L/g) ⇒ T² = 4π²·L/g ⇒ g = 4π²·L/T²."),
            w("g = 40·{L}/{T}² = {=40*L:2}/{=T^2:4} ≈ {ans:2} m/s².",
              "g = 40·{L}/{T}² = {=40*L:2}/{=T^2:4} ≈ {ans:2} m/s².",
              "g = 40·{L}/{T}² = {=40*L:2}/{=T^2:4} ≈ {ans:2} m/s²."),
          ]),
        },
        { // k3: sarkaçlı saat ayarı — periyodu 2 s yapmak için boy değişimi
          vars: { T1: { values: [1.8, 1.9, 2.1, 2.2] }, L1: "T1 ^ 2 / 4", ans: "100 * abs(4 - T1 ^ 2) / 4",
            d1: "100 * (2 - T1) ^ 2 / 4", d2: "100 * abs(2 - T1) / 4", d3: "100 * T1 ^ 2 / 4", d4: "2 * ans" },
          where: [...B44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B44_yd("ans", 2)],
          answer: "ans", unit: "cm", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Sarkaçlı bir duvar saati, sarkacının periyodu T = 2 s olduğunda doğru çalışmaktadır. Saatçi bu saatin sarkacının periyodunu T<sub>1</sub> = {T1} s ölçüyor; saat {if:T1 < 2|ileri gidiyor|geri kalıyor}. Saatin doğru çalışması için sarkacın boyu kaç cm {if:T1 < 2|uzatılmalıdır|kısaltılmalıdır}? (g = 10 m/s², π² ≈ 10)",
            "A pendulum wall clock keeps correct time when its pendulum has period T = 2 s. A clockmaker measures the period of this clock's pendulum as T<sub>1</sub> = {T1} s; the clock {if:T1 < 2|runs fast|runs slow}. By how many cm must the pendulum be {if:T1 < 2|lengthened|shortened} for the clock to keep correct time? (g = 10 m/s², π² ≈ 10)",
            "Eine Pendeluhr geht richtig, wenn ihr Pendel die Periode T = 2 s hat. Eine Uhrmacherin misst die Periode des Pendels dieser Uhr zu T<sub>1</sub> = {T1} s; die Uhr {if:T1 < 2|geht vor|geht nach}. Um wie viele cm muss das Pendel {if:T1 < 2|verlängert|verkürzt} werden, damit die Uhr richtig geht? (g = 10 m/s², π² ≈ 10)")),
          steps: X((w) => [
            w("L = g·T²/(4π²) = T²/4 (m): şimdiki boy L<sub>1</sub> = {T1}²/4 = {L1:4} m, gereken boy L = 2²/4 = 1 m.",
              "L = g·T²/(4π²) = T²/4 (m): present length L<sub>1</sub> = {T1}²/4 = {L1:4} m, required length L = 2²/4 = 1 m.",
              "L = g·T²/(4π²) = T²/4 (m): jetzige Länge L<sub>1</sub> = {T1}²/4 = {L1:4} m, erforderliche Länge L = 2²/4 = 1 m."),
            w("|ΔL| = |1 − {L1:4}| = {=ans/100:4} m = {ans:2} cm.",
              "|ΔL| = |1 − {L1:4}| = {=ans/100:4} m = {ans:2} cm.",
              "|ΔL| = |1 − {L1:4}| = {=ans/100:4} m = {ans:2} cm."),
          ]),
        },
        { // k4: merdiven boşluğunda tavandan sarkan uzun sarkaç — tavanın yerden yüksekliği (iki adım)
          vars: { T: { values: [5, 6, 7, 8] }, hb: { values: [0.3, 0.5] }, L: "T ^ 2 / 4", ans: "L + hb",
            d1: "L", d2: "L - hb", d3: "10 * T ^ 2 / (4 * 3.14) + hb", d4: "T ^ 2 / 8 + hb" },
          where: [...B44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B44_yd("ans", 2)],
          answer: "ans", unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Bir binanın merdiven boşluğunda, tavandaki bir kancaya bağlı uzun ve hafif bir ipin ucuna küçük bir ağırlık asılmıştır; ağırlığın merkezi yerden h = {hb} m yüksektedir. Ağırlık küçük açıyla salındırıldığında periyodu T = {T} s ölçülüyor. Tavanın yerden yüksekliği H kaç m'dir? (g = 10 m/s², π² ≈ 10)",
            "In the stairwell of a building a small weight hangs on the end of a long light rope tied to a hook in the ceiling; the centre of the weight is h = {hb} m above the floor. When the weight swings through a small angle its period is measured as T = {T} s. What is the height H of the ceiling above the floor, in m? (g = 10 m/s², π² ≈ 10)",
            "Im Treppenhaus eines Gebäudes hängt an einem langen, leichten Seil, das an einem Haken an der Decke befestigt ist, ein kleines Gewicht; sein Mittelpunkt ist h = {hb} m über dem Boden. Schwingt das Gewicht mit kleinem Ausschlag, misst man die Periode T = {T} s. Wie hoch ist die Decke über dem Boden, H in m? (g = 10 m/s², π² ≈ 10)")),
          steps: X((w) => [
            w("Sarkaç boyu (askı noktasından ağırlığın merkezine): L = g·T²/(4π²) = 10·{T}²/40 = {L:2} m.",
              "Pendulum length (from the hook to the centre of the weight): L = g·T²/(4π²) = 10·{T}²/40 = {L:2} m.",
              "Pendellänge (vom Haken bis zum Mittelpunkt des Gewichts): L = g·T²/(4π²) = 10·{T}²/40 = {L:2} m."),
            w("Tavanın yüksekliği H = L + h = {L:2} + {hb} = {ans:2} m.",
              "Ceiling height H = L + h = {L:2} + {hb} = {ans:2} m.",
              "Deckenhöhe H = L + h = {L:2} + {hb} = {ans:2} m."),
          ]),
        },
        { // k5: T²–L grafiğinin eğiminden g
          vars: { k: { values: [3.9, 4, 4.1, 4.2] }, ans: "40 / k", d1: "k", d2: "4 * k", d3: "20 / k", d4: "sqrt(40 / k)" },
          where: [...B44_ayri(["ans", "d1", "d2", "d3", "d4"], 2), B44_yd("ans", 2)],
          answer: "ans", unit: "m/s²", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir okulun laboratuvarında öğrenciler farklı boylardaki basit sarkaçların periyotlarını ölçüyor ve şekildeki T²–L grafiğini çiziyor; ölçüm noktaları başlangıçtan geçen bir doğru üzerindedir. L = 1 m için T² = {k} s²'dir. Bu ölçümlere göre laboratuvardaki çekim ivmesi g kaç m/s²'dir? (π² ≈ 10)",
            "In a school laboratory students measure the periods of simple pendulums of different lengths and draw the T²–L graph shown; the data points lie on a straight line through the origin. For L = 1 m, T² = {k} s². According to these measurements, what is the gravitational acceleration g in the laboratory, in m/s²? (π² ≈ 10)",
            "In einem Schullabor messen Schülerinnen und Schüler die Perioden von Fadenpendeln verschiedener Länge und zeichnen das abgebildete T²–L-Diagramm; die Messpunkte liegen auf einer Ursprungsgeraden. Für L = 1 m ist T² = {k} s². Wie groß ist nach diesen Messungen die Fallbeschleunigung g im Labor in m/s²? (π² ≈ 10)")),
          steps: X((w) => [
            w("T² = (4π²/g)·L olduğundan doğrunun eğimi 4π²/g'dir: eğim = {k} s² / 1 m = {k} s²/m.",
              "Since T² = (4π²/g)·L, the slope of the line is 4π²/g: slope = {k} s² / 1 m = {k} s²/m.",
              "Wegen T² = (4π²/g)·L ist die Steigung der Geraden 4π²/g: Steigung = {k} s² / 1 m = {k} s²/m."),
            w("g = 4π²/eğim = 40/{k} ≈ {ans:2} m/s².",
              "g = 4π²/slope = 40/{k} ≈ {ans:2} m/s².",
              "g = 4π²/Steigung = 40/{k} ≈ {ans:2} m/s²."),
          ]),
        },
      ],
    });
  }
})();
