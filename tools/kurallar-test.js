#!/usr/bin/env node
// Firestore kuralları denemesi (firebase/firestore.rules): "Öğretmen bul" istekleri + öğrenci verisi.
// Gerçek projeye dokunmaz; yalnız yerel emülatörlerle çalışır (Java ve firebase-tools gerekir):
//   firebase emulators:exec --only auth,firestore --project demo-soru "node tools/kurallar-test.js"
"use strict";
const PID = process.env.GCLOUD_PROJECT || "demo-soru";
const FS = process.env.FIRESTORE_EMULATOR_HOST, AU = process.env.FIREBASE_AUTH_EMULATOR_HOST;
if (!FS || !AU) { console.error("Emülatör yok; dosyanın başındaki komutla çalıştırın."); process.exit(1); }
const DOCS = `projects/${PID}/databases/(default)/documents`;
const URL0 = `http://${FS}/v1/`;

async function call(method, path, token, body) {
  const r = await fetch(URL0 + path, {
    method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: r.status, json: await r.json().catch(() => null) };
}
const val = (v) => Array.isArray(v) ? { arrayValue: { values: v.map(val) } }
  : typeof v === "boolean" ? { booleanValue: v } : typeof v === "number" ? { integerValue: String(v) } : { stringValue: v };
const fields = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)]));
async function signUp(email) {
  const r = await fetch(`http://${AU}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=x`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: "deneme123", returnSecureToken: true }),
  });
  const j = await r.json();
  return { uid: j.localId, token: j.idToken };
}
const GOOD = { subjects: ["fizik"], grade: "11", mode: "online", city: "", budget: 0, note: "", name: "Deneme Veli", phone: "+905550000000",
  consentGuardian: true, consentShare: true, consentAbroad: true, notice: "2027-01-01", lang: "tr", status: "yeni" };
let n = 0;
const create = (data, { token, id = "istek" + (++n), time = true } = {}) => call("POST", DOCS + ":commit", token, { writes: [{
  update: { name: `${DOCS}/teacherRequests/${id}`, fields: fields(data) },
  ...(time ? { updateTransforms: [{ fieldPath: "created", setToServerValue: "REQUEST_TIME" }] } : {}),
  currentDocument: { exists: false } }] });
const update = (id, data, token, time = true) => call("POST", DOCS + ":commit", token, { writes: [{
  update: { name: `${DOCS}/teacherRequests/${id}`, fields: fields(data) }, updateMask: { fieldPaths: Object.keys(data) },
  ...(time ? { updateTransforms: [{ fieldPath: "updated", setToServerValue: "REQUEST_TIME" }] } : {}),
  currentDocument: { exists: true } }] });

let bad = 0, total = 0;
function check(name, r, want) {
  total++;
  if (r.status !== want) { bad++; console.log(`HATA:  ${name}: ${want} beklendi, ${r.status} geldi ${JSON.stringify(r.json).slice(0, 200)}`); }
}

(async () => {
  const s = Date.now();
  const admin = await signUp(`yonetici${s}@example.com`), user = await signUp(`ogrenci${s}@example.com`);
  // "owner" belirteci emülatörde kuralları atlar: konsoldan belge eklemenin karşılığı
  check("yönetici belgesi konsoldan eklenir", await call("PATCH", `${DOCS}/admins/${admin.uid}`, "owner", { fields: {} }), 200);

  check("girişsiz geçerli istek", await create(GOOD, { id: "ilk" }), 200);
  check("yüz yüze + şehir, iki ders, bütçe", await create({ ...GOOD, subjects: ["fizik", "matematik"], mode: "yuzyuze", city: "Ankara", budget: 500 }), 200);
  check("aynı kimlikle üzerine yazılamaz", await create(GOOD, { id: "ilk" }), 409);
  const no = (name, patch, drop) => { const d = { ...GOOD, ...patch }; if (drop) delete d[drop]; return create(d).then((r) => check("reddedilir: " + name, r, 403)); };
  for (const k of ["consentGuardian", "consentShare", "consentAbroad"]) await no(k + " yok", { [k]: false });
  for (const k of Object.keys(GOOD)) await no(k + " eksik", {}, k);
  await no("fazladan alan", { baska: "x" });
  await no("bilinmeyen ders", { subjects: ["kimya"] });
  await no("boş ders", { subjects: [] });
  await no("geçersiz sınıf", { grade: "8" });
  await no("yüz yüze ama şehir yok", { mode: "yuzyuze" });
  await no("uzun not", { note: "x".repeat(501) });
  await no("uzun ad", { name: "x".repeat(81) });
  await no("bozuk telefon", { phone: "0555" });
  await no("bütçe sınır dışı", { budget: 100001 });
  await no("durum yeni değil", { status: "kapandi" });
  await no("yönetici notu", { adminNote: "x" });
  check("reddedilir: sunucu zamanı yok", await create(GOOD, { time: false }), 403);

  for (const [who, tok] of [["girişsiz", null], ["sıradan hesap", user.token]]) {
    check(who + " listeleyemez", await call("GET", `${DOCS}/teacherRequests`, tok), 403);
    check(who + " tek isteği okuyamaz", await call("GET", `${DOCS}/teacherRequests/ilk`, tok), 403);
    check(who + " güncelleyemez", await update("ilk", { status: "arandi" }, tok), 403);
    check(who + " silemez", await call("DELETE", `${DOCS}/teacherRequests/ilk`, tok), 403);
    check(who + " yönetici listesini okuyamaz", await call("GET", `${DOCS}/admins/${admin.uid}`, tok), 403);
    check(who + " yönetici ekleyemez", await call("PATCH", `${DOCS}/admins/${user.uid}`, tok, { fields: {} }), 403);
  }

  const list = await call("GET", `${DOCS}/teacherRequests`, admin.token);
  check("yönetici listeler", list, 200);
  total++; if ((list.json.documents || []).length !== 2) { bad++; console.log("HATA:  listede 2 istek beklendi"); }
  for (const st of ["arandi", "eslesti", "kapandi", "yeni"]) check("yönetici durum: " + st, await update("ilk", { status: st }, admin.token), 200);
  check("yönetici not yazar", await update("ilk", { adminNote: "Arandı" }, admin.token), 200);
  check("yönetici bilinmeyen durum veremez", await update("ilk", { status: "x" }, admin.token), 403);
  check("yönetici uzun not yazamaz", await update("ilk", { adminNote: "x".repeat(1001) }, admin.token), 403);
  check("yönetici velinin bilgisini değiştiremez", await update("ilk", { phone: "+905551111111" }, admin.token), 403);
  check("yönetici öğrenci verisini okuyamaz", await call("GET", `${DOCS}/users/${user.uid}`, admin.token), 403);
  check("yönetici siler", await call("DELETE", `${DOCS}/teacherRequests/ilk`, admin.token), 200);

  // Eski kurallar bozulmadı
  const prof = { fields: fields({ name: "Öğrenci" }) };
  check("öğrenci kendi profilini yazar", await call("PATCH", `${DOCS}/users/${user.uid}`, user.token, prof), 200);
  check("başkasının profili yazılamaz", await call("PATCH", `${DOCS}/users/${user.uid}`, admin.token, prof), 403);

  console.log(bad ? `${bad}/${total} deneme başarısız` : `tamam: ${total} kural denemesi geçti`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
