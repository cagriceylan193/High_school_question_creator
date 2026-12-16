// FİZİK · Açık uçlu (k1011): 10. sınıf deprem dalgaları ve rezonans, dalga kavramlarının işlemsel tanımı,
// enerji kaynaklarının karşılaştırılması; 12. sınıf yay sabiti deneyi ve sürtünmenin işi (ölçüm tablosu).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-acik.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  const P = (o) => o; // senaryo parça üst yazımı için okunurluk

  // =====================================================================================
  // 1) Deprem dalgaları ve rezonans (10. sınıf, FİZ.10.4.6) — aile k1011-dalga-deprem
  // =====================================================================================
  // Sismograf kaydı: düz çizgi, P varışından sonra küçük, S varışından sonra büyük salınım.
  const sismoFig = (f, v, o) => {
    const s = f.svg(340, 190), y0 = 92, x0 = 24, x1 = 320, xP = o.xP || 90, xS = xP + (o.aralik || 110);
    const p = [];
    for (let x = x0; x <= x1; x += 2) {
      const a = x < xP ? 1.2 : x < xS ? 9 * Math.min(1, (x - xP) / 12) : 34 * Math.min(1, (x - xS) / 14) * Math.exp(-(x - xS) / 120);
      p.push([x, y0 - a * Math.sin(x * 0.9) * (0.6 + 0.4 * Math.cos(x * 0.23))]);
    }
    s.add(f.line(x0, y0, x1, y0, "thin"), f.polyline(p, "plot"));
    s.add(f.dashed(xP, 30, xP, 150), f.dashed(xS, 30, xS, 150), f.text(xP, 22, "P", { cls: "b", halo: true }), f.text(xS, 22, "S", { cls: "b", halo: true }));
    s.add(f.dimH(xP, xS, 160, "Δt = " + f.n(v.dt) + " s", true, true));
    if (o.ust) s.add(f.text(x1, 182, o.ust, { a: "end", cls: "mut", halo: true }));
    if (o.sol) s.add(f.text(x0, 182, o.sol, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Yan yana binalar: kat sayıları o.katlar, her kat 11 px.
  const binaFig = (f, v, o) => {
    const s = f.svg(340, 220), yb = 168, w = 40, gap = (300 - o.katlar.length * w) / (o.katlar.length + 1);
    s.add(f.zemin("beton", 14, 326, yb));
    o.katlar.forEach((n, i) => {
      const x = 20 + gap + i * (w + gap), h = 11 * n;
      s.add(f.rect(x, yb - h, w, h, "obj"));
      for (let k = 1; k < n; k++) s.add(f.line(x, yb - 11 * k, x + w, yb - 11 * k, "thin"));
      s.add(f.text(x + w / 2, yb - h - 10, String.fromCharCode(75 + i), { cls: "b", halo: true }), f.text(x + w / 2, yb + 22, f.n(n) + " " + o.kat, { cls: "mut", halo: true }));
    });
    s.add(f.arrow(40, 208, 100, 208, "thin"), f.arrow(100, 208, 40, 208, "thin"), f.text(108, 208, o.sarsinti, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  // Yer kesiti: odak (yıldız) yer altında, istasyon (üçgen) yüzeyde, dalga yolu kesikli.
  const kesitFig = (f, v, o) => {
    const s = f.svg(340, 200), ys = 60, ox = 80, oy = 150, ix = 280;
    s.add(f.rect(14, ys, 312, 130, "liq2"), f.line(14, ys, 326, ys), f.dashed(14, 110, 326, 110));
    s.add(f.poly([[ix - 10, ys], [ix + 10, ys], [ix, ys - 16]], "obj"), f.text(ix, ys - 26, o.istasyon, { cls: "b", halo: true }));
    const yz = [];
    for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, R = i % 2 ? 4 : 10; yz.push([ox + R * Math.cos(a), oy + R * Math.sin(a)]); }
    s.add(f.poly(yz, "obj"), f.text(ox, oy + 24, o.odak, { cls: "b", halo: true }), f.dashed(ox, oy, ix, ys));
    s.add(f.text((ox + ix) / 2 + 14, (oy + ys) / 2 + 12, "d = ?", { a: "start", halo: true }));
    if (o.not) s.add(f.text(320, 20, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Varış saatleri tablosu
  const varisFig = (f, v, o) => {
    const s = f.svg(340, 170), saat = (t) => o.saat + ":" + String(t).padStart(2, "0");
    s.add(f.table(40, 40, [130, 130], 28, [[o.bas[0], o.bas[1]], ["P", saat(v.tP)], ["S", saat(v.tP + v.dt)]]));
    s.add(f.text(170, 150, o.not, { cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-dalga-k1011-deprem-rezonans", subject: "fizik", topic: "dalga", grade: 10, level: 3,
    aile: "k1011-dalga-deprem", type: "yazili", skills: ["veri", "hesap", "aciklama"], outcome: "FİZ.10.4.6",
    parts: [
      { kind: "number", points: 3, unit: "km", answer: "dt * vP * vS / (vP - vS)", decimals: 0,
        text: L3("Depremin odağı istasyondan kaç km uzaktadır?", "How far, in km, is the focus of the earthquake from the station?", "Wie weit (in km) ist der Herd des Bebens von der Station entfernt?"),
        partial: [{ points: 1, text: L3("t<sub>S</sub> − t<sub>P</sub> = d / v<sub>S</sub> − d / v<sub>P</sub> eşitliğini kurar.", "Writes t<sub>S</sub> − t<sub>P</sub> = d / v<sub>S</sub> − d / v<sub>P</sub>.", "Stellt t<sub>S</sub> − t<sub>P</sub> = d / v<sub>S</sub> − d / v<sub>P</sub> auf.") }],
        solution: L3("{dt} = d / {vS} − d / {vP} → d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {=dt*vP*vS/(vP-vS):0} km.", "{dt} = d / {vS} − d / {vP} → d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {=dt*vP*vS/(vP-vS):0} km.", "{dt} = d / {vS} − d / {vP} → d = {dt} · {vP} · {vS} / ({vP} − {vS}) = {=dt*vP*vS/(vP-vS):0} km.") },
      { kind: "number", points: 1, unit: "s", answer: "dt * vS / (vP - vS)", decimals: 0,
        text: L3("P dalgası istasyona depremin başlamasından kaç s sonra ulaşmıştır?", "How many seconds after the start of the earthquake did the P wave reach the station?", "Wie viele Sekunden nach Beginn des Bebens erreichte die P-Welle die Station?"),
        solution: L3("t<sub>P</sub> = d / v<sub>P</sub> = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):0} s.", "t<sub>P</sub> = d / v<sub>P</sub> = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):0} s.", "t<sub>P</sub> = d / v<sub>P</sub> = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):0} s.") },
      { kind: "number", points: 2, answer: "10 / fz", decimals: 0,
        text: L3("Bir binanın doğal titreşim periyodu yaklaşık T = 0,1·N s alınıyor (N kat sayısı). Sarsıntının baskın frekansı {fz} Hz olduğuna göre kaç katlı bina rezonansa girer?", "The natural period of a building is taken as about T = 0.1·N s (N is the number of storeys). If the dominant frequency of the shaking is {fz} Hz, a building with how many storeys goes into resonance?", "Die Eigenperiode eines Gebäudes wird zu etwa T = 0,1·N s angenommen (N Zahl der Stockwerke). Die vorherrschende Frequenz der Erschütterung beträgt {fz} Hz. Ein Gebäude mit wie vielen Stockwerken gerät in Resonanz?"),
        partial: [{ points: 1, text: L3("Rezonans için binanın doğal frekansının sarsıntının frekansına eşit olması gerektiğini yazar.", "States that for resonance the natural frequency of the building must equal the frequency of the shaking.", "Gibt an, dass bei Resonanz die Eigenfrequenz des Gebäudes gleich der Frequenz der Erschütterung sein muss.") }],
        solution: L3("Rezonansta T = 1 / f = 1 / {fz} = {=1/fz:1} s olmalı: 0,1·N = {=1/fz:1} → N = {=10/fz:0}.", "At resonance T = 1 / f = 1 / {fz} = {=1/fz:1} s: 0.1·N = {=1/fz:1} → N = {=10/fz:0}.", "Bei Resonanz T = 1 / f = 1 / {fz} = {=1/fz:1} s: 0,1·N = {=1/fz:1} → N = {=10/fz:0}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("P dalgası boyuna, S dalgası enine dalgadır", "The P wave is longitudinal and the S wave is transverse", "Die P-Welle ist longitudinal, die S-Welle transversal"),
          L3("P dalgası enine, S dalgası boyuna dalgadır", "The P wave is transverse and the S wave is longitudinal", "Die P-Welle ist transversal, die S-Welle longitudinal"),
          L3("P ve S dalgalarının ikisi de enine dalgadır", "Both the P and the S wave are transverse", "P- und S-Welle sind beide transversal")),
        text: L3("P ve S dalgaları için hangisi doğrudur?", "Which statement about the P and S waves is true?", "Welche Aussage über P- und S-Wellen ist richtig?"),
        solution: L3("P dalgasında tanecikler yayılma doğrultusunda ileri geri (boyuna), S dalgasında yayılmaya dik (enine) titreşir; boyuna dalga daha hızlıdır, önce gelir.", "In the P wave the particles move back and forth along the direction of travel (longitudinal), in the S wave perpendicular to it (transverse); the longitudinal wave is faster and arrives first.", "Bei der P-Welle schwingen die Teilchen in Ausbreitungsrichtung (longitudinal), bei der S-Welle senkrecht dazu (transversal); die Longitudinalwelle ist schneller und kommt zuerst an.") },
      { kind: "text",
        text: L3("Aynı sarsıntıda {=10/fz:0} katlı binanın komşu binalardan çok daha fazla sallanmasının nedenini rezonansla açıklayınız. Bu tür hasarı azaltmak için binada ne yapılabilir?", "Use resonance to explain why, in the same shaking, the {=10/fz:0}-storey building sways far more than its neighbours. What can be done in a building to reduce this kind of damage?", "Erkläre mit der Resonanz, warum das {=10/fz:0}-stöckige Gebäude bei derselben Erschütterung viel stärker schwankt als die Nachbarn. Was kann man am Gebäude tun, um solche Schäden zu verringern?"),
        model: L3("Sarsıntı binayı her saniye {fz} kez iter. Bu binanın doğal frekansı da {fz} Hz olduğundan her itme salınımı aynı yönde destekler, enerji birikir ve genlik büyür (rezonans). Doğal frekansı farklı olan binalarda itmeler salınımla uyumsuz olduğu için genlik küçük kalır. Hasarı azaltmak için temele sismik yalıtıcı konularak sarsıntının binaya aktarılması azaltılabilir, sönümleyiciler eklenerek enerji ısıya dönüştürülebilir ya da yapı rijitliği değiştirilerek doğal frekans yerin baskın frekansından uzaklaştırılabilir.", "The shaking pushes the building {fz} times a second. Since this building's natural frequency is also {fz} Hz, every push supports the swing in the same direction, energy builds up and the amplitude grows (resonance). In buildings with a different natural frequency the pushes are out of step with the swing, so the amplitude stays small. To reduce damage, seismic isolators can be placed in the foundation to transmit less of the shaking, dampers can be added to turn energy into heat, or the stiffness can be changed to move the natural frequency away from the dominant ground frequency.", "Die Erschütterung stößt das Gebäude {fz}-mal pro Sekunde an. Da seine Eigenfrequenz ebenfalls {fz} Hz beträgt, unterstützt jeder Stoß die Schwingung in derselben Richtung, Energie sammelt sich und die Amplitude wächst (Resonanz). Bei Gebäuden mit anderer Eigenfrequenz passen die Stöße nicht zur Schwingung, die Amplitude bleibt klein. Abhilfe: seismische Isolatoren im Fundament übertragen weniger Erschütterung, Dämpfer wandeln Energie in Wärme um, oder eine geänderte Steifigkeit verschiebt die Eigenfrequenz weg von der Bodenfrequenz."),
        rubric: [
          { points: 1, text: L3("Binanın doğal frekansının sarsıntının frekansına eşit olduğunu belirtir.", "States that the building's natural frequency equals the frequency of the shaking.", "Nennt, dass die Eigenfrequenz gleich der Frequenz der Erschütterung ist.") },
          { points: 1, text: L3("Her itmenin salınımı desteklediğini, enerjinin birikip genliğin büyüdüğünü açıklar.", "Explains that each push supports the swing so energy builds up and the amplitude grows.", "Erklärt, dass jeder Stoß die Schwingung verstärkt, sich Energie sammelt und die Amplitude wächst.") },
          { points: 1, text: L3("Sismik yalıtım, sönümleyici ya da doğal frekansı değiştirme gibi bir önlem önerir.", "Suggests a measure such as seismic isolation, dampers or changing the natural frequency.", "Schlägt eine Maßnahme wie seismische Isolation, Dämpfer oder eine geänderte Eigenfrequenz vor.") },
        ] },
    ],
    scenarios: [
      { // k1 gözlem istasyonu sismograf kaydı
        vars: { rot: "0", ans: "1", vP: "6", vS: "4", dt: { values: [10, 15, 20, 25] }, fz: { values: [2, 2.5] } },
        figure: (v, f) => sismoFig(f, v, { xP: 80, aralik: 120, ust: FC(f, "istasyon kaydı", "station record", "Stationsaufzeichnung"), sol: FC(f, "zaman →", "time →", "Zeit →") }),
        text: T("Bir deprem gözlem istasyonundaki sismograf kaydında P dalgası ile S dalgasının varışları arasında Δt = {dt} s ölçülüyor (şekil). Bölgede P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s'dir. Aşağıdaki soruları cevaplayınız.",
          "On the seismograph record of an earthquake observatory, a time Δt = {dt} s is measured between the arrivals of the P wave and the S wave (figure). In the region P waves travel at {vP} km/s and S waves at {vS} km/s. Answer the questions below.",
          "Auf der Seismographenaufzeichnung einer Erdbebenwarte wird zwischen der Ankunft der P-Welle und der S-Welle Δt = {dt} s gemessen (Abbildung). In der Region laufen P-Wellen mit {vP} km/s und S-Wellen mit {vS} km/s. Beantworte die folgenden Fragen."),
      },
      { // k2 okul fen kulübünün telefon ivmeölçeri
        vars: { rot: "1", ans: "3", vP: "8", vS: "4", dt: { values: [5, 8, 12] }, fz: { values: [1, 2.5] } },
        figure: (v, f) => sismoFig(f, v, { xP: 110, aralik: 90, ust: FC(f, "telefon ivmeölçeri", "phone accelerometer", "Handy-Beschleunigungssensor") }),
        text: T("Bir okulun fen kulübü, masaya sabitlenmiş bir telefonun ivmeölçer uygulamasıyla küçük bir depremi kaydediyor. Kayıtta P ve S dalgalarının varışları arasında {dt} s vardır (şekil). Bu bölgede P dalgaları {vP} km/s, S dalgaları {vS} km/s süratle yayılmaktadır. Aşağıdaki soruları cevaplayınız.",
          "A school science club records a small earthquake with the accelerometer app of a phone fixed to a table. On the record there are {dt} s between the arrivals of the P and S waves (figure). In this region P waves travel at {vP} km/s and S waves at {vS} km/s. Answer the questions below.",
          "Der Naturwissenschafts-Club einer Schule zeichnet mit der Beschleunigungs-App eines am Tisch befestigten Handys ein kleines Beben auf. Zwischen der Ankunft von P- und S-Welle liegen {dt} s (Abbildung). In dieser Region laufen P-Wellen mit {vP} km/s und S-Wellen mit {vS} km/s. Beantworte die folgenden Fragen."),
      },
      { // k3 farklı kat sayılı binalar
        vars: { rot: "2", ans: "2", vP: "6", vS: "3", dt: { values: [6, 9, 14] }, fz: { values: [1, 2, 2.5, 5] } },
        figure: (v, f) => binaFig(f, v, { katlar: [2, 4, 5, 10], kat: FC(f, "kat", "storeys", "Stockw."), sarsinti: FC(f, "yer sarsıntısı", "ground shaking", "Bodenerschütterung") }),
        text: T("Bir caddede 2, 4, 5 ve 10 katlı dört bina yan yana durmaktadır (şekil). Bir depremde caddedeki ölçüm cihazı P ve S dalgalarının varışları arasında {dt} s kaydediyor; P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s'dir. Aşağıdaki soruları cevaplayınız.",
          "Four buildings with 2, 4, 5 and 10 storeys stand side by side on a street (figure). During an earthquake a measuring device on the street records {dt} s between the arrivals of the P and S waves; P waves travel at {vP} km/s and S waves at {vS} km/s. Answer the questions below.",
          "In einer Straße stehen vier Gebäude mit 2, 4, 5 und 10 Stockwerken nebeneinander (Abbildung). Bei einem Beben zeichnet ein Messgerät in der Straße {dt} s zwischen der Ankunft von P- und S-Welle auf; P-Wellen laufen mit {vP} km/s, S-Wellen mit {vS} km/s. Beantworte die folgenden Fragen."),
      },
      { // k4 yer kesitinde odak ve istasyon
        vars: { rot: "0", ans: "1", vP: "7.5", vS: "5", dt: { values: [4, 6, 8] }, fz: { values: [2, 2.5] } },
        figure: (v, f) => kesitFig(f, v, { istasyon: FC(f, "istasyon", "station", "Station"), odak: FC(f, "odak", "focus", "Herd"), not: "Δt = " + f.n(v.dt) + " s" }),
        text: T("Şekildeki yer kesitinde depremin odağı ve yüzeydeki ölçüm istasyonu gösterilmiştir. İstasyon P ve S dalgalarını Δt = {dt} s arayla algılıyor. Kayaçlarda P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s'dir. Aşağıdaki soruları cevaplayınız.",
          "The cross-section of the ground in the figure shows the focus of an earthquake and a measuring station at the surface. The station detects the P and S waves Δt = {dt} s apart. In the rock, P waves travel at {vP} km/s and S waves at {vS} km/s. Answer the questions below.",
          "Der Erdschnitt in der Abbildung zeigt den Herd eines Bebens und eine Messstation an der Oberfläche. Die Station registriert P- und S-Welle im Abstand Δt = {dt} s. Im Gestein laufen P-Wellen mit {vP} km/s und S-Wellen mit {vS} km/s. Beantworte die folgenden Fragen."),
      },
      { // k5 varış saatleri tablosu
        vars: { rot: "1", ans: "3", vP: "6", vS: "4", dt: { values: [6, 8, 10, 12] }, fz: { values: [1, 5] }, tP: "2 * dt" },
        figure: (v, f) => varisFig(f, v, { saat: "14:20", bas: [FC(f, "Dalga", "Wave", "Welle"), FC(f, "Varış saati", "Arrival time", "Ankunftszeit")], not: FC(f, "deprem 14:20:00'da başladı", "the quake began at 14:20:00", "Beben begann um 14:20:00") }),
        text: T("Bir baraj gözlem merkezindeki sismometre, saat 14:20:00'da başlayan bir depremin dalgalarının varış saatlerini tablodaki gibi kaydediyor. P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s'dir. Aşağıdaki soruları cevaplayınız.",
          "The seismometer at a dam monitoring centre records the arrival times of the waves of an earthquake that began at 14:20:00, as in the table. P waves travel at {vP} km/s and S waves at {vS} km/s. Answer the questions below.",
          "Das Seismometer einer Talsperren-Überwachung zeichnet die Ankunftszeiten der Wellen eines um 14:20:00 begonnenen Bebens wie in der Tabelle auf. P-Wellen laufen mit {vP} km/s, S-Wellen mit {vS} km/s. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 2) Dalga kavramlarının işlemsel tanımı: kareli fotoğraftan genlik ve dalga boyu (10. sınıf, FİZ.10.4.2)
  //    aile k1011-dalga-olcum
  // =====================================================================================
  // 16 × 6 kareli zemin üzerinde anlık dalga görüntüsü; sol uçta kaynak çizimi (o.kaynak).
  const kareFig = (f, v, o) => {
    const s = f.svg(340, 200), c = 18, gx = 30, gy = 30, mid = gy + 3 * c;
    s.add(f.grid(gx, gy, 16, 6, c), f.line(gx, mid, gx + 16 * c, mid, "thin"), f.wave(gx, mid, v.lk * c, v.ak * c, 16 * c));
    if (o.kaynak === "el") s.add(f.circle(gx - 10, mid, 8, "obj"), f.line(gx - 26, mid + 10, gx - 14, mid + 4, "ln thick"));
    else if (o.kaynak === "uretec") s.add(f.rect(gx - 26, mid - 14, 22, 28, "obj", 3), f.text(gx - 15, mid, "~", { cls: "b" }));
    else if (o.kaynak === "vurucu") s.add(f.rect(gx - 22, mid - 30, 12, 26, "obj", 2), f.line(gx - 16, mid - 4, gx - 16, mid + 2, "ln thick"));
    else if (o.kaynak === "yay") s.add(f.yayCiz(gx - 24, mid - 30, gx - 24, mid + 30, 8, 6));
    else s.add(f.dot(gx, mid, 4));
    s.add(f.text(gx + 16 * c, gy + 6 * c + 18, o.olcek, { a: "end", cls: "mut", halo: true }));
    if (o.ust) s.add(f.text(gx, gy - 12, o.ust, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const olcek = (f, v) => FC(f, "1 kare = " + f.n(v.kare) + " cm", "1 square = " + f.n(v.kare) + " cm", "1 Kästchen = " + f.n(v.kare) + " cm");

  QB.add({
    id: "yazili-dalga-k1011-kareli-olcum", subject: "fizik", topic: "dalga", grade: 10, level: 2,
    aile: "k1011-dalga-olcum", type: "yazili", skills: ["veri", "hesap", "aciklama"], outcome: "FİZ.10.4.2",
    parts: [
      { kind: "number", points: 1, unit: "cm", answer: "ak * kare", decimals: 1,
        text: L3("Dalganın genliği kaç cm'dir?", "What is the amplitude of the wave, in cm?", "Wie groß ist die Amplitude der Welle in cm?"),
        solution: L3("Genlik, denge çizgisinden tepeye olan uzaklıktır: {ak} kare · {kare} cm = {=ak*kare:1} cm.", "The amplitude is the distance from the rest line to a crest: {ak} squares · {kare} cm = {=ak*kare:1} cm.", "Die Amplitude ist der Abstand von der Ruhelinie zu einem Wellenberg: {ak} Kästchen · {kare} cm = {=ak*kare:1} cm.") },
      { kind: "number", points: 2, unit: "cm", answer: "lk * kare", decimals: 1,
        text: L3("Dalganın dalga boyu kaç cm'dir?", "What is the wavelength of the wave, in cm?", "Wie groß ist die Wellenlänge in cm?"),
        partial: [{ points: 1, text: L3("Dalga boyunu ardışık iki tepe (ya da çukur) arasındaki uzaklık olarak alır.", "Takes the wavelength as the distance between two neighbouring crests (or troughs).", "Nimmt die Wellenlänge als Abstand zweier benachbarter Berge (oder Täler).") }],
        solution: L3("Ardışık iki tepe arası {lk} karedir: λ = {lk} · {kare} = {=lk*kare:1} cm.", "Two neighbouring crests are {lk} squares apart: λ = {lk} · {kare} = {=lk*kare:1} cm.", "Zwei benachbarte Berge liegen {lk} Kästchen auseinander: λ = {lk} · {kare} = {=lk*kare:1} cm.") },
      { kind: "number", points: 1, unit: "Hz", answer: "N / t", decimals: 2,
        text: L3("Dalganın frekansı kaç Hz'dir?", "What is the frequency of the wave, in Hz?", "Wie groß ist die Frequenz der Welle in Hz?"),
        solution: L3("f = titreşim sayısı / süre = {N} / {t} = {=N/t:2} Hz.", "f = number of vibrations / time = {N} / {t} = {=N/t:2} Hz.", "f = Zahl der Schwingungen / Zeit = {N} / {t} = {=N/t:2} Hz.") },
      { kind: "number", points: 2, unit: "cm/s", answer: "lk * kare * N / t", decimals: 1,
        text: L3("Dalganın yayılma sürati kaç cm/s'dir?", "What is the speed of the wave, in cm/s?", "Wie groß ist die Ausbreitungsgeschwindigkeit in cm/s?"),
        solution: L3("v = λ·f = {=lk*kare:1} · {=N/t:2} = {=lk*kare*N/t:1} cm/s.", "v = λ·f = {=lk*kare:1} · {=N/t:2} = {=lk*kare*N/t:1} cm/s.", "v = λ·f = {=lk*kare:1} · {=N/t:2} = {=lk*kare*N/t:1} cm/s.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Enine mekanik dalga", "A transverse mechanical wave", "Eine transversale mechanische Welle"),
          L3("Boyuna mekanik dalga", "A longitudinal mechanical wave", "Eine longitudinale mechanische Welle"),
          L3("Elektromanyetik dalga", "An electromagnetic wave", "Eine elektromagnetische Welle")),
        text: L3("Şekildeki dalga hangi sınıfa girer?", "Which class does the wave in the figure belong to?", "Zu welcher Klasse gehört die Welle der Abbildung?"),
        solution: L3("Ortamın parçacıkları yayılma doğrultusuna dik titreşiyor ve dalga yayılmak için maddesel ortama ihtiyaç duyuyor: enine mekanik dalga.", "The particles of the medium vibrate perpendicular to the direction of travel and the wave needs a material medium: a transverse mechanical wave.", "Die Teilchen des Mediums schwingen senkrecht zur Ausbreitungsrichtung, und die Welle braucht ein stoffliches Medium: eine transversale mechanische Welle.") },
      { kind: "text",
        text: L3("Bu düzenekte dalga boyunu ve frekansı hangi ölçümlerle belirlediğinizi (işlemsel tanım) yazınız. Kaynağın titreşim frekansı iki katına çıkarılırsa aynı ortamda dalga boyu ne olur? Gerekçesiyle açıklayınız.", "Write down which measurements you used to determine the wavelength and the frequency in this setup (operational definition). If the vibration frequency of the source is doubled, what happens to the wavelength in the same medium? Explain your reasoning.", "Schreibe auf, mit welchen Messungen du in diesem Aufbau Wellenlänge und Frequenz bestimmst (operationale Definition). Was geschieht mit der Wellenlänge im selben Medium, wenn die Schwingungsfrequenz der Quelle verdoppelt wird? Begründe."),
        model: L3("Dalga boyu: görüntüde ardışık iki tepe arasındaki kareler sayılıp kare ölçeğiyle çarpılır ({=lk*kare:1} cm). Frekans: kaynağın belli bir sürede yaptığı titreşimler sayılıp süreye bölünür ({=N/t:2} Hz). Sürati ortam belirler; ortam aynı kaldığı için sürat değişmez. v = λ·f'de f iki katına çıkınca λ yarıya iner: {=lk*kare/2:1} cm.", "Wavelength: count the squares between two neighbouring crests in the picture and multiply by the scale ({=lk*kare:1} cm). Frequency: count the vibrations of the source in a measured time and divide by that time ({=N/t:2} Hz). The medium sets the speed; as the medium is unchanged, the speed stays the same. In v = λ·f, doubling f halves λ: {=lk*kare/2:1} cm.", "Wellenlänge: Kästchen zwischen zwei benachbarten Bergen zählen und mit dem Maßstab multiplizieren ({=lk*kare:1} cm). Frequenz: Schwingungen der Quelle in einer gemessenen Zeit zählen und durch die Zeit teilen ({=N/t:2} Hz). Das Medium bestimmt die Geschwindigkeit; es bleibt gleich, also auch v. In v = λ·f halbiert sich λ bei doppeltem f: {=lk*kare/2:1} cm."),
        rubric: [
          { points: 1, text: L3("Dalga boyu için ölçülecek uzaklığı (ardışık iki tepe arası) ve ölçeği belirtir.", "States the distance to measure for the wavelength (between neighbouring crests) and the scale.", "Nennt den für die Wellenlänge zu messenden Abstand (zwischen benachbarten Bergen) und den Maßstab.") },
          { points: 1, text: L3("Frekansı belli sürede sayılan titreşim sayısı olarak tanımlar.", "Defines the frequency as the number of vibrations counted in a measured time.", "Definiert die Frequenz als Zahl der in einer gemessenen Zeit gezählten Schwingungen.") },
          { points: 1, text: L3("Süratin ortama bağlı olup değişmediğini ve dalga boyunun yarıya indiğini gerekçelendirir.", "Justifies that the speed depends on the medium and stays the same, so the wavelength halves.", "Begründet, dass die Geschwindigkeit vom Medium abhängt und gleich bleibt, also halbiert sich die Wellenlänge.") },
        ] },
    ],
    scenarios: [
      { // k1 ipi sallayan öğrenci
        vars: { rot: "0", ans: "1", kare: { values: [5, 10] }, lk: { values: [4, 8] }, ak: { values: [1, 2] }, N: { values: [10, 20] }, t: { values: [4, 5, 8] } },
        figure: (v, f) => kareFig(f, v, { kaynak: "el", olcek: olcek(f, v), ust: FC(f, "fotoğraf karesi", "photo frame", "Fotobild") }),
        text: T("Bir öğrenci, kareli bir panonun önünde gergin bir ipin ucunu düzenli olarak aşağı yukarı sallıyor. Öğrenci {t} s içinde {N} tam titreşim yapıyor ve oluşan dalganın bir anlık fotoğrafı şekildeki gibidir. Aşağıdaki soruları cevaplayınız.",
          "In front of a squared board, a student shakes the end of a taut rope up and down at a steady rate. The student makes {N} complete vibrations in {t} s, and a snapshot of the wave is shown in the figure. Answer the questions below.",
          "Vor einer karierten Tafel bewegt ein Schüler das Ende eines gespannten Seils gleichmäßig auf und ab. Er macht in {t} s {N} volle Schwingungen; eine Momentaufnahme der Welle zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k2 yerdeki uzun yay
        vars: { rot: "1", ans: "3", kare: { values: [2, 4] }, lk: { values: [4, 6] }, ak: { values: [1, 2] }, N: { values: [6, 9, 12] }, t: { values: [3, 4] } },
        figure: (v, f) => kareFig(f, v, { kaynak: "yay", olcek: olcek(f, v), ust: FC(f, "üstten görünüş", "top view", "Draufsicht") }),
        text: T("Yerdeki kareli bir muşamba üzerinde uzatılmış bir yayın ucu, yayın doğrultusuna dik olarak sağa sola düzenli biçimde sallanıyor. Uç {t} s'de {N} tam titreşim yapıyor; dalganın üstten çekilmiş anlık görüntüsü şekildeki gibidir. Aşağıdaki soruları cevaplayınız.",
          "On a squared mat on the floor, the end of a stretched spring is moved left and right, perpendicular to the spring, at a steady rate. The end makes {N} complete vibrations in {t} s; a snapshot of the wave taken from above is shown in the figure. Answer the questions below.",
          "Auf einer karierten Matte am Boden wird das Ende einer gestreckten Feder gleichmäßig quer zur Feder hin und her bewegt. Das Ende macht in {t} s {N} volle Schwingungen; eine von oben aufgenommene Momentaufnahme zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k3 titreşim üreteci ve lastik ip
        vars: { rot: "2", ans: "2", kare: { values: [1, 2] }, lk: { values: [6, 8] }, ak: { values: [1] }, N: { values: [20, 25, 40] }, t: "1" },
        figure: (v, f) => kareFig(f, v, { kaynak: "uretec", olcek: olcek(f, v), ust: FC(f, "ağır çekim görüntü", "slow-motion frame", "Zeitlupenbild") }),
        text: T("Bir titreşim üreteci, ucuna bağlı uzun bir lastik ipi {N} Hz frekansla (1 s'de {N} titreşim) titreştiriyor. İpin arkasındaki kareli ölçek levhasıyla çekilmiş ağır çekim görüntü şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A vibration generator vibrates a long rubber cord tied to it at {N} Hz ({N} vibrations in 1 s). A slow-motion frame taken against a squared scale board behind the cord is shown in the figure. Answer the questions below.",
          "Ein Schwingungserzeuger regt ein langes Gummiseil mit {N} Hz an ({N} Schwingungen in 1 s). Ein Zeitlupenbild vor einer karierten Maßstabstafel zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k4 dalga leğeni yandan kesit
        vars: { rot: "0", ans: "1", kare: { values: [0.5, 1] }, lk: { values: [4, 8] }, ak: { values: [1] }, N: { values: [15, 30] }, t: { values: [5, 10] } },
        figure: (v, f) => kareFig(f, v, { kaynak: "vurucu", olcek: olcek(f, v), ust: FC(f, "yandan kesit", "side section", "Seitenschnitt") }),
        text: T("Cam yüzlü bir dalga leğeninde düz bir vurucu suyu düzenli aralıklarla itiyor. Vurucu {t} s'de {N} kez inip kalkıyor. Leğenin camına yapıştırılmış kareli şeffaf kâğıdın önünden çekilen yandan görüntüde su yüzeyi şekildeki gibidir. Aşağıdaki soruları cevaplayınız (su yüzeyindeki dalgayı enine dalga kabul ediniz).",
          "In a ripple tank with glass sides, a straight dipper pushes the water at regular intervals. The dipper goes down and up {N} times in {t} s. In a side view taken through a squared transparent sheet stuck on the glass, the water surface looks as in the figure. Answer the questions below (treat the surface wave as transverse).",
          "In einer Wellenwanne mit Glaswänden stößt ein gerader Erreger das Wasser in gleichen Abständen an. Er bewegt sich in {t} s {N}-mal auf und ab. In einer Seitenansicht durch eine auf das Glas geklebte karierte Folie sieht die Wasseroberfläche wie in der Abbildung aus. Beantworte die Fragen (die Oberflächenwelle gilt als transversal)."),
      },
      { // k5 bahçe hortumu
        vars: { rot: "1", ans: "3", kare: { values: [10, 20] }, lk: { values: [4, 6] }, ak: { values: [1, 2] }, N: { values: [4, 6] }, t: { values: [2, 3] } },
        figure: (v, f) => kareFig(f, v, { kaynak: "nokta", olcek: olcek(f, v), ust: FC(f, "drondan görünüş", "view from a drone", "Ansicht von einer Drohne") }),
        text: T("Kareli çizgilerle bölünmüş bir spor sahasında yere serilmiş uzun bir hortumun ucu sağa sola düzenli sallanıyor. Uç {t} s'de {N} tam titreşim yapıyor ve bir dronla yukarıdan çekilen anlık görüntü şekildeki gibidir. Aşağıdaki soruları cevaplayınız.",
          "On a sports field divided into squares, the end of a long hose lying on the ground is moved left and right at a steady rate. The end makes {N} complete vibrations in {t} s, and a snapshot taken from above with a drone is shown in the figure. Answer the questions below.",
          "Auf einem in Quadrate eingeteilten Sportplatz wird das Ende eines am Boden liegenden langen Schlauchs gleichmäßig hin und her bewegt. Das Ende macht in {t} s {N} volle Schwingungen; eine von einer Drohne aufgenommene Momentaufnahme zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 3) Enerji kaynaklarının karşılaştırılması (10. sınıf, FİZ.10.2.5) — aile k1011-enerji-kaynak
  // =====================================================================================
  const gunes = (f, x, y) => { let g = f.circle(x, y, 12, "obj"); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g += f.line(x + 16 * Math.cos(a), y + 16 * Math.sin(a), x + 24 * Math.cos(a), y + 24 * Math.sin(a), "thin"); } return g; };
  const kaynakFig = (f, v, o) => {
    const s = f.svg(340, 200), yb = 170;
    s.add(f.zemin(o.zemin || "cimen", 14, 326, yb));
    if (o.tur === "gunes") {
      s.add(gunes(f, 290, 40), f.rect(70, yb - 60, 120, 60, "obj"), f.poly([[60, yb - 60], [130, yb - 110], [200, yb - 60]], "obj"));
      const cat = (t) => [60 + 70 * t, yb - 60 - 50 * t], nx = -0.58 * 7, ny = -0.81 * 7; // sol çatı eğimi ve dış normal
      for (const [t0, t1] of [[0.1, 0.35], [0.38, 0.63], [0.66, 0.91]]) { const a = cat(t0), b = cat(t1); s.add(f.poly([a, b, [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]], "liq")); }
      s.add(f.text(220, yb - 100, o.et, { a: "start", halo: true }));
    } else if (o.tur === "ruzgar") {
      s.add(f.line(170, yb, 170, 70, "ln thick"), f.circle(170, 66, 5, "obj"));
      for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3; s.add(f.line(170, 66, 170 + 52 * Math.cos(a), 66 + 52 * Math.sin(a), "ln thick")); }
      s.add(f.arrow(30, 70, 90, 70, "thin"), f.text(30, 56, "v = " + f.n(v.vr) + " m/s", { a: "start", halo: true }), f.text(240, 120, o.et, { a: "start", halo: true }));
    } else if (o.tur === "su") {
      s.add(f.poly([[14, 60], [120, 60], [120, yb], [14, yb]], "liq"), f.line(120, 70, 220, yb - 12, "ln thick"), f.rect(210, yb - 30, 40, 30, "obj", 3), f.text(230, yb - 15, "T", { cls: "b" }));
      s.add(f.dimV(300, 60, yb - 12, "H = " + f.n(v.H) + " m", false, true), f.text(20, 46, o.et, { a: "start", halo: true }));
    } else if (o.tur === "jeo") {
      s.add(f.rect(14, yb, 312, 22, "liq2"), f.line(120, yb + 22, 120, 110, "ln thick"), f.line(220, yb + 22, 220, 110, "ln thick"), f.rect(140, 96, 60, 34, "obj", 3), f.buhar(170, 92, 3, 22));
      s.add(f.text(170, 150, o.et, { halo: true }), f.text(320, 30, o.not, { a: "end", cls: "mut", halo: true }));
    } else {
      s.add(f.path(`M60,${yb} L60,${yb - 50} A50,40 0 0 1 160,${yb - 50} L160,${yb} Z`, "obj"), f.line(160, yb - 60, 220, yb - 60), f.rect(220, yb - 80, 60, 50, "obj", 4), f.text(250, yb - 55, "G", { cls: "b" }));
      s.add(f.text(110, yb - 30, o.tank, { halo: true }), f.text(250, yb - 96, o.et, { halo: true }));
    }
    return s;
  };

  QB.add({
    id: "yazili-enerji-k1011-kaynak-karsilastirma", subject: "fizik", topic: "enerji", grade: 10, level: 2,
    aile: "k1011-enerji-kaynak", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.10.2.5",
    parts: [
      { kind: "number", points: 2, unit: "kW", answer: "P0", decimals: 2, text: L3("Bir birimin elektrik gücü kaç kW'tır?", "What is the electrical power of one unit, in kW?", "Wie groß ist die elektrische Leistung einer Einheit in kW?"), solution: L3("P = {=P0:2} kW.", "P = {=P0:2} kW.", "P = {=P0:2} kW.") },
      { kind: "number", points: 2, unit: "kWh", answer: "n * Pk * h", decimals: 1,
        text: L3("Sistemin bir günde ürettiği elektrik enerjisi kaç kWh'tir?", "How much electrical energy, in kWh, does the system produce in one day?", "Wie viel elektrische Energie in kWh erzeugt die Anlage an einem Tag?"),
        partial: [{ points: 1, text: L3("Enerjiyi güç ile sürenin çarpımı (E = P·t) olarak yazar.", "Writes the energy as power times time (E = P·t).", "Schreibt die Energie als Leistung mal Zeit (E = P·t).") }],
        solution: L3("E = {n} · {=Pk:3} kW · {h} h = {=n*Pk*h:1} kWh.", "E = {n} · {=Pk:3} kW · {h} h = {=n*Pk*h:1} kWh.", "E = {n} · {=Pk:3} kW · {h} h = {=n*Pk*h:1} kWh.") },
      { kind: "number", points: 1, unit: "%", answer: "100 * n * Pk * h / Et", decimals: 1,
        text: L3("Bu üretim, günlük {Et} kWh'lik ihtiyacın yüzde kaçını karşılar?", "What percentage of the daily need of {Et} kWh does this production cover?", "Wie viel Prozent des täglichen Bedarfs von {Et} kWh deckt diese Erzeugung?"),
        solution: L3("{=n*Pk*h:1} / {Et} · 100 = %{=100*n*Pk*h/Et:1}.", "{=n*Pk*h:1} / {Et} · 100 = {=100*n*Pk*h/Et:1} %.", "{=n*Pk*h:1} / {Et} · 100 = {=100*n*Pk*h/Et:1} %.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Yenilenebilir; kaynağı doğada kısa sürede kendini yeniler", "Renewable; the source renews itself in nature within a short time", "Erneuerbar; die Quelle erneuert sich in der Natur in kurzer Zeit"),
          L3("Yenilenemez; rezervi kullandıkça tükenir", "Non-renewable; its reserve runs out as it is used", "Nicht erneuerbar; der Vorrat geht beim Gebrauch zur Neige"),
          L3("Yenilenemez; çünkü üretimi her an sürekli değildir", "Non-renewable, because its output is not continuous at all times", "Nicht erneuerbar, weil die Erzeugung nicht jederzeit gleichmäßig ist")),
        text: L3("Bu sistemin kullandığı enerji kaynağı için hangisi doğrudur?", "Which statement is true for the energy source this system uses?", "Welche Aussage gilt für die Energiequelle dieser Anlage?"),
        solution: L3("Kaynak, insan ömrüyle kıyaslanabilecek sürede doğada yeniden oluştuğu için yenilenebilirdir; üretimin kesintili olması kaynağı yenilenemez yapmaz.", "The source forms again in nature on a time scale comparable to a human life, so it is renewable; an intermittent output does not make a source non-renewable.", "Die Quelle bildet sich in der Natur in einem mit einem Menschenleben vergleichbaren Zeitraum neu, also ist sie erneuerbar; eine schwankende Erzeugung macht sie nicht nicht-erneuerbar.") },
      { kind: "text",
        text: L3("Aynı elektriği doğal gaz santralinden almakla bu sistemi kullanmayı karşılaştırınız. Kaynağın tükenip tükenmemesi, çevreye etkisi ve üretimin sürekliliği açısından birer gerekçe yazınız.", "Compare using this system with getting the same electricity from a natural-gas power plant. Give one reason each regarding whether the source runs out, its effect on the environment and the continuity of production.", "Vergleiche diese Anlage mit dem Bezug desselben Stroms aus einem Erdgaskraftwerk. Nenne je einen Grund zur Erschöpfbarkeit der Quelle, zur Umweltwirkung und zur Stetigkeit der Erzeugung."),
        model: L3("Doğal gaz yenilenemez bir fosil kaynaktır, rezervi tükenir; bu sistemin kaynağı ise doğada yenilenir. Doğal gaz yanarken CO₂ salar ve küresel ısınmaya katkı yapar; bu sistem çalışırken çok az sera gazı salar (yapımı ve kurulumu dışında). Buna karşılık doğal gaz santrali istendiğinde sürekli üretim yapabilir; bu sistemin üretimi hava, mevsim ya da kaynağın debisi gibi koşullara bağlıdır, bu yüzden depolama ya da şebeke desteği gerekebilir.", "Natural gas is a non-renewable fossil source whose reserve runs out, while the source of this system renews itself in nature. Burning natural gas releases CO₂ and contributes to global warming; this system emits very little greenhouse gas while operating (apart from manufacture and installation). On the other hand, a gas plant can produce continuously on demand; the output of this system depends on conditions such as weather, season or flow, so storage or grid backup may be needed.", "Erdgas ist eine nicht erneuerbare fossile Quelle, deren Vorrat zur Neige geht; die Quelle dieser Anlage erneuert sich dagegen in der Natur. Beim Verbrennen von Erdgas entsteht CO₂, das zur Erderwärmung beiträgt; diese Anlage stößt im Betrieb kaum Treibhausgase aus (abgesehen von Herstellung und Aufbau). Dafür kann ein Gaskraftwerk bei Bedarf stetig liefern; die Erzeugung dieser Anlage hängt von Wetter, Jahreszeit oder Durchfluss ab, daher können Speicher oder Netzunterstützung nötig sein."),
        rubric: [
          { points: 1, text: L3("Doğal gazın tükenen, bu kaynağın yenilenen bir kaynak olduğunu belirtir.", "States that natural gas runs out while this source renews itself.", "Nennt, dass Erdgas sich erschöpft, diese Quelle sich aber erneuert.") },
          { points: 1, text: L3("Sera gazı salımı açısından bir karşılaştırma yapar.", "Makes a comparison regarding greenhouse gas emissions.", "Vergleicht die Treibhausgasemissionen.") },
          { points: 1, text: L3("Üretimin sürekliliği ya da depolama gereği açısından bir gerekçe yazar.", "Gives a reason about continuity of production or the need for storage.", "Nennt einen Grund zur Stetigkeit der Erzeugung oder zum Speicherbedarf.") },
        ] },
    ],
    scenarios: [
      { // k1 ev çatısında güneş panelleri
        vars: { rot: "0", ans: "1", I: { values: [800, 1000] }, A: { values: [1.6, 2] }, eta: { values: [18, 20, 22] }, n: { values: [6, 8, 10] }, h: { values: [5, 6] }, Et: { values: [20, 25, 30] }, P0: "I * A * eta / 100", Pk: "P0 / 1000" },
        figure: (v, f) => kaynakFig(f, v, { tur: "gunes", et: FC(f, v.n + " panel", v.n + " panels", v.n + " Module") }),
        text: T("Bir aile, evinin çatısına her biri {A} m² olan {n} güneş paneli kurduruyor. Panellerin verimi %{eta} olarak veriliyor ve panellere öğle saatlerinde {I} W/m² güneş ışınımı düşüyor. Panellerin günde ortalama {h} saat bu ışınımla çalıştığı kabul edilecek; evin günlük elektrik ihtiyacı {Et} kWh'tir. Aşağıdaki soruları cevaplayınız.",
          "A family has {n} solar panels, each of area {A} m², installed on the roof. The panels have an efficiency of {eta} % and receive {I} W/m² of sunlight around midday. Assume the panels work at this irradiance for {h} hours a day on average; the household needs {Et} kWh of electricity a day. Answer the questions below.",
          "Eine Familie lässt auf ihr Dach {n} Solarmodule mit je {A} m² montieren. Der Wirkungsgrad beträgt {eta} %, mittags treffen {I} W/m² Sonnenstrahlung auf. Die Module sollen täglich im Mittel {h} Stunden mit dieser Einstrahlung arbeiten; der Haushalt braucht täglich {Et} kWh. Beantworte die folgenden Fragen."),
        parts: [P({ unit: "W", decimals: 1,
          text: L3("Bir panelin ürettiği elektrik gücü kaç W'tır?", "What electrical power, in W, does one panel produce?", "Welche elektrische Leistung in W liefert ein Modul?"),
          solution: L3("P = I·A·verim = {I} · {A} · {eta}/100 = {=I*A*eta/100:1} W.", "P = I·A·efficiency = {I} · {A} · {eta}/100 = {=I*A*eta/100:1} W.", "P = I·A·Wirkungsgrad = {I} · {A} · {eta}/100 = {=I*A*eta/100:1} W.") }), {}, {}, {}, {}],
      },
      { // k2 rüzgâr türbini
        vars: { rot: "1", ans: "3", Ar: { values: [3, 5] }, vr: { values: [6, 8] }, eta: { values: [30, 40] }, n: { values: [1, 2] }, h: { values: [8, 10, 12] }, Et: { values: [15, 20] }, P0: "0.5 * 1.2 * Ar * vr ^ 3 * eta / 100 / 1000", Pk: "P0" },
        figure: (v, f) => kaynakFig(f, v, { tur: "ruzgar", et: FC(f, v.n + " türbin", v.n + " turbine" + (v.n > 1 ? "s" : ""), v.n + " Turbine" + (v.n > 1 ? "n" : "")) }),
        text: T("Bir dağ evine pervane süpürme alanı {Ar} m² olan {n} küçük rüzgâr türbini kuruluyor. Rüzgâr {vr} m/s süratle esmekte ve türbin, rüzgârın kinetik enerjisinin %{eta} kadarını elektriğe dönüştürmektedir (havanın özkütlesi 1,2 kg/m³; bir saniyede süpürme alanından geçen havanın kinetik enerjisi ½·ρ·A·v³ bağıntısıyla bulunur). Rüzgârın günde ortalama {h} saat bu süratle estiği kabul edilecek; evin günlük ihtiyacı {Et} kWh'tir. Aşağıdaki soruları cevaplayınız.",
          "{n} small wind turbine(s) with a swept area of {Ar} m² are installed at a mountain cabin. The wind blows at {vr} m/s and a turbine converts {eta} % of the wind's kinetic energy into electricity (air density 1.2 kg/m³; the kinetic energy of the air passing through the swept area per second is ½·ρ·A·v³). Assume the wind blows at this speed for {h} hours a day on average; the cabin needs {Et} kWh a day. Answer the questions below.",
          "An einer Berghütte werden {n} kleine Windturbine(n) mit {Ar} m² Rotorfläche aufgestellt. Der Wind weht mit {vr} m/s, eine Turbine wandelt {eta} % der Bewegungsenergie des Windes in Strom um (Luftdichte 1,2 kg/m³; die Bewegungsenergie der pro Sekunde durch die Rotorfläche strömenden Luft ist ½·ρ·A·v³). Der Wind soll im Mittel {h} Stunden am Tag so wehen; die Hütte braucht täglich {Et} kWh. Beantworte die folgenden Fragen."),
        parts: [P({ text: L3("Bir türbinin elektrik gücü kaç kW'tır?", "What is the electrical power of one turbine, in kW?", "Wie groß ist die elektrische Leistung einer Turbine in kW?"),
          solution: L3("P = ½·1,2·{Ar}·{vr}³·{eta}/100 = {=0.6*Ar*vr^3*eta/100:0} W = {=P0:2} kW.", "P = ½·1.2·{Ar}·{vr}³·{eta}/100 = {=0.6*Ar*vr^3*eta/100:0} W = {=P0:2} kW.", "P = ½·1,2·{Ar}·{vr}³·{eta}/100 = {=0.6*Ar*vr^3*eta/100:0} W = {=P0:2} kW.") }), {}, {}, {}, {}],
      },
      { // k3 köy deresinde küçük hidroelektrik
        vars: { rot: "2", ans: "2", Q: { values: [0.05, 0.1] }, H: { values: [10, 20] }, eta: { values: [70, 80] }, n: "1", h: "24", Et: { values: [60, 80, 100] }, P0: "Q * 1000 * 10 * H * eta / 100 / 1000", Pk: "P0" },
        figure: (v, f) => kaynakFig(f, v, { tur: "su", zemin: "beton", et: FC(f, "dere göleti", "stream pond", "Bachteich") }),
        text: T("Bir köyde dere suyu, türbinin {H} m yukarısındaki bir göletten boruyla türbine indiriliyor. Borudan saniyede {Q} m³ su akıyor ve sistem suyun potansiyel enerjisinin %{eta} kadarını elektriğe dönüştürüyor (suyun özkütlesi 1000 kg/m³, g = 10 m/s²). Türbin günde 24 saat çalışıyor; köyün günlük ihtiyacı {Et} kWh'tir. Aşağıdaki soruları cevaplayınız.",
          "In a village, stream water is led by a pipe from a pond {H} m above the turbine down to the turbine. {Q} m³ of water flows through the pipe per second and the system converts {eta} % of the water's potential energy into electricity (density of water 1000 kg/m³, g = 10 m/s²). The turbine runs 24 hours a day; the village needs {Et} kWh a day. Answer the questions below.",
          "In einem Dorf wird Bachwasser aus einem Teich {H} m oberhalb der Turbine durch ein Rohr zur Turbine geleitet. Pro Sekunde fließen {Q} m³ Wasser, und die Anlage wandelt {eta} % der Lageenergie des Wassers in Strom um (Dichte 1000 kg/m³, g = 10 m/s²). Die Turbine läuft 24 Stunden am Tag; das Dorf braucht täglich {Et} kWh. Beantworte die folgenden Fragen."),
        parts: [P({ text: L3("Türbinin elektrik gücü kaç kW'tır?", "What is the electrical power of the turbine, in kW?", "Wie groß ist die elektrische Leistung der Turbine in kW?"),
          solution: L3("Saniyede düşen su {=Q*1000:0} kg: P = m·g·H·verim / t = {=Q*1000:0} · 10 · {H} · {eta}/100 = {=P0*1000:0} W = {=P0:2} kW.", "Water falling per second {=Q*1000:0} kg: P = m·g·H·efficiency / t = {=Q*1000:0} · 10 · {H} · {eta}/100 = {=P0*1000:0} W = {=P0:2} kW.", "Pro Sekunde fallen {=Q*1000:0} kg Wasser: P = m·g·H·Wirkungsgrad / t = {=Q*1000:0} · 10 · {H} · {eta}/100 = {=P0*1000:0} W = {=P0:2} kW.") }), {}, {}, {}, {}],
      },
      { // k4 jeotermal kuyular
        vars: { rot: "0", ans: "1", mb: { values: [2, 3] }, e: { values: [150, 200] }, n: { values: [2, 3] }, h: "24", Et: { values: [20000, 30000] }, P0: "mb * e", Pk: "P0" },
        figure: (v, f) => kaynakFig(f, v, { tur: "jeo", zemin: "beton", et: FC(f, "santral", "plant", "Kraftwerk"), not: FC(f, v.n + " kuyu", v.n + " wells", v.n + " Bohrungen") }),
        text: T("Bir jeotermal santralde {n} kuyunun her birinden saniyede {mb} kg sıcak buhar çıkıyor ve türbinler her kilogram buhardan {e} kJ elektrik enerjisi elde ediyor. Santral günde 24 saat çalışıyor; yakındaki ilçenin günlük elektrik ihtiyacı {Et} kWh'tir. Aşağıdaki soruları cevaplayınız.",
          "In a geothermal plant, each of {n} wells delivers {mb} kg of hot steam per second, and the turbines obtain {e} kJ of electrical energy from each kilogram of steam. The plant runs 24 hours a day; the nearby town needs {Et} kWh of electricity a day. Answer the questions below.",
          "In einem Geothermiekraftwerk liefert jede von {n} Bohrungen pro Sekunde {mb} kg heißen Dampf, und die Turbinen gewinnen aus jedem Kilogramm {e} kJ elektrische Energie. Das Kraftwerk läuft 24 Stunden am Tag; die nahe Kleinstadt braucht täglich {Et} kWh. Beantworte die folgenden Fragen."),
        parts: [P({ text: L3("Bir kuyudan gelen buharla elde edilen elektrik gücü kaç kW'tır?", "What electrical power, in kW, is obtained from the steam of one well?", "Welche elektrische Leistung in kW liefert der Dampf einer Bohrung?"),
          solution: L3("P = {mb} kg/s · {e} kJ/kg = {=P0:2} kJ/s = {=P0:2} kW.", "P = {mb} kg/s · {e} kJ/kg = {=P0:2} kJ/s = {=P0:2} kW.", "P = {mb} kg/s · {e} kJ/kg = {=P0:2} kJ/s = {=P0:2} kW.") }), {}, {}, {}, {}],
      },
      { // k5 çiftlikte biyogaz jeneratörü
        vars: { rot: "1", ans: "3", V: { values: [40, 60, 80] }, qg: { values: [5, 8, 10] }, eta: { values: [30, 35] }, n: "1", h: "V / qg", Et: { values: [50, 80] }, P0: "qg * 6 * eta / 100", Pk: "P0" },
        figure: (v, f) => kaynakFig(f, v, { tur: "bio", zemin: "cimen", tank: FC(f, "biyogaz tankı", "biogas tank", "Biogastank"), et: FC(f, "jeneratör", "generator", "Generator") }),
        text: T("Bir hayvan çiftliğinde gübreden günde {V} m³ biyogaz elde ediliyor. Jeneratör saatte {qg} m³ gaz yakıyor ve gazın kimyasal enerjisinin %{eta} kadarını elektriğe dönüştürüyor (1 m³ biyogaz yandığında 6 kWh enerji verir). Jeneratör günlük gaz bitene kadar çalışıyor; çiftliğin günlük ihtiyacı {Et} kWh'tir. Aşağıdaki soruları cevaplayınız.",
          "On a livestock farm, {V} m³ of biogas is obtained from manure every day. The generator burns {qg} m³ of gas per hour and converts {eta} % of its chemical energy into electricity (burning 1 m³ of biogas gives 6 kWh of energy). The generator runs until the day's gas is used up; the farm needs {Et} kWh a day. Answer the questions below.",
          "Auf einem Viehbetrieb werden aus Gülle täglich {V} m³ Biogas gewonnen. Der Generator verbrennt pro Stunde {qg} m³ Gas und wandelt {eta} % der chemischen Energie in Strom um (1 m³ Biogas liefert beim Verbrennen 6 kWh). Der Generator läuft, bis das Gas des Tages verbraucht ist; der Hof braucht täglich {Et} kWh. Beantworte die folgenden Fragen."),
        parts: [P({ text: L3("Jeneratörün elektrik gücü kaç kW'tır?", "What is the electrical power of the generator, in kW?", "Wie groß ist die elektrische Leistung des Generators in kW?"),
          solution: L3("Saatte {qg} m³ · 6 kWh = {=qg*6:0} kWh kimyasal enerji: P = {=qg*6:0} · {eta}/100 = {=P0:2} kW. Gaz {=V/qg:1} saat yeter.", "Per hour {qg} m³ · 6 kWh = {=qg*6:0} kWh of chemical energy: P = {=qg*6:0} · {eta}/100 = {=P0:2} kW. The gas lasts {=V/qg:1} hours.", "Pro Stunde {qg} m³ · 6 kWh = {=qg*6:0} kWh chemische Energie: P = {=qg*6:0} · {eta}/100 = {=P0:2} kW. Das Gas reicht {=V/qg:1} Stunden.") }), {}, {}, {}, {}],
      },
    ],
  });

  // =====================================================================================
  // 4) Yay sabiti deneyi (12. sınıf, FİZ.12.2.2 / 12.2.3) — aile k1011-enerji-yay-deney
  // =====================================================================================
  const yr = (f, x) => f.n(Math.round(x * 1000) / 1000);
  const yayTablo = (f, v, o) => {
    const rows = [[o.bas, "x (cm)"]];
    for (let i = 1; i <= 4; i++) rows.push([o.sutun(i), yr(f, (100 * i * v.Fs) / v.k)]);
    return f.table(190, 36, [76, 70], 24, rows);
  };
  const yayDeneyFig = (f, v, o) => {
    const s = f.svg(340, 200);
    if (o.tur === "duşey") s.add(f.duseyYay({ cx: 90, yT: 24, yc: 120, bw: 34, bh: 28, tur: "weight", n: 10 }), f.text(90, 160, o.et, { cls: "mut", halo: true }));
    else if (o.tur === "yatay") s.add(f.yatayYay({ xW: 20, yZ: 120, xc: 110, bw: 30, bh: 24, zemin: "parke", xEnd: 176, tur: "block" }), f.line(125, 108, 140, 108), f.text(96, 158, o.et, { cls: "mut", halo: true }), f.arrow(140, 108, 170, 108, "acc"), f.text(160, 94, "F", { cls: "acc" }));
    else if (o.tur === "sensor") s.add(f.duseyYay({ cx: 90, yT: 24, yc: 110, bw: 30, bh: 22, tur: "counter", n: 9 }), f.rect(66, 150, 48, 20, "obj", 3), f.text(90, 160, o.et, { size: 11 }), f.dashed(90, 121, 90, 150));
    else if (o.tur === "sele") s.add(f.rect(40, 50, 100, 14, "obj", 6), f.yayCiz(70, 64, 70, 130, 8, 8), f.yayCiz(110, 64, 110, 130, 8, 8), f.line(56, 130, 124, 130, "ln thick"), f.text(90, 160, o.et, { cls: "mut", halo: true }), f.arrow(90, 22, 90, 46, "acc"), f.text(98, 30, "F", { a: "start", cls: "acc" }));
    else s.add(f.rect(30, 86, 140, 18, "obj", 8), f.yayCiz(60, 95, 130, 95, 12, 5), f.text(100, 130, o.et, { cls: "mut", halo: true }), f.arrow(10, 95, 28, 95, "acc"), f.text(12, 80, "F", { cls: "acc" }));
    s.add(yayTablo(f, v, o));
    return s;
  };

  QB.add({
    id: "yazili-enerji-k1011-yay-deneyi", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "k1011-enerji-yay-deney", type: "yazili", skills: ["veri", "hesap", "model"], outcome: "FİZ.12.2.2",
    parts: [
      { kind: "number", points: 2, unit: "N/m", answer: "k", decimals: 0,
        text: L3("Yayın yay sabiti kaç N/m'dir?", "What is the spring constant, in N/m?", "Wie groß ist die Federkonstante in N/m?"),
        partial: [{ points: 1, text: L3("Tablodan F / x oranının sabit olduğunu gösterir.", "Shows from the table that the ratio F / x is constant.", "Zeigt mit der Tabelle, dass F / x konstant ist.") }],
        solution: L3("k = F / x = {=Fs:2} N / {=Fs/k:5} m = {k} N/m (her satırda aynı).", "k = F / x = {=Fs:2} N / {=Fs/k:5} m = {k} N/m (the same in every row).", "k = F / x = {=Fs:2} N / {=Fs/k:5} m = {k} N/m (in jeder Zeile gleich).") },
      { kind: "number", points: 2, unit: "cm", answer: "100 * fF * Fs / k", decimals: 2,
        text: L3("Yaya {=fF*Fs:2} N'luk kuvvet uygulanırsa yay kaç cm uzar?", "If a force of {=fF*Fs:2} N is applied to the spring, by how many cm does it stretch?", "Um wie viele cm dehnt sich die Feder bei einer Kraft von {=fF*Fs:2} N?"),
        solution: L3("x = F / k = {=fF*Fs:2} / {k} = {=fF*Fs/k:5} m = {=100*fF*Fs/k:2} cm.", "x = F / k = {=fF*Fs:2} / {k} = {=fF*Fs/k:5} m = {=100*fF*Fs/k:2} cm.", "x = F / k = {=fF*Fs:2} / {k} = {=fF*Fs/k:5} m = {=100*fF*Fs/k:2} cm.") },
      { kind: "number", points: 2, unit: "mJ", answer: "8000 * Fs ^ 2 / k", decimals: 1,
        text: L3("Tablodaki en büyük uzamada yayda depolanan esneklik potansiyel enerjisi kaç mJ'dir?", "How much elastic potential energy, in mJ, is stored in the spring at the largest extension in the table?", "Wie viel Spannenergie in mJ ist bei der größten Dehnung der Tabelle in der Feder gespeichert?"),
        partial: [{ points: 1, text: L3("E = ½·k·x² bağıntısını yazar.", "Writes E = ½·k·x².", "Schreibt E = ½·k·x².") }],
        solution: L3("x = {=4*Fs/k:5} m: E = ½ · {k} · ({=4*Fs/k:5})² = {=8*Fs^2/k:5} J = {=8000*Fs^2/k:1} mJ.", "x = {=4*Fs/k:5} m: E = ½ · {k} · ({=4*Fs/k:5})² = {=8*Fs^2/k:5} J = {=8000*Fs^2/k:1} mJ.", "x = {=4*Fs/k:5} m: E = ½ · {k} · ({=4*Fs/k:5})² = {=8*Fs^2/k:5} J = {=8000*Fs^2/k:1} mJ.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Eğim yay sabitini, altındaki alan esneklik potansiyel enerjisini verir", "The slope gives the spring constant and the area under it the elastic potential energy", "Die Steigung liefert die Federkonstante, die Fläche darunter die Spannenergie"),
          L3("Eğim esneklik potansiyel enerjisini, altındaki alan yay sabitini verir", "The slope gives the elastic potential energy and the area under it the spring constant", "Die Steigung liefert die Spannenergie, die Fläche darunter die Federkonstante"),
          L3("Eğim de altındaki alan da yay sabitini verir", "Both the slope and the area under it give the spring constant", "Steigung und Fläche liefern beide die Federkonstante")),
        text: L3("Tablodaki verilerle kuvvet-uzama (F-x) grafiği çizilirse hangisi doğrudur?", "If a force-extension (F-x) graph is drawn from the table, which statement is true?", "Welche Aussage gilt, wenn man aus der Tabelle ein Kraft-Dehnungs-Diagramm (F-x) zeichnet?"),
        solution: L3("F = k·x doğrusal olduğundan eğim k'dir; yayı germek için yapılan iş grafiğin altındaki üçgenin alanıdır ve yayda esneklik potansiyel enerjisi olarak depolanır.", "Since F = k·x is linear, the slope is k; the work done to stretch the spring is the area of the triangle under the graph and is stored as elastic potential energy.", "Da F = k·x linear ist, ist die Steigung k; die Dehnungsarbeit ist die Dreiecksfläche unter dem Graphen und wird als Spannenergie gespeichert.") },
      { kind: "text",
        text: L3("En büyük uzamada depolanan enerjinin F·x değil ½·F·x olmasının nedenini açıklayınız.", "Explain why the energy stored at the largest extension is ½·F·x rather than F·x.", "Erkläre, warum die bei der größten Dehnung gespeicherte Energie ½·F·x und nicht F·x beträgt."),
        model: L3("Yay gerilirken uygulanan kuvvet sabit değildir; uzama 0'dan {=400*Fs/k:2} cm'ye çıkarken kuvvet de 0'dan {=4*Fs:2} N'a doğrusal olarak artar. Bu yüzden iş, ortalama kuvvet (F/2) ile uzamanın çarpımına, yani F-x grafiğinin altındaki üçgenin alanına eşittir: ½ · {=4*Fs:2} · {=4*Fs/k:5} = {=8*Fs^2/k:5} J. F·x hesabı kuvvetin baştan beri en büyük değerde olduğunu varsayar ve enerjiyi iki katı bulur.", "While the spring is stretched the force is not constant; as the extension rises from 0 to {=400*Fs/k:2} cm the force rises linearly from 0 to {=4*Fs:2} N. So the work equals the average force (F/2) times the extension, i.e. the area of the triangle under the F-x graph: ½ · {=4*Fs:2} · {=4*Fs/k:5} = {=8*Fs^2/k:5} J. The product F·x assumes the force was at its largest value from the start and gives twice the energy.", "Beim Dehnen ist die Kraft nicht konstant; während die Dehnung von 0 auf {=400*Fs/k:2} cm wächst, steigt die Kraft linear von 0 auf {=4*Fs:2} N. Die Arbeit ist daher mittlere Kraft (F/2) mal Dehnung, also die Dreiecksfläche unter dem F-x-Graphen: ½ · {=4*Fs:2} · {=4*Fs/k:5} = {=8*Fs^2/k:5} J. F·x nähme an, die Kraft sei von Anfang an maximal gewesen, und liefert die doppelte Energie."),
        rubric: [
          { points: 1, text: L3("Kuvvetin uzamayla 0'dan F'ye doğrusal arttığını belirtir.", "States that the force grows linearly with the extension from 0 to F.", "Nennt, dass die Kraft mit der Dehnung linear von 0 auf F wächst.") },
          { points: 1, text: L3("İşi ortalama kuvvet ya da grafiğin altındaki üçgenin alanı olarak açıklar.", "Explains the work as average force times extension or as the triangle area under the graph.", "Erklärt die Arbeit als mittlere Kraft mal Dehnung oder als Dreiecksfläche.") },
          { points: 1, text: L3("F·x'in enerjiyi iki katı bulacağını gerekçelendirir.", "Justifies that F·x would give twice the energy.", "Begründet, dass F·x die doppelte Energie ergäbe.") },
        ] },
    ],
    scenarios: [
      { // k1 düşey yaya kütle asma
        vars: { rot: "0", ans: "1", Fs: "0.5", k: { values: [20, 25, 50] }, fF: { values: [2.5, 3, 5] } },
        figure: (v, f) => yayDeneyFig(f, v, { tur: "duşey", et: FC(f, "50 g'lık kütleler", "50 g masses", "50-g-Massestücke"), bas: "m (g)", sutun: (i) => f.n(50 * i) }),
        text: T("Bir öğrenci, tavana asılı bir yayın ucuna 50 g'lık kütleleri sırayla ekleyerek yayın uzamasını ölçüyor ve tabloyu dolduruyor (g = 10 m/s²; yay esneklik sınırı içinde kalıyor). Aşağıdaki soruları cevaplayınız.",
          "A student adds 50 g masses one by one to a spring hanging from the ceiling, measures its extension and fills in the table (g = 10 m/s²; the spring stays within its elastic limit). Answer the questions below.",
          "Ein Schüler hängt nacheinander 50-g-Massestücke an eine an der Decke befestigte Feder, misst die Dehnung und füllt die Tabelle aus (g = 10 m/s²; die Feder bleibt im elastischen Bereich). Beantworte die folgenden Fragen."),
        parts: [{}, P({ text: L3("Yaya {=fF*50:0} g'lık kütle asılırsa yay kaç cm uzar?", "If a {=fF*50:0} g mass is hung on the spring, by how many cm does it stretch?", "Um wie viele cm dehnt sich die Feder, wenn man {=fF*50:0} g anhängt?") }), {}, {}, {}],
      },
      { // k2 dinamometreyle çekilen yatay yay
        vars: { rot: "1", ans: "3", Fs: { values: [1, 2] }, k: { values: [40, 50, 80, 100] }, fF: { values: [1.5, 2.5, 6] } },
        figure: (v, f) => yayDeneyFig(f, v, { tur: "yatay", et: FC(f, "dinamometreyle çekiliyor", "pulled with a spring balance", "mit Federwaage gezogen"), bas: "F (N)", sutun: (i) => f.n(i * v.Fs) }),
        text: T("Sürtünmesiz bir masada duvara bağlı bir yay, ucuna takılan dinamometreyle yatay olarak çekiliyor. Dinamometrenin gösterdiği kuvvetler ve yayın uzamaları tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "On a frictionless table, a spring fixed to a wall is pulled horizontally with a spring balance attached to its end. The forces shown by the balance and the extensions of the spring are given in the table. Answer the questions below.",
          "Auf einem reibungsfreien Tisch wird eine an der Wand befestigte Feder mit einer Federwaage waagrecht gezogen. Die angezeigten Kräfte und die Dehnungen stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k3 kuvvet ve konum sensörüyle veri toplama
        vars: { rot: "2", ans: "2", Fs: { values: [0.2, 0.4] }, k: { values: [10, 16, 20] }, fF: { values: [2.5, 5] } },
        figure: (v, f) => yayDeneyFig(f, v, { tur: "sensor", et: FC(f, "sensör", "sensor", "Sensor"), bas: "F (N)", sutun: (i) => f.n(Math.round(100 * i * v.Fs) / 100) }),
        text: T("Bir kuvvet sensörüne asılı yay, altındaki konum sensörüyle izlenirken farklı kuvvetlerle aşağı çekiliyor. Bilgisayarın kaydettiği değerler tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A spring hanging from a force sensor is pulled down with different forces while a position sensor below tracks it. The values recorded by the computer are given in the table. Answer the questions below.",
          "Eine an einem Kraftsensor hängende Feder wird mit verschiedenen Kräften nach unten gezogen, während ein Positionssensor darunter sie verfolgt. Die vom Computer erfassten Werte stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k4 bisiklet selesi yayları
        vars: { rot: "0", ans: "1", Fs: { values: [50, 100] }, k: { values: [5000, 10000, 20000] }, fF: { values: [2.5, 3] } },
        figure: (v, f) => yayDeneyFig(f, v, { tur: "sele", et: FC(f, "sele yayı", "saddle spring", "Sattelfeder"), bas: "F (N)", sutun: (i) => f.n(i * v.Fs) }),
        text: T("Bir bisiklet üreticisi, sele altındaki yay düzeneğine bir presle düşey kuvvetler uygulayıp düzeneğin sıkışmalarını ölçüyor; düzenek tek bir yay gibi davranıyor ve sonuçlar tabloda veriliyor (x sıkışma miktarıdır). Aşağıdaki soruları cevaplayınız.",
          "A bicycle maker applies vertical forces with a press to the spring unit under a saddle and measures how much it compresses; the unit behaves like a single spring and the results are in the table (x is the compression). Answer the questions below.",
          "Ein Fahrradhersteller drückt mit einer Presse senkrecht auf die Federung unter einem Sattel und misst die Stauchung; die Einheit verhält sich wie eine einzige Feder, die Ergebnisse stehen in der Tabelle (x ist die Stauchung). Beantworte die folgenden Fragen."),
        parts: [{}, P({ text: L3("Düzeneğe {=fF*Fs:0} N'luk kuvvet uygulanırsa kaç cm sıkışır?", "If a force of {=fF*Fs:0} N is applied to the unit, by how many cm does it compress?", "Um wie viele cm wird die Einheit bei {=fF*Fs:0} N gestaucht?") }), P({ unit: "J", answer: "8 * Fs ^ 2 / k", decimals: 2,
          text: L3("Tablodaki en büyük sıkışmada düzenekte depolanan esneklik potansiyel enerjisi kaç J'dür?", "How much elastic potential energy, in J, is stored in the unit at the largest compression in the table?", "Wie viel Spannenergie in J ist bei der größten Stauchung der Tabelle gespeichert?"),
          solution: L3("x = {=4*Fs/k:4} m: E = ½ · {k} · ({=4*Fs/k:4})² = {=8*Fs^2/k:2} J.", "x = {=4*Fs/k:4} m: E = ½ · {k} · ({=4*Fs/k:4})² = {=8*Fs^2/k:2} J.", "x = {=4*Fs/k:4} m: E = ½ · {k} · ({=4*Fs/k:4})² = {=8*Fs^2/k:2} J.") }), {}, {}],
      },
      { // k5 tükenmez kalem yayı
        vars: { rot: "1", ans: "3", Fs: { values: [0.5, 1] }, k: { values: [100, 200, 250] }, fF: { values: [1.5, 2.5] } },
        figure: (v, f) => yayDeneyFig(f, v, { tur: "kalem", et: FC(f, "kalemin yayı", "pen spring", "Kugelschreiberfeder"), bas: "F (N)", sutun: (i) => f.n(i * v.Fs) }),
        text: T("Bir öğrenci tükenmez kalemin içinden çıkardığı küçük yayı hassas bir dijital terazinin üzerinde farklı kuvvetlerle sıkıştırıyor ve sıkışma miktarlarını kumpasla ölçüyor; sonuçlar tabloda verilmiştir (x sıkışma miktarıdır). Aşağıdaki soruları cevaplayınız.",
          "A student compresses the small spring taken out of a ballpoint pen with different forces on a precise digital scale and measures the compressions with a calliper; the results are given in the table (x is the compression). Answer the questions below.",
          "Ein Schüler drückt die kleine Feder aus einem Kugelschreiber auf einer genauen Digitalwaage mit verschiedenen Kräften zusammen und misst die Stauchung mit einer Schieblehre; die Ergebnisse stehen in der Tabelle (x ist die Stauchung). Beantworte die folgenden Fragen."),
        parts: [{}, P({ text: L3("Yaya {=fF*Fs:2} N'luk kuvvet uygulanırsa yay kaç cm sıkışır?", "If a force of {=fF*Fs:2} N is applied, by how many cm does the spring compress?", "Um wie viele cm wird die Feder bei {=fF*Fs:2} N gestaucht?") }), {}, {}, {}],
      },
    ],
  });

  // =====================================================================================
  // 5) Sürtünme kuvvetinin işi: ölçüm tablosundan v² - d ilişkisi (12. sınıf, FİZ.12.2.4)
  //    aile k1011-enerji-surtunme-tablo
  // =====================================================================================
  const surtFig = (f, v, o) => {
    const s = f.svg(340, 220), yb = 70, x0 = 60, dx = 80;
    s.add(f.zemin(o.zemin, 14, 326, yb), f.nesne(o.nesne, x0 - 44, yb - 22, 34, 22), f.arrow(x0 - 8, yb - 30, x0 + 22, yb - 30, "acc"), f.text(x0 - 40, yb - 36, "v₀", { cls: "acc" }));
    for (let i = 0; i < 4; i++) s.add(f.dashed(x0 + i * dx, yb - 44, x0 + i * dx, yb), f.text(x0 + i * dx, yb + 22, i ? f.n(i * v.d1) + " m" : "0", { cls: "mut", halo: true }));
    const rows = [["d (m)", "v² (m²/s²)"]];
    for (let i = 0; i < 4; i++) rows.push([f.n(i * v.d1), f.n(Math.round(100 * (v.v0sq - 20 * v.mu * i * v.d1)) / 100)]);
    s.add(f.table(90, 100, [80, 100], 22, rows));
    if (o.not) s.add(f.text(326, 16, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-enerji-k1011-surtunme-tablosu", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "k1011-enerji-surtunme-tablo", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.12.2.4",
    where: "v0sq - 60 * mu * d1 > 1",
    parts: [
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("v², d ile doğrusal olarak azalır", "v² decreases linearly with d", "v² nimmt linear mit d ab"),
          L3("v², d ile ters orantılıdır", "v² is inversely proportional to d", "v² ist umgekehrt proportional zu d"),
          L3("v, d ile doğrusal olarak azalır", "v decreases linearly with d", "v nimmt linear mit d ab")),
        text: L3("Tablodaki ölçümler hangi ilişkiyi gösterir?", "Which relation do the measurements in the table show?", "Welche Beziehung zeigen die Messwerte der Tabelle?"),
        solution: L3("Her {d1} m'de v² aynı miktarda, {=20*mu*d1:2} m²/s² azalıyor: v² ile d arasında doğrusal azalan bir ilişki vardır.", "Every {d1} m, v² drops by the same amount, {=20*mu*d1:2} m²/s²: v² decreases linearly with d.", "Alle {d1} m sinkt v² um denselben Betrag, {=20*mu*d1:2} m²/s²: v² nimmt linear mit d ab.") },
      { kind: "number", points: 3, answer: "mu", decimals: 2,
        text: L3("Cisim ile yüzey arasındaki kinetik sürtünme katsayısı kaçtır? (g = 10 m/s²)", "What is the coefficient of kinetic friction between the object and the surface? (g = 10 m/s²)", "Wie groß ist die Gleitreibungszahl zwischen Körper und Oberfläche? (g = 10 m/s²)"),
        partial: [{ points: 1, text: L3("Sürtünmenin işini kinetik enerjideki azalmaya eşitler: μ·m·g·d = ½·m·(v₀² − v²).", "Sets the work of friction equal to the loss of kinetic energy: μ·m·g·d = ½·m·(v₀² − v²).", "Setzt die Reibungsarbeit gleich dem Verlust an Bewegungsenergie: μ·m·g·d = ½·m·(v₀² − v²).") }],
        solution: L3("μ·g·d = ½·(v₀² − v²) → μ = {=20*mu*d1:2} / (2 · 10 · {d1}) = {=mu:2}.", "μ·g·d = ½·(v₀² − v²) → μ = {=20*mu*d1:2} / (2 · 10 · {d1}) = {=mu:2}.", "μ·g·d = ½·(v₀² − v²) → μ = {=20*mu*d1:2} / (2 · 10 · {d1}) = {=mu:2}.") },
      { kind: "number", points: 2, unit: "m", answer: "v0sq / (20 * mu)", decimals: 1,
        text: L3("Cisim başlangıç noktasından kaç m uzakta durur?", "How far, in m, from the starting point does the object stop?", "In welcher Entfernung (in m) vom Startpunkt bleibt der Körper stehen?"),
        solution: L3("v² = 0 olduğunda: d = v₀² / (2·μ·g) = {v0sq} / (2 · {=mu:2} · 10) = {=v0sq/(20*mu):1} m.", "When v² = 0: d = v₀² / (2·μ·g) = {v0sq} / (2 · {=mu:2} · 10) = {=v0sq/(20*mu):1} m.", "Bei v² = 0: d = v₀² / (2·μ·g) = {v0sq} / (2 · {=mu:2} · 10) = {=v0sq/(20*mu):1} m.") },
      { kind: "number", points: 2, unit: "J", answer: "30 * mu * m * d1", decimals: 2,
        text: L3("Kütlesi {m} kg olan cisim ilk {=3*d1} m'yi alırken sürtünme kuvvetinin yaptığı işin büyüklüğü kaç J'dür?", "For the {m} kg object, what is the magnitude of the work done by friction over the first {=3*d1} m, in J?", "Wie groß ist beim {m}-kg-Körper der Betrag der Reibungsarbeit auf den ersten {=3*d1} m in J?"),
        solution: L3("|W| = ½·m·(v₀² − v²) = ½ · {m} · {=60*mu*d1:2} = {=30*mu*m*d1:2} J.", "|W| = ½·m·(v₀² − v²) = ½ · {m} · {=60*mu*d1:2} = {=30*mu*m*d1:2} J.", "|W| = ½·m·(v₀² − v²) = ½ · {m} · {=60*mu*d1:2} = {=30*mu*m*d1:2} J.") },
      { kind: "text",
        text: L3("Aynı yüzeyde kütlesi iki katı olan bir cisim aynı ilk süratle atılırsa tablonun v² sütunu ve durma uzaklığı nasıl değişir? Gerekçesiyle açıklayınız.", "If an object of twice the mass is launched on the same surface with the same initial speed, how do the v² column and the stopping distance change? Explain your reasoning.", "Wie ändern sich die v²-Spalte und der Anhalteweg, wenn ein Körper doppelter Masse auf derselben Oberfläche mit derselben Anfangsgeschwindigkeit losgeschickt wird? Begründe."),
        model: L3("Değişmez. Kütle iki katına çıkınca sürtünme kuvveti (μ·m·g) de, kinetik enerji (½·m·v²) de iki katına çıkar. μ·m·g·d = ½·m·(v₀² − v²) eşitliğinde m sadeleşir; v² = v₀² − 2·μ·g·d kütleye bağlı değildir. Bu yüzden v² değerleri aynı kalır ve cisim yine {=v0sq/(20*mu):1} m'de durur; yalnız sürtünmenin yaptığı iş iki katına çıkar.", "They do not change. Doubling the mass doubles both the friction force (μ·m·g) and the kinetic energy (½·m·v²). In μ·m·g·d = ½·m·(v₀² − v²) the mass cancels; v² = v₀² − 2·μ·g·d does not depend on mass. So the v² values stay the same and the object again stops after {=v0sq/(20*mu):1} m; only the work done by friction doubles.", "Sie ändern sich nicht. Bei doppelter Masse verdoppeln sich Reibungskraft (μ·m·g) und Bewegungsenergie (½·m·v²). In μ·m·g·d = ½·m·(v₀² − v²) kürzt sich m; v² = v₀² − 2·μ·g·d hängt nicht von der Masse ab. Die v²-Werte bleiben gleich, der Körper hält wieder nach {=v0sq/(20*mu):1} m; nur die Reibungsarbeit verdoppelt sich."),
        rubric: [
          { points: 1, text: L3("Tablonun ve durma uzaklığının değişmediğini yazar.", "States that the table and the stopping distance do not change.", "Gibt an, dass Tabelle und Anhalteweg gleich bleiben.") },
          { points: 1, text: L3("Sürtünme kuvvetinin ve kinetik enerjinin ikisinin de kütleyle orantılı olduğunu belirtir.", "States that both the friction force and the kinetic energy are proportional to mass.", "Nennt, dass Reibungskraft und Bewegungsenergie beide proportional zur Masse sind.") },
          { points: 1, text: L3("Enerji eşitliğinde kütlenin sadeleştiğini gösterir.", "Shows that the mass cancels in the energy equation.", "Zeigt, dass sich die Masse in der Energiegleichung kürzt.") },
        ] },
    ],
    scenarios: [
      { // k1 buz pistinde hokey diski
        vars: { rot: "0", ans: "1", m: { values: [0.16, 0.2] }, v0sq: { values: [16, 25, 36] }, mu: { values: [0.05, 0.1] }, d1: { values: [2, 4] } },
        figure: (v, f) => surtFig(f, v, { zemin: "buz", nesne: "puck", not: FC(f, "ışık kapıları", "light gates", "Lichtschranken") }),
        text: T("Buz pistinde sopayla vurulan bir hokey diskinin sürati, eşit aralıklarla yerleştirilmiş ışık kapılarıyla ölçülüyor. Sürtünmenin her yerde aynı olduğu kabul edilerek sonuçlar tabloda v² olarak verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The speed of a hockey puck struck with a stick on an ice rink is measured with light gates placed at equal intervals. Friction is assumed the same everywhere, and the results are given in the table as v². Answer the questions below.",
          "Die Geschwindigkeit eines mit dem Schläger gestoßenen Pucks auf einer Eisbahn wird mit Lichtschranken in gleichen Abständen gemessen. Die Reibung gilt überall als gleich; die Ergebnisse stehen als v² in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k2 laboratuvarda tahta blok
        vars: { rot: "1", ans: "3", m: { values: [0.5, 1] }, v0sq: { values: [4, 9] }, mu: { values: [0.2, 0.25] }, d1: { values: [0.2, 0.25] } },
        figure: (v, f) => surtFig(f, v, { zemin: "parke", nesne: "wood", not: FC(f, "hareket sensörü", "motion sensor", "Bewegungssensor") }),
        text: T("Laboratuvar masasında itilip bırakılan tahta bir bloğun sürati bir hareket sensörüyle izleniyor; blok bırakıldıktan sonraki konumlarında ölçülen hızların kareleri tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A wooden block pushed and released on a laboratory bench is tracked with a motion sensor; the squares of the speeds measured at positions after release are given in the table. Answer the questions below.",
          "Ein auf dem Labortisch angestoßener und losgelassener Holzklotz wird mit einem Bewegungssensor verfolgt; die Quadrate der an Positionen nach dem Loslassen gemessenen Geschwindigkeiten stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k3 depoda itilen koli
        vars: { rot: "2", ans: "2", m: { values: [5, 8, 10] }, v0sq: { values: [9, 16] }, mu: { values: [0.3, 0.4] }, d1: { values: [0.4, 0.5] } },
        figure: (v, f) => surtFig(f, v, { zemin: "beton", nesne: "parcel", not: FC(f, "zemindeki işaretler", "marks on the floor", "Markierungen am Boden") }),
        text: T("Bir depo görevlisi beton zeminde bir koliyi hızlıca itip bırakıyor. Zemine çizilmiş eşit aralıklı işaretlerden geçerken çekilen video incelenerek kolinin süratlerinin kareleri tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.",
          "A warehouse worker gives a parcel a quick push across the concrete floor and lets go. By analysing a video of the parcel passing equally spaced marks on the floor, the squares of its speeds are written in the table. Answer the questions below.",
          "Ein Lagerarbeiter stößt ein Paket auf dem Betonboden kräftig an und lässt los. Aus einem Video, wie das Paket gleich weit entfernte Bodenmarkierungen passiert, werden die Quadrate der Geschwindigkeiten in die Tabelle eingetragen. Beantworte die folgenden Fragen."),
      },
      { // k4 curling taşı
        vars: { rot: "0", ans: "1", m: { values: [18, 20] }, v0sq: { values: [4, 9] }, mu: { values: [0.01, 0.02] }, d1: { values: [5, 8] } },
        figure: (v, f) => surtFig(f, v, { zemin: "buz", nesne: "stone", not: FC(f, "pist kameraları", "rink cameras", "Bahnkameras") }),
        text: T("Bir curling maçında bırakılan taşın sürati, pist boyunca eşit aralıklı kameralarla ölçülüyor; süpürme yapılmadığı için sürtünme her yerde aynı kabul ediliyor. Sonuçlar tabloda v² olarak verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a curling match the speed of a released stone is measured with cameras placed at equal intervals along the rink; as there is no sweeping, friction is taken to be the same everywhere. The results are given in the table as v². Answer the questions below.",
          "Bei einem Curlingspiel wird die Geschwindigkeit eines losgelassenen Steins mit gleich weit verteilten Kameras entlang der Bahn gemessen; da nicht gewischt wird, gilt die Reibung überall als gleich. Die Ergebnisse stehen als v² in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k5 kar üzerinde kızak
        vars: { rot: "1", ans: "3", m: { values: [10, 15] }, v0sq: { values: [25, 36] }, mu: { values: [0.05, 0.1] }, d1: { values: [5, 8] } },
        figure: (v, f) => surtFig(f, v, { zemin: "kar", nesne: "sled", not: FC(f, "GPS ölçümü", "GPS readings", "GPS-Messung") }),
        text: T("Yokuştan inen bir kızak düz kar alanına girdiği anda GPS cihazıyla izlenmeye başlanıyor. Kızağın düz alanda aldığı yollara karşılık gelen süratlerin kareleri tabloda verilmiştir (düz alanda kar her yerde aynıdır). Aşağıdaki soruları cevaplayınız.",
          "A sled coming down a slope is tracked with a GPS device from the moment it enters a flat snowfield. The squares of its speeds at the distances it travels on the flat are given in the table (the snow is the same everywhere on the flat). Answer the questions below.",
          "Ein Schlitten, der einen Hang herunterkommt, wird ab dem Erreichen eines ebenen Schneefelds mit GPS verfolgt. Die Quadrate der Geschwindigkeiten zu den auf der Ebene zurückgelegten Strecken stehen in der Tabelle (der Schnee ist überall gleich). Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
