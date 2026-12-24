// FİZİK · momentum (12. sınıf) — açık uçlu kalıplar (#79, aile40-12).
//   Roket itkisi F = u·(Δm/Δt) (yazılı): model roket, fırlatma aracı ilk kademesi, su roketi (statik test), uzay aracı manevra iticisi, roket kemeri;
//   Tepede ikiye ayrılan cisim (yazılı): havai fişek, eğik atılan işaret fişeği, düşey atılan maytap, model roketin burun konisi, oyuncak kapsül.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40-12.js) yeniden hesaplar.
(function () {
  "use strict";
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];

  // ---------- fiz12-momentum-roket-itki-acik: itki F = u·Δm/Δt; ilk ivme, yakıt bitmeden önceki ivme, hız değişimi, asılı kalma ----------
  { // aile momentum-roket-itki
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    // dik duran roket gövdesi: alt orta (cx, yb), boy h, genişlik w
    const roket = (f, cx, yb, h, w, kademe) => {
      const yt = yb - h * 0.78, s = [f.rect(cx - w / 2, yt, w, yb - yt, "obj"), f.poly([[cx - w / 2, yt], [cx + w / 2, yt], [cx, yb - h]], "obj"),
        f.poly([[cx - w / 2, yb - h * 0.2], [cx - w / 2 - w * 0.6, yb + 2], [cx - w / 2, yb]], "obj"), f.poly([[cx + w / 2, yb - h * 0.2], [cx + w / 2 + w * 0.6, yb + 2], [cx + w / 2, yb]], "obj")];
      if (kademe) s.push(f.line(cx - w / 2, yb - h * kademe, cx + w / 2, yb - h * kademe));
      return s.join("");
    };
    const gaz = (f, cx, y, n, uz) => { let s = ""; for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * 6; s += f.dashed(cx + dx * 0.6, y, cx + dx * 1.6, y + uz); } return s; };
    const et = (f, x, y, t, a) => f.text(x, y, t, { a: a || "start", halo: true, size: 12 });
    const figs = {
      1: (v, f) => { // model roket, fırlatma çubuğunda
        const s = f.svg(340, 220), cx = 120, yb = 150;
        s.add(f.ground(40, 220, 190), f.line(cx - 22, 190, cx - 22, 40, "thin"), f.line(cx - 22, 120, cx - 9, 120, "thin"), roket(f, cx, yb, 92, 18), gaz(f, cx, yb + 4, 3, 30),
          f.arrow(cx, yb - 96, cx, yb - 132, "acc", 8), et(f, cx + 8, yb - 122, "F = ?"), f.arrow(cx + 24, yb + 2, cx + 24, yb + 34, "ln", 7), et(f, cx + 30, yb + 20, "u = " + f.n(v.u) + " m/s"),
          et(f, 210, 60, "Δm/Δt = " + f.n(v.q) + " g/s"), et(f, 210, 84, "m = " + f.n(v.m) + " kg"));
        return s;
      },
      2: (v, f) => { // ilk kademe, rampa kulesi yanında
        const s = f.svg(340, 236), cx = 110, yb = 182;
        s.add(f.ground(30, 250, 212), f.rect(48, 58, 14, 154, "ghost"), f.line(62, 90, cx - 14, 90, "thin"), f.line(62, 140, cx - 14, 140, "thin"), roket(f, cx, yb, 150, 28, 0.62), gaz(f, cx, yb + 4, 4, 24),
          f.text(cx + 30, yb - 120, FC(f, "2. kademe", "2nd stage", "2. Stufe"), { a: "start", cls: "mut", size: 11 }), f.text(cx + 30, yb - 60, FC(f, "1. kademe", "1st stage", "1. Stufe"), { a: "start", cls: "mut", size: 11 }),
          f.arrow(cx + 26, yb + 2, cx + 26, yb + 30, "ln", 7), et(f, cx + 32, yb + 16, "u = " + f.n(v.u) + " m/s"),
          et(f, 212, 40, "Δm/Δt = " + f.n(v.q) + " kg/s"), et(f, 212, 64, "M = " + f.n(v.M) + " t"), et(f, 212, 88, FC(f, "m_{yakıt}", "m_{fuel}", "m_{Tr}") + " = " + f.n(v.mp) + " t"));
        return s;
      },
      3: (v, f) => { // su roketi statik test: ters şişe, dinamometreyle tavana bağlı değil — tezgâha bağlı yaylı ölçer üstte
        const s = f.svg(340, 220), cx = 110, yb = 120;
        const sise = [[cx - 18, yb - 70], [cx + 18, yb - 70], [cx + 18, yb - 14], [cx + 6, yb - 2], [cx + 6, yb + 6], [cx - 6, yb + 6], [cx - 6, yb - 2], [cx - 18, yb - 14]];
        s.add(f.rect(cx - 70, yb + 54, 140, 10, "obj"), f.line(cx - 50, yb + 54, cx - 50, yb + 14), f.line(cx + 50, yb + 54, cx + 50, yb + 14), f.line(cx - 50, yb + 14, cx - 14, yb + 14), f.line(cx + 14, yb + 14, cx + 50, yb + 14),
          f.poly(sise, "obj"), f.rect(cx - 18, yb - 40, 36, 26, "liq3"), f.line(cx, yb - 70, cx, yb - 84), f.rect(cx - 9, yb - 112, 18, 28, "obj", 3), f.line(cx, yb - 112, cx, yb - 120), f.line(cx - 40, yb - 120, cx + 40, yb - 120, "ln thick"),
          f.text(cx + 14, yb - 98, FC(f, "dinamometre", "force meter", "Kraftmesser"), { a: "start", cls: "mut", size: 11, halo: true }),
          gaz(f, cx, yb + 8, 3, 36), f.arrow(cx + 26, yb + 20, cx + 26, yb + 46, "ln", 7), et(f, cx + 32, yb + 32, "u = " + f.n(v.u) + " m/s"),
          et(f, 220, 50, "F = " + f.n(v.F) + " N"), et(f, 220, 74, FC(f, "m_{su}", "m_{water}", "m_{W}") + " = " + f.n(v.mw) + " kg"), et(f, 220, 98, "Δm/Δt = ?"));
        return s;
      },
      4: (v, f) => { // uzay aracı (yerçekimsiz), yandaki iticiden gaz sola, araç sağa
        const s = f.svg(340, 190), cx = 170, cy = 92;
        for (const [x, y] of [[30, 30], [300, 40], [40, 116], [250, 112], [210, 24], [320, 96]]) s.add(f.dot(x, y, 1.4));
        s.add(f.rect(cx - 30, cy - 24, 60, 48, "obj", 3), f.rect(cx - 12, cy - 70, 24, 46, "ghost"), f.rect(cx - 12, cy + 24, 24, 46, "ghost"), f.line(cx, cy - 24, cx, cy - 30), f.line(cx, cy + 24, cx, cy + 30),
          f.poly([[cx - 30, cy - 6], [cx - 30, cy + 6], [cx - 42, cy + 10], [cx - 42, cy - 10]], "obj"));
        for (const dy of [-8, 0, 8]) s.add(f.dashed(cx - 46, cy + dy * 0.6, cx - 78, cy + dy * 1.5));
        s.add(f.arrow(cx - 48, cy + 30, cx - 82, cy + 30, "ln", 7), et(f, cx - 48, cy + 46, "u = " + f.n(v.u) + " m/s", "end"),
          f.arrow(cx + 32, cy, cx + 72, cy, "acc", 8), et(f, cx + 76, cy, "F = ?"),
          et(f, 216, 150, "M = " + f.n(v.M) + " kg"), et(f, 216, 172, "Δm/Δt = " + f.n(v.q) + " g/s"), et(f, 20, 172, "Δt = " + f.n(v.tb) + " s"));
        return s;
      },
      5: (v, f) => { // roket kemeri: pilot, sırtta iki lüle, gaz aşağı
        const s = f.svg(340, 220), cx = 150, yb = 196, h = 120;
        s.add(f.ground(50, 250, yb), f.kisi(cx, yb, h, 1), f.rect(cx - 30, yb - h * 0.8, 22, 36, "obj", 3),
          f.poly([[cx - 30, yb - h * 0.8 + 36], [cx - 24, yb - h * 0.8 + 46], [cx - 21, yb - h * 0.8 + 36]], "obj"), f.poly([[cx - 17, yb - h * 0.8 + 36], [cx - 14, yb - h * 0.8 + 46], [cx - 8, yb - h * 0.8 + 36]], "obj"));
        const gy = yb - h * 0.8 + 48;
        for (const x of [-24, -14]) s.add(f.dashed(cx + x, gy, cx + x - 4, gy + 30), f.dashed(cx + x + 2, gy, cx + x + 4, gy + 30));
        s.add(f.arrow(cx - 46, gy, cx - 46, gy + 34, "ln", 7), et(f, cx - 52, gy + 16, "u = " + f.n(v.u) + " m/s", "end"),
          f.arrow(cx, yb - h - 4, cx, yb - h - 30, "acc", 8), et(f, cx + 8, yb - h - 22, "F = ?"),
          et(f, 226, 70, "Δm/Δt = " + f.n(v.q) + " kg/s"), et(f, 226, 94, "m = " + f.n(v.m) + " kg"));
        return s;
      },
    };
    const ITKI = (uq, sn) => { const sonuc = Array.isArray(sn) ? sn : [sn, sn, sn]; return [
      `Her Δt sürede Δm kütleli gaz geriye u süratiyle atılır; gazın momentum değişimi Δp = Δm·u, roketin gaza uyguladığı kuvvet Δp/Δt'dir. Newton'un üçüncü yasasına göre gaz da rokete aynı büyüklükte, ters yönde kuvvet uygular: F = u·(Δm/Δt) = ${uq[0]} ${sonuc[0]}`,
      `In each time Δt a gas mass Δm is thrown backwards at speed u; the change in momentum of the gas is Δp = Δm·u, so the force the rocket exerts on the gas is Δp/Δt. By Newton's third law the gas pushes on the rocket with an equal force in the opposite direction: F = u·(Δm/Δt) = ${uq[1]} ${sonuc[1]}`,
      `In jeder Zeit Δt wird die Gasmasse Δm mit der Geschwindigkeit u nach hinten ausgestoßen; die Impulsänderung des Gases ist Δp = Δm·u, die Kraft der Rakete auf das Gas also Δp/Δt. Nach dem dritten newtonschen Gesetz wirkt das Gas mit gleich großer, entgegengesetzter Kraft auf die Rakete: F = u·(Δm/Δt) = ${uq[2]} ${sonuc[2]}`]; };
    const QF = [["Roket motorunun itki kuvveti (F) kaç N'dur?", "What is the thrust (F) of the rocket motor, in N?", "Wie groß ist die Schubkraft (F) des Raketenmotors in N?"]];
    QB.add({
      id: "fiz12-momentum-roket-itki-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-roket-itki", outcome: "FİZ.12.1.3",
      type: "yazili",
      parts: [P("N", "F", 1, QF[0], ["F = u·Δm/Δt", "F = u·Δm/Δt", "F = u·Δm/Δt"]), P("m/s²", "a", 1, ["İvme kaç m/s²'dir?", "What is the acceleration, in m/s²?", "Wie groß ist die Beschleunigung in m/s²?"], ["a = ΣF/m", "a = ΣF/m", "a = ΣF/m"])],
      scenarios: [
        { // k1: model roket — itki, kalkıştaki ilk ivme
          vars: { q: { values: [6, 8, 10, 12] }, u: { values: [700, 800, 900] }, m: { values: [0.12, 0.15, 0.18, 0.2] }, F: "u * q / 1000", a: "(F - m * 10) / m" },
          where: ["F > 2 * m * 10"],
          figure: figs[1],
          text: X((w) => w("Bir model roket kulübünde, kütlesi kalkış anında m = {m} kg olan bir roket fırlatma çubuğundan düşey olarak fırlatılıyor. Katı yakıtlı motor, roketin arkasından saniyede {q} g gazı rokete göre u = {u} m/s süratle dışarı atıyor. Hava direncini önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "At a model rocket club, a rocket whose mass at lift-off is m = {m} kg is launched vertically from a launch rod. The solid-fuel motor expels {q} g of gas per second from the back of the rocket at u = {u} m/s relative to the rocket. Ignore air resistance. (g = 10 m/s²) " + SON[1],
            "In einem Modellraketenclub wird eine Rakete, deren Masse beim Start m = {m} kg beträgt, senkrecht von einem Startstab gestartet. Der Feststoffmotor stößt hinten pro Sekunde {q} g Gas mit u = {u} m/s relativ zur Rakete aus. Vernachlässige den Luftwiderstand. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("N", "F", 1, QF[0], ITKI(["{u}·{=q/1000:3}", "{u}·{=q/1000:3}", "{u}·{=q/1000:3}"], "= {F:1} N.")),
            P("m/s²", "a", 1, ["Roketin kalkış anındaki ivmesi kaç m/s²'dir?", "What is the rocket's acceleration at the moment of lift-off, in m/s²?", "Wie groß ist die Beschleunigung der Rakete im Moment des Starts in m/s²?"],
              ["Kalkışta rokete yukarı F, aşağı m·g etki eder: a = (F − m·g)/m = ({F:1} − {=m*10:1}) / {m} ≈ {a:1} m/s² (yukarı).",
                "At lift-off F acts upwards and m·g downwards: a = (F − m·g)/m = ({F:1} − {=m*10:1}) / {m} ≈ {a:1} m/s² (upwards).",
                "Beim Start wirken F nach oben und m·g nach unten: a = (F − m·g)/m = ({F:1} − {=m*10:1}) / {m} ≈ {a:1} m/s² (nach oben)."])],
        },
        { // k2: fırlatma aracının ilk kademesi — itki (MN), yakıt bitmeden hemen önceki ivme
          vars: { u: { values: [2600, 2800, 3000] }, q: { values: [2400, 2600, 2800] }, M: { values: [540, 560, 580] }, mp: { values: [400, 420, 440] }, F: "u * q / pow(10, 6)", a: "F * 1000 / (M - mp) - 10" },
          where: ["F * 100 > M * 1.1", "a < 45"],
          figure: figs[2],
          text: X((w) => w("İki kademeli bir fırlatma aracının kalkış kütlesi M = {M} t'dur; bunun m<sub>yakıt</sub> = {mp} t'u birinci kademenin yakıtıdır. Birinci kademe motorları saniyede {q} kg yanma ürününü araca göre u = {u} m/s süratle dışarı atar ve yakıt bitene kadar bu değerler sabit kalır. Araç düşey yükselir; hava direncini ve g'nin yükseklikle değişmesini önemsemeyiniz. (g = 10 m/s², 1 t = 1000 kg) " + SON[0],
            "A two-stage launch vehicle has a lift-off mass of M = {M} t, of which m<sub>fuel</sub> = {mp} t is first-stage propellant. The first-stage engines expel {q} kg of combustion products per second at u = {u} m/s relative to the vehicle, and these values stay constant until the propellant runs out. The vehicle rises vertically; ignore air resistance and the change of g with height. (g = 10 m/s², 1 t = 1000 kg) " + SON[1],
            "Eine zweistufige Trägerrakete hat die Startmasse M = {M} t, davon sind m<sub>Tr</sub> = {mp} t Treibstoff der ersten Stufe. Die Triebwerke der ersten Stufe stoßen pro Sekunde {q} kg Verbrennungsprodukte mit u = {u} m/s relativ zur Rakete aus; diese Werte bleiben konstant, bis der Treibstoff verbraucht ist. Die Rakete steigt senkrecht; vernachlässige den Luftwiderstand und die Höhenabhängigkeit von g. (g = 10 m/s², 1 t = 1000 kg) " + SON[2])),
          parts: [
            P("MN", "F", 2, ["Birinci kademenin itki kuvveti kaç MN'dur? (1 MN = 10⁶ N)", "What is the thrust of the first stage, in MN? (1 MN = 10⁶ N)", "Wie groß ist die Schubkraft der ersten Stufe in MN? (1 MN = 10⁶ N)"],
              ITKI(["{u}·{q}", "{u}·{q}", "{u}·{q}"], ["≈ {=F*pow(10,6):0} N ≈ {F:2} MN. (İtki, kalkıştaki ağırlıktan, M·g = {=M/100:2} MN'dan büyük olduğundan araç yükselir.)", "≈ {=F*pow(10,6):0} N ≈ {F:2} MN. (The thrust is larger than the lift-off weight M·g = {=M/100:2} MN, so the vehicle rises.)", "≈ {=F*pow(10,6):0} N ≈ {F:2} MN. (Der Schub ist größer als die Gewichtskraft beim Start, M·g = {=M/100:2} MN, daher hebt die Rakete ab.)"])),
            P("m/s²", "a", 1, ["Birinci kademenin yakıtı bitmeden hemen önce aracın ivmesi kaç m/s²'dir?", "What is the vehicle's acceleration just before the first-stage propellant runs out, in m/s²?", "Wie groß ist die Beschleunigung der Rakete kurz bevor der Treibstoff der ersten Stufe verbraucht ist, in m/s²?"],
              ["Yakıt bitmeden hemen önce kütle M − m<sub>yakıt</sub> = {=M-mp} t'dur; itki aynıdır. a = (F − m·g)/m = F/m − g = {=F*pow(10,6):0} / {=(M-mp)*1000} − 10 ≈ {a:1} m/s². Kütle azaldıkça aynı itki daha büyük ivme verir.",
                "Just before burnout the mass is M − m<sub>fuel</sub> = {=M-mp} t and the thrust is unchanged. a = (F − m·g)/m = F/m − g = {=F*pow(10,6):0} / {=(M-mp)*1000} − 10 ≈ {a:1} m/s². As the mass decreases, the same thrust gives a larger acceleration.",
                "Kurz vor Brennschluss beträgt die Masse M − m<sub>Tr</sub> = {=M-mp} t, der Schub ist unverändert. a = (F − m·g)/m = F/m − g = {=F*pow(10,6):0} / {=(M-mp)*1000} − 10 ≈ {a:1} m/s². Mit abnehmender Masse ergibt derselbe Schub eine größere Beschleunigung."])],
        },
        { // k3: su roketi statik testi (ters soru) — ölçülen itkiden saniyedeki su kütlesi; suyun ne kadar sürede biteceği (ms)
          vars: { u: { values: [12, 14, 16] }, F: { values: [48, 56, 64, 72, 80] }, mw: { values: [0.6, 0.8, 1] }, q: "F / u", tms: "mw / q * 1000" },
          figure: figs[3],
          text: X((w) => w("Bir okul atölyesinde basınçlı hava ile çalışan bir su roketi (ters çevrilmiş pet şişe), kalkmaması için tezgâha bağlanıp bir dinamometreye takılarak test ediliyor. Ağzı açıldığında su, şişeye göre u = {u} m/s süratle aşağı fışkırıyor ve dinamometre yukarı yönde F = {F} N itki ölçüyor. Şişede m<sub>su</sub> = {mw} kg su vardır. Su çıkış sürati ve itki su bitene kadar sabit kabul edilecektir. " + SON[0],
            "In a school workshop a water rocket powered by compressed air (an upside-down plastic bottle) is tested while tied to the bench and attached to a force meter so that it cannot take off. When the nozzle is opened, water squirts downwards at u = {u} m/s relative to the bottle and the force meter reads an upward thrust of F = {F} N. The bottle holds m<sub>water</sub> = {mw} kg of water. Take the exit speed and the thrust to be constant until the water runs out. " + SON[1],
            "In einer Schulwerkstatt wird eine mit Druckluft betriebene Wasserrakete (eine umgedrehte Plastikflasche) getestet; damit sie nicht abhebt, ist sie an der Werkbank festgebunden und an einem Kraftmesser befestigt. Beim Öffnen der Düse spritzt Wasser mit u = {u} m/s relativ zur Flasche nach unten, und der Kraftmesser zeigt einen Schub von F = {F} N nach oben. In der Flasche sind m<sub>W</sub> = {mw} kg Wasser. Austrittsgeschwindigkeit und Schub sollen konstant sein, bis das Wasser verbraucht ist. " + SON[2])),
          parts: [
            P("kg/s", "q", 2, ["Şişeden saniyede kaç kg su çıkmaktadır?", "How many kilograms of water leave the bottle per second?", "Wie viel Kilogramm Wasser verlassen die Flasche pro Sekunde?"],
              ["İtki F = u·(Δm/Δt) olduğundan Δm/Δt = F / u = {F} / {u} ≈ {q:2} kg/s.", "Since the thrust is F = u·(Δm/Δt), Δm/Δt = F / u = {F} / {u} ≈ {q:2} kg/s.", "Da der Schub F = u·(Δm/Δt) ist, gilt Δm/Δt = F / u = {F} / {u} ≈ {q:2} kg/s."]),
            P("ms", "tms", 0, ["Şişedeki su kaç milisaniyede biter?", "After how many milliseconds does the water in the bottle run out?", "Nach wie vielen Millisekunden ist das Wasser in der Flasche verbraucht?"],
              ["Saniyede {q:2} kg su çıktığına göre t = m<sub>su</sub> / (Δm/Δt) = {mw} / {q:2} ≈ {=tms/1000:3} s ≈ {tms:0} ms. Su roketinin itkisi bu kadar kısa sürer.",
                "With {q:2} kg of water leaving per second, t = m<sub>water</sub> / (Δm/Δt) = {mw} / {q:2} ≈ {=tms/1000:3} s ≈ {tms:0} ms. A water rocket's thrust lasts only this long.",
                "Bei {q:2} kg Wasser pro Sekunde gilt t = m<sub>W</sub> / (Δm/Δt) = {mw} / {q:2} ≈ {=tms/1000:3} s ≈ {tms:0} ms. So kurz dauert der Schub einer Wasserrakete."])],
        },
        { // k4: uzay aracı manevra iticisi (yerçekimsiz ortam) — itki; Δt sürede hız değişimi
          vars: { u: { values: [2000, 2200, 2400] }, q: { values: [5, 8, 10, 12] }, M: { values: [600, 800, 1000, 1200] }, tb: { values: [20, 30, 40, 60] }, F: "u * q / 1000", dv: "F * tb / M" },
          figure: figs[4],
          text: X((w) => w("Gezegenlerden çok uzakta, kütle çekiminin önemsenmeyecek kadar küçük olduğu bir bölgede duran M = {M} kg kütleli bir uzay aracı, yörüngesini düzeltmek için yan iticisini Δt = {tb} s çalıştırıyor. İtici saniyede {q} g gazı araca göre u = {u} m/s süratle dışarı atıyor. Bu sürede harcanan yakıt kütlesi aracın kütlesinin yanında önemsizdir. " + SON[0],
            "Far from any planet, in a region where gravity is negligible, a spacecraft of mass M = {M} kg fires its side thruster for Δt = {tb} s to correct its course. The thruster expels {q} g of gas per second at u = {u} m/s relative to the spacecraft. The mass of propellant used in this time is negligible compared with the spacecraft's mass. " + SON[1],
            "Weit entfernt von allen Planeten, in einem Gebiet mit vernachlässigbarer Gravitation, zündet eine Raumsonde der Masse M = {M} kg zur Kurskorrektur Δt = {tb} s lang ihr Seitentriebwerk. Das Triebwerk stößt pro Sekunde {q} g Gas mit u = {u} m/s relativ zur Sonde aus. Die in dieser Zeit verbrauchte Treibstoffmasse ist gegenüber der Masse der Sonde vernachlässigbar. " + SON[2])),
          parts: [
            P("N", "F", 1, ["İticinin uyguladığı itki kuvveti kaç N'dur?", "What thrust does the thruster produce, in N?", "Welche Schubkraft erzeugt das Triebwerk in N?"], ITKI(["{u}·{=q/1000:3}", "{u}·{=q/1000:3}", "{u}·{=q/1000:3}"], "= {F:1} N.")),
            P("m/s", "dv", 2, ["İtici çalıştığı sürede uzay aracının hızı kaç m/s değişir?", "By how much does the spacecraft's velocity change while the thruster fires, in m/s?", "Um wie viel m/s ändert sich die Geschwindigkeit der Sonde, während das Triebwerk arbeitet?"],
              ["Aracın üzerindeki tek dış kuvvet itkidir. İtme = momentum değişimi: F·Δt = M·Δv ⇒ Δv = F·Δt / M = {F:1}·{tb} / {M} ≈ {dv:2} m/s.",
                "The only external force on the spacecraft is the thrust. Impulse = change in momentum: F·Δt = M·Δv ⇒ Δv = F·Δt / M = {F:1}·{tb} / {M} ≈ {dv:2} m/s.",
                "Die einzige äußere Kraft auf die Sonde ist der Schub. Kraftstoß = Impulsänderung: F·Δt = M·Δv ⇒ Δv = F·Δt / M = {F:1}·{tb} / {M} ≈ {dv:2} m/s."])],
        },
        { // k5: roket kemeri (jet paket) — itki; havada asılı kalmak için gereken gaz debisi
          vars: { u: { values: [900, 1000, 1100] }, q: { values: [1.2, 1.4, 1.6] }, m: { values: [100, 110, 120] }, F: "u * q", qh: "m * 10 / u" },
          where: ["F > m * 10 * 1.05"],
          figure: figs[5],
          text: X((w) => w("Bir gösteride, sırtına roket kemeri takmış bir pilot yerden düşey olarak havalanıyor. Kemerin iki lülesinden toplam saniyede {q} kg sıcak gaz, kemere göre u = {u} m/s süratle aşağı doğru çıkıyor. Pilot ve kemerin toplam kütlesi m = {m} kg'dır; uçuş kısa olduğundan bu kütlenin değişmesini önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "In a show, a pilot wearing a rocket belt lifts off vertically from the ground. A total of {q} kg of hot gas per second leaves the belt's two nozzles downwards at u = {u} m/s relative to the belt. The pilot and belt together have mass m = {m} kg; the flight is short, so ignore any change in this mass. (g = 10 m/s²) " + SON[1],
            "Bei einer Vorführung hebt ein Pilot mit einem Raketenrucksack senkrecht vom Boden ab. Aus den beiden Düsen strömen insgesamt {q} kg heißes Gas pro Sekunde mit u = {u} m/s relativ zum Rucksack nach unten. Pilot und Rucksack haben zusammen die Masse m = {m} kg; da der Flug kurz ist, vernachlässige die Änderung dieser Masse. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("N", "F", 0, ["Roket kemerinin itki kuvveti kaç N'dur?", "What is the thrust of the rocket belt, in N?", "Wie groß ist die Schubkraft des Raketenrucksacks in N?"], ITKI(["{u}·{q}", "{u}·{q}", "{u}·{q}"], "= {F:0} N.")),
            P("kg/s", "qh", 2, ["Pilot belli bir yükseklikte havada asılı kalmak (sabit yükseklikte durmak) için gaz akışını azaltıyor. Gaz çıkış sürati değişmediğine göre lülelerden saniyede kaç kg gaz çıkmalıdır?", "The pilot reduces the gas flow to hover (stay at a constant height). If the exhaust speed does not change, how many kilograms of gas per second must leave the nozzles?", "Der Pilot verringert den Gasstrom, um in einer bestimmten Höhe zu schweben (konstante Höhe). Wie viel Kilogramm Gas pro Sekunde müssen die Düsen ausstoßen, wenn sich die Austrittsgeschwindigkeit nicht ändert?"],
              ["Havada asılı kalırken ivme sıfırdır: F = m·g ⇒ u·(Δm/Δt) = m·g ⇒ Δm/Δt = m·g / u = {m}·10 / {u} ≈ {qh:2} kg/s.",
                "While hovering the acceleration is zero: F = m·g ⇒ u·(Δm/Δt) = m·g ⇒ Δm/Δt = m·g / u = {m}·10 / {u} ≈ {qh:2} kg/s.",
                "Beim Schweben ist die Beschleunigung null: F = m·g ⇒ u·(Δm/Δt) = m·g ⇒ Δm/Δt = m·g / u = {m}·10 / {u} ≈ {qh:2} kg/s."])],
        },
      ],
    });
  }

  // ---------- fiz12-momentum-patlama-atis-acik: tepede ikiye ayrılan cisim; momentum korunumu + atış hareketi ----------
  { // aile momentum-patlama-atis
    const { X, FC, L3 } = QB.ORTAK;
    const P = (unit, answer, decimals, t, s) => ({ kind: "number", points: 2, unit, answer, decimals, text: L3(...t), solution: L3(...s) });
    const et = (f, x, y, t, a) => f.text(x, y, t, { a: a || "middle", halo: true, size: 12 });
    // ölçekli sahne (m → px): ust = ayrılmadan önceki yol [[x,y]...], B = ayrılma noktası, par = [{vx, vy}] parçalar
    const yol = (B, p) => { const T = (p.vy + Math.sqrt(p.vy * p.vy + 20 * B[1])) / 10, q = []; for (let i = 0; i <= 40; i++) { const t = (T * i) / 40; q.push([B[0] + p.vx * t, B[1] + p.vy * t - 5 * t * t]); } return q; };
    const sahne = (f, o) => {
      const W = 360, zy = 176, paths = o.par.map((p) => yol(o.B, p)), hepsi = [...o.ust, ...paths.flat(), o.B];
      const xs = hepsi.map((p) => p[0]), xmin = Math.min(...xs), xmax = Math.max(...xs), ymax = Math.max(...hepsi.map((p) => p[1]));
      const kx = Math.min((W - 150) / Math.max(xmax - xmin, 1), o.duz ? 1e9 : 120 / ymax), ky = o.duz ? 110 / ymax : kx, X0 = 120 + ((W - 150) - (xmax - xmin) * kx) / 2;
      const Xp = (x) => X0 + (x - xmin) * kx, Yp = (y) => zy - y * ky, P2 = (q) => q.map(([x, y]) => [Xp(x), Yp(y)]);
      const s = f.svg(W, 228);
      s.add(f.ground(Math.min(Xp(xmin) - 20, 70), Math.max(Xp(xmax) + 16, W - 20), zy));
      if (o.ust.length > 1) s.add(f.polyline(P2(o.ust), "dash"));
      paths.forEach((q) => s.add(f.polyline(P2(q), "dash")));
      const bx = Xp(o.B[0]), by = Yp(o.B[1]);
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s.add(f.line(bx + 5 * Math.cos(a), by + 5 * Math.sin(a), bx + 10 * Math.cos(a), by + 10 * Math.sin(a), "thin")); }
      if (o.Het) s.add(f.dimV(Xp(xmin) - 22, by, zy, o.Het, true));
      return { s, Xp, Yp, bx, by, zy, paths: paths.map(P2) };
    };
    const ok = (f, x, y, vx, vy, cls) => { const n = Math.hypot(vx, vy) || 1; return f.arrow(x, y, x + (34 * vx) / n, y - (34 * vy) / n, cls || "acc", 8); };
    const figs = {
      1: (v, f) => { // havai fişek: düşey yükselir, tepede durur, iki parça zıt yatay
        const t = Math.sqrt(v.H / 5), o = sahne(f, { ust: [[0, 0], [0, v.H]], B: [0, v.H], par: [{ vx: -v.v1, vy: 0 }, { vx: v.v2, vy: 0 }], Het: "H = " + f.n(v.H) + " m" });
        const s = o.s;
        s.add(f.circle(o.bx - 18, o.by, 5, "obj"), ok(f, o.bx - 24, o.by, -1, 0), et(f, o.bx - 10, o.by - 34, "m_1 = " + f.n(v.m1) + " g", "end"), et(f, o.bx - 10, o.by - 16, "v_1 = " + f.n(v.v1) + " m/s", "end"),
          f.circle(o.bx + 18, o.by, 6, "obj"), ok(f, o.bx + 24, o.by, 1, 0), et(f, o.bx + 10, o.by - 34, "m_2 = " + f.n(v.m2) + " g", "start"), et(f, o.bx + 10, o.by - 16, "v_2 = ?", "start"),
          f.dimH(o.Xp(-v.v1 * t), o.Xp(v.v2 * t), o.zy + 22, "d = ?", true));
        return s;
      },
      2: (v, f) => { // işaret fişeği: eğik atılmış, tepede vx; bir parça durup düşey düşer
        const t = Math.sqrt(v.H / 5), x0 = v.vx * t, ust = []; for (let i = 0; i <= 20; i++) { const tt = (t * i) / 20; ust.push([v.vx * tt, 10 * t * tt - 5 * tt * tt]); }
        const o = sahne(f, { ust, B: [x0, v.H], par: [{ vx: 0, vy: 0 }, { vx: v.v2, vy: 0 }], Het: "H = " + f.n(v.H) + " m", duz: true }), s = o.s;
        s.add(f.text(336, 16, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", cls: "mut", size: 11 }));
        const [ix, iy] = o.paths[1][40], n = Math.hypot(v.v2, 10 * t);
        s.add(ok(f, o.bx - 80, o.by - 40, 1, 0, "ln"), et(f, o.bx - 80, o.by - 56, "v_x = " + f.n(v.vx) + " m/s", "start"),
          f.circle(o.bx, o.by + 14, 5, "obj"), et(f, o.bx + 8, o.by + 64, "m_1 = " + f.n(v.m1) + " kg", "start"), et(f, o.bx + 8, o.by + 80, "v_1 = 0", "start"),
          f.circle(o.bx + 16, o.by, 6, "obj"), ok(f, o.bx + 22, o.by, 1, 0), et(f, o.bx + 30, o.by - 34, "m_2 = " + f.n(v.m2) + " kg", "start"), et(f, o.bx + 30, o.by - 16, "v_2 = ?", "start"),
          f.arrow(ix - (36 * v.v2) / n, iy - (36 * 10 * t) / n, ix, iy, "acc", 8), et(f, ix - (36 * v.v2) / n - 6, iy - (36 * 10 * t) / n - 8, "v = ?", "end"));
        return s;
      },
      3: (v, f) => { // maytap: düşey atılır, tepede iki parça düşey zıt yönde (yan yana kaydırılmış çizim)
        const s = f.svg(340, 228), zy = 196, H = v.v0 * v.v0 / 20, k = 140 / 45, cx = 150, by = zy - H * k;
        s.add(f.ground(60, 280, zy), f.dashed(cx, zy, cx, by), f.kisi(cx - 26, zy, 40, 1),
          f.dimV(cx - 70, by, zy, "H = ?", true), f.arrow(cx + 14, zy - 6, cx + 14, zy - 40, "ln", 7), et(f, cx + 14, zy + 22, "v_0 = " + f.n(v.v0) + " m/s", "middle"));
        for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; s.add(f.line(cx + 5 * Math.cos(a), by + 5 * Math.sin(a), cx + 10 * Math.cos(a), by + 10 * Math.sin(a), "thin")); }
        s.add(f.circle(cx + 22, by - 8, 4, "obj"), f.arrow(cx + 22, by - 14, cx + 22, by - 40, "acc", 8), et(f, cx + 32, by - 40, "m_1 = " + f.n(v.m1) + " g", "start"), et(f, cx + 32, by - 24, "v_1 = " + f.n(v.v1) + " m/s", "start"),
          f.circle(cx + 22, by + 10, 5, "obj"), f.arrow(cx + 22, by + 17, cx + 22, by + 43, "acc", 8), et(f, cx + 32, by + 24, "m_2 = " + f.n(v.m2) + " g", "start"), et(f, cx + 32, by + 40, "v_2 = ?", "start"),
          f.text(286, zy + 22, FC(f, "(ölçekli)", "(to scale)", "(maßstäblich)"), { cls: "mut", size: 11 }));
        return s;
      },
      4: (v, f) => { // model roket: eğik uçuşun tepesinde burun konisi yayla ileri atılır (H verilmez → ölçeksiz)
        const t = 3, x0 = v.vx * t, ust = []; for (let i = 0; i <= 20; i++) { const tt = (t * i) / 20; ust.push([v.vx * tt, 30 * tt - 5 * tt * tt]); }
        const o = sahne(f, { ust, B: [x0, 45], par: [{ vx: v.v1, vy: 0 }, { vx: v.v2, vy: 0 }], Het: "" }), s = o.s, bx = o.bx, by = o.by;
        s.add(f.rect(bx - 30, by - 5, 26, 10, "obj"), f.poly([[bx + 2, by - 5], [bx + 2, by + 5], [bx + 18, by]], "obj"),
          ok(f, bx + 22, by, 1, 0), et(f, bx + 10, by - 18, "1", "middle"), ok(f, bx - 34, by - 14, 1, 0), et(f, bx - 40, by - 14, "2", "end"),
          ok(f, 30, 40, 1, 0, "ln"), et(f, 30, 24, FC(f, "ayrılmadan önce: ", "before separation: ", "vor der Trennung: ") + "v_x = " + f.n(v.vx) + " m/s", "start"),
          et(f, 20, o.zy + 22, FC(f, "1 burun: ", "1 nose: ", "1 Spitze: ") + "m_1 = " + f.n(v.m1) + " g ,  v_1 = " + f.n(v.v1) + " m/s", "start"),
          et(f, 20, o.zy + 40, FC(f, "2 gövde: ", "2 body: ", "2 Rumpf: ") + "m_2 = " + f.n(v.m2) + " g ,  v_2 = ?", "start"),
          f.text(336, 24, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", cls: "mut", size: 11 }));
        return s;
      },
      5: (v, f) => { // oyuncak kapsül: θ açısıyla atılır; tepede bir parça fırlatıcıya geri döner (düşey ölçek büyütülmüş)
        const vy = v.v0 * v.sn, t = vy / 10, ust = []; for (let i = 0; i <= 20; i++) { const tt = (t * i) / 20; ust.push([v.vx * tt, vy * tt - 5 * tt * tt]); }
        const o = sahne(f, { ust, B: [v.vx * t, vy * vy / 20], par: [{ vx: -v.vx, vy: 0 }, { vx: v.v2, vy: 0 }], Het: "", duz: true }), s = o.s, x0 = o.Xp(0);
        s.add(f.rect(x0 - 8, o.zy - 12, 16, 12, "obj", 2), f.line(x0, o.zy - 12, x0 + 14 * v.cs, o.zy - 12 - 14 * v.sn, "ln thick"),
          f.circle(o.bx - 14, o.by, 5, "obj"), ok(f, o.bx - 20, o.by, -1, 0), et(f, o.bx - 10, o.by - 24, "m_1 = " + f.n(v.m1) + " g", "end"),
          f.circle(o.bx + 14, o.by, 6, "obj"), ok(f, o.bx + 20, o.by, 1, 0), et(f, o.bx + 10, o.by - 40, "m_2 = " + f.n(v.m2) + " g", "start"), et(f, o.bx + 10, o.by - 22, "v_2 = ?", "start"),
          et(f, 16, 16, "v_0 = " + f.n(v.v0) + " m/s ,  θ = " + f.n(v.ang) + "°", "start"), f.text(336, 221, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", cls: "mut", size: 10 }),
          f.dimH(x0, o.Xp(v.vx * t + v.v2 * t), o.zy + 22, "d = ?", true));
        return s;
      },
    };
    QB.add({
      id: "fiz12-momentum-patlama-atis-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-patlama-atis", outcome: "FİZ.12.1.4",
      type: "yazili",
      parts: [P("m/s", "v2", 1, ["v<sub>2</sub> kaç m/s'dir?", "What is v<sub>2</sub>, in m/s?", "Wie groß ist v<sub>2</sub> in m/s?"], ["Σp korunur", "Σp is conserved", "Σp bleibt erhalten"]),
        P("m", "d", 1, ["Uzaklık kaç m'dir?", "What is the distance, in m?", "Wie groß ist der Abstand in m?"], ["x = v·t", "x = v·t", "x = v·t"])],
      scenarios: [
        { // k1: havai fişek — tepede durur, zıt yatay iki parça; iki düşme noktası arası uzaklık
          vars: { H: { values: [45, 80, 125] }, m1: { values: [100, 150, 200] }, m2: { values: [200, 250, 300] }, v1: { values: [20, 25, 30] }, t: "sqrt(H / 5)", v2: "m1 * v1 / m2", d: "(v1 + v2) * t" },
          figure: figs[1],
          text: X((w) => w("Düşey olarak fırlatılan bir havai fişek, yerden H = {H} m yükseklikte durduğu anda patlayarak iki parçaya ayrılıyor. Kütlesi m<sub>1</sub> = {m1} g olan parça v<sub>1</sub> = {v1} m/s süratle yatay olarak batıya, kütlesi m<sub>2</sub> = {m2} g olan parça yatay olarak doğuya fırlıyor. Hava direncini ve patlamada açığa çıkan gazların kütlesini önemsemeyiniz; yer yataydır. (g = 10 m/s²) " + SON[0],
            "A firework shell launched vertically explodes into two pieces at the moment it comes to rest, H = {H} m above the ground. The piece of mass m<sub>1</sub> = {m1} g flies off horizontally to the west at v<sub>1</sub> = {v1} m/s, and the piece of mass m<sub>2</sub> = {m2} g flies off horizontally to the east. Ignore air resistance and the mass of the gases released; the ground is level. (g = 10 m/s²) " + SON[1],
            "Ein senkrecht abgeschossener Feuerwerkskörper explodiert in dem Moment, in dem er in H = {H} m Höhe zur Ruhe kommt, in zwei Teile. Das Teil der Masse m<sub>1</sub> = {m1} g fliegt mit v<sub>1</sub> = {v1} m/s waagerecht nach Westen, das Teil der Masse m<sub>2</sub> = {m2} g waagerecht nach Osten. Vernachlässige den Luftwiderstand und die Masse der freigesetzten Gase; der Boden ist eben. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("m/s", "v2", 1, ["m<sub>2</sub> kütleli parçanın patlamadan hemen sonraki sürati (v<sub>2</sub>) kaç m/s'dir?", "What is the speed (v<sub>2</sub>) of the piece of mass m<sub>2</sub> just after the explosion, in m/s?", "Wie groß ist die Geschwindigkeit (v<sub>2</sub>) des Teils der Masse m<sub>2</sub> direkt nach der Explosion in m/s?"],
              ["Patlamadan önce fişek durgundur, toplam momentum sıfırdır. Patlama iç kuvvetlerle olduğundan momentum korunur: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (doğuya).",
                "Before the explosion the shell is at rest, so the total momentum is zero. The explosion involves internal forces only, so momentum is conserved: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (east).",
                "Vor der Explosion ruht der Körper, der Gesamtimpuls ist null. Die Explosion beruht nur auf inneren Kräften, daher bleibt der Impuls erhalten: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (nach Osten)."]),
            P("m", "d", 1, ["İki parçanın yere düştüğü noktalar arasındaki uzaklık (d) kaç m'dir?", "What is the distance (d) between the points where the two pieces hit the ground, in m?", "Wie groß ist der Abstand (d) zwischen den Aufschlagpunkten der beiden Teile in m?"],
              ["İki parça da yatay atış yapar ve aynı sürede düşer: H = ½·g·t² ⇒ t = √(2·{H}/10) = {t:2} s. Zıt yönlere gittiklerinden d = (v<sub>1</sub> + v<sub>2</sub>)·t = ({v1} + {v2:2})·{t:2} ≈ {d:1} m.",
                "Both pieces are projected horizontally and take the same time to fall: H = ½·g·t² ⇒ t = √(2·{H}/10) = {t:2} s. They move in opposite directions, so d = (v<sub>1</sub> + v<sub>2</sub>)·t = ({v1} + {v2:2})·{t:2} ≈ {d:1} m.",
                "Beide Teile führen einen waagerechten Wurf aus und fallen gleich lange: H = ½·g·t² ⇒ t = √(2·{H}/10) = {t:2} s. Sie fliegen in entgegengesetzte Richtungen, also d = (v<sub>1</sub> + v<sub>2</sub>)·t = ({v1} + {v2:2})·{t:2} ≈ {d:1} m."])],
        },
        { // k2: eğik atılan işaret fişeği — tepede bir parça durur; öteki parçanın yere çarpma sürati
          vars: { H: { values: [45, 80, 125] }, vx: { values: [30, 40, 50] }, m1: { values: [0.4, 0.5, 0.6] }, m2: { values: [0.6, 0.8, 1] }, v2: "(m1 + m2) * vx / m2", d: "sqrt(v2 * v2 + 20 * H)" },
          figure: figs[2],
          text: X((w) => w("Bir kurtarma tatbikatında eğik olarak atılan bir işaret fişeği, yörüngesinin en yüksek noktasında (yerden H = {H} m yükseklikte) yatay v<sub>x</sub> = {vx} m/s süratle giderken ikiye ayrılıyor. Kütlesi m<sub>1</sub> = {m1} kg olan parça ayrıldıktan hemen sonra durgun kalıp düşey olarak düşüyor; kütlesi m<sub>2</sub> = {m2} kg olan parça yatay olarak ilerlemeyi sürdürüyor. Hava direncini önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "During a rescue drill, a signal flare launched at an angle splits in two at the highest point of its path (H = {H} m above the ground) while moving horizontally at v<sub>x</sub> = {vx} m/s. Just after the split, the piece of mass m<sub>1</sub> = {m1} kg is momentarily at rest and falls vertically; the piece of mass m<sub>2</sub> = {m2} kg continues horizontally. Ignore air resistance. (g = 10 m/s²) " + SON[1],
            "Bei einer Rettungsübung teilt sich eine schräg abgeschossene Signalrakete im höchsten Punkt ihrer Bahn (H = {H} m über dem Boden), während sie sich waagerecht mit v<sub>x</sub> = {vx} m/s bewegt, in zwei Teile. Das Teil der Masse m<sub>1</sub> = {m1} kg ist direkt nach der Trennung in Ruhe und fällt senkrecht; das Teil der Masse m<sub>2</sub> = {m2} kg fliegt waagerecht weiter. Vernachlässige den Luftwiderstand. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("m/s", "v2", 1, ["m<sub>2</sub> kütleli parçanın ayrılmadan hemen sonraki sürati (v<sub>2</sub>) kaç m/s'dir?", "What is the speed (v<sub>2</sub>) of the piece of mass m<sub>2</sub> just after the split, in m/s?", "Wie groß ist die Geschwindigkeit (v<sub>2</sub>) des Teils der Masse m<sub>2</sub> direkt nach der Trennung in m/s?"],
              ["Ayrılma anında yatay momentum korunur: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·0 + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {=m1+m2}·{vx} / {m2} ≈ {v2:1} m/s.",
                "Horizontal momentum is conserved at the split: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·0 + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {=m1+m2}·{vx} / {m2} ≈ {v2:1} m/s.",
                "Bei der Trennung bleibt der waagerechte Impuls erhalten: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·0 + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {=m1+m2}·{vx} / {m2} ≈ {v2:1} m/s."]),
            P("m/s", "d", 1, ["m<sub>2</sub> kütleli parça yere kaç m/s süratle çarpar?", "At what speed, in m/s, does the piece of mass m<sub>2</sub> hit the ground?", "Mit welcher Geschwindigkeit in m/s trifft das Teil der Masse m<sub>2</sub> auf den Boden?"],
              ["Parça yatay atış yapar: yatay hız {v2:1} m/s sabit kalır, düşey hız yere inince v<sub>y</sub>² = 2·g·H = {=20*H} (m/s)² olur. v = √(v<sub>2</sub>² + 2·g·H) = √({v2:2}² + {=20*H}) ≈ {d:1} m/s.",
                "The piece is projected horizontally: its horizontal velocity stays {v2:1} m/s, and on reaching the ground its vertical velocity satisfies v<sub>y</sub>² = 2·g·H = {=20*H} (m/s)². v = √(v<sub>2</sub>² + 2·g·H) = √({v2:2}² + {=20*H}) ≈ {d:1} m/s.",
                "Das Teil führt einen waagerechten Wurf aus: Die waagerechte Geschwindigkeit bleibt {v2:1} m/s, für die senkrechte gilt am Boden v<sub>y</sub>² = 2·g·H = {=20*H} (m/s)². v = √(v<sub>2</sub>² + 2·g·H) = √({v2:2}² + {=20*H}) ≈ {d:1} m/s."])],
        },
        { // k3: düşey atılan maytap — tepede düşey zıt iki parça; aşağı giden parçanın yere düşme süresi
          vars: { v0: { values: [20, 25, 30] }, m1: { values: [20, 30, 40] }, m2: { values: [40, 50, 60] }, v1: { values: [10, 15, 20] }, H: "v0 * v0 / 20", v2: "m1 * v1 / m2", d: "(sqrt(v2 * v2 + 20 * H) - v2) / 10" },
          figure: figs[3],
          text: X((w) => w("Bir şenlikte düşey olarak yukarı v<sub>0</sub> = {v0} m/s süratle atılan bir maytap, çıkabileceği en yüksek noktada ikiye ayrılıyor. Kütlesi m<sub>1</sub> = {m1} g olan parça v<sub>1</sub> = {v1} m/s süratle düşey yukarı, kütlesi m<sub>2</sub> = {m2} g olan parça düşey aşağı fırlıyor. Maytabın atıldığı nokta yer seviyesindedir; hava direncini önemsemeyiniz. (g = 10 m/s²) " + SON[0],
            "At a festival a sparkler rocket thrown straight up at v<sub>0</sub> = {v0} m/s splits in two at the highest point it reaches. The piece of mass m<sub>1</sub> = {m1} g shoots vertically upwards at v<sub>1</sub> = {v1} m/s, and the piece of mass m<sub>2</sub> = {m2} g shoots vertically downwards. It is thrown from ground level; ignore air resistance. (g = 10 m/s²) " + SON[1],
            "Auf einem Fest wird ein Leuchtkörper mit v<sub>0</sub> = {v0} m/s senkrecht nach oben geworfen und teilt sich im höchsten Punkt seiner Bahn in zwei Teile. Das Teil der Masse m<sub>1</sub> = {m1} g fliegt mit v<sub>1</sub> = {v1} m/s senkrecht nach oben, das Teil der Masse m<sub>2</sub> = {m2} g senkrecht nach unten. Er wird von Bodenhöhe aus geworfen; vernachlässige den Luftwiderstand. (g = 10 m/s²) " + SON[2])),
          parts: [
            P("m/s", "v2", 1, ["Aşağı giden parçanın ayrılmadan hemen sonraki sürati (v<sub>2</sub>) kaç m/s'dir?", "What is the speed (v<sub>2</sub>) of the downward piece just after the split, in m/s?", "Wie groß ist die Geschwindigkeit (v<sub>2</sub>) des nach unten fliegenden Teils direkt nach der Trennung in m/s?"],
              ["En yüksek noktada maytabın hızı sıfırdır; ayrılmada momentum korunur: 0 = m<sub>1</sub>·v<sub>1</sub> − m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (aşağı).",
                "At the highest point the velocity is zero; momentum is conserved in the split: 0 = m<sub>1</sub>·v<sub>1</sub> − m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (downwards).",
                "Im höchsten Punkt ist die Geschwindigkeit null; bei der Trennung bleibt der Impuls erhalten: 0 = m<sub>1</sub>·v<sub>1</sub> − m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = {m1}·{v1} / {m2} ≈ {v2:1} m/s (nach unten)."]),
            P("s", "d", 2, ["Aşağı giden parça ayrıldıktan kaç saniye sonra yere düşer?", "How many seconds after the split does the downward piece hit the ground?", "Wie viele Sekunden nach der Trennung trifft das nach unten fliegende Teil auf den Boden?"],
              ["Ayrılma yüksekliği H = v<sub>0</sub>²/(2g) = {v0}²/20 = {H:2} m. Parça bu yükseklikten v<sub>2</sub> ilk süratiyle aşağı atılır: H = v<sub>2</sub>·t + ½·g·t² ⇒ 5t² + {v2:2}·t − {H:2} = 0 ⇒ t = (−{v2:2} + √({v2:2}² + 20·{H:2})) / 10 ≈ {d:2} s.",
                "The split happens at H = v<sub>0</sub>²/(2g) = {v0}²/20 = {H:2} m. From there the piece is thrown downwards with initial speed v<sub>2</sub>: H = v<sub>2</sub>·t + ½·g·t² ⇒ 5t² + {v2:2}·t − {H:2} = 0 ⇒ t = (−{v2:2} + √({v2:2}² + 20·{H:2})) / 10 ≈ {d:2} s.",
                "Die Trennung erfolgt in H = v<sub>0</sub>²/(2g) = {v0}²/20 = {H:2} m. Von dort wird das Teil mit der Anfangsgeschwindigkeit v<sub>2</sub> nach unten geworfen: H = v<sub>2</sub>·t + ½·g·t² ⇒ 5t² + {v2:2}·t − {H:2} = 0 ⇒ t = (−{v2:2} + √({v2:2}² + 20·{H:2})) / 10 ≈ {d:2} s."])],
        },
        { // k4: model roket burun konisi — tepede yayla ileri atılır; gövdenin hızı ve yayın verdiği enerji
          vars: { vx: { values: [6, 8, 10] }, m1: { values: [30, 40, 50] }, m2: { values: [120, 150, 180] }, v1: { values: [12, 15, 18] }, v2: "((m1 + m2) * vx - m1 * v1) / m2", d: "(m1 * v1 * v1 + m2 * v2 * v2 - (m1 + m2) * vx * vx) / 2000" },
          where: ["v2 > 1"],
          figure: figs[4],
          text: X((w) => w("Eğik olarak fırlatılan bir model roketin yakıtı bitmiştir; roket uçuşunun en yüksek noktasında yatay v<sub>x</sub> = {vx} m/s süratle giderken içindeki sıkıştırılmış yay, kütlesi m<sub>1</sub> = {m1} g olan burun konisini ileri doğru iterek gövdeden ayırıyor. Ayrılmadan hemen sonra burun konisinin yere göre sürati yatay ve ileri yönde v<sub>1</sub> = {v1} m/s'dir. Gövdenin kütlesi m<sub>2</sub> = {m2} g'dır. Hava direncini önemsemeyiniz. " + SON[0],
            "A model rocket launched at an angle has burnt all its fuel; at the highest point of its flight, while it moves horizontally at v<sub>x</sub> = {vx} m/s, a compressed spring inside pushes the nose cone of mass m<sub>1</sub> = {m1} g forwards and separates it from the body. Just after separation the nose cone moves horizontally forwards at v<sub>1</sub> = {v1} m/s relative to the ground. The body has mass m<sub>2</sub> = {m2} g. Ignore air resistance. " + SON[1],
            "Eine schräg gestartete Modellrakete hat ihren Treibstoff verbraucht; im höchsten Punkt ihres Fluges, während sie sich waagerecht mit v<sub>x</sub> = {vx} m/s bewegt, stößt eine zusammengedrückte Feder im Inneren die Spitze der Masse m<sub>1</sub> = {m1} g nach vorn und trennt sie vom Rumpf. Direkt nach der Trennung bewegt sich die Spitze relativ zum Boden waagerecht nach vorn mit v<sub>1</sub> = {v1} m/s. Der Rumpf hat die Masse m<sub>2</sub> = {m2} g. Vernachlässige den Luftwiderstand. " + SON[2])),
          parts: [
            P("m/s", "v2", 1, ["Gövdenin ayrılmadan hemen sonraki sürati (v<sub>2</sub>) kaç m/s'dir? (Gövde ileri gitmeyi sürdürür.)", "What is the speed (v<sub>2</sub>) of the body just after separation, in m/s? (The body keeps moving forwards.)", "Wie groß ist die Geschwindigkeit (v<sub>2</sub>) des Rumpfes direkt nach der Trennung in m/s? (Der Rumpf fliegt weiter nach vorn.)"],
              ["Yay iç kuvvettir; yatay momentum korunur: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = ({=m1+m2}·{vx} − {m1}·{v1}) / {m2} ≈ {v2:1} m/s.",
                "The spring is an internal force, so horizontal momentum is conserved: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = ({=m1+m2}·{vx} − {m1}·{v1}) / {m2} ≈ {v2:1} m/s.",
                "Die Feder ist eine innere Kraft, daher bleibt der waagerechte Impuls erhalten: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = m<sub>1</sub>·v<sub>1</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = ({=m1+m2}·{vx} − {m1}·{v1}) / {m2} ≈ {v2:1} m/s."]),
            P("J", "d", 2, ["Yayın sisteme kazandırdığı kinetik enerji kaç J'dür?", "How much kinetic energy, in J, does the spring add to the system?", "Wie viel kinetische Energie in J führt die Feder dem System zu?"],
              ["Momentum korunur ama kinetik enerji artar; artış yayın enerjisinden gelir. Kütleleri kg olarak yazarsak ΔE<sub>k</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² − ½·(m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub>² = ½·{=m1/1000}·{v1}² + ½·{=m2/1000}·{v2:2}² − ½·{=(m1+m2)/1000}·{vx}² ≈ {d:2} J.",
                "Momentum is conserved but kinetic energy increases; the increase comes from the spring's energy. With masses in kg, ΔE<sub>k</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² − ½·(m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub>² = ½·{=m1/1000}·{v1}² + ½·{=m2/1000}·{v2:2}² − ½·{=(m1+m2)/1000}·{vx}² ≈ {d:2} J.",
                "Der Impuls bleibt erhalten, die kinetische Energie nimmt aber zu; der Zuwachs stammt aus der Federenergie. Mit den Massen in kg: ΔE<sub>k</sub> = ½·m<sub>1</sub>·v<sub>1</sub>² + ½·m<sub>2</sub>·v<sub>2</sub>² − ½·(m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub>² = ½·{=m1/1000}·{v1}² + ½·{=m2/1000}·{v2:2}² − ½·{=(m1+m2)/1000}·{vx}² ≈ {d:2} J."])],
        },
        { // k5: oyuncak kapsül — θ açısıyla atılır; tepede bir parça fırlatıcıya geri döner; öteki parçanın düşme uzaklığı
          vars: { s: { values: [1, 2] }, v0: { values: [15, 20] }, m1: { values: [40, 50, 60] }, m2: { values: [60, 80, 100] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)",
            vx: "v0 * cs", t: "v0 * sn / 10", v2: "vx * (2 * m1 + m2) / m2", d: "(vx + v2) * t" },
          figure: figs[5],
          text: X((w) => w("Bir bilim şenliğinde yaylı bir fırlatıcı, iki parçalı oyuncak bir kapsülü yatay yerden v<sub>0</sub> = {v0} m/s süratle, yatayla θ = {ang}° açı yapacak şekilde atıyor. Kapsül yörüngesinin en yüksek noktasında içindeki küçük yayla ikiye ayrılıyor; kütlesi m<sub>1</sub> = {m1} g olan parça tam olarak fırlatıcının bulunduğu noktaya geri düşüyor. Diğer parçanın kütlesi m<sub>2</sub> = {m2} g'dır. Hava direncini önemsemeyiniz. (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8) " + SON[0],
            "At a science fair a spring launcher fires a two-part toy capsule from level ground at v<sub>0</sub> = {v0} m/s at an angle θ = {ang}° to the horizontal. At the highest point of its path a small spring inside splits the capsule in two; the piece of mass m<sub>1</sub> = {m1} g lands exactly back at the launcher. The other piece has mass m<sub>2</sub> = {m2} g. Ignore air resistance. (g = 10 m/s², sin 37° = 0.6, cos 37° = 0.8) " + SON[1],
            "Auf einem Wissenschaftsfest schießt ein Federkatapult eine zweiteilige Spielzeugkapsel vom ebenen Boden mit v<sub>0</sub> = {v0} m/s unter dem Winkel θ = {ang}° zur Waagerechten ab. Im höchsten Punkt ihrer Bahn trennt eine kleine Feder die Kapsel in zwei Teile; das Teil der Masse m<sub>1</sub> = {m1} g landet genau wieder beim Katapult. Das andere Teil hat die Masse m<sub>2</sub> = {m2} g. Vernachlässige den Luftwiderstand. (g = 10 m/s², sin 37° = 0,6, cos 37° = 0,8) " + SON[2])),
          parts: [
            P("m/s", "v2", 1, ["m<sub>2</sub> kütleli parçanın ayrılmadan hemen sonraki sürati (v<sub>2</sub>) kaç m/s'dir?", "What is the speed (v<sub>2</sub>) of the piece of mass m<sub>2</sub> just after the split, in m/s?", "Wie groß ist die Geschwindigkeit (v<sub>2</sub>) des Teils der Masse m<sub>2</sub> direkt nach der Trennung in m/s?"],
              ["Tepede hız yataydır: v<sub>x</sub> = v<sub>0</sub>·cos θ = {vx:2} m/s. m<sub>1</sub>'in aynı sürede fırlatıcıya dönmesi için hızı −v<sub>x</sub> olmalıdır (çıkış ve iniş süreleri eşit). Momentum korunumu: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = −m<sub>1</sub>·v<sub>x</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = v<sub>x</sub>·(2m<sub>1</sub> + m<sub>2</sub>)/m<sub>2</sub> = {vx:2}·{=2*m1+m2}/{m2} ≈ {v2:1} m/s.",
                "At the top the velocity is horizontal: v<sub>x</sub> = v<sub>0</sub>·cos θ = {vx:2} m/s. For m<sub>1</sub> to return to the launcher in the same time, its velocity must be −v<sub>x</sub> (rise and fall times are equal). Conservation of momentum: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = −m<sub>1</sub>·v<sub>x</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = v<sub>x</sub>·(2m<sub>1</sub> + m<sub>2</sub>)/m<sub>2</sub> = {vx:2}·{=2*m1+m2}/{m2} ≈ {v2:1} m/s.",
                "Im höchsten Punkt ist die Geschwindigkeit waagerecht: v<sub>x</sub> = v<sub>0</sub>·cos θ = {vx:2} m/s. Damit m<sub>1</sub> in derselben Zeit zum Katapult zurückkehrt, muss seine Geschwindigkeit −v<sub>x</sub> sein (Steig- und Fallzeit sind gleich). Impulserhaltung: (m<sub>1</sub> + m<sub>2</sub>)·v<sub>x</sub> = −m<sub>1</sub>·v<sub>x</sub> + m<sub>2</sub>·v<sub>2</sub> ⇒ v<sub>2</sub> = v<sub>x</sub>·(2m<sub>1</sub> + m<sub>2</sub>)/m<sub>2</sub> = {vx:2}·{=2*m1+m2}/{m2} ≈ {v2:1} m/s."]),
            P("m", "d", 1, ["m<sub>2</sub> kütleli parça fırlatıcıdan kaç m uzağa düşer?", "How far from the launcher, in m, does the piece of mass m<sub>2</sub> land?", "In welcher Entfernung in m vom Katapult landet das Teil der Masse m<sub>2</sub>?"],
              ["Tepeye çıkış süresi t = v<sub>0</sub>·sin θ / g = {t:2} s; tepenin yatay uzaklığı v<sub>x</sub>·t = {=vx*t:2} m. Parça aynı t sürede iner ve v<sub>2</sub>·t = {=v2*t:2} m daha ilerler: d = (v<sub>x</sub> + v<sub>2</sub>)·t ≈ {d:1} m.",
                "Time to reach the top t = v<sub>0</sub>·sin θ / g = {t:2} s; horizontal distance to the top v<sub>x</sub>·t = {=vx*t:2} m. The piece falls in the same time t and travels a further v<sub>2</sub>·t = {=v2*t:2} m: d = (v<sub>x</sub> + v<sub>2</sub>)·t ≈ {d:1} m.",
                "Steigzeit t = v<sub>0</sub>·sin θ / g = {t:2} s; waagerechter Abstand bis zum höchsten Punkt v<sub>x</sub>·t = {=vx*t:2} m. Das Teil fällt in derselben Zeit t und fliegt dabei noch v<sub>2</sub>·t = {=v2*t:2} m weiter: d = (v<sub>x</sub> + v<sub>2</sub>)·t ≈ {d:1} m."])],
        },
      ],
    });
  }
})();
