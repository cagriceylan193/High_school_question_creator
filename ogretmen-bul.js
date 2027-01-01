// "Öğretmen bul". mode: "contact" iken yalnız iletişim bilgisi gösterilir ve form kapalıdır (config.js);
// mode: "form" iken velinin öğretmen isteği formu. Firebase kütüphanesi yüklenmez; istek Firestore'un
// REST adresine gönderilir. Kişisel bilgi tarayıcıda saklanmaz, adrese ya da konsola yazılmaz.
(function () {
  "use strict";
  const C = globalThis.QB_CONFIG;
  const t = UI.t;
  // Kabul edilen aydınlatma metninin sürümü (privacy.js → "ogretmen-bul" bölümü değişince güncelleyin)
  const NOTICE = "2027-01-01";
  const TIMEOUT = 15000;
  const $ = (id) => document.getElementById(id);
  const form = $("finderForm");
  const live = UI.finderOpen();
  const contactMode = !UI.finderForm();
  const open = live && !contactMode; // form yalnız bu durumda etkin ve gönderebilir

  // cloud.js ile aynı yerel test bayrağı: http://localhost:...?emulator → Firestore emülatörü
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  try { if (local && new URLSearchParams(location.search).has("emulator")) sessionStorage.setItem("qb-emulator", "1"); } catch { /* yok say */ }
  const EMU = local && (() => { try { return sessionStorage.getItem("qb-emulator") === "1"; } catch { return false; } })();

  // --- Form -----------------------------------------------------------------------
  const subjects = (C.activeSubjects && C.activeSubjects.length ? C.activeSubjects : QB.SUBJECTS);
  for (const s of subjects) {
    $("fSubjects").append(UI.el("label", { class: "chip" },
      UI.el("input", { type: "checkbox", name: "subjects", value: s }), UI.el("span", { "data-subject": s })));
  }
  // Bağlantıdan ön doldurma (yalnız bilinen değerler)
  const pick = (name, value) => {
    const i = [...form.querySelectorAll(`input[name="${name}"]`)].find((x) => x.value === value);
    if (i) i.checked = true;
  };
  const urlSubject = UI.params.get("ders"), urlGrade = UI.params.get("sinif");
  if (["fizik", "matematik"].includes(urlSubject)) pick("subjects", urlSubject);
  if (["9", "10", "11", "12"].includes(urlGrade)) pick("grade", urlGrade);

  const value = (name) => form.elements[name].value.trim();
  const radio = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || "";

  // Dönüş: "+905xxxxxxxxx" biçimi ya da "" (geçersiz)
  function normalizePhone(raw) {
    const s = String(raw).replace(/\(0\)/g, "").trim(); // "+49 (0)151…" → alan kodu sıfırı atılır
    const d = s.replace(/[^0-9]/g, "");
    let out = "";
    if (s.startsWith("+")) out = "+" + d;
    else if (s.startsWith("00")) out = "+" + d.slice(2);
    else if (/^0[1-9]\d{9}$/.test(d)) out = "+90" + d.slice(1);
    else if (/^[1-9]\d{9}$/.test(d)) out = "+90" + d;
    else if (/^90\d{10}$/.test(d)) out = "+" + d;
    if (!/^\+[0-9]{8,15}$/.test(out)) return "";
    if (out.startsWith("+90") && !/^\+90[1-9]\d{9}$/.test(out)) return "";
    return out;
  }

  const read = () => {
    const mode = radio("mode");
    return {
      subjects: [...form.querySelectorAll('input[name="subjects"]:checked')].map((i) => i.value),
      grade: radio("grade"),
      mode,
      city: mode === "online" ? "" : value("city"),
      budget: value("budget"),
      note: value("note"),
      name: value("name"),
      phone: normalizePhone(value("phone")),
      consentGuardian: form.elements.consentGuardian.checked,
      consentShare: form.elements.consentShare.checked,
      consentAbroad: form.elements.consentAbroad.checked,
    };
  };

  // --- Doğrulama --------------------------------------------------------------------
  // Alan sırası = ekrandaki sıra (odak ilk hatalı alana gider)
  const CHECKS = {
    subjects: (d) => (d.subjects.length ? "" : "tfErrSubjects"),
    grade: (d) => (d.grade ? "" : "tfErrGrade"),
    mode: (d) => (d.mode ? "" : "tfErrMode"),
    city: (d) => (d.mode && d.mode !== "online" && !d.city ? "tfErrCity" : ""),
    budget: (d) => (!d.budget || (/^\d+$/.test(d.budget) && +d.budget >= 1 && +d.budget <= 100000) ? "" : "tfErrBudget"),
    name: (d) => (d.name.length >= 2 && d.name.length <= 80 ? "" : "tfErrName"),
    phone: (d) => (d.phone ? "" : "tfErrPhone"),
    consentGuardian: (d) => (d.consentGuardian ? "" : "tfErrConsent"),
    consentShare: (d) => (d.consentShare ? "" : "tfErrConsent"),
    consentAbroad: (d) => (d.consentAbroad ? "" : "tfErrConsent"),
  };
  const HELP = { phone: "phoneHelp" };
  const inputs = (name) => [...form.querySelectorAll(`input[name="${name}"]`)];

  function setError(name, key) {
    const p = $("err-" + name);
    p.hidden = !key;
    p.dataset.key = key;
    p.textContent = key ? t(key) : "";
    const describedby = [HELP[name], key ? p.id : ""].filter(Boolean).join(" ");
    for (const i of inputs(name)) {
      if (key) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid");
      if (describedby) i.setAttribute("aria-describedby", describedby); else i.removeAttribute("aria-describedby");
    }
  }
  function validate(d) {
    let first = null;
    for (const [name, check] of Object.entries(CHECKS)) {
      const key = check(d);
      setError(name, key);
      if (key && !first) first = inputs(name)[0];
    }
    if (first) first.focus();
    return !first;
  }
  // Düzeltilen alanın hata mesajı hemen kalkar
  function recheck(ev) {
    const d = read();
    for (const [name, check] of Object.entries(CHECKS)) {
      const p = $("err-" + name);
      if (!p.hidden && (ev.target.name === name || (ev.target.name === "mode" && name === "city")) && !check(d)) setError(name, "");
    }
  }

  const syncCity = () => { $("cityWrap").hidden = radio("mode") === "online"; };
  form.addEventListener("input", recheck);
  form.addEventListener("change", (ev) => { syncCity(); recheck(ev); });

  // --- Gönderim ---------------------------------------------------------------------
  function newId() {
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let id = "";
    const b = new Uint8Array(40);
    while (id.length < 20) {
      crypto.getRandomValues(b);
      for (const x of b) if (x < 248 && id.length < 20) id += abc[x % 62]; // 248 = 4×62: eşit dağılım
    }
    return id;
  }
  const str = (v) => ({ stringValue: v });
  const bool = (v) => ({ booleanValue: v });
  function fields(d) {
    return {
      subjects: { arrayValue: { values: d.subjects.map(str) } },
      grade: str(d.grade), mode: str(d.mode), city: str(d.city),
      budget: { integerValue: String(d.budget ? Number(d.budget) : 0) },
      note: str(d.note), name: str(d.name), phone: str(d.phone),
      consentGuardian: bool(d.consentGuardian), consentShare: bool(d.consentShare), consentAbroad: bool(d.consentAbroad),
      notice: str(NOTICE), lang: str(UI.lang), status: str("yeni"),
    };
  }

  // Aynı bilgilerle tekrar denemede aynı belge kimliği: ilk istek ulaştıysa ikinci kayıt oluşmaz
  let attempt = null; // { id, data, sent }
  async function send(d) {
    const data = JSON.stringify(d);
    if (!attempt || attempt.data !== data) attempt = { id: newId(), data, sent: false };
    const retried = attempt.sent;
    attempt.sent = true;
    const { projectId, apiKey } = C.firebase;
    const doc = `projects/${projectId}/databases/(default)/documents`;
    const base = EMU ? "http://127.0.0.1:8080" : "https://firestore.googleapis.com";
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT);
    let res;
    try {
      res = await fetch(`${base}/v1/${doc}:commit?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctl.signal,
        body: JSON.stringify({ writes: [{
          update: { name: `${doc}/teacherRequests/${attempt.id}`, fields: fields(d) },
          updateTransforms: [{ fieldPath: "created", setToServerValue: "REQUEST_TIME" }],
          currentDocument: { exists: false },
        }] }),
      });
    } catch {
      return "tfSendNetwork";
    } finally {
      clearTimeout(timer);
    }
    if (res.ok || (res.status === 409 && retried)) return "";
    return res.status === 403 ? "tfSendDenied" : res.status === 429 ? "tfSendBusy" : "tfSendError";
  }

  let busy = false;
  function paintButton() {
    const b = $("sendBtn");
    b.textContent = t(busy ? "tfSending" : "tfSubmit");
    // disabled yerine aria-disabled: klavye odağı düğmede kalır (ikinci gönderimi "busy" engeller)
    if (busy) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
  }
  function showError(key) {
    const p = $("sendErr");
    p.hidden = !key;
    p.dataset.key = key;
    p.textContent = key ? t(key) : "";
  }
  function showDone() {
    form.reset();
    form.hidden = true;
    $("done").hidden = false;
    $("done").focus();
  }

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!open || busy) return;
    // Tuzak alan doluysa (bot): hiçbir şey gönderilmez
    if (form.elements.website.value) { showDone(); return; }
    const d = read();
    showError("");
    if (!validate(d)) return;
    busy = true;
    paintButton();
    let error;
    try { error = await send(d); } catch { error = "tfSendError"; }
    busy = false;
    paintButton();
    if (error) showError(error); else showDone();
  });

  // --- Dil ve açık/kapalı durumu ------------------------------------------------------
  // Yalnız metinler yenilenir; yazılanlar ve seçimler olduğu gibi kalır
  // İletişim sürümü: ad ve adres config.js'ten; boşsa yeri belirgin biçimde boş görünür
  function paintContact() {
    const owner = String(C.privacyOwner || "").trim(), contact = String(C.privacyContact || "").trim();
    const fill = (id, text, empty) => {
      $(id).textContent = text || t(empty);
      $(id).classList.toggle("is-empty", !text);
    };
    fill("tcOwner", owner, "tcNoOwner");
    fill("tcContact", contact, "tcNoContact");
    const isMail = /^[^\s@]+@[^\s@]+$/.test(contact);
    $("tcMail").hidden = !(live && isMail);
    $("tcCopy").hidden = !live;
    if (!$("tcMail").hidden) {
      const s = ["fizik", "matematik"].includes(urlSubject) ? UI.subjectName(urlSubject) : "";
      const g = ["9", "10", "11", "12"].includes(urlGrade) ? UI.gradeName(urlGrade) : "";
      const body = [`${t("tcMailSubject")}: ${s}`, `${t("tfGrade")}: ${g}`, `${t("tfMode")}: `, `${t("tfCity")}: `].join("\r\n");
      $("tcMail").href = `mailto:${encodeURIComponent(contact).replace(/%40/g, "@")}?subject=${encodeURIComponent(t("tcSubject"))}&body=${encodeURIComponent(body)}`;
    }
  }
  function paint() {
    if (contactMode) paintContact();
    document.title = t("tfTitle") + " · " + t("appName");
    form.querySelectorAll("[data-subject]").forEach((e) => { e.textContent = UI.subjectName(e.dataset.subject); });
    form.querySelectorAll("[data-grade]").forEach((e) => { e.textContent = UI.gradeName(e.dataset.grade); });
    form.querySelectorAll(".field-err[data-key], #sendErr[data-key]").forEach((e) => { e.textContent = e.dataset.key ? t(e.dataset.key) : ""; });
    paintButton();
  }
  UI.onLang(paint);
  paint();
  syncCity();
  form.hidden = contactMode;
  $("contactBox").hidden = !contactMode;
  $("tcCopy").addEventListener("click", async () => {
    const sel = () => { const r = document.createRange(); r.selectNodeContents($("tcContact")); getSelection().removeAllRanges(); getSelection().addRange(r); };
    try { await navigator.clipboard.writeText($("tcContact").textContent); $("tcCopy").textContent = t("copied"); } catch { sel(); /* elle kopyalansın */ }
  });
  if (open) $("finderSet").disabled = false;
  if (!live) {
    $("closedNote").hidden = false;
    document.head.append(UI.el("meta", { name: "robots", content: "noindex" }));
  }
})();
