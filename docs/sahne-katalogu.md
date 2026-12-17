# Sahne kataloğu (figures.js)

Üretildi: `node tools/sahne-galeri.js --md <dosya>` (Soru Üreteci deposu). Görsel: `node tools/sahne-galeri.js --png` → `galeri/sahne-galeri.png`.
Kural: yeni şekil önce bu kütüphanedeki parçalarla çizilir; eksik nesne gerekiyorsa önce `figures.js`'e (açıklama satırı + dışa aktarım) ve
`tools/sahne-galeri.js` ORNEK listesine eklenir, katalog yeniden üretilir. Şablonda `f.<ad>(…)` ile çağrılır; dönüş SVG parça metnidir
(`s.add(...)` ile eklenir), aksi belirtilmedikçe. Temel çizim işlevleri: `svg`, `line`, `dashed`, `rect`, `circle`, `dot`, `poly`, `polyline`, `path`, `text`, `arrow`, `label`, `esc`, `inlineStyles`.

## Temel

### `dimH` (figures.js:143)

`dimH(x1, x2, y, s, below, halo)`

> Ölçü çizgileri: iki uçta kısa çizgi, ortada etiket

```js
f.dimH(20, 200, 30, "d = 4 m")
```

### `dimV` (figures.js:147)

`dimV(x, y1, y2, s, left, halo)`

```js
f.dimV(40, 10, 110, "h")
```

### `ground` (figures.js:153)

`ground(x1, x2, y)`

> Zemin: çizgi + altında taramalar

```js
f.ground(10, 210, 15)
```

### `grid` (figures.js:159)

`grid(x, y, cols, rows, cell)`

```js
f.grid(10, 10, 10, 4, 20)
```

### `vessel` (figures.js:167)

`vessel(x, y, w, h, liquidH, cls = "liq")`

> Ağzı açık kap: sol, alt ve sağ duvar. Sıvı yüksekliği h (piksel), sıvı sınıfı cls

```js
f.vessel(30, 10, 100, 100, 60)
```

### `wave` (figures.js:250)

`wave(x, ymid, lam, amp, len)`

> Sinüs dalgası: (x, ymid) başlangıç, dalga boyu lam piksel, genlik amp piksel, uzunluk len piksel

```js
f.wave(10, 40, 80, 20, 240)
```

### `curve` (figures.js:274)

`curve(p, cls = "ln")`

> Noktalardan geçen yumuşak eğri (Catmull-Rom)

```js
f.curve([[10, 90], [60, 30], [120, 60], [210, 15]])
```

### `table` (figures.js:257)

`table(x, y, widths, rowH, rows)`

> Veri tablosu: rows[0] başlık satırı; widths sütun genişlikleri

```js
f.table(5, 5, [80, 80, 80], 26, [["", "K", "L"], ["m (kg)", "2", "4"], ["v (m/s)", "3", "1"]])
```

### `graph` (figures.js:233)

`graph(o)`

> --- Grafik -------------------------------------------------------------
> o = { x, y, w, h, xmax, ymin, ymax, xticks, yticks, xLabel, yLabel, pts, fx, fy }
> fx/fy: işaret etiketlerini biçimlendiren fonksiyonlar

```js
f.graph({ x: 48, y: 20, w: 210, h: 140, xmax: 10, ymax: 30, xticks: [5, 10], yticks: [20], pts: [[0, 0], [5, 20], [10, 20]], fx: f.n, fy: f.n, xLabel: "t (s)", yLabel: "v (m/s)" })
```

### `olcekIzgara` (figures.js:609)
### `olcekIzgara` (figures.js:608)

`olcekIzgara(x1, x2, yb, px, o = {})`

> olcekIzgara(x1, x2, yAlt, px, o): yatay kesikli ölçek çizgileri + solda değerler (ör. kap yanında 10–40 cm).
>   o: {min = 10, max = 40, adim = 10, birim = "cm", birimY (birim yazısının y'si; yoksa en üst çizginin 14 px üstü),
>       sag (değerler solda değil sağda: x2 + 4, sola hizalı)}

```js
f.olcekIzgara(40, 200, 115, 2.2, { birimY: 12 })
```

## Devre

### `resistor` (figures.js:174)

`resistor(x1, y1, x2, y2, s)`

> --- Devre elemanları -----------------------------------------------------
> Direnç: (x1,y1)-(x2,y2) arası yatay ya da dikey; ortada zikzak

```js
f.resistor(20, 35, 180, 35, "R = 4 Ω")
```

### `battery` (figures.js:192)

`battery(x1, y, x2, y2, s)`

> Üreteç (pil): (x1,y)-(x2,y) yatay tel üzerinde uzun (+) ve kısa (−) plaka

```js
f.battery(20, 30, 180, 30, "ε = 12 V")
```

### `switchOpen` (figures.js:200)

`switchOpen(x1, y, x2, s)`

> Açık anahtar

```js
f.switchOpen(20, 30, 140, "S")
```

### `switchClosed` (figures.js:206)

`switchClosed(x1, y, x2, s)`

> Kapalı anahtar

```js
f.switchClosed(20, 25, 140, "S")
```

### `ampul` (figures.js:212)

`ampul(x, y, rad = 12, d)`

> ampul(x, y, yarıçap = 12, d): devre ampulü — "lamp" daire + iki ince çapraz; d çapraz yarı boyu (varsayılan round(0,7·yarıçap)).
> Etiket çağıran yerde (konumu kalıba göre değişir).

```js
f.ampul(40, 30)
```

### `olcuAleti` (figures.js:218)

`olcuAleti(x, y, s, o = {})`

> olcuAleti(x, y, etiket, o): devre ölçü aleti — daire + ortada harf. o: {r (yarıçap, 12), cls (harf sınıfı: "b"), size}
> ampermetre(x, y, o) / voltmetre(x, y, o): etiket "A" / "V" (o.et ile "A_1" gibi değiştirilebilir)

```js
f.olcuAleti(40, 30, "G", { cls: "b" })
```

### `ampermetre` (figures.js:221)

`ampermetre(x, y, o = {}) { return olcuAleti(x, y, o.et || "A", o); }`

```js
f.ampermetre(40, 30, { cls: "b" })
```

### `voltmetre` (figures.js:222)

`voltmetre(x, y, o = {}) { return olcuAleti(x, y, o.et || "V", o); }`

```js
f.voltmetre(40, 30, { cls: "b" })
```

### `kondansator` (figures.js:224)

`kondansator(x1, x2, y, s)`

> kondansator(x1, x2, y, etiket): yatay telde sığaç; levhalar ortada 10 px aralıklı, 28 px boy; etiket üstte

```js
f.kondansator(20, 140, 45, "C")
```

### `karisikDevre` (figures.js:1344)
### `karisikDevre` (figures.js:1358)
### `karisikDevre` (figures.js:1503)
### `karisikDevre` (figures.js:1500)
### `karisikDevre` (figures.js:1346)
### `karisikDevre` (figures.js:1343)

`karisikDevre(o)`

> karisikDevre(o): R1 seri, (R2 ∥ R3) devresi; üreteç altta. o: {R1, R2, R3, V (hazır etiket yazıları, ör. "R_1 = 10 Ω", "12 V"), anahtar ("open" | "closed" | boş: R3 kolunda anahtar yok), anahtarEt (S etiketi)}. SVG nesnesi döndürür.

```js
f.karisikDevre({ R1: "R_1 = 4 Ω", R2: "R_2 = 6 Ω", R3: "R_3 = 3 Ω", V: "12 V", anahtar: "open", anahtarEt: "S (açık)" })
```

### `diyot` (figures.js:949)
### `diyot` (figures.js:963)
### `diyot` (figures.js:961)
### `diyot` (figures.js:948)

`diyot(x, y, o = {})`

> --- Elektrik devresi (ek) -------------------------------------------------
> Var olanlar: pil = battery, direnç = resistor, anahtar = switchOpen/switchClosed, ampul, ampermetre, voltmetre, kondansator.
> diyot(x, y, o): yatay telde diyot; üçgen tabanı x'te, ucu x + yon·b'de (akım yönü). o: {yon = 1, b = 24, h = 12}

```js
f.line(20, 30, 60, 30) + f.diyot(60, 30) + f.line(84, 30, 140, 30)
```

### `reosta` (figures.js:954)
### `reosta` (figures.js:968)
### `reosta` (figures.js:966)
### `reosta` (figures.js:953)

`reosta(x1, x2, y, s)`

> reosta(x1, x2, y, etiket): yatay direnç + üstünden çapraz ok (ayarlı direnç)

```js
f.reosta(20, 180, 35, "R")
```

### `devreTel` (figures.js:959)
### `devreTel` (figures.js:973)
### `devreTel` (figures.js:971)
### `devreTel` (figures.js:958)

`devreTel(p, d = []) { return polyline(p) + d.map(([x, y]) => dot(x, y, 2.5)).join(""); }`

> devreTel(noktalar, düğümler): köşeli tel (polyline) + düğüm noktaları ([[x, y], …], dolu nokta r = 2.5)

```js
f.devreTel([[70, 120], [40, 120], [40, 30], [200, 30], [200, 120], [110, 120]], [[120, 30], [120, 120]]) + f.battery(70, 120, 110, 120) + f.ampul(160, 30) + f.line(120, 30, 120, 120)
```

## Mekanik

### `car` (figures.js:286)

`car(x, y, w = 46, s)`

> Basit araç: gövde + iki tekerlek

```js
f.car(30, 40, 60, "K")
```

### `box` (figures.js:292)

`box(x, y, w, h, s, cls = "obj")`

> Kutu (blok) ortasında etiket

```js
f.box(30, 15, 60, 40, "m")
```

### `nesne` (figures.js:298)

`nesne(k, x, y, w, h, s)`

> ---- Kurgu nesneleri (yandan görünüş): nesne(tür, x, y, w, h, etiket) — (x,y) sol üst köşe, alt kenar y+h.
> Oturan: block, cart, wagon, sled, tray (alt kenar yüzeye değer). Asılı: weight, bucket, basket, counter (ip (x+w/2, y)'ye bağlanır).

```js
["block", "cart", "sled", "crate", "weight", "bucket"].map((k, i) => f.nesne(k, 10 + i * 55, 20, 44, 34, k.slice(0, 2))).join("")
```

### `zemin` (figures.js:337)

`zemin(k, x1, x2, y)`

> Zemin türleri: plain (taralı), hali, kar, buz — nesnelerin alt kenarı y'dedir.

```js
f.zemin("plain", 10, 70, 20) + f.zemin("hali", 80, 140, 20) + f.zemin("kar", 150, 210, 20) + f.zemin("buz", 220, 290, 20)
```

### `kisi` (figures.js:348)

`kisi(cx, yb, h = 46, dir = 1)`

> Ayakta duran kişi (cx, ayak y, boy); dir: kolun uzandığı yön (+1 sağ, -1 sol). Elin konumu: [cx + dir*0.35h, yb - 0.68h].

```js
f.kisi(50, 60, 50, 1)
```

### `simge` (figures.js:358)

`simge(ad, cx, cy)`

```js
["ball", "crate", "boat", "train", "bike", "robot", "stone"].map((k, i) => f.simge(k, 25 + i * 46, 25)).join("")
```

### `simgeBuyuk` (figures.js:357)

`simgeBuyuk(ad, cx, cy, k = 1.5, rot = 0) { return `<g transform="${rot ? `rotate(${rot} ${cx} ${cy}) ` : ""}translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${simge(ad, cx, cy)}</g>`; }`

> ---- Nesne simgeleri: şekil içinde küçük/büyütülmüş nesne çizimi (şerit yok) ----
> simge(ad, cx, cy): cx,cy simge merkezi (yaklaşık 40×26 kutu); simgeBuyuk ölçekler.
> rot (°, saat yönü +; varsayılan 0 = davranış değişmez): simge merkezi (cx, cy) çevresinde döndürülür (eğik yüzeye oturtmak için)

```js
f.simgeBuyuk("cart", 60, 35)
```

### `insan` (figures.js:1138)
### `insan` (figures.js:1152)
### `insan` (figures.js:1150)
### `insan` (figures.js:1137)

`insan(x, y, s)`

> --- Kurgu sahneleri (mekanik): kişi, koşucu, tekne, su, dron, top, bayrak, ekran, bulut, kule (eski questions/_sekil-mekanik.js) ---
> Ayakta insan: ayak hizası (x, y), etiket başın üstünde

```js
f.insan(30, 65, "K")
```

### `kosucu` (figures.js:1141)
### `kosucu` (figures.js:1155)
### `kosucu` (figures.js:1153)
### `kosucu` (figures.js:1140)

`kosucu(x, y, s)`

> Koşan insan: ayak hizası (x, y)

```js
f.kosucu(30, 55)
```

### `tekne` (figures.js:1145)
### `tekne` (figures.js:1159)
### `tekne` (figures.js:1157)
### `tekne` (figures.js:1144)

`tekne(x, y, s, w = 50)`

> Tekne (yandan): su hizası y, merkez x

```js
f.su(5, 115, 45) + f.tekne(60, 45, "T")
```

### `su` (figures.js:1148)
### `su` (figures.js:1162)
### `su` (figures.js:1160)
### `su` (figures.js:1147)

`su(x1, x2, y)`

> Su yüzeyi: dalgalı çizgi

```js
f.su(5, 155, 15)
```

### `dron` (figures.js:1150)
### `dron` (figures.js:1164)
### `dron` (figures.js:1162)
### `dron` (figures.js:1149)

`dron(x, y, s)`

> Dron: gövde merkezi (x, y)

```js
f.dron(40, 35, "D")
```

### `top` (figures.js:1153)
### `top` (figures.js:1167)
### `helikopter` (figures.js:1165)
### `helikopter` (figures.js:1152)

`helikopter(x, y)`

> helikopter(x, y): yandan helikopter (gövde merkezi x, y; ≈ 52×22 px); balon(x, y): sıcak hava balonu (sepet merkezi x, y; ≈ 30×44 px) — K14 aile46

```js
f.helikopter(40, 22)
```

### `balon` (figures.js:1166)
### `balon` (figures.js:1153)

`balon(x, y)`

```js
f.balon(30, 48)
```

### `top` (figures.js:1168)
### `top` (figures.js:1165)
### `top` (figures.js:1155)
### `top` (figures.js:1152)

`top(x, y, r = 8, s)`

> Top / küre

```js
f.top(30, 40, 8, "m")
```

### `bayrak` (figures.js:1155)
### `bayrak` (figures.js:1169)
### `bayrak` (figures.js:1170)
### `bayrak` (figures.js:1167)
### `bayrak` (figures.js:1157)
### `bayrak` (figures.js:1154)

`bayrak(x, y, s)`

> Bayrak (direk dibi x, y)

```js
f.bayrak(20, 45, "A")
```

### `ekran` (figures.js:1157)
### `ekran` (figures.js:1171)
### `ekran` (figures.js:1172)
### `ekran` (figures.js:1169)
### `ekran` (figures.js:1159)
### `ekran` (figures.js:1156)

`ekran(x, y, w, h, big, small)`

> Dijital gösterge: kutu + büyük yazı + alt yazı

```js
f.ekran(10, 10, 100, 50, "72", "km/h")
```

### `bulut` (figures.js:1160)
### `bulut` (figures.js:1174)
### `bulut` (figures.js:1175)
### `bulut` (figures.js:1172)
### `bulut` (figures.js:1162)
### `bulut` (figures.js:1159)

`bulut(x, y)`

> Bulut

```js
f.bulut(15, 30)
```

### `kule` (figures.js:1162)
### `kule` (figures.js:1176)
### `kule` (figures.js:1177)
### `kule` (figures.js:1174)
### `kule` (figures.js:1164)
### `kule` (figures.js:1161)

`kule(x, yTop, yBot)`

> Kule / direk

```js
f.kule(30, 10, 110)
```

### `duvar` (figures.js:595)
### `duvar` (figures.js:594)

`duvar(x, y1, y2, yon = -1)`

> duvar(x, y1, y2, yon): düşey duvar çizgisi + tarama (yon −1: tarama solda, 1: sağda)

```js
f.duvar(40, 10, 90, -1)
```

### `tavan` (figures.js:601)
### `tavan` (figures.js:600)

`tavan(x1, x2, y)`

> tavan(x1, x2, y): yatay tavan çizgisi + yukarı doğru tarama

```js
f.tavan(10, 150, 25)
```

### `askiIpi` (figures.js:617)
### `askiIpi` (figures.js:616)

`askiIpi(x, y0, y1, w = 25) { return line(x, y0, x, y1) + line(x - w, y0, x + w, y0, "ln thick"); }`

> askiIpi(x, yAski, yUc, yarıGenişlik = 25): üstte kalın askı çubuğu + ondan sarkan düşey ip (ip ucu yUc'de)

```js
f.askiIpi(50, 15, 80) + f.nesne("weight", 38, 80, 24, 16, "")
```

### `makara` (figures.js:619)
### `makara` (figures.js:618)

`makara(x, y, rad, mil = 2.5) { return circle(x, y, rad) + dot(x, y, mil); }`

> makara(x, y, yarıçap, mil = 2.5): makara/kasnak/tambur — daire + mil noktası (ip teğetleri çağıran yerde)

```js
f.tavan(40, 120, 12) + f.line(80, 12, 80, 40) + f.makara(80, 52, 18) + f.line(62, 52, 62, 120) + f.line(98, 52, 98, 95) + f.box(50, 110, 24, 20, "m")
```

### `egikDuzlem` (figures.js:1049)
### `egikDuzlem` (figures.js:1063)
### `egikDuzlem` (figures.js:1061)
### `egikDuzlem` (figures.js:1048)

`egikDuzlem(o)`

```js
f.egikDuzlem({ x: 30, yb: 130, L: 220, aci: 30, zemin: true, aciEt: "30°", blok: { s: 0.55, et: "m" } })
```

### `egikNokta` (figures.js:1045)
### `egikNokta` (figures.js:1059)
### `egikNokta` (figures.js:1057)
### `egikNokta` (figures.js:1044)

`egikNokta(o, s)`

> --- Eğik düzlem -----------------------------------------------------------
> egikDuzlem(o): dik üçgen eğik düzlem + açı yayı (+ isteğe bağlı blok). Taban sol ucu (x, yb), taban uzunluğu L px, eğim aci (°).
>   o: {x, yb, L, aci, yon = 1 (1: tepe sağda), aciEt (varsayılan "α"; "" yazmaz), cls = "obj",
>       blok: {s (eğik yüzeyde dipten oran 0–1), w = 34, h = 22, et, cls}, zemin (true: taban boyunca f.ground)}
>   Not: yüzey noktası için egikNokta(o, s) → [x, y].

```js
(() => { const o = { x: 30, yb: 130, L: 220, aci: 25, yon: -1 }; const [x, y] = f.egikNokta(o, 0.8); return f.egikDuzlem(o) + f.dot(x, y, 4) + f.text(x + 10, y - 10, "K", { a: "start" }); })()
```

### `asiliNesne` (figures.js:1253)
### `asiliNesne` (figures.js:1250)

`asiliNesne(cx, y, kind, o = {})`

> asiliNesne(cx, y, kind, o): ipe/tele asılı günlük nesne; (cx, y) asılma noktası (nesne aşağı doğru çizilir).
>   kind: "lamba" (trafik lambası 24×50), "fener" (28×40), "avize" (36–56 genişlik, 22 yükseklik), "gomlek" (44×39),
>   "tablo" (o.w = 160, o.h = 74; asılma noktası üst kenar ortası), "salincak" (oturak 40×8 + oturan çocuk; asılma noktası oturak üst ortası).

```js
["lamba", "fener", "avize", "gomlek", "salincak"].map((k, i) => f.line(30 + i * 70, 10, 30 + i * 70, 40) + f.asiliNesne(30 + i * 70, 40, k)).join("") + f.asiliNesne(340, 20, "tablo", { w: 60, h: 40 })
```

### `ustGorunus` (figures.js:1267)
### `ustGorunus` (figures.js:1264)

`ustGorunus(x, y, kind, o = {})`

> ustGorunus(x, y, kind, o): yukarıdan görünüş; (x, y) ön uç (sağ kenar ortası), nesne sola uzanır. o.et: içine yazı.
>   kind: "gemi" (72×24, sivri pruva), "kizak" (64×24 + kızak demiri), "dron" ((x, y) gövde merkezi; 24×8 gövde, 44 pervane çizgisi; o.et altta).

```js
f.ustGorunus(90, 30, "gemi", { et: "gemi" }) + f.ustGorunus(190, 30, "kizak", { et: "kızak" }) + f.ustGorunus(250, 26, "dron", { et: "dron" })
```

## Tork

### `kaldirac` (figures.js:1407)
### `kaldirac` (figures.js:1421)
### `kaldirac` (figures.js:1567)
### `kaldirac` (figures.js:1563)
### `kaldirac` (figures.js:1410)
### `kaldirac` (figures.js:1406)

`kaldirac(o)`

> --- Yeni sahneler (K13): tork, momentum, dalga, enerji, atış, basınç, bağıl hareket. Hepsi SVG parça metni döndürür (s.add içine);
>   boyutları çağıran seçer. Etiketler halo'lu; konumlar px (SVG y aşağı). ---
> kaldirac(o): dayanak üzerinde (tahterevalli/kaldıraç/terazi) çubuk + yükler + kuvvet okları + isteğe bağlı kol uzunluğu ölçüleri.
>   o: {cx, y (dayanak noktasının üstündeki çubuk ekseni y), sol, sag (dayanaktan uç uzaklıkları px), aci (°, + → sağ uç yukarı), th = 8 (çubuk kalınlığı),
>       dayanak: "ucgen" (varsayılan; altında zemin çizgisi) | "yok", ad (dayanak etiketi, örn. "O"), zemin (false: zemin çizgisi yok),
>       yukler: [{a (dayanaktan çubuk boyunca px; − sol), tur: "kutu" | "top" | "kisi" | "asili", et, w = 28, h = 24}],
>       oklar: [{a, yon: 1 (aşağı) | −1 (yukarı), boy = 36, et}] (çubuğa uygulanan kuvvet),
>       kol: [{a, et}] (zemin altında dayanaktan o noktaya yatay uzaklık ölçüsü; satırlar otomatik alt alta),
>       kolSira (true: sağ kollar üstte, sol kollar yakından uzağa; satır arası kolAra = 30; sığmayan etiket: sağda ölçü ucunun yanına, solda kendi kesikli çizgisinin sağına), kolAra}

```js
f.kaldirac({ cx: 170, y: 90, sol: 130, sag: 110, ad: "O", yukler: [{ a: -110, tur: "kisi", et: "40 kg" }, { a: 90, tur: "kutu", et: "60 kg" }], kol: [{ a: -110, et: "d₁ = 2 m" }, { a: 90, et: "d₂ = ?" }] })
```

### `kaldirac` (figures.js:1407)
### `kaldirac` (figures.js:1421)
### `kaldirac` (figures.js:1567)
### `kaldirac` (figures.js:1563)
### `kaldirac` (figures.js:1410)
### `kaldirac` (figures.js:1406)

`kaldirac(o)`

> --- Yeni sahneler (K13): tork, momentum, dalga, enerji, atış, basınç, bağıl hareket. Hepsi SVG parça metni döndürür (s.add içine);
>   boyutları çağıran seçer. Etiketler halo'lu; konumlar px (SVG y aşağı). ---
> kaldirac(o): dayanak üzerinde (tahterevalli/kaldıraç/terazi) çubuk + yükler + kuvvet okları + isteğe bağlı kol uzunluğu ölçüleri.
>   o: {cx, y (dayanak noktasının üstündeki çubuk ekseni y), sol, sag (dayanaktan uç uzaklıkları px), aci (°, + → sağ uç yukarı), th = 8 (çubuk kalınlığı),
>       dayanak: "ucgen" (varsayılan; altında zemin çizgisi) | "yok", ad (dayanak etiketi, örn. "O"), zemin (false: zemin çizgisi yok),
>       yukler: [{a (dayanaktan çubuk boyunca px; − sol), tur: "kutu" | "top" | "kisi" | "asili", et, w = 28, h = 24}],
>       oklar: [{a, yon: 1 (aşağı) | −1 (yukarı), boy = 36, et}] (çubuğa uygulanan kuvvet),
>       kol: [{a, et}] (zemin altında dayanaktan o noktaya yatay uzaklık ölçüsü; satırlar otomatik alt alta),
>       kolSira (true: sağ kollar üstte, sol kollar yakından uzağa; satır arası kolAra = 30; sığmayan etiket: sağda ölçü ucunun yanına, solda kendi kesikli çizgisinin sağına), kolAra}

```js
f.kaldirac({ cx: 170, y: 90, sol: 140, sag: 120, aci: -8, ad: "O", yukler: [{ a: -120, tur: "asili", et: "m₁" }], oklar: [{ a: 110, yon: -1, boy: 40, et: "F" }], kol: [{ a: -120, et: "30 cm" }, { a: 110, et: "60 cm" }] })
```

### `elArabasi` (figures.js:1441)
### `elArabasi` (figures.js:1455)
### `elArabasi` (figures.js:1614)
### `elArabasi` (figures.js:1597)
### `elArabasi` (figures.js:1457)
### `elArabasi` (figures.js:1440)

`elArabasi(o)`

> elArabasi(o): el arabası (yandan, ön tekerlek sağda) — tork/kaldıraç: dayanak = tekerlek ekseni.
>   o: {x (ön tekerlek merkezi), yz (zemin y), yuk (yük etiketi; yük tepside kutu), F (el kuvveti etiketi; yukarı ok), ad (eksen etiketi, örn. "O"),
>       d1, d2 (ölçü etiketleri: eksenden yükün ağırlık merkezine ve ele yatay uzaklık; yukarıda iki ölçü satırı)}.  Tekerlekten ele ≈ 118 px, yük merkezi ≈ 34 px.

```js
f.elArabasi({ x: 250, yz: 150, yuk: "80 kg", F: "F = ?", ad: "O", d1: "0,4 m", d2: "1,2 m" })
```

### `cubukIp` (figures.js:1458)
### `cubukIp` (figures.js:1472)
### `cubukIp` (figures.js:1631)
### `cubukIp` (figures.js:1614)
### `cubukIp` (figures.js:1474)
### `cubukIp` (figures.js:1457)

`cubukIp(o)`

> cubukIp(o): duvara menteşeli yatay çubuk + serbest uçtan duvara/tavana giden eğik ip + asılı yükler. Etiketler ip ve çubuktan uzakta durur.
>   o: {xw (duvar x), y (çubuk ekseni y), L (çubuk px, sağa), ip: [xa, ya] (ipin duvardaki bağlandığı nokta, çubuğun üstünde), ipEt (gerilme etiketi, ipin üst yanında),
>       aciEt (ip–çubuk açısı etiketi, uçta yay + açıortayında), ad (menteşe etiketi), yukler: [{a (duvardan px), et}] (asılı yük; etiket sağda),
>       duvar (false: duvar çizilmez), th = 8}

```js
f.cubukIp({ xw: 40, y: 110, L: 220, ip: [40, 30], ad: "O", ipEt: "T", aciEt: "30°", yukler: [{ a: 150, et: "m = 10 kg" }] })
```

## Momentum

### `arabaDizisi` (figures.js:1479)
### `arabaDizisi` (figures.js:1493)
### `arabaDizisi` (figures.js:1652)
### `arabaDizisi` (figures.js:1635)
### `arabaDizisi` (figures.js:1495)
### `arabaDizisi` (figures.js:1478)

`arabaDizisi(o)`

> arabaDizisi(o): zeminde yan yana cisimler (araba/bilye/blok…) + her birinin hız oku ve kütle/hız etiketi (momentum, çarpışma).
>   o: {x1, x2, yz (zemin y), zemin (f.zemin türü, "plain"), araclar: [{x (merkez), tur: "cart" | "block" | "puck" | "sled" | "ball", w = 46, h = 24, r (ball yarıçapı, 9),
>       et (cisim içi yazı, örn. "2m"), v (hız etiketi; boşsa yazılmaz), yon: 1 | −1 | 0 (ok yönü; 0 ok yok), ok = 34 (ok boyu px), cls (dolgu)}]}

```js
f.arabaDizisi({ x1: 14, x2: 326, yz: 90, araclar: [{ x: 80, tur: "cart", w: 50, h: 26, et: "2m", v: "3v", yon: 1 }, { x: 230, tur: "ball", r: 11, et: "m", v: "v = 0", yon: 0 }] })
```

### `onceSonra` (figures.js:1495)
### `onceSonra` (figures.js:1509)
### `onceSonra` (figures.js:1668)
### `onceSonra` (figures.js:1651)
### `onceSonra` (figures.js:1511)
### `onceSonra` (figures.js:1494)

`onceSonra(o)`

> onceSonra(o): "önce" ve "sonra" iki panel alt alta (momentum); her panel arabaDizisi seçenekleriyle. SVG nesnesi döndürür.
>   o: {W = 340, ph = 96 (panel yüksekliği), yz = 78 (panel içi zemin y), x1 = 14, x2 = W − 14, once: [araclar], sonra: [araclar], zemin, etOnce = "Önce", etSonra = "Sonra", etY = 10 (etiket taban çizgisi; Ö noktaları kesilmesin diye 14 verilebilir)}

```js
f.onceSonra({ W: 340, once: [{ x: 80, tur: "cart", w: 50, h: 26, et: "2m", v: "3v", yon: 1 }, { x: 230, tur: "cart", w: 50, h: 26, et: "m", v: "v", yon: -1 }], sonra: [{ x: 150, tur: "cart", w: 50, h: 26, et: "2m", v: "?", yon: 1 }, { x: 200, tur: "cart", w: 50, h: 26, et: "m", v: "?", yon: 1 }] })
```

### `onceSonra` (figures.js:1495)
### `onceSonra` (figures.js:1509)
### `onceSonra` (figures.js:1668)
### `onceSonra` (figures.js:1651)
### `onceSonra` (figures.js:1511)
### `onceSonra` (figures.js:1494)

`onceSonra(o)`

> onceSonra(o): "önce" ve "sonra" iki panel alt alta (momentum); her panel arabaDizisi seçenekleriyle. SVG nesnesi döndürür.
>   o: {W = 340, ph = 96 (panel yüksekliği), yz = 78 (panel içi zemin y), x1 = 14, x2 = W − 14, once: [araclar], sonra: [araclar], zemin, etOnce = "Önce", etSonra = "Sonra", etY = 10 (etiket taban çizgisi; Ö noktaları kesilmesin diye 14 verilebilir)}

```js
f.onceSonra({ W: 340, once: [{ x: 70, tur: "ball", r: 12, et: "3m", v: "4 m/s", yon: 1 }, { x: 200, tur: "ball", r: 8, et: "m", v: "v = 0", yon: 0 }], sonra: [{ x: 120, tur: "ball", r: 12, et: "3m", v: "v₁", yon: 1 }, { x: 260, tur: "ball", r: 8, et: "m", v: "v₂", yon: 1 }], etOnce: "Çarpışmadan önce", etSonra: "Çarpışmadan sonra" })
```

## Dalga

### `ipAtmasi` (figures.js:1504)
### `ipAtmasi` (figures.js:1518)
### `ipAtmasi` (figures.js:1677)
### `ipAtmasi` (figures.js:1660)
### `ipAtmasi` (figures.js:1520)
### `ipAtmasi` (figures.js:1503)

`ipAtmasi(o)`

> ipAtmasi(o): gergin ip/yay üzerinde atmalar (Gauss biçimli, üst üste binerse toplanır) + sağ uç (sabit duvar / serbest halka) + yön okları.
>   o: {x1, x2, y (denge çizgisi), uc: "sabit" | "serbest" | "" (sağ uç), atmalar: [{x (merkez), A (px; + yukarı), s = 14 (genişlik), yon: 1 | −1 | 0 (yayılma oku), et}], denge (true: kesikli denge çizgisi)}

```js
f.ipAtmasi({ x1: 20, x2: 300, y: 70, uc: "sabit", denge: true, atmalar: [{ x: 100, A: 34, s: 16, yon: 1, et: "v" }] })
```

### `ipAtmasi` (figures.js:1504)
### `ipAtmasi` (figures.js:1518)
### `ipAtmasi` (figures.js:1677)
### `ipAtmasi` (figures.js:1660)
### `ipAtmasi` (figures.js:1520)
### `ipAtmasi` (figures.js:1503)

`ipAtmasi(o)`

> ipAtmasi(o): gergin ip/yay üzerinde atmalar (Gauss biçimli, üst üste binerse toplanır) + sağ uç (sabit duvar / serbest halka) + yön okları.
>   o: {x1, x2, y (denge çizgisi), uc: "sabit" | "serbest" | "" (sağ uç), atmalar: [{x (merkez), A (px; + yukarı), s = 14 (genişlik), yon: 1 | −1 | 0 (yayılma oku), et}], denge (true: kesikli denge çizgisi)}

```js
f.ipAtmasi({ x1: 20, x2: 300, y: 70, uc: "serbest", denge: true, atmalar: [{ x: 90, A: 30, s: 14, yon: 1 }, { x: 130, A: -30, s: 14, yon: -1 }] })
```

### `suDalgaLegeni` (figures.js:1536)
### `suDalgaLegeni` (figures.js:1550)
### `suDalgaLegeni` (figures.js:1709)
### `suDalgaLegeni` (figures.js:1692)
### `suDalgaLegeni` (figures.js:1552)
### `suDalgaLegeni` (figures.js:1535)

`suDalgaLegeni(o)`

> suDalgaLegeni(o): dalga leğeni üstten görünüş — soldaki derin, sağdaki sığ bölge; düzlem dalga cepheleri sınırda kırılır (λ ve doğrultu değişir).
>   o: {x, y, w, h (leğen), xb (derin/sığ sınırı, x), lam1, lam2 (dalga boyu px; lam2 < lam1 → sığ), aci1 (gelme açısı °, normale göre; 0 = dik), aci2 (kırılma açısı °; verilmezse sin oranından),
>       et1, et2 (bölge adları), lamEt1, lamEt2 (aci = 0'da komşu iki cephe arasına dalga boyu ölçüsü), adAci1, adAci2 (açı etiketleri), normal (true: sınırda kesikli normal), ok (true: yayılma okları),
>       okKalin (true: oklar kalın ve büyük başlı; sığ bölgede kontrast), etKutu (true: bölge adları leğenin altına yazılır, dalga çizgilerine binmez)}

```js
f.suDalgaLegeni({ x: 20, y: 34, w: 300, h: 110, xb: 170, lam1: 30, lam2: 16, et1: "derin", et2: "sığ", lamEt1: "λ₁", lamEt2: "λ₂", ok: true })
```

### `suDalgaLegeni` (figures.js:1536)
### `suDalgaLegeni` (figures.js:1550)
### `suDalgaLegeni` (figures.js:1709)
### `suDalgaLegeni` (figures.js:1692)
### `suDalgaLegeni` (figures.js:1552)
### `suDalgaLegeni` (figures.js:1535)

`suDalgaLegeni(o)`

> suDalgaLegeni(o): dalga leğeni üstten görünüş — soldaki derin, sağdaki sığ bölge; düzlem dalga cepheleri sınırda kırılır (λ ve doğrultu değişir).
>   o: {x, y, w, h (leğen), xb (derin/sığ sınırı, x), lam1, lam2 (dalga boyu px; lam2 < lam1 → sığ), aci1 (gelme açısı °, normale göre; 0 = dik), aci2 (kırılma açısı °; verilmezse sin oranından),
>       et1, et2 (bölge adları), lamEt1, lamEt2 (aci = 0'da komşu iki cephe arasına dalga boyu ölçüsü), adAci1, adAci2 (açı etiketleri), normal (true: sınırda kesikli normal), ok (true: yayılma okları),
>       okKalin (true: oklar kalın ve büyük başlı; sığ bölgede kontrast), etKutu (true: bölge adları leğenin altına yazılır, dalga çizgilerine binmez)}

```js
f.suDalgaLegeni({ x: 20, y: 20, w: 300, h: 130, xb: 170, lam1: 34, lam2: 20, aci1: 35, et1: "derin", et2: "sığ", normal: true, ok: true, adAci1: "θ₁", adAci2: "θ₂" })
```

### `girisimKaynak` (figures.js:1578)
### `girisimKaynak` (figures.js:1592)
### `girisimKaynak` (figures.js:1751)
### `girisimKaynak` (figures.js:1734)
### `girisimKaynak` (figures.js:1594)
### `girisimKaynak` (figures.js:1577)

`girisimKaynak(o)`

> girisimKaynak(o): iki noktasal kaynağın dairesel dalgaları (ince halkalar) + girişim çizgileri: yapıcı (düz mavi, yol farkı kλ) ve yıkıcı (kesikli, (k+½)λ). İsteğe bağlı P noktası ve S₁P, S₂P çizgileri.
>   o: {x, y, w, h (alan), s1: [x, y], s2: [x, y], lam (dalga boyu px), n (halka sayısı, 5), cizgi (true: yapıcı/yıkıcı çizgiler), P: [x, y, ad] (inceleme noktası), ad1, ad2 (kaynak etiketleri, "S_1"/"S_2")}

```js
f.girisimKaynak({ x: 10, y: 10, w: 320, h: 200, s1: [130, 30], s2: [210, 30], lam: 26, n: 5, cizgi: true, ad1: "S₁", ad2: "S₂", P: [190, 150, "P"] })
```

### `kirinimDuzenek` (figures.js:1773)
### `kirinimDuzenek` (figures.js:1787)
### `kirinimDuzenek` (figures.js:1946)
### `kirinimDuzenek` (figures.js:1929)
### `kirinimDuzenek` (figures.js:1789)
### `kirinimDuzenek` (figures.js:1772)

`kirinimDuzenek(o)`

> kirinimDuzenek(o): kırınım düzeneği üstten görünüş — solda kaynak, gelen düzlem dalga cepheleri, engel (tek yarık / kapı aralığı / kırınım ağı / çubuk dizisi),
>   engelden çıkan kırınım doğrultuları (merkez doğrusuna göre ±açı), açı yayı, isteğe bağlı perde.
>   o: {x1, x2 (sahne yatay sınırları), ytop (ışın kırpma üst sınırı), yc (merkez doğrusu), xk (kaynak ağzı), kaynak (kaynakSimge türü), kaynakEt (kaynağın altına),
>       lamPx (gelen cephe aralığı px; 0 → cephe yok, yalnız ışın), xb (engel), engel: "yarik" | "kapi" | "ag" | "cubuk", ny (engelin yarı boyu), aPx (açıklık, yarik/kapi), dPx (aralık, ag/cubuk),
>       engelEt (engelin üstüne ad; engelEtAlt: true → altına), aEt (açıklık ölçüsü etiketi, solda), isinlar: [{aci (°), et (uçta etiket), cift (true: alt simetriği de)}], aciEt (ilk ışının açı yayı etiketi),
>       merkez (true: kesikli merkez doğrusu), perde (perde x'i), perdeEt, kirinimArk (engelden sonra çizilecek dairesel cephe sayısı; lamPx aralıkla), arkYari (true: cepheler yalnız merkez doğrusunun altında)}

```js
f.kirinimDuzenek({ x2: 326, yc: 100, xk: 40, kaynak: "lazer", kaynakEt: "λ = 520 nm", xb: 150, engel: "ag", ny: 70, dPx: 6, engelEt: "N = 200 çizgi/mm", engelEtAlt: true, isinlar: [{ aci: 30, et: "n = 1", cift: true }], aciEt: "θ", merkez: true, perde: 318 })
```

### `yansimaAgi` (figures.js:1830)
### `yansimaAgi` (figures.js:1844)
### `yansimaAgi` (figures.js:2003)
### `yansimaAgi` (figures.js:1986)
### `yansimaAgi` (figures.js:1846)
### `yansimaAgi` (figures.js:1829)

`yansimaAgi(o)`

> yansimaAgi(o): yansıtıcı kırınım ağı (CD/DVD yüzeyi) yandan görünüş — üstte lazer dik iner, yüzeydeki izler (ölçekli aralık) ağ gibi davranır, yansıyan mertebe ışınları normalle ±açı yapar.
>   o: {x1, x2, y0 (yüzey), xc (gelme noktası), ytop, dPx (iz aralığı px), yuzeyEt (yüzeyin altına), lazerEt, isinlar: [{aci, et, cift}], aciEt, dEt (iz aralığı etiketi)}

```js
f.yansimaAgi({ x1: 30, x2: 310, y0: 160, xc: 170, ytop: 26, dPx: 8, yuzeyEt: "CD yüzeyi", lazerEt: "λ = 532 nm", dEt: "d = 1,6 µm", isinlar: [{ aci: 40, et: "n = 1", cift: true }], aciEt: "θ" })
```

### `ciftKaynakSahne` (figures.js:1857)
### `ciftKaynakSahne` (figures.js:1871)
### `ciftKaynakSahne` (figures.js:2030)
### `ciftKaynakSahne` (figures.js:2013)
### `ciftKaynakSahne` (figures.js:1873)
### `ciftKaynakSahne` (figures.js:1856)

`ciftKaynakSahne(o)`

> ciftKaynakSahne(o): iki noktasal kaynak üstten görünüş — yatay S₁S₂ (y = ys), isteğe bağlı ölçekli dairesel cepheler, kaynak türü simgesi, d ölçüsü, P noktası ve uzaklık etiketleri,
>   P'den geçen girişim çizgisi (hiperbol kolu) ve kesikli orta dikme.
>   o: {x, y, w, h (alan), xm (orta), ys (kaynak y'si), dPx (kaynak arası px), lamPx (cephe aralığı; 0 → cephe yok), n (halka sayısı), tur: "su" | "uc" | "hoparlor" | "anten",
>       ad1, ad2 (kaynakların dış yanında), dEt (d ölçüsü etiketi, kaynakların altına), altEt (alt yazı), uzak: {r1, r2, d} (P için gerçek uzaklıklar; d verilmezse çizim için seçilir), P (ad), et1, et2 (PS₁, PS₂ etiketleri),
>       cizgi (true: P'den geçen girişim çizgisi), orta (true: orta dikme), yuru (true: orta dikmeden P'ye yürüme oku), su (true: su zemini), fazEt: [et1, et2] (kaynakların yanına faz işareti)}

```js
f.ciftKaynakSahne({ x: 10, y: 8, w: 320, h: 152, ys: 112, dPx: 200, lamPx: 30, n: 6, tur: "su", su: true, ad1: "S_1", ad2: "S_2", dEt: "d = 7 cm", altEt: "λ = 2,5 cm" })
```

## Enerji ve atış

### `kaykayYolu` (figures.js:1644)
### `kaykayYolu` (figures.js:1658)
### `kaykayYolu` (figures.js:1817)
### `kaykayYolu` (figures.js:1800)
### `kaykayYolu` (figures.js:1660)
### `kaykayYolu` (figures.js:1643)

`kaykayYolu(o)`

> kaykayYolu(o): eğri/rampa yolu (kaykay pisti, çukur, tepe, çeyrek çember) + yol üzerinde cisimler + seviye çizgileri/yükseklik ölçüleri (enerji korunumu).
>   o: profilNokta seçenekleri + {nesne: [{x, tur: "top" | "kaykay" | "kisi", et, r = 7}] (yüzeye oturur), seviye: [{y (px), x1, x2, et}] (kesikli yatay çizgi, etiket sağ uçta),
>       olcu: [{x, y1, y2, et}] (düşey ölçü; y1 üst, y2 alt), dolgu (false: altı boş)}

```js
f.kaykayYolu({ x0: 20, x1: 320, yb: 150, h: 110, profil: "vadi", nesne: [{ x: 60, tur: "top", et: "A" }, { x: 170, tur: "top", et: "B" }], seviye: [{ y: 40, x1: 20, x2: 60 }, { y: 150, x1: 20, x2: 60 }], olcu: [{ x: 36, y1: 40, y2: 150, et: "h" }] })
```

### `kaykayYolu` (figures.js:1644)
### `kaykayYolu` (figures.js:1658)
### `kaykayYolu` (figures.js:1817)
### `kaykayYolu` (figures.js:1800)
### `kaykayYolu` (figures.js:1660)
### `kaykayYolu` (figures.js:1643)

`kaykayYolu(o)`

> kaykayYolu(o): eğri/rampa yolu (kaykay pisti, çukur, tepe, çeyrek çember) + yol üzerinde cisimler + seviye çizgileri/yükseklik ölçüleri (enerji korunumu).
>   o: profilNokta seçenekleri + {nesne: [{x, tur: "top" | "kaykay" | "kisi", et, r = 7}] (yüzeye oturur), seviye: [{y (px), x1, x2, et}] (kesikli yatay çizgi, etiket sağ uçta),
>       olcu: [{x, y1, y2, et}] (düşey ölçü; y1 üst, y2 alt), dolgu (false: altı boş)}

```js
f.kaykayYolu({ x0: 20, x1: 320, yb: 150, h: 100, profil: "rampa", rw: 150, nesne: [{ x: 50, tur: "kaykay", et: "m" }], olcu: [{ x: 30, y1: 50, y2: 150, et: "h = 5 m" }] })
```

### `profilY` (figures.js:1636)
### `profilY` (figures.js:1650)
### `profilY` (figures.js:1809)
### `profilY` (figures.js:1792)
### `profilY` (figures.js:1652)
### `profilY` (figures.js:1635)

`profilY(o, x)`

> profilY(o, x): profilNokta(o)'nun x'teki yüksekliği (y px) — cisim/seviye yerleştirmek için.

```js
(() => { const o = { x0: 20, x1: 320, yb: 160, h: 90, profil: "cember" }; return f.kaykayYolu(o) + f.dot(120, f.profilY(o, 120), 4) + f.text(132, f.profilY(o, 120) - 8, "B", { halo: true }); })()
```

### `yayAtici` (figures.js:1662)
### `yayAtici` (figures.js:1676)
### `yayAtici` (figures.js:1835)
### `yayAtici` (figures.js:1818)
### `yayAtici` (figures.js:1678)
### `yayAtici` (figures.js:1661)

`yayAtici(o)`

> yayAtici(o): duvara dayalı sıkıştırılmış yay + kütle + düz zemin (+ isteğe bağlı pürüzlü bölge ve sağda rampa). Enerji: yayın enerjisi → hız/yükseklik.
>   o: {xW (duvar), yz (zemin y), xb (kütlenin sol kenarı, yay sıkışıkken), bw = 40, bh = 28, tur (f.nesne türü, "block"), ad (kütle etiketi), x2 (zemin sağ ucu),
>       xDoga (yayın doğal boyundaki kütle sol kenarı: kesikli çizgi + sıkışma ölçüsü), xEt (sıkışma yazısı, örn. "x = 0,2 m"), purus: [xa, xb] (sürtünmeli bölge) , purusEt,
>       rampa: {x (rampa dibi), L (taban px), aci (°), et (yükseklik etiketi)}}

```js
f.yayAtici({ xW: 20, yz: 140, xb: 56, bw: 40, bh: 28, tur: "wood", ad: "m", x2: 320, xDoga: 76, xEt: "x = 10 cm", purus: [110, 190], purusEt: "sürtünmeli", rampa: { x: 210, L: 100, aci: 30, et: "h" } })
```

### `atisYorungesi` (figures.js:1684)
### `atisYorungesi` (figures.js:1698)
### `atisYorungesi` (figures.js:1857)
### `atisYorungesi` (figures.js:1840)
### `atisYorungesi` (figures.js:1700)
### `atisYorungesi` (figures.js:1683)

`atisYorungesi(o)`

> atisYorungesi(o): atış yörüngesi (parabol) + zemin; istenen noktalarda hız vektörü ve bileşenleri; menzil / yükseklik ölçüleri. Ölçekli: yörünge R (menzil) ve aci'dan çizilir.
>   o: {x0, yb (zemin y), R (menzil px), aci (° ; 0 = yatay atış), h0 (başlangıç yüksekliği px; kule/uçurum), vek: [{t (0..1 yatay konum), tur: "v" | "bilesen" (v + vx + vy), et (v etiketi), etx, ety}],
>       K = 40 (vx oku px; vy oku eğimle orantılı), nokta: [{t, et}], olcuR (menzil etiketi), olcuH (başlangıçtan tepe noktasına yükseklik etiketi), olcuH0 (kule yüksekliği etiketi), kule (false: kule/masa çizilmez; havada bırakılan cisim), adAci (açı etiketi), masa (true: kule yerine ayaklı masa çizer; varsayılan false)}

```js
f.atisYorungesi({ x0: 70, yb: 160, R: 200, aci: 45, vek: [{ t: 0, tur: "bilesen", et: "v₀", etx: "v₀ₓ", ety: "v₀ᵧ" }, { t: 0.5, tur: "v", et: "v" }], olcuR: "R", olcuH: "H", adAci: "θ" })
```

### `atisYorungesi` (figures.js:1684)
### `atisYorungesi` (figures.js:1698)
### `atisYorungesi` (figures.js:1857)
### `atisYorungesi` (figures.js:1840)
### `atisYorungesi` (figures.js:1700)
### `atisYorungesi` (figures.js:1683)

`atisYorungesi(o)`

> atisYorungesi(o): atış yörüngesi (parabol) + zemin; istenen noktalarda hız vektörü ve bileşenleri; menzil / yükseklik ölçüleri. Ölçekli: yörünge R (menzil) ve aci'dan çizilir.
>   o: {x0, yb (zemin y), R (menzil px), aci (° ; 0 = yatay atış), h0 (başlangıç yüksekliği px; kule/uçurum), vek: [{t (0..1 yatay konum), tur: "v" | "bilesen" (v + vx + vy), et (v etiketi), etx, ety}],
>       K = 40 (vx oku px; vy oku eğimle orantılı), nokta: [{t, et}], olcuR (menzil etiketi), olcuH (başlangıçtan tepe noktasına yükseklik etiketi), olcuH0 (kule yüksekliği etiketi), kule (false: kule/masa çizilmez; havada bırakılan cisim), adAci (açı etiketi), masa (true: kule yerine ayaklı masa çizer; varsayılan false)}

```js
f.atisYorungesi({ x0: 96, yb: 170, R: 200, aci: 0, h0: 100, vek: [{ t: 0.5, tur: "bilesen", et: "v", etx: "vₓ", ety: "vᵧ" }], olcuR: "x = ?", olcuH0: "h = 80 m" })
```

### `dusayAtis` (figures.js:1388)
### `dusayAtis` (figures.js:1402)
### `dusayAtis` (figures.js:1547)
### `dusayAtis` (figures.js:1544)
### `dusayAtis` (figures.js:1390)
### `dusayAtis` (figures.js:1387)

`dusayAtis(o)`

> dusayAtis(o): düşey atış sahnesi (zeminde kişi, tepede cisim + yukarı hız oku). o: {obj ("top" | f.simgeBuyuk adı), v0 (hız etiketi), q (yükseklik etiketi: kesikli üst çizgi + iki ölçü oku; boşsa yok), g (sağ üstte soluk etiket)}. SVG nesnesi döndürür (320×140).

```js
f.dusayAtis({ obj: "top", v0: "v₀ = 20 m/s", q: "h = ?", g: "g = 10 m/s²" })
```

## Hareket

### `bagil` (figures.js:1710)
### `bagil` (figures.js:1724)
### `bagil` (figures.js:1883)
### `bagil` (figures.js:1866)
### `bagil` (figures.js:1726)
### `bagil` (figures.js:1709)

`bagil(o)`

> bagil(o): iki şeritli yolda araçlar, yaya/gözlemci ve hız okları (bağıl hareket, iki araç). Şerit 0 üstte, şerit 1 altta.
>   o: {x1, x2, y0 (üst şerit tekerlek tabanı y), araclar: [{x (sol kenar), serit: 0 | 1, tur: "car" (varsayılan; f.car) | "bus", et (araç adı), v (hız etiketi), yon: 1 | −1, w = 46}],
>       gozlemci: {x, et} (yol kenarında duran kişi), olcu: [{xa, xb, serit (0|1: ölçü satırı o şeridin altında), et}]}

```js
f.bagil({ x1: 10, x2: 350, y0: 70, araclar: [{ x: 40, serit: 0, et: "K", v: "20 m/s", yon: 1 }, { x: 200, serit: 1, et: "L", v: "30 m/s", yon: -1 }], gozlemci: { x: 300, et: "gözlemci" }, olcu: [{ xa: 63, xb: 223, serit: 1, et: "d = 120 m" }] })
```

### `ikiArac` (figures.js:1334)
### `ikiArac` (figures.js:1348)
### `ikiArac` (figures.js:1493)
### `ikiArac` (figures.js:1490)
### `ikiArac` (figures.js:1336)
### `ikiArac` (figures.js:1333)

`ikiArac(o)`

> ikiArac(o): yolda iki araç (K solda, L sağda) + aralarındaki uzaklık. o: {ayniYon (true: ikisi de sağa; false: karşılıklı), vK, vL (hız yazıları), d (uzaklık yazısı)}. SVG nesnesi döndürür.

```js
f.ikiArac({ ayniYon: true, vK: "20 m/s", vL: "15 m/s", d: "100 m" })
```

### `sayiDogrusuSahne` (figures.js:1361)
### `sayiDogrusuSahne` (figures.js:1375)
### `sayiDogrusuSahne` (figures.js:1520)
### `sayiDogrusuSahne` (figures.js:1517)
### `sayiDogrusuSahne` (figures.js:1363)
### `sayiDogrusuSahne` (figures.js:1360)

`sayiDogrusuSahne(o)`

> sayiDogrusuSahne(o): zemin + zeminde hareketli (ilk noktada) + metre ölçekli sayı doğrusu; noktalar iki sıra etiketli (yakın noktalar farklı satıra).
>   o: {kind (f.nesne türü), zem (f.zemin türü), ow, oh (nesne boyu), pts: [{x (m, −30…30), n (ad)}, …]}. SVG nesnesi döndürür (300×190).

```js
f.sayiDogrusuSahne({ kind: "cart", zem: "beton", ow: 30, oh: 20, pts: [{ x: -10, n: "K" }, { x: 20, n: "L" }, { x: 5, n: "M" }] })
```

## Basınç

### `kapSekilleri` (figures.js:1726)
### `kapSekilleri` (figures.js:1740)
### `kapSekilleri` (figures.js:1899)
### `kapSekilleri` (figures.js:1882)
### `kapSekilleri` (figures.js:1742)
### `kapSekilleri` (figures.js:1725)

`kapSekilleri(o)`

> kapSekilleri(o): taban alanı aynı/farklı, şekli farklı kaplar yan yana, aynı sıvı seviyesi (hidrostatik basınç: P yalnız h ve ρ'ya bağlı).
>   o: {x (ilk kabın sol kenarı), yb (taban y), h (kap yüksekliği px), kaplar: [{sekil: "silindir" | "koni" (üst dar) | "ters" (üst geniş) | "boyun" (dar boyunlu), w (taban genişliği px, 60), et (altta ad)}],
>       bosluk = 26, sv = 0.8 (sıvı seviyesi, kap yüksekliğinin oranı), cls = "liq", seviye (true: ortak kesikli seviye çizgisi + seviyeEt), seviyeEt, derinlik: {et} (soldaki kabın seviyeden tabanına dimV)}

```js
f.kapSekilleri({ x: 30, yb: 150, h: 110, kaplar: [{ sekil: "silindir", et: "K" }, { sekil: "koni", et: "L" }, { sekil: "ters", et: "M" }, { sekil: "boyun", et: "N" }], seviye: true, seviyeEt: "h", derinlik: { et: "h" } })
```

### `silindirSahne` (figures.js:1382)
### `silindirSahne` (figures.js:1396)
### `silindirSahne` (figures.js:1541)
### `silindirSahne` (figures.js:1538)
### `silindirSahne` (figures.js:1384)
### `silindirSahne` (figures.js:1381)

`silindirSahne(W, max, cyls, w = 60)`

> silindirSahne(W, max, cyls, w = 60): yan yana dereceli silindirler (olcuSilindiri) + isteğe bağlı terazi; ortak ölçek 0..max cm³, yükseklik 238.
>   cyls: [{x, kat, cisim, okuma, M (terazi yazısı)}] (kat/cisim/okuma için olcuSilindiri'ne bak). SVG nesnesi döndürür.

```js
f.silindirSahne(320, 100, [{ x: 50, kat: [{ v: 40, cls: "liq", et: "su" }], okuma: [{ v: 40, et: "40 cm³" }] }, { x: 215, kat: [{ v: 40, cls: "liq" }], cisim: { v: 20, kind: "kure" }, M: "? g" }])
```

### `vantuz` (figures.js:1228)
### `vantuz` (figures.js:1242)
### `vantuz` (figures.js:1387)
### `vantuz` (figures.js:1384)
### `vantuz` (figures.js:1230)
### `vantuz` (figures.js:1227)

`vantuz(x, y, w, o = {})`

> --- Basınç sahneleri (K14 parti 13): vantuz, kapaklı kap, pistonlu silindir ---
> vantuz(x, y, w, o): düşey yüzeye (x'te; taramalı duvar solda) yapışmış vantuz — yarım küre kap (yükseklik w), sağda sap ve halka.
>   o: {kanca = 26 (sap uzunluğu), duvar (duvarın yarı boyu), ic (kabın içine yazı), kuvvet: {et, L = 40 (halkadan sağa çekme oku)}}

```js
f.vantuz(30, 60, 50, { kuvvet: { et: "F", L: 40 } })
```

### `kapakliKap` (figures.js:1245)
### `kapakliKap` (figures.js:1259)
### `kapakliKap` (figures.js:1404)
### `kapakliKap` (figures.js:1401)
### `kapakliKap` (figures.js:1247)
### `kapakliKap` (figures.js:1244)

`kapakliKap(x, y, w, h, o = {})`

> kapakliKap(x, y, w, h, o): kapakla kapalı kap/oda; kapağın dışında ve içinde basınç okları (ok boyu basınçla orantılı çizilir).
>   o: {kapak: "ust" | "sag", kavanoz (yuvarlak kavanoz), pencere (kapak yan yüzün ortasında kısa cam), dis: {et, L}, ic: {et, L}, n = 3 (ok sayısı), ad (kapak etiketi)}

```js
f.kapakliKap(40, 40, 110, 80, { kapak: "ust", dis: { et: "P_d", L: 26 }, ic: { et: "P_i", L: 12 }, ad: "kapak" })
```

### `pistonKap` (figures.js:1280)
### `pistonKap` (figures.js:1294)
### `pistonKap` (figures.js:1439)
### `pistonKap` (figures.js:1436)
### `pistonKap` (figures.js:1282)
### `pistonKap` (figures.js:1279)

`pistonKap(x, y, w, h, o = {})`

> pistonKap(x, y, w, h, o): silindir + hareketli piston + kapalı gaz. o.yon: "dik" (ağzı yukarı, gaz altta) | "ters" (ağzı aşağı, gaz üstte; piston gazın altında) | "yatay" (ağzı sağda, gaz solda).
>   o: {gaz = 0.55 (gaz uzunluğunun silindir uzunluğuna oranı), yuk: {et, h = 26} (dik: pistonun üstünde; ters: pistonun altında asılı kutu), su: px (dik: pistonun üstündeki su sütunu),
>       yay: {et} (yatay: pistonla sağdaki duvar arasında yay), et (gazın içine yazı), kuvvet: {et, L, sap} (yatay: pistonu iten ok yerine el kuvveti; sağdan sola ok; sap: true → pistondan dışarı uzanan sap ve ucunda ok)}

```js
f.pistonKap(70, 40, 80, 110, { yon: "dik", yuk: { et: "m" }, et: "gaz" })
```

### `ucAyak` (figures.js:2097)
### `ucAyak` (figures.js:1923)

`ucAyak(cx, yb, o = {})`

> ucAyak(cx, yb, o): yandan üç ayaklı sehpa (tripod); ayak uçları yb'de (sol, orta, sağ), tepe tablası (cx, yb − H).
>   o: {H = 90, yayil = 40 (dış ayak ucunun cx'e uzaklığı px), kamera (true: tablada fotoğraf makinesi)}. Ayak uçlarında 8 px pabuç (temas yüzeyi).

```js
f.ground(10, 190, 130) + f.ucAyak(100, 130, { H: 90, yayil: 42, kamera: true })
```

### `kase` (figures.js:2108)
### `kase` (figures.js:1934)

`kase(cx, yb, o = {})`

> kase(cx, yb, o): masadaki kâğıda dayanan kaşe (mühür): kauçuk yüz (genişlik w, kâğıda değen yüzey) + gövde + sap + topuz; kâğıt üst yüzü yb.
>   o: {w = 50, kagit = true (altta kâğıt şeridi)}

```js
f.kase(100, 90, { w: 50 })
```

### `tipaSahne` (figures.js:2119)
### `tipaSahne` (figures.js:1945)

`tipaSahne(o)`

> tipaSahne(o): sıvının tıpaya/vanaya uyguladığı kuvvet sahneleri (etiketler çağıranda). o.tur:
>   "kap"  : üstü açık kap, sol üst (x, y), w × h, sıvı yüksekliği lh px (cls = "liq"); o.kuvet: köşeleri yuvarlak küvet + iki ayak.
>   "tekne": su yüzeyi y, su bölgesi x..x+w, derinliği h; ortası cx'te gövde kesiti (genişlik gw = 120), gövde altı su yüzeyinin dalma px altında, güverte 22 px üstünde.
>   "kule" : su deposu (sol üst x, y; w × h; sıvı lh) iki ayak üstünde; tabandan inen boru zeminde (yb) sağa döner, xv'de vana (çember + kol).
>   o.tipalar (kap, tekne): [{yer: "taban" | "sag", u (taban: kabın solundan px; sag: tabandan yukarı px), b = 12 (tıpa boyu px)}]: duvara oturan takoz.

```js
f.tipaSahne({ tur: "kap", kuvet: true, x: 30, y: 30, w: 170, h: 80, lh: 60, tipalar: [{ yer: "taban", u: 140 }, { yer: "sag", u: 20 }] })
```

### `tipaSahne` (figures.js:2119)
### `tipaSahne` (figures.js:1945)

`tipaSahne(o)`

> tipaSahne(o): sıvının tıpaya/vanaya uyguladığı kuvvet sahneleri (etiketler çağıranda). o.tur:
>   "kap"  : üstü açık kap, sol üst (x, y), w × h, sıvı yüksekliği lh px (cls = "liq"); o.kuvet: köşeleri yuvarlak küvet + iki ayak.
>   "tekne": su yüzeyi y, su bölgesi x..x+w, derinliği h; ortası cx'te gövde kesiti (genişlik gw = 120), gövde altı su yüzeyinin dalma px altında, güverte 22 px üstünde.
>   "kule" : su deposu (sol üst x, y; w × h; sıvı lh) iki ayak üstünde; tabandan inen boru zeminde (yb) sağa döner, xv'de vana (çember + kol).
>   o.tipalar (kap, tekne): [{yer: "taban" | "sag", u (taban: kabın solundan px; sag: tabandan yukarı px), b = 12 (tıpa boyu px)}]: duvara oturan takoz.

```js
f.tipaSahne({ tur: "kule", x: 30, y: 20, w: 80, h: 60, lh: 45, yb: 150, xv: 230 })
```

### `cokluGrafik` (figures.js:2154)
### `cokluGrafik` (figures.js:1980)

`cokluGrafik(o)`

> cokluGrafik(o): graph(o) ile aynı eksenler + ek seriler. o.seriler: [{pts}] (veri koordinatında);
>   etiketler: o.etler: [{et, x, y (veri koordinatı), dx = 6, dy = 0, a = "start"}]; o.noktalar: [[x, y]] veri noktası işaretleri.

```js
f.cokluGrafik({ x: 50, y: 24, w: 200, h: 130, xmax: 4, ymax: 8, xticks: [1, 2], yticks: [4, 8], pts: [[0, 0], [4, 8]], seriler: [{ pts: [[0, 0], [4, 4]] }], etler: [{ et: "K", x: 4, y: 8 }, { et: "L", x: 4, y: 4 }], xLabel: "F (N)", yLabel: "P (kPa)" })
```

### `yapi` (figures.js:1280)
### `yapi` (figures.js:1277)

`yapi(x, yb, kind, o = {})`

> yapi(x, yb, kind, o): yükseklik sahneleri; yb zemin çizgisi y.
>   "bina": sol alt köşe x, o.w genişlik, o.h yükseklik, pencere ızgarası (o.kat kat sayısı = 8).
>   "kuyu": maden kuyusu, ağız ortası x, o.w = 40 genişlik, o.h derinlik (zeminin altına), o.kabin: kabin derinliği (px, ağızdan).
>   "teleferik": alt istasyon x, üst istasyon (o.x2, o.y2); halat + o.t (0–1) konumunda kabin.

```js
f.ground(10, 370, 120) + f.yapi(20, 120, "bina", { w: 50, h: 100 }) + f.yapi(120, 120, "kuyu", { h: 44, kabin: 18 }) + f.yapi(200, 120, "teleferik", { x2: 350, y2: 20, t: 0.5 })
```

### `barometre` (figures.js:1302)
### `barometre` (figures.js:1299)

`barometre(x, yb, hpx, o = {})`

> barometre(x, yb, hpx, o): cıvalı barometre; x tüp ekseni, yb kap tabanı, hpx kap yüzeyinden cıva sütunu (px).
>   o.L tüp boyu (px, = hpx + 30), o.et sütun yanına ölçü yazısı (dimV), o.cls sıvı sınıfı ("liq3").

```js
f.barometre(50, 160, 110, { et: "h₁" }) + f.barometre(140, 160, 96, { L: 140, et: "h₂" })
```

### `suYolu` (figures.js:1312)
### `suYolu` (figures.js:1309)

`suYolu(x, yb, kind, o = {})`

> suYolu(x, yb, kind, o): basınçlı sıvının yükselmesi sahneleri; yb zemin (ya da çıkış) çizgisi y, o.h düşey uzunluk (px).
>   "fiskiye": x ağız ekseni; ağız + yer altı borusu + o.h boyunda kesikli fışkırma (tepe noktasında küçük damlalar).
>   "boru": x boru ekseni; zemine dik açık boru (o.L = o.h + 30 boy) içinde o.h yüksekliğinde sıvı (o.cls = "liq").
>   "baraj": x baraj duvarının alt sol köşesi; sağında yüzeyi yb − o.h olan göl (o.w = 120), duvar dibinden sola türbine giden boru.

```js
f.suYolu(80, 120, "fiskiye", { h: 90 }) + f.suYolu(150, 120, "boru", { h: 70 }) + f.suYolu(260, 130, "baraj", { h: 90, w: 90 })
```

## BHH

### `yayCiz` (figures.js:587)
## BHH

### `yayCiz` (figures.js:586)

`yayCiz(x1, y1, x2, y2, n = 9, a = 7)`

> ---- Basit harmonik hareket sahne parçaları (hepsi halo'lu etiket; piksel ölçeği kurguya göre ölçekli verilir) ----
> yayCiz(x1, y1, x2, y2, n, a): (x1,y1)→(x2,y2) arası zikzak yay (uçlarda düz tel); n halka, a genlik px. Doğrultu serbest.

```js
f.yayCiz(10, 25, 210, 25)
```

### `yatayYay` (figures.js:623)
### `yatayYay` (figures.js:622)

`yatayYay(o)`

> yatayYay(o): duvara bağlı yay + yatay zeminde kütle.
> o: {xW duvar x, yZ zemin y, xc kütle merkezi x, bw, bh, tur (f.nesne türü), ad (kütle etiketi), zemin (f.zemin türü), xEnd zemin sağ ucu,
>     xO denge noktası x (kesikli çizgi + adO), A genlik px (±A hayalet kütleler + adA ölçü çizgisi), iki: A'yı iki yana da göster}

```js
f.yatayYay({ xW: 24, yZ: 84, xc: 200, bw: 46, bh: 28, tur: "cart", ad: "m", zemin: "plain", xEnd: 322, xO: 160, adO: "x = 0", A: 40, adA: "A" })
```

### `duseyYay` (figures.js:641)
### `duseyYay` (figures.js:640)

`duseyYay(o)`

> duseyYay(o): tavandan sarkan yay + asılı kütle.
> o: {cx, yT tavan y, yc kütle merkezi y (çizilen konum), bw, bh, tur (asılı: weight, bucket, basket, counter), ad, yO denge merkezi y (kesikli çizgi + adO),
>     A genlik px (±A hayalet + adA ölçü çizgisi sağda), xT tavan yarı genişliği}

```js
f.duseyYay({ cx: 160, yT: 10, yc: 72, bw: 34, bh: 30, tur: "weight", ad: "m", yO: 72, A: 18, adA: "A", adO: "O" })
```

### `salincak` (figures.js:672)
### `salincak` (figures.js:671)

`salincak(o)`

> salincak(o): çubuklu tavan çerçevesinden iki halatla sarkan oturaklı salıncak (yandan görünüş). o: {cx, yT (tavan y), L (halat px), w (oturak genişliği, 36),
>   aci (derece, düşeyle; verilirse salıncak o kadar döner, düşey kesikli çizgi kalır), ad (oturak etiketi), tavanW (tavan yarı genişliği)}

```js
f.salincak({ cx: 150, yT: 12, L: 90, w: 40, aci: 15, ad: "m" })
```

### `sarkac` (figures.js:656)
### `sarkac` (figures.js:655)

`sarkac(o)`

> sarkac(o): tavandaki noktadan sarkan ip + cisim. o: {px, py (askı noktası), L (ip px), aci (derece, düşeyle), r (cisim yarıçapı), ad (cisim etiketi),
>   adL (boy etiketi), adAci (açı etiketi), iki (öbür uç hayaleti), tavanW (tavan yarı genişliği)}

```js
f.sarkac({ px: 150, py: 15, L: 110, aci: 10, r: 9, ad: "m", adL: "L", adAci: "θ", iki: true })
```

### `salinimGrafik` (figures.js:683)
### `salinimGrafik` (figures.js:682)

`salinimGrafik(o)`

> salinimGrafik(o): konum/hız/ivme–zaman eğrisi. o: {x, y, w, h (çizim kutusu), tur: "x" (cos) | "v" (−sin) | "a" (−cos) | "sin", n (periyot sayısı),
>   yT: [[normalize değer (−1..1), etiket]], xT: [[periyot kesri, etiket, 'l'|'r' (etiketin eğriden uzak tarafı; boşsa ortada)]], yEt, xEt, nokta: [[periyot kesri, etiket, 'u'|'d']]}

```js
f.salinimGrafik({ x: 56, y: 26, w: 230, h: 150, tur: "x", n: 1.3, yT: [[1, "A"], [-1, "−A"]], xT: [[0.25, "T/4", "l"], [0.75, "3T/4", "r"]], yEt: "x", xEt: "t" })
```

## Kütle çekim

### `gezegen` (figures.js:535)
### `gezegen` (figures.js:534)

`gezegen(cx, cy, R, ad, o = {})`

> ---- Kütle çekim sahne parçaları (hepsi halo'lu etiket) ----
> gezegen(cx, cy, R, ad, {yildiz, ic}): yarıçapı R daire; ad (kütle etiketi) daire içinde (ic) ya da altında. yildiz: ışın çizgileri.

```js
f.gezegen(80, 60, 40, "M")
```

### `uydu` (figures.js:543)
### `uydu` (figures.js:542)

`uydu(x, y, ad, o = {})`

> uydu(x, y, ad, {ac, yon}): gövde + iki güneş paneli; ad gövdenin üstünde (yon: -1 üst, 1 alt)

```js
f.uydu(50, 42, "m")
```

### `yorunge` (figures.js:550)
### `yorunge` (figures.js:549)

`yorunge(cx, cy, a, b)`

> yorunge(cx, cy, a, b): merkezli dairesel/eliptik yörünge (kesikli); b verilmezse daire

```js
f.yorunge(120, 70, 100, 55) + f.gezegen(120, 70, 18, "", { yildiz: true })
```

### `yorungeOdak` (figures.js:555)
### `yorungeOdak` (figures.js:554)

`yorungeOdak(fx, fy, a, e)`

> yorungeOdak(fx, fy, a, e): odağı (fx, fy) olan, Güneş'e en yakın nokta sağda olan elips. Dönüş {svg, cx, cy, b, nokta(E)}

```js
(() => { const y = f.yorungeOdak(150, 75, 90, 0.5); return y.svg + f.gezegen(150, 75, 10, "", { yildiz: true }); })()
```

### `uzaklik` (figures.js:560)
### `uzaklik` (figures.js:559)

`uzaklik(x1, y1, x2, y2, ad, off = 0)`

> uzaklik(x1, y1, x2, y2, ad, off): iki cisim arası ölçü çizgisi (doğrudan paralel, off px kaydırılmış), ad ortada

```js
f.gezegen(40, 40, 20, "") + f.gezegen(200, 40, 12, "") + f.uzaklik(40, 40, 200, 40, "d", 30)
```

### `yuzeyYukseklik` (figures.js:569)
### `yuzeyYukseklik` (figures.js:568)

`yuzeyYukseklik(cx, cy, R, h, aci, ad)`

> yuzeyYukseklik(cx, cy, R, h, aci, ad): merkez (cx,cy), yarıçap R; aci (derece, 0 = sağ, saat yönünün tersi) doğrultusunda
> yüzeyden R+h'ye ölçü çizgisi (h piksel). Yüzey işaret noktası + yükseklik etiketi. Dönüş: {svg, ux, uy} (üst uç)

```js
f.gezegen(100, 100, 45, "") + f.yuzeyYukseklik(100, 100, 45, 40, 50, "h").svg
```

### `kuvvetCifti` (figures.js:578)
### `kuvvetCifti` (figures.js:577)

`kuvvetCifti(x1, y1, x2, y2, uz, ad1 = "F", ad2 = "−F")`

> kuvvetCifti(x1, y1, x2, y2, uz, ad1, ad2): iki cisim merkezinden birbirine doğru F ve −F okları (uz piksel)

```js
f.gezegen(40, 40, 18, "") + f.gezegen(220, 40, 12, "") + f.kuvvetCifti(40, 40, 220, 40, 50)
```

## Akışkan ve optik

### `uTube` (figures.js:392)

`uTube(o)`

> ---- U borusu (kurgu şekilleri): tabanda A sıvısı sol seviyesi yLA, sağ seviyesi yRA; solda üstte B (yLB'ye kadar), sağda üstte C (yRC'ye kadar).
> Sıvı sınıfları: "liq-stroke" (su), "liq2-stroke" (yağ/Y), "liq3-stroke" (cıva). Kol eksenleri x1=83, x2=183, boru genişliği 26.

```js
f.uTube({ yLA: 150, yRA: 120, A: "liq3-stroke", yLB: 90, B: "liq-stroke" })
```

### `hidrolikSekli` (figures.js:513)
### `hidrolikSekli` (figures.js:512)

`hidrolikSekli(o)`

> Hidrolik düzenek şekli (sol dar silindir + sağ geniş silindir): mod "kriko" | "pres" | "fren" | "yuk" | "koltuk"

```js
f.hidrolikSekli({ mod: "pres", a1: "10 cm²", a2: "50 cm²", f1: "F₁ = 20 N" })
```

### `mercekSekli` (figures.js:405)
### `mercekSekli` (figures.js:404)

`mercekSekli(o)`

> İnce mercek şekli: o = {f (işaretli), u, ho, nesne, goruntu, perde, dim: {u,v}, u2 (ikinci konum, yalnız cisim+görüntü), unit}
>   o.bos: yalnız cisim + mercek (+ odaklar); o.fYok (bos ile): odak noktaları çizilmez (odak uzaklığı sorulan kurgu)

```js
f.mercekSekli({ f: 10, u: 25, nesne: "mum", perde: true })
```

### `kureselAynaSekli` (figures.js:448)
### `kureselAynaSekli` (figures.js:447)

`kureselAynaSekli(o)`

> Küresel ayna şekli (asal eksen yatay, ışık soldan gelir). mod "ray": cisim+görüntü; "torch": ampul + yansıyan demet; "scope": uzak cisim, odak düzlemi.

```js
f.kureselAynaSekli({ f: 10, u: 25, uV: "25", fEt: "f = 10 cm", ho: 16 })
```

## Isı

### `ikiGrafik` (figures.js:1323)
### `ikiGrafik` (figures.js:1337)
### `ikiGrafik` (figures.js:1482)
### `ikiGrafik` (figures.js:1479)
### `ikiGrafik` (figures.js:1325)
### `ikiGrafik` (figures.js:1322)

`ikiGrafik(o, ptsK, ptsL)`

> ikiGrafik(o, ptsK, ptsL): iki eğri aynı eksende (graph çerçevesi o ile, f.graph seçenekleri); K vurgu renginde (plot), L koyu kalın (track); sağda K/L göstergesi.
>   ptsK/ptsL: [[x, y], …] veri koordinatı (o.xmax, o.ymax, o.ymin ölçeği). Dize döndürür (s.add içine).

```js
f.ikiGrafik({ x: 50, y: 20, w: 170, h: 130, xmax: 10, ymax: 60, xticks: [5, 10], yticks: [20, 40], fx: f.n, fy: f.n, xLabel: "t (dk)", yLabel: "T (°C)" }, [[0, 20], [10, 60]], [[0, 20], [10, 40]])
```

### `termometre` (figures.js:701)
### `termometre` (figures.js:700)

`termometre(x, y, h, lvl, s)`

> --- Isı sahnesi: termometre, yalıtılmış kap, ısı kaynakları, çubuk, bimetal, buz/buhar, eğri çerçevesi ---
> termometre(x, yTop, h, doluluk 0..1, etiket): x ortası, tüp yüksekliği h, altında hazne

```js
f.termometre(30, 10, 100, 0.6, "T")
```

### `buzKup` (figures.js:708)
### `buzKup` (figures.js:707)

`buzKup(x, y, a = 14)`

> buzKup(x, y, boyut): eğik bir buz küpü (üst yüz + ön yüz)

```js
f.buzKup(20, 20)
```

### `buhar` (figures.js:713)
### `buhar` (figures.js:712)

`buhar(x, y, n = 3, h = 24)`

> buhar(x, y, adet, boy): kıvrımlı yükselen buhar çizgileri

```js
f.buhar(30, 45)
```

### `alev` (figures.js:719)
### `alev` (figures.js:718)

`alev(x, y, n = 3)`

> alev(x, y, adet): ısı kaynağının üstünde küçük alevler (y: taban)

```js
f.alev(30, 35)
```

### `isitici` (figures.js:725)
### `isitici` (figures.js:724)

`isitici(x, y, w, kind = "ocak", s)`

> isitici(x, y, w, tür, etiket): y = üst yüzey. tür: "ocak" | "plaka" | "lamba" | "daldirma"

```js
["ocak", "plaka", "lamba", "daldirma"].map((k, i) => f.isitici(10 + i * 78, 30, 60, k)).join("")
```

### `kalorimetre` (figures.js:734)
### `kalorimetre` (figures.js:733)

`kalorimetre(x, y, w, h, o = {})`

> kalorimetre(x, y, w, h, o): yalıtılmış kap. o = { sivi: 0..1, buz: adet, termo: bool, kapak: bool, cls: "liq"|"liq2"|"liq3", etiket }

```js
f.kalorimetre(20, 20, 100, 100, { sivi: 0.6, buz: 2, termo: true, kapak: true, etiket: "K" })
```

### `cubuk` (figures.js:745)
### `cubuk` (figures.js:744)

`cubuk(x, y, L, kal, o = {})`

> cubuk(x, y, L, kal, o): duvardan çıkan yatay metal çubuk. o = { ek: genleşme (px), etiket, cls }

```js
f.cubuk(20, 25, 180, 6, { ek: 14, etiket: "L" })
```

### `bimetal` (figures.js:753)
### `bimetal` (figures.js:752)

`bimetal(x, y, L, kal, bk = 0)`

> bimetal(x, y, L, kal, bukulme): iki şerit (alt: obj, üst: liq2), sağ uç yukarı (bk>0) ya da aşağı bükülmüş

```js
f.bimetal(20, 35, 180, 6, 12)
```

### `isiKap` (figures.js:774)
### `isiKap` (figures.js:773)

`isiKap(x, y, w, h, kind, o = {})`

> isiKap(x, y, w, h, tür, o): kap/numune. tür: "beher" | "tencere" | "tup" | "fincan" | "blok" | "kalorimetre". o = { sivi, cls, buz, termo, kapak, etiket }

```js
["beher", "tencere", "tup", "fincan", "blok"].map((k, i) => f.isiKap(10 + i * 64, 20, 50, 60, k, { sivi: 0.6 })).join("")
```

### `isiEgri` (figures.js:760)
### `isiEgri` (figures.js:759)

`isiEgri(o)`

> isiEgri(o): eksen + (birden çok) eğri + başlık + bölge etiketleri
> o = { x, y, w, h, xmax, ymin, ymax, xticks, yticks, fx, fy, xLabel, yLabel, baslik, curves: [{pts, cls, label, at: [t, v], dx, dy, a}], bolge: [{t, v, s, a}] }

```js
f.isiEgri({ x: 50, y: 20, w: 220, h: 140, xmax: 10, ymin: -20, ymax: 110, xticks: [2, 6, 10], yticks: [-20, 100], fx: f.n, fy: f.n, xLabel: "Q (kJ)", yLabel: "T (°C)", curves: [{ pts: [[0, -20], [2, 0], [6, 0], [10, 100]] }] })
```

### `isiSahne` (figures.js:795)
### `isiSahne` (figures.js:794)

`isiSahne(o)`

> isiSahne(o): solda düzenek (kap + ısı kaynağı), sağda eğri. o = { kap, kapO: {…}, kaynak, kaynakEt, ...isiEgri seçenekleri }

```js
f.isiSahne({ kap: "beher", kapO: { sivi: 0.6, etiket: "200 g" }, kaynak: "ocak", xmax: 10, ymax: 100, xticks: [4, 10], yticks: [20, 80], fx: f.n, fy: f.n, xLabel: "t (dk)", yLabel: "T (°C)", curves: [{ pts: [[0, 20], [4, 80], [10, 80]] }] })
```

### `isiIkili` (figures.js:805)
### `isiIkili` (figures.js:804)

`isiIkili(o)`

> isiIkili(o): solda iki kap/numune (K ve L) + her birinin ısı kaynağı, sağda eğriler. o = { kap, kaynak, clsK, clsL, etK, etL, kapOK, kapOL, ...isiEgri }

```js
f.isiIkili({ kap: "beher", kaynak: "ocak", etK: "K", etL: "L", xmax: 10, ymax: 100, xticks: [10], yticks: [20, 80], fx: f.n, fy: f.n, xLabel: "t", yLabel: "T", curves: [{ pts: [[0, 20], [10, 80]], label: "K", at: [8, 70] }, { pts: [[0, 20], [10, 50]], cls: "ln", label: "L", at: [8, 45] }] })
```

## Madde

### `prizma` (figures.js:1177)
### `prizma` (figures.js:1191)
### `prizma` (figures.js:1192)
### `prizma` (figures.js:1189)
### `prizma` (figures.js:1179)
### `prizma` (figures.js:1176)

`prizma(x, yTaban, w, h, o = {})`

> --- Madde sahneleri (özkütle, kılcallık) ---
> prizma(x, yTaban, w, h, o): perspektifli dikdörtgen prizma; ön yüz sol-alt köşesi (x, yTaban), ön yüz w×h, derinlik o.dz (varsayılan 0,3·w).
>   o.et: ön yüze yazı, o.cls: dolgu sınıfı ("obj"), o.bos: iç boşluk kenarı (piksel; ön yüzde kesikli kare).

```js
f.prizma(20, 90, 50, 50, { et: "K" }) + f.prizma(100, 90, 60, 30, { et: "L", bos: 14, dz: 14 })
```

### `olcuSilindiri` (figures.js:1189)
### `olcuSilindiri` (figures.js:1203)
### `olcuSilindiri` (figures.js:1204)
### `olcuSilindiri` (figures.js:1201)
### `olcuSilindiri` (figures.js:1191)
### `olcuSilindiri` (figures.js:1188)

`olcuSilindiri(x, yTaban, w, h, o = {})`

> olcuSilindiri(x, yTaban, w, h, o): dereceli silindir; ölçek 0..o.max cm³ (h piksel yüksek), alttan üste katmanlar.
>   o.kat: [{v (cm³), cls ("liq" su, "liq2" yağ, "liq3" koyu sıvı), et (katman adı)}]; o.cisim: {v (cm³), kind ("kure"|"blok"|…), et} tabana oturan batık cisim
>   (hacmi ilk katmanın üstüne eklenir; cisim.parca: [{n, kind, et, v}] ile cisim yan yana parçalar/çok bilye olarak çizilir); o.adim: sayı etiketi aralığı (50); o.ince: ince çizgi aralığı (10); o.okuma: [{v, et, dy}] sağda seviye çizgisi + etiket (dy: etiketi dikey kaydır).

```js
f.olcuSilindiri(60, 200, 56, 170, { max: 100, kat: [{ v: 40, cls: "liq", et: "su" }, { v: 30, cls: "liq2", et: "yağ" }], cisim: { v: 10, kind: "kure" }, okuma: [{ v: 80, et: "80" }] })
```

### `terazi` (figures.js:1219)
### `terazi` (figures.js:1233)
### `terazi` (figures.js:1234)
### `terazi` (figures.js:1231)
### `terazi` (figures.js:1221)
### `terazi` (figures.js:1218)

`terazi(x, yTaban, w, et)`

> terazi(x, yTaban, w, et): silindirin/kabın altındaki hassas terazi; yTaban kabın taban çizgisi, et ekran yazısı (örn. "420 g").

```js
f.vessel(60, 10, 70, 40, 25) + f.terazi(60, 50, 70, "250 g")
```

## Kaldırma

### `kapSivi` (figures.js:818)
### `esitKolluTerazi` (figures.js:1240)
### `esitKolluTerazi` (figures.js:1237)

`esitKolluTerazi(cx, y, w, o = {})`

> esitKolluTerazi(cx, y, w, o): eşit kollu terazi, kefeler kirişin uçlarında üstte; y kiriş (dayanak) yüksekliği, w kiriş uzunluğu.
> Kefe üst yüzleri y − 14 (o.egim px: sol kefe aşağı, sağ yukarı); kefe genişliği o.kw = 80; ayak tabanı y + 70. Cisimler kefe yüzüne çağıranda konur.

```js
f.esitKolluTerazi(150, 80, 200, { egim: 8 }) + f.rect(25, 24, 50, 50, "obj", 2) + f.rect(240, 44, 20, 14, "obj", 1)
```

### `kapSivi` (figures.js:817)

`kapSivi(x, y, w, h, lh, o = {})`

> ---- Kaldırma sahnesi: kap, sıvı, cisim, dinamometre, taşırma kabı, balon, gemi ----
> kapSivi(x,y,w,h,lh,o): üstü açık kap + sıvı (lh = sıvı yüksekliği px). o.kind: "beher" (ölçek çizgili) | "akvaryum" | "havuz" | "kova" | "tup";
> o.cls sıvı sınıfı ("liq" su, "liq2" yağ, "liq3" cıva/koyu); o.cls2 + o.lh2: üstte ikinci sıvı katmanı.

```js
f.kapSivi(10, 20, 100, 120, 80, { kind: "beher" }) + f.kapSivi(120, 20, 100, 120, 60, { kind: "akvaryum", cls: "liq2", cls2: "liq", lh2: 30 }) + f.kapSivi(230, 20, 100, 120, 90, { kind: "kova" })
```

### `cisimSekli` (figures.js:844)
### `cisimSekli` (figures.js:843)

`cisimSekli(cx, cy, w, h, kind, o = {})`

> cisimSekli(cx,cy,w,h,kind,o): merkezli katı cisim. kind: blok | kure | tahta | buz | tas | silindir | kutuk | top | mantar. o.et: içine yazı, o.cls: dolgu sınıfı.

```js
["blok", "kure", "tahta", "buz", "tas", "silindir", "mantar"].map((k, i) => f.cisimSekli(25 + i * 48, 30, 36, 36, k)).join("")
```

### `dinamometre` (figures.js:859)
### `dinamometre` (figures.js:858)

`dinamometre(x, y, oku, o = {})`

> dinamometre(x,y,oku,o): üst kancası (x,y)'den başlar; gövde y+12…y+60; alt kanca ucu y+60+(o.uz ?? 14). oku: gösterge yazısı. o.sol: yazı solda.

```js
f.dinamometre(50, 10, "12 N")
```

### `kuvvetOku` (figures.js:867)
### `kuvvetOku` (figures.js:866)

`kuvvetOku(x, y1, y2, et, o = {})`

> kuvvetOku(x,y1,y2,et,o): (x,y1)'den (x,y2)'ye vurgulu ok; etiket yanda (o.sol: solda).

```js
f.kuvvetOku(50, 80, 15, "F_k")
```

### `tasmaKabi` (figures.js:872)
### `tasmaKabi` (figures.js:871)

`tasmaKabi(x, y, w, h, o = {})`

> tasmaKabi(x,y,w,h,o): taşırma kabı; sıvı ağız hizasında (ağız y+h*0.22), sağ üstte oluk. Altına ölçü silindirini kapSivi ile çiz. o.damla: oluktan damla.

```js
f.tasmaKabi(30, 40, 90, 90, { damla: true }) + f.kapSivi(140, 90, 40, 50, 10, { kind: "tup" })
```

### `balonSekli` (figures.js:881)
### `balonSekli` (figures.js:880)

`balonSekli(cx, cy, rx, ry, o = {})`

> balonSekli(cx,cy,rx,ry,o): balon (elips) + düğüm + ip (o.ip: ip boyu px). o.sepet: ip ucunda yük kutusu, o.et: balonun içine yazı.

```js
f.balonSekli(60, 50, 32, 40, { ip: 40, sepet: true, et: "He" })
```

### `gemiSekli` (figures.js:890)
### `gemiSekli` (figures.js:889)

`gemiSekli(x, y, w, h, o = {})`

> gemiSekli(x,y,w,h,o): gövde (üst kenar y, su çizgisi çağıranda); o.kabin: üst yapı; o.yuk: üstte yük kutusu sayısı. Gövde alt kenarı y+h.

```js
f.gemiSekli(20, 30, 160, 30, { kabin: true, yuk: 3 }) + f.su(5, 195, 50)
```

### `balik` (figures.js:898)

### `yuk` (figures.js:902)
### `yuk` (figures.js:901)
`balik(cx, cy, w, o = {})`
### `yuk` (figures.js:901)

> balik(cx,cy,w,o): yandan balık (merkez cx,cy; gövde boyu w, yüksekliği w*0.45) + kuyruk + göz; o.yon = 1 baş sağda (−1 solda), o.et: altta yazı.

```js
f.balik(60, 35, 70) + f.balik(150, 40, 50, { yon: -1, et: "balık" })
```

### `yukluKure` (figures.js:907)
### `yukluKure` (figures.js:906)
### `yumurta` (figures.js:905)
### `yukluKure` (figures.js:906)

`yumurta(cx, cy, w, o = {})`

> yumurta(cx,cy,w,o): dik duran yumurta (genişlik w, yükseklik 1,3w; alt yarı daha geniş). o.cls: dolgu sınıfı.

```js
f.yukluKure(60, 60, 34, "+", { et: "K", ayak: 30 }) + f.yukluKure(160, 60, 34, "", { et: "L (nötr)", ayak: 30 }) + f.yukluKure(260, 60, 34, 0, { kutup: 1, et: "M (etki)", ayak: 30 })
```

### `yukluCubuk` (figures.js:919)
### `yukluCubuk` (figures.js:918)

`yukluCubuk(x, y, L, q, o = {})`

> yukluCubuk(x, y, L, işaret, o): yatay çubuk (sol uç x, eksen y); işaretler çubuk boyunca. o: {h = 12, n (≈ L/22), sap (soldaki tutma yeri px, işaretsiz), et (altta)}

```js
f.yukluCubuk(20, 25, 200, "−", { sap: 50, et: "ebonit (−)" }) + f.yukluCubuk(20, 65, 200, "+", { sap: 50 })
```

### `elektroskop` (figures.js:928)
### `elektroskop` (figures.js:927)

`elektroskop(x, y, o = {})`

> elektroskop(x, y, o): topuz merkezi (x, y); gövde altta (yaklaşık 130 px boy, 84 px en).
>   o: {yuk ("+"/"−"/"" topuz ve yapraklardaki işaret), topuz + yaprak (etki ile kutuplanma: ayrı işaretler), aci (yaprak açılma yarı açısı °, varsayılan 0 = kapalı), et (üstte ad)}

```js
f.elektroskop(70, 30, { et: "nötr" }) + f.elektroskop(220, 30, { yuk: "+", aci: 30, et: "yüklü" }) + f.elektroskop(110, 30, { topuz: "−", yaprak: "+", aci: 20, et: "etki" })
f.yumurta(35, 40, 36) + f.yumurta(85, 40, 26)
```

### `iciBosKure` (figures.js:946)

`iciBosKure(cx, cy, R, q, o = {})`

> iciBosKure(cx, cy, R, işaret, o): ağzı üstte açık, içi boş iletken küre (kesit; iki yay = duvar); yük yalnız dış yüzeyde.
>   işaret: "+", "−", sayı ya da "" (nötr). o: {agiz = 28 (açıklığın yarı açısı °), duvar = 5 (px), n = 8 (işaret sayısı), et (sağ üstte ad), ayak (yalıtkan ayak boyu px)}

```js
f.iciBosKure(90, 70, 50, "+", { et: "L", ayak: 20 }) + f.line(90, 6, 90, 64, "ln") + f.yukluKure(90, 72, 12, "+", { n: 4 }) + f.iciBosKure(220, 70, 40, "", { agiz: 35, ayak: 30 })
f.yumurta(35, 40, 36) + f.yumurta(85, 40, 26)
```

## Manyetizma

### `miknatis` (figures.js:963)
### `miknatis` (figures.js:977)
### `yayliCubuk` (figures.js:1335)
### `yayliCubuk` (figures.js:1332)

`yayliCubuk(o)`

> yayliCubuk(o): tavana yaylarla asılı yatay iletken çubuk (ya da alt kenarı çubuk olan dikdörtgen çerçeve), sayfaya dik düzgün alan bölgesi içinde.
>   o: {cx, yT tavan y, yc çubuk y, w çubuk boyu px, tek (tek yay ortada; yoksa iki yay çubuk uçlarından o.ic px içeride),
>       cerceve (çerçeve yüksekliği px; yay çerçevenin üst kenarına bağlanır), alan [x1, x2, y1, y2] alan bölgesi, isaret "×" | "•",
>       akim 1 (sağa) | −1 (sola) | 0 (ok çubuğun 14 px üstünde; alan simgeleri çubuk/ok şeridinde çizilmez), adI akım etiketi (okun başlangıç ucunda), adB alan etiketi (bölgenin sağ altında), adL bölge genişliği ölçüsü (altta), adK yay etiketi (sol yayın solunda)}

```js
f.yayliCubuk({ cx: 110, yT: 20, yc: 110, w: 150, akim: 1, adI: "I", adB: "B", adL: "L", adK: "k" }) + f.yayliCubuk({ cx: 300, yT: 20, yc: 120, w: 90, tek: true, cerceve: 60, alan: [240, 360, 100, 160], akim: -1, adB: "B" })
```

### `miknatis` (figures.js:975)
### `miknatis` (figures.js:962)

`miknatis(x, y, w, h, o = {})`

> --- Manyetizma -------------------------------------------------------------
> miknatis(x, y, w, h, o): çubuk mıknatıs (sol üst köşe x, y); N yarısı vurgu dolgulu. o: {yon = 1 (N sağda; −1 N solda), N = "N", S = "S", et (üstte ad)}

```js
f.miknatis(10, 25, 130, 30, { et: "K" }) + f.miknatis(170, 25, 130, 30, { yon: -1, et: "L" })
```

### `dikTel` (figures.js:971)
### `dikTel` (figures.js:985)
### `dikTel` (figures.js:983)
### `dikTel` (figures.js:970)

`dikTel(x, y, out, o = {})`

> dikTel(x, y, dışarı, o): sayfaya dik akım teli — daire + nokta (⊙, dışarı) ya da çarpı (⊗, içeri). o: {r = 11, nokta = 3, carpi = 6 (çarpı yarı boyu), cls}

```js
f.dikTel(35, 25, true) + f.dikTel(85, 25, false)
```

### `akimTeli` (figures.js:976)
### `akimTeli` (figures.js:990)
### `akimTeli` (figures.js:988)
### `akimTeli` (figures.js:975)

`akimTeli(x1, y1, x2, y2, o = {})`

> akimTeli(x1, y1, x2, y2, o): sayfa düzleminde düz tel + ortada akım oku. o: {et = "I", yon = 1 (1: 1→2), off = 14 (etiketin tele uzaklığı; negatif = öbür yan)}

```js
f.akimTeli(20, 40, 220, 40, { et: "I = 2 A" })
```

### `bobin` (figures.js:985)
### `bobin` (figures.js:999)
### `bobin` (figures.js:997)
### `bobin` (figures.js:984)

`bobin(x, y, w, h, n, o = {})`

> bobin(x, y, w, h, n, o): yatay eksenli bobin (sol üst x, y; w × h); n sarım: arka yarılar kesikli, ön yarılar düz.
>   o: {akim (1: ön tellerde aşağıdan yukarı ok, −1 tersi, 0 yok), cekirdek (demir çekirdek), uclar (alt uç telleri, px; 0 yok, varsayılan 18)}

```js
f.bobin(40, 20, 160, 50, 7, { akim: 1, cekirdek: true })
```

### `pusula` (figures.js:1002)
### `pusula` (figures.js:1016)
### `pusula` (figures.js:1014)
### `pusula` (figures.js:1001)

`pusula(x, y, rad = 9, o = {})`

> pusula(x, y, r = 9, o): küçük pusula — daire + mil; o.aci (°; 0 = sağ, 90 = yukarı) verilirse iğne: N ucu vurgu renginde.
>   o: {aci, mil = 1.5}

```js
f.pusula(30, 30) + f.pusula(90, 30, 18, { aci: 90 }) + f.pusula(160, 30, 18, { aci: 30 })
```

### `alanDik` (figures.js:1011)
### `alanDik` (figures.js:1025)
### `alanDik` (figures.js:1023)
### `alanDik` (figures.js:1010)

`alanDik(x1, x2, y1, y2, adim, s = "×")`

> alanDik(x1, x2, y1, y2, adım, işaret = "×"): sayfaya dik düzgün alan simgeleri (× içeri, • dışarı); x1 ≤ x < x2, y1 ≤ y < y2

```js
f.rect(10, 10, 200, 90, "ghost") + f.alanDik(30, 210, 25, 100, 30) + f.text(110, 112, "B (içeri)", { cls: "mut" })
```

## Elektrik

### `sigortaliHat` (figures.js:1355)
### `sigortaliHat` (figures.js:1352)

`sigortaliHat(o)`

> sigortaliHat(o): sigortalı bir hatta paralel kollar (ev/araç tesisatı şeması). Solda kaynak uçları, üst hatta sigorta (ve istenirse ampermetre),
>   önce o.on cihazları, sonra o.adet özdeş kol ve o.devam ise "· · ·" (kol sayısı soruluyorsa cevabı göstermez).
>   o: {x sol uç, y1 üst hat, y2 alt hat, kaynak (sol etiket, ör. "220 V"), sigorta (sigortanın üst etiketi), ampermetre (ana hatta ölçer etiketi),
>       on [{et}] hatta zaten takılı cihaz kutuları (etiket alt hattın altında), tur "R" | "lamba" | "stant" (direnç ∥ lamba), et (ilk özdeş kolun etiketi),
>       adet = 3, devam = true, dx kol aralığı}

```js
f.sigortaliHat({ x: 60, y1: 30, y2: 120, kaynak: "220 V", sigorta: "16 A", et: "R" }) + f.sigortaliHat({ x: 60, y1: 170, y2: 270, kaynak: "12 V", sigorta: "10 A", ampermetre: "A", on: [{ et: "I₀" }], tur: "stant", et: "stant", adet: 2 })
```

## Elektrostatik

### `yuk` (figures.js:914)

`yuk(x, y, q, o = {})`

> yuk(x, y, işaret, o): noktasal yük — daire + ortada işaret ("+"/"−"; sayı verilirse > 0 → "+", aksi "−").
>   o: {r = 12, cls (daire sınıfı, "obj"), yaziCls (ör. "b"), size, et (altta etiket), etDy = 24}

```js
f.yuk(40, 30, 1, { yaziCls: "b", et: "+q" }) + f.yuk(110, 30, -1, { et: "−2q" }) + f.yuk(170, 30, "+", { r: 8, size: 11 })
```

### `yukluKure` (figures.js:919)

`yukluKure(cx, cy, R, q, o = {})`

> yukluKure(cx, cy, R, işaret, o): yalıtkan ayaklı/ayaksız iletken küre; yüzeye yakın n işaret.
>   işaret: "+", "−", sayı ya da "" (nötr). o: {n = 8, kutup (1: + sağda/− solda, −1 tersi; etki ile kutuplanma), et (üstte ad), ayak (yalıtkan ayak boyu px)}

```js
f.yukluKure(60, 60, 34, "+", { et: "K", ayak: 30 }) + f.yukluKure(160, 60, 34, "", { et: "L (nötr)", ayak: 30 }) + f.yukluKure(260, 60, 34, 0, { kutup: 1, et: "M (etki)", ayak: 30 })
```

### `yukluCubuk` (figures.js:931)

`yukluCubuk(x, y, L, q, o = {})`

> yukluCubuk(x, y, L, işaret, o): yatay çubuk (sol uç x, eksen y); işaretler çubuk boyunca. o: {h = 12, n (≈ L/22), sap (soldaki tutma yeri px, işaretsiz), et (altta)}

```js
f.yukluCubuk(20, 25, 200, "−", { sap: 50, et: "ebonit (−)" }) + f.yukluCubuk(20, 65, 200, "+", { sap: 50 })
```

### `elektroskop` (figures.js:940)

`elektroskop(x, y, o = {})`

> elektroskop(x, y, o): topuz merkezi (x, y); gövde altta (yaklaşık 130 px boy, 84 px en).
>   o: {yuk ("+"/"−"/"" topuz ve yapraklardaki işaret), topuz + yaprak (etki ile kutuplanma: ayrı işaretler), aci (yaprak açılma yarı açısı °, varsayılan 0 = kapalı), et (üstte ad)}

```js
f.elektroskop(70, 30, { et: "nötr" }) + f.elektroskop(220, 30, { yuk: "+", aci: 30, et: "yüklü" }) + f.elektroskop(110, 30, { topuz: "−", yaprak: "+", aci: 20, et: "etki" })
```

## Vektör

### `vektorOk` (figures.js:1019)
### `vektorOk` (figures.js:1033)
### `vektorOk` (figures.js:1031)
### `vektorOk` (figures.js:1018)

`vektorOk(x1, y1, x2, y2, ad, o = {})`

> --- Vektör -------------------------------------------------------------
> vektorOk(x1, y1, x2, y2, ad, o): başlangıç noktalı vektör + adı okun soluna (normal yönde off px). o: {off = 11, cls = "acc", nokta = 2.5 (0: yok), yaziCls = "b"}

```js
f.grid(10, 10, 9, 4, 20) + f.vektorOk(30, 90, 130, 30, "K") + f.vektorOk(130, 30, 190, 30, "L")
```

### `vektorIzgara` (figures.js:1027)
### `vektorIzgara` (figures.js:1041)
### `vektorIzgara` (figures.js:1039)
### `vektorIzgara` (figures.js:1026)

`vektorIzgara(o)`

> vektorIzgara(o): kareli zemin + vektörler (kare biriminde). o: {x, y (sol üst), cols, rows, c (kare kenarı px),
>   vektorler: [[ad, i, j, dx, dy], …] (başlangıç i. sütun çizgisi, j. satır çizgisi — j yukarıdan; dx sağa, dy yukarı +),
>   olcek (alt yazı, ör. "1 kare = 2 N"), eksen (true: sol altta +x/+y okları)}

```js
f.vektorIzgara({ x: 10, y: 10, cols: 16, rows: 6, c: 20, vektorler: [["K", 1, 5, 3, 4], ["L", 6, 2, 4, 0], ["M", 12, 1, 2, -3]], olcek: "1 kare = 2 N", eksen: true })
```

## Atom ve modern

### `enerjiDuzeyleri` (figures.js:1074)
### `enerjiDuzeyleri` (figures.js:1088)
### `enerjiDuzeyleri` (figures.js:1086)
### `enerjiDuzeyleri` (figures.js:1073)

`enerjiDuzeyleri(o)`

> enerjiDuzeyleri(o): yatay enerji düzeyleri (ölçekli) + geçiş okları.
>   o: {x, y (üst), w, h, duzeyler: [[E, et], …] (E sayı, et sağdaki ad ör. "n = 2"), Emin, Emax (ölçek; varsayılan min/max E),
>       gecisler: [[i, j, et?], …] (i → j düzey indisi; aşağı = yayınma, yukarı = soğurma), birim = "eV", fmt (E biçimi; varsayılan this.n)}
>   etDik: true → geçiş etiketleri 90° döndürülmüş, okun soluna (yan oklarla çakışmaz); varsayılan: okun sağında düz yazı.

```js
f.enerjiDuzeyleri({ x: 80, y: 15, w: 140, h: 165, duzeyler: [[-13.6, "n = 1"], [-3.4, "n = 2"], [-1.51, "n = 3"], [0, "n = ∞"]], gecisler: [[2, 0, "12,09 eV"], [1, 0, "10,2 eV"], [0, 1, "10,2 eV"]], etDik: true })
```

### `fotoelektrik` (figures.js:1093)
### `fotoelektrik` (figures.js:1107)
### `fotoelektrik` (figures.js:1105)
### `fotoelektrik` (figures.js:1092)

`fotoelektrik(o)`

> fotoelektrik(o): fotosel — vakum tüpü, solda katot (ışık alan levha), sağda anot; gelen ışık dalgalı oklarla, sökülen elektronlar.
>   o: {x, y (tüp sol üst), w = 150, h = 80, isik = 3 (gelen ışık oku sayısı; 0 yok), elektron = 2, et: {katot, anot, isik} (etiketler), devre (true: alttan pil + ampermetre)}
>   etAlt: true → K/A etiketleri tüpün altında, elektrot hizasında (varsayılan: tüp kenarının içinde, tüpe değer).

```js
f.fotoelektrik({ x: 70, y: 30, devre: true, etAlt: true, et: { katot: "K", anot: "A", isik: "ışık" } })
```

### `atomModeli` (figures.js:1124)
### `atomModeli` (figures.js:1138)
### `atomModeli` (figures.js:1136)
### `atomModeli` (figures.js:1123)

`atomModeli(cx, cy, o = {})`

> atomModeli(cx, cy, o): Bohr modeli — çekirdek + eş merkezli yörüngeler + elektronlar. o: {n = 3 (yörünge), r0 = 22, dr = 18, cekirdek ("+" yazı), elektron: [[yörünge (1..n), aci °], …], et (üstte)}

```js
f.atomModeli(100, 85, { n: 3, cekirdek: "+", elektron: [[1, 30], [2, 150], [3, 280]], et: "Bohr modeli" })
```
