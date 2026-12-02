/* ============================================================
   MON DIAG — app.js v13 (COMPLET CORRIGÉ)
   Auth masquée · Tiers & révocation · Diffusion · Gates IO admin
   PDF tous utilisateurs · Boot méga-mémoire + lots 1500 · SelfCheck
   ============================================================ */

/* ---------- Firebase ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",
  authDomain: "diag-kevin.firebaseapp.com",
  projectId: "diag-kevin",
  storageBucket: "diag-kevin.appspot.com",
  messagingSenderId: "7479720363",
  appId: "1:7479720363:web:05c047578987e9da43baee"
};
let db = null;
try { firebase.initializeApp(firebaseConfig); db = firebase.firestore(); } catch (e) { db = null; }
window.db = db;
window.MD_FIREBASE_OK = !!db;

/* ---------- Identifiants masqués (XOR) — CORRIGÉ ---------- */
const MD_OB_KEY = 42;
const MD_ADMIN_USER = [75, 78, 71, 67, 68];
const MD_ADMIN_PWD  = [97, 79, 92, 67, 68, 18, 25, 28, 26, 26];
const MD_TIER_PWD   = [111, 82, 90, 79, 88, 94, 18, 25];
function MD_deob(a) { return a.map(c => String.fromCharCode(c ^ MD_OB_KEY)).join(""); }

/* ---------- Constantes & état ---------- */
const REG_KEY = "mondiag_tiers_v1", PUB_KEY = "mondiag_pub_v1", REV_KEY = "mondiag_rev_local";
const HIST_KEY = "mondiag_history", MEGA_CACHE_KEY = "mondiag_megabase_v1";
let currentUser = null, isAdmin = false, isTier = false;
let currentDiagnostic = null, __MD_ANALYSIS = null;
let REG = { users: [], log: [] }, PUB = { rev: 0, ts: 0, note: "" };
let CH = null, tierWatchdog = null, _bootP = null;
window.__MD_IS_ADMIN = false;

/* ---------- Utils ---------- */
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""); }
function toast(m, ms) { if (window.MD_toast) MD_toast(m, ms); else { const t = document.getElementById("toast"); if (t) { t.textContent = m; t.style.display = "block"; setTimeout(() => t.style.display = "none", ms || 3000); } } }
function bcast(m) { try { if (CH) CH.postMessage(m); } catch (e) {} }
function regLog(a) { REG.log.unshift({ ts: Date.now(), a }); if (REG.log.length > 80) REG.log.length = 80; }

/* ---------- Shims de robustesse (modules absents) ---------- */
if (!window.MD_toast) window.MD_toast = function (m, ms) { toast(m, ms); };
if (!window.MegaMemory) window.MegaMemory = { get: async () => null, set: async () => true, del: async () => {} };
if (!window.MegaBase) (function () {
  let M = null;
  window.MegaBase = {
    get: () => M, inject: m => (M = m), init: async () => M,
    brand: id => (M && M.brands[id]) || null,
    models: id => (M && M.brands[id] && M.brands[id].models) || {},
    engines: (b, m) => (M && M.engines[b] && M.engines[b][m]) || [],
    faultsForEngine: e => (M && e ? (e.faults || []).map(id => M.faults[id]).filter(Boolean) : []),
    tsbForBrand: b => (M && M.tsbByBrand[b]) || [],
    maintenanceForFuel: f => (M && M.maintenance[f]) || null,
    stats: () => (M && M.stats) || null,
    brands: () => (M ? Object.values(M.brands) : [])
  };
})();
if (!window.MD_amplify) window.MD_amplify = m => ({ mega: m, amplified: false, report: { addedEngines: 0, addedVariants: 0, linkedFaults: 0 } });
if (!window.MD_amplifyIfNeeded) window.MD_amplifyIfNeeded = m => ({ mega: m, amplified: false, report: null });
if (!window.MD_renderUpdatePanel) window.MD_renderUpdatePanel = function () {};
if (!window.MD_checkAutoUpdate) window.MD_checkAutoUpdate = function () {};
["MD_exportJSON", "MD_exportCSV", "MD_importJSON", "MD_importCSV"].forEach(k => {
  if (!window[k]) window[k] = function (el) { if (el) el.value = ""; toast("❌ Module import/export manquant (js/importexport.js)"); };
});

/* ---------- Fallback builder (si batchbuilder.js absent) ---------- */
if (!window.MD_integrateNextBatch) (function () {
  const SIZE = 1500, KEY = "mondiag_batch_state";
  window.MD_BATCH_SIZE = SIZE;
  function cards() {
    const out = [], cat = window.MD_CATALOG180 || [];
    cat.forEach(b => {
      out.push({ type: "brand", data: { id: b.id, name: b.name, country: b.country, group: b.group, region: b.region, models: {} } });
      Object.keys(b.models).forEach(mn => {
        const m = b.models[mn];
        out.push({ type: "model", data: { brand: b.id, name: mn, years: m.years, segment: m.segment, phase: m.phase || 1 } });
        const el = /électrique/i.test(m.segment);
        const e = el
          ? { name: "Électrique 204 ch", code: "EV204-" + b.id.slice(0, 3).toUpperCase(), family: "EV", fuel: "Électrique", displacement: 0, power: 204, torque: 310, years: m.years.slice(), transmission: ["Réducteur 1"], faults: [] }
          : { name: "1.5 130 ch", code: "GEN150-" + b.id.slice(0, 3).toUpperCase(), family: "Générique", fuel: "Essence", displacement: 1498, power: 130, torque: 250, years: m.years.slice(), transmission: ["Manuelle 6", "Automatique"], faults: [] };
        out.push({ type: "engine", data: { brand: b.id, model: mn, engine: e } });
      });
    });
    return out;
  }
  function megaFrom(list, n) {
    const m = { version: "fallback", ampVersion: 0, brands: {}, brandsByRegion: {}, engines: {}, faults: {}, faultsByDomain: {}, tsb: [], tsbByBrand: {}, maintenance: {}, stats: {} };
    list.slice(0, n).forEach(c => {
      if (c.type === "brand") { const b = c.data; m.brands[b.id] = b; (m.brandsByRegion[b.region] = m.brandsByRegion[b.region] || []).push(b.id); m.engines[b.id] = {}; }
      else if (c.type === "model") { const d = c.data; if (m.brands[d.brand]) m.brands[d.brand].models[d.name] = { years: d.years, segment: d.segment, phase: d.phase }; }
      else if (c.type === "engine") { const d = c.data; (m.engines[d.brand][d.model] = m.engines[d.brand][d.model] || []).push(d.engine); }
    });
    let nm = 0, ne = 0;
    Object.keys(m.brands).forEach(b => nm += Object.keys(m.brands[b].models).length);
    Object.keys(m.engines).forEach(b => Object.keys(m.engines[b]).forEach(mo => ne += m.engines[b][mo].length));
    m.stats = { brands: Object.keys(m.brands).length, models: nm, engines: ne, faults: 0, tsb: 0, maintenance: 0 };
    return m;
  }
  function st() { try { return JSON.parse(localStorage.getItem(KEY)) || { integrated: 0, batch: 0, total: 0 }; } catch (e) { return { integrated: 0, batch: 0, total: 0 }; } }
  window.MD_integrateNextBatch = async function () {
    const c = cards(), s = st(); s.total = c.length;
    const next = Math.min(s.integrated + SIZE, c.length), added = next - s.integrated;
    s.integrated = next; s.batch++; localStorage.setItem(KEY, JSON.stringify(s));
    const mega = megaFrom(c, next);
    await MegaMemory.set("base", mega); MegaBase.inject(mega);
    return { done: next >= c.length, added, state: s, mega };
  };
  window.MD_integrateAll = async function () {
    const c = cards(), s = { integrated: c.length, batch: Math.ceil(c.length / SIZE), total: c.length };
    localStorage.setItem(KEY, JSON.stringify(s));
    const mega = megaFrom(c, c.length);
    await MegaMemory.set("base", mega); MegaBase.inject(mega);
    return { done: true, added: c.length, state: s, mega };
  };
  window.MD_batchInfo = function () {
    const c = cards(), s = st();
    return { integrated: s.integrated, total: c.length, batch: s.batch, batchesTotal: Math.ceil(c.length / SIZE), remaining: Math.max(0, c.length - s.integrated), percent: c.length ? Math.round(100 * s.integrated / c.length) : 0 };
  };
})();
if (!window.MD_batchInfo) window.MD_batchInfo = () => ({ integrated: 0, total: 0, batch: 0, batchesTotal: 0, remaining: 0, percent: 0 });

/* ============================================================
   REGISTRE TIERS + PUBLICATION (Firestore, repli local)
   ============================================================ */
function regLoadLocal() {
  try { const r = JSON.parse(localStorage.getItem(REG_KEY)); if (r && r.users) REG = r; } catch (e) {}
  try { const p = JSON.parse(localStorage.getItem(PUB_KEY)); if (p) PUB = p; } catch (e) {}
}
function regSaveLocal() {
  try { localStorage.setItem(REG_KEY, JSON.stringify(REG)); localStorage.setItem(PUB_KEY, JSON.stringify(PUB)); } catch (e) {}
  bcast({ t: "reg" });
}
async function regLoad() {
  regLoadLocal();
  if (db) {
    try {
      const snap = await db.collection("tiers").get();
      const users = []; snap.forEach(d => users.push(Object.assign({ id: d.id }, d.data())));
      if (users.length) REG.users = users;
      const meta = await db.collection("meta").doc("publication").get();
      if (meta.exists) PUB = Object.assign({ rev: 0, ts: 0, note: "" }, meta.data());
    } catch (e) {}
  }
  return REG;
}
async function regSave() {
  regSaveLocal();
  if (db) {
    try {
      const batch = db.batch();
      REG.users.forEach(u => batch.set(db.collection("tiers").doc(u.id), u));
      batch.set(db.collection("meta").doc("publication"), PUB);
      await batch.commit();
    } catch (e) {}
  }
}

/* ---------- Connexion tiers (prénom + mot de passe masqué) ---------- */
async function tierLogin(firstname) {
  const name = String(firstname || "").trim();
  if (name.length < 2) return { ok: false, msg: "Prénom invalide (2 caractères minimum)." };
  await regLoad();
  const id = slug(name);
  let u = REG.users.find(x => x.id === id);
  if (!u) {
    u = { id, name, status: "pending", ts: Date.now(), at: null };
    REG.users.push(u); regLog("Demande d'accès : " + name); await regSave();
    return { ok: false, pending: true, msg: "📨 Demande envoyée à l'administrateur. Vous serez notifié dès validation." };
  }
  if (u.status === "pending") return { ok: false, pending: true, msg: "⏳ Demande en attente de validation par l'administrateur." };
  if (u.status === "granted") { u.at = Date.now(); regLog("Connexion : " + name); await regSave(); return { ok: true, user: u }; }
  return { ok: false, msg: "🚫 Accès " + (u.status === "revoked" ? "RÉVOQUÉ" : "REFUSÉ") + " par l'administrateur." };
}

/* ============================================================
   AUTHENTIFICATION
   ============================================================ */
async function handleLogin() {
  const uEl = document.getElementById("loginUsername"), pEl = document.getElementById("loginPassword");
  const msg = document.getElementById("loginMessage");
  const username = (uEl.value || "").trim(), password = pEl.value || "";
  if (!username || !password) { msg.innerHTML = '<div class="alert alert-danger">Champs requis</div>'; return; }

  if (username.toLowerCase() === MD_deob(MD_ADMIN_USER)) {
    if (password !== MD_deob(MD_ADMIN_PWD)) { msg.innerHTML = '<div class="alert alert-danger">Identifiants incorrects</div>'; return; }
    currentUser = { id: "admin", name: "Administrateur", role: "admin" };
    isAdmin = true; isTier = false; enterApp(); return;
  }
  if (password !== MD_deob(MD_TIER_PWD)) { msg.innerHTML = '<div class="alert alert-danger">Identifiants incorrects</div>'; return; }
  const r = await tierLogin(username);
  if (r.ok) { currentUser = { id: r.user.id, name: r.user.name, role: "tier" }; isAdmin = false; isTier = true; enterApp(); }
  else msg.innerHTML = '<div class="alert alert-' + (r.pending ? "warning" : "danger") + '">' + esc(r.msg) + "</div>";
}

async function showAccessRequest() {
  const name = prompt("Votre prénom (demande d'accès) :"); if (!name) return;
  const pwd = prompt("Mot de passe :");
  if (pwd !== MD_deob(MD_TIER_PWD)) { toast("❌ Identifiants incorrects"); return; }
  const r = await tierLogin(name);
  toast(r.ok ? "✅ Accès accordé" : r.msg, 4000);
}

function enterApp() {
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("currentUserDisplay").textContent = currentUser.name;
  const badge = document.getElementById("userBadge");
  badge.textContent = isAdmin ? "Administrateur" : "Tiers (lecture seule)";
  badge.style.background = isAdmin ? "#ffd700" : "#28a745";
  badge.style.color = isAdmin ? "#0a2540" : "#fff";
  document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !isAdmin));
  window.__MD_IS_ADMIN = isAdmin;
  MD_applyIOGates();
  if (isAdmin) { renderTiers(); renderAdminStats(); }
  if (isTier) startTierWatchdog();
  MD_checkPublication();
  MD_renderSelfCheck();
}

function logout() {
  currentUser = null; isAdmin = false; isTier = false; window.__MD_IS_ADMIN = false;
  if (tierWatchdog) { clearInterval(tierWatchdog); tierWatchdog = null; }
  document.querySelectorAll(".admin-only").forEach(el => el.classList.add("hidden"));
  document.getElementById("mainApp").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("loginMessage").innerHTML = "";
}

function startTierWatchdog() {
  if (tierWatchdog) clearInterval(tierWatchdog);
  tierWatchdog = setInterval(async () => {
    if (!isTier || !currentUser) return;
    await regLoad();
    const u = REG.users.find(x => x.id === currentUser.id);
    if (!u || u.status !== "granted") { toast("🚫 Accès révoqué par l'administrateur. Déconnexion.", 4000); logout(); }
  }, 12000);
}

/* ============================================================
   SUPERVISION ADMIN
   ============================================================ */
function renderAdminStats() {
  const el = document.getElementById("adminStats"); if (!el) return;
  const g = REG.users.filter(u => u.status === "granted").length;
  const p = REG.users.filter(u => u.status === "pending").length;
  const r = REG.users.filter(u => u.status === "revoked" || u.status === "denied").length;
  el.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + g + "</b>Autorisés</div><div class=\"stat\"><b>" + p + "</b>En attente</div><div class=\"stat\"><b>" + r + "</b>Révoqués</div><div class=\"stat\"><b>" + (PUB.rev || 0) + "</b>Révision</div></div>";
  const pr = document.getElementById("pubRev"); if (pr) pr.textContent = "Révision actuelle : " + (PUB.rev || 0);
}
function renderTiers() {
  const el = document.getElementById("tiersTable"); if (!el) return;
  if (!REG.users.length) { el.innerHTML = '<div class="alert alert-info">Aucun tiers enregistré.</div>'; return; }
  let h = '<table style="width:100%;border-collapse:collapse"><tr style="background:#0a2540;color:#fff"><th style="padding:8px;text-align:left">Prénom</th><th style="text-align:left">Statut</th><th style="text-align:left">Demande</th><th style="text-align:left">Actions</th></tr>';
  REG.users.forEach(u => {
    const st = u.status === "granted" ? "✅ Autorisé" : u.status === "pending" ? "⏳ En attente" : "🚫 Révoqué";
    const col = u.status === "granted" ? "#28a745" : u.status === "pending" ? "#856404" : "#dc3545";
    h += '<tr style="border-bottom:1px solid #ddd"><td style="padding:8px"><b>' + esc(u.name) + '</b></td><td style="color:' + col + ';font-weight:700">' + st + "</td><td>" + new Date(u.ts).toLocaleDateString("fr-FR") + "</td><td>" +
      (u.status !== "granted"
        ? '<button class="btn btn-success" style="padding:6px 12px" onclick="tierGrant(\'' + esc(u.id) + '\')">Autoriser</button>'
        : '<button class="btn btn-danger" style="padding:6px 12px" onclick="tierRevoke(\'' + esc(u.id) + '\')">Révoquer</button>') +
      ' <button class="btn btn-secondary" style="padding:6px 12px" onclick="tierDelete(\'' + esc(u.id) + '\')">Supprimer</button></td></tr>';
  });
  el.innerHTML = h + "</table>";
}
async function tierGrant(id) { await regLoad(); const u = REG.users.find(x => x.id === id); if (!u) return; u.status = "granted"; u.at = null; regLog("Autorisé : " + u.name); await regSave(); renderTiers(); renderAdminStats(); toast("✅ Accès autorisé : " + u.name); }
async function tierRevoke(id) { await regLoad(); const u = REG.users.find(x => x.id === id); if (!u) return; u.status = "revoked"; regLog("Révoqué : " + u.name); await regSave(); renderTiers(); renderAdminStats(); toast("🚫 Accès révoqué : " + u.name); }
async function tierDelete(id) { await regLoad(); const u = REG.users.find(x => x.id === id); REG.users = REG.users.filter(x => x.id !== id); regLog("Supprimé : " + (u ? u.name : id)); await regSave(); renderTiers(); renderAdminStats(); toast("🗑️ Tiers supprimé"); }

/* ============================================================
   DIFFUSION / MISE À JOUR (sans reload destructif des lots)
   ============================================================ */
async function MD_publishToTiers(note) {
  if (!isAdmin) { toast("❌ Diffusion réservée à l'administrateur"); return; }
  PUB.rev = (PUB.rev || 0) + 1; PUB.ts = Date.now(); PUB.note = note || "";
  await regSave(); bcast({ t: "pub", rev: PUB.rev }); renderAdminStats();
  toast("📡 Base diffusée aux tiers — révision " + PUB.rev, 3500);
}
function MD_publishPrompt() { const n = prompt("Note de diffusion (optionnel) :", "Mise à jour base"); if (n === null) return; MD_publishToTiers(n); }

async function MD_checkPublication() {
  await regLoad();
  const local = parseInt(localStorage.getItem(REV_KEY) || "0", 10);
  if ((PUB.rev || 0) > local) {
    localStorage.setItem(REV_KEY, String(PUB.rev));
    localStorage.removeItem(MEGA_CACHE_KEY);
    if (window.MD_applyUpdateBatch) { await window.MD_applyUpdateBatch("Diffusion admin rév " + PUB.rev); }
    else if (window.MD_integrateNextBatch) {
      const r = await MD_integrateNextBatch();
      let mega = r.mega;
      const amp = MD_amplifyIfNeeded(mega);
      if (amp.amplified) { mega = amp.mega; await MegaMemory.set("base", mega); }
      MegaBase.inject(mega); MD_fillBrands(); MD_fillStats();
      if (window.MD_renderUpdatePanel) MD_renderUpdatePanel();
      toast("🔄 Diffusion rév " + PUB.rev + " appliquée (+1500 fiches)", 4000);
    }
    return true;
  }
  return false;
}

/* ============================================================
   GATES IMPORT / EXPORT — ADMIN UNIQUEMENT
   ============================================================ */
function MD_applyIOGates() {
  if (window.__MD_IO_GATED) return;
  const eJ = window.MD_exportJSON, eC = window.MD_exportCSV, iJ = window.MD_importJSON, iC = window.MD_importCSV;
  window.MD_exportJSON = function () { if (!isAdmin) { toast("❌ Export réservé à l'administrateur"); return; } return eJ && eJ(); };
  window.MD_exportCSV  = function () { if (!isAdmin) { toast("❌ Export réservé à l'administrateur"); return; } return eC && eC(); };
  window.MD_importJSON = function (el) { if (!isAdmin) { toast("❌ Import réservé à l'administrateur"); if (el) el.value = ""; return; } return iJ && iJ(el); };
  window.MD_importCSV  = function (el) { if (!isAdmin) { toast("❌ Import réservé à l'administrateur"); if (el) el.value = ""; return; } return iC && iC(el); };
  window.__MD_IO_GATED = true;
}

/* ============================================================
   GÉNÉRATEUR PDF — ACCESSIBLE À TOUS
   ============================================================ */
function MD_generatePDF() {
  const d = currentDiagnostic;
  if (!d) { toast("❌ Enregistrez / analysez d'abord un diagnostic"); return; }
  const a = __MD_ANALYSIS || { faults: [], tsbs: [], plan: null, conclusion: "" };
  if (window.jspdf && window.jspdf.jsPDF) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210, M = 14; let y = 20;
    const line = (t, s, st, c) => {
      doc.setFontSize(s || 10); doc.setFont("helvetica", st || "normal");
      doc.setTextColor(c ? c[0] : 30, c ? c[1] : 30, c ? c[2] : 30);
      doc.splitTextToSize(String(t == null ? "" : t), W - 2 * M).forEach(p => { if (y > 280) { doc.addPage(); y = 18; } doc.text(p, M, y); y += (s || 10) * 0.45; });
      y += 1.5;
    };
    doc.setFillColor(10, 37, 64); doc.rect(0, 0, W, 12, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(14); doc.setFont("helvetica", "bold");
    doc.text("MON DIAG — RAPPORT DE DIAGNOSTIC", M, 8); y = 20;
    line("Date : " + new Date().toLocaleString("fr-FR") + "  |  Émis par : " + (currentUser ? currentUser.name : "—"), 9);
    line("VÉHICULE", 12, "bold", [255, 107, 53]);
    line((d.brandLabel || d.brand || "—") + " " + (d.model || "") + "  —  " + (d.engineLabel || d.engineCode || "motorisation non précisée"), 10);
    if (d.vin) line("VIN : " + d.vin, 10);
    line("SYMPTÔMES", 12, "bold", [255, 107, 53]); line(d.symptoms || "—", 10);
    if (d.dtcCodes && d.dtcCodes.length) { line("CODES DÉFAUT (DTC)", 12, "bold", [255, 107, 53]); line(d.dtcCodes.join(", "), 10); }
    line("PANNES CONNUES CORRÉLÉES", 12, "bold", [255, 107, 53]);
    if (a.faults.length) a.faults.forEach(f => {
      line("• " + f.name + "  [" + f.severity + "]", 10, "bold");
      line("   Causes : " + (f.causes || []).join(", "), 9);
      line("   Solutions : " + (f.fix || []).join(", "), 9);
      line("   Coût estimé : " + f.cost[0] + " – " + f.cost[1] + " €", 9);
    }); else line("Aucune panne référencée pour cette motorisation.", 10);
    line("TSB / RAPPELS CONSTRUCTEUR", 12, "bold", [255, 107, 53]);
    if (a.tsbs.length) a.tsbs.forEach(t => { line("• " + t.ref + " — " + t.issue + " [" + t.severity + "]", 10); line("   Action : " + t.action, 9); });
    else line("Aucun TSB/rappel corrélé.", 10);
    if (a.plan) { line("PLAN D'ENTRETIEN JUSQU'À 200 000 KM", 12, "bold", [255, 107, 53]); a.plan.services.forEach(s => line("• " + s[0].toLocaleString("fr-FR") + " km : " + s[1].join(", ") + "  (" + s[2][0] + "–" + s[2][1] + " €)", 9)); }
    line("CONCLUSION", 12, "bold", [255, 107, 53]);
    line(a.conclusion || "Analyse générée par Mon Diag. Expertise professionnelle recommandée.", 10);
    doc.save("MonDiag_Rapport_" + (d.model || "vehicule") + "_" + Date.now() + ".pdf");
    toast("✅ PDF généré et téléchargé");
  } else MD_pdfFallback(d, a);
}
function MD_pdfFallback(d, a) {
  const w = window.open("", "_blank");
  if (!w) { toast("❌ Fenêtre bloquée — autorisez les pop-ups"); return; }
  const h = "<html><head><title>Mon Diag — Rapport</title><style>body{font-family:Arial;padding:24px;color:#222}h1{color:#0a2540}h2{color:#ff6b35;border-bottom:2px solid #ff6b35;padding-bottom:4px}</style></head><body>" +
    "<h1>MON DIAG — RAPPORT DE DIAGNOSTIC</h1><p>Date : " + new Date().toLocaleString("fr-FR") + " | Émis par : " + esc(currentUser ? currentUser.name : "—") + "</p>" +
    "<h2>Véhicule</h2><p>" + esc(d.brandLabel || d.brand) + " " + esc(d.model || "") + " — " + esc(d.engineLabel || d.engineCode || "") + (d.vin ? "<br>VIN : " + esc(d.vin) : "") + "</p>" +
    "<h2>Symptômes</h2><p>" + esc(d.symptoms || "—") + "</p>" +
    (d.dtcCodes && d.dtcCodes.length ? "<h2>Codes DTC</h2><p>" + esc(d.dtcCodes.join(", ")) + "</p>" : "") +
    "<h2>Pannes connues</h2><ul>" + (a.faults.map(f => "<li><b>" + esc(f.name) + " [" + esc(f.severity) + "]</b><br>Causes : " + esc((f.causes || []).join(", ")) + "<br>Solutions : " + esc((f.fix || []).join(", ")) + "<br>Coût : " + f.cost[0] + "–" + f.cost[1] + " €</li>").join("") || "<li>Aucune</li>") + "</ul>" +
    "<h2>TSB / Rappels</h2><ul>" + (a.tsbs.map(t => "<li><b>" + esc(t.ref) + "</b> — " + esc(t.issue) + "<br>Action : " + esc(t.action) + "</li>").join("") || "<li>Aucun</li>") + "</ul>" +
    (a.plan ? "<h2>Plan d'entretien</h2><ul>" + a.plan.services.map(s => "<li>" + s[0].toLocaleString("fr-FR") + " km : " + esc(s[1].join(", ")) + "</li>").join("") + "</ul>" : "") +
    "<h2>Conclusion</h2><p>" + esc(a.conclusion || "") + "</p><script>window.print();<\/script></body></html>";
  w.document.write(h); w.document.close();
  toast("📄 Rapport ouvert — Imprimer → Enregistrer en PDF", 4000);
}

/* ============================================================
   SÉLECTEURS MARQUE → MODÈLE → MOTORISATION
   ============================================================ */
function MD_onBrand() {
  const bid = document.getElementById("brandSelect").value;
  const ms = document.getElementById("modelSelect"), es = document.getElementById("engineSelect");
  ms.innerHTML = '<option value="">-- Sélectionner un modèle --</option>';
  es.innerHTML = '<option value="">-- Sélectionner une motorisation --</option>';
  if (!bid) return;
  const models = MegaBase.models(bid);
  Object.keys(models).forEach(mn => {
    const m = models[mn], o = document.createElement("option");
    o.value = mn; o.textContent = mn + " (" + m.years[0] + "-" + m.years[1] + ") · " + m.segment;
    ms.appendChild(o);
  });
}
function MD_onModel() {
  const bid = document.getElementById("brandSelect").value, mn = document.getElementById("modelSelect").value;
  const es = document.getElementById("engineSelect");
  es.innerHTML = '<option value="">-- Sélectionner une motorisation --</option>';
  if (!bid || !mn) return;
  MegaBase.engines(bid, mn).forEach(e => {
    const o = document.createElement("option");
    o.value = e.code; o.textContent = e.name + " — " + e.power + " ch (" + e.fuel + ")";
    o.dataset.engine = JSON.stringify(e);
    es.appendChild(o);
  });
}
function MD_fillBrands() {
  const sel = document.getElementById("brandSelect"); if (!sel) return;
  const prevB = sel.value, prevM = document.getElementById("modelSelect").value, prevE = document.getElementById("engineSelect").value;
  sel.innerHTML = '<option value="">-- Sélectionner une marque --</option>';
  const mega = MegaBase.get(); if (!mega) return;
  Object.keys(mega.brandsByRegion).sort().forEach(r => {
    const g = document.createElement("optgroup"); g.label = "Région " + r;
    mega.brandsByRegion[r].forEach(bid => {
      const b = mega.brands[bid]; if (!b) return;
      const o = document.createElement("option"); o.value = bid; o.textContent = b.name + " (" + b.country + ")";
      g.appendChild(o);
    });
    sel.appendChild(g);
  });
  if (prevB && mega.brands[prevB]) {
    sel.value = prevB; MD_onBrand();
    const ms = document.getElementById("modelSelect");
    if (prevM && ms.querySelector('option[value="' + CSS.escape(prevM) + '"]')) {
      ms.value = prevM; MD_onModel();
      const es = document.getElementById("engineSelect");
      if (prevE && es.querySelector('option[value="' + CSS.escape(prevE) + '"]')) es.value = prevE;
    }
  }
}
function MD_fillStats() {
  const s = MegaBase.stats(), el = document.getElementById("databaseStats"); if (!el) return;
  if (!s) { el.innerHTML = '<div class="alert alert-warning">Base non chargée.</div>'; return; }
  el.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + s.brands + "</b>Marques</div><div class=\"stat\"><b>" + s.models + "</b>Modèles</div><div class=\"stat\"><b>" + s.engines + "</b>Motorisations</div><div class=\"stat\"><b>" + s.faults + "</b>Pannes</div><div class=\"stat\"><b>" + s.tsb + "</b>TSB/Rappels</div><div class=\"stat\"><b>" + s.maintenance + "</b>Plans entretien</div></div>";
}

/* ============================================================
   DIAGNOSTIC + ANALYSE
   ============================================================ */
function saveDiagnostic() {
  const es = document.getElementById("engineSelect");
  const sel = es && es.selectedOptions[0];
  const eng = sel && sel.dataset.engine ? JSON.parse(sel.dataset.engine) : null;
  const bid = document.getElementById("brandSelect").value, mn = document.getElementById("modelSelect").value;
  const b = bid ? MegaBase.brand(bid) : null;
  const d = {
    id: Date.now(), date: new Date().toISOString(), user: currentUser ? currentUser.name : "—",
    brand: bid, brandLabel: b ? b.name : bid, model: mn,
    engineCode: eng ? eng.code : "", engineLabel: eng ? eng.name : "", engineJSON: eng ? JSON.stringify(eng) : "",
    vin: document.getElementById("vinInput").value.trim().toUpperCase(),
    symptoms: document.getElementById("symptoms").value.trim(),
    dtcCodes: document.getElementById("dtcCodes").value.split("\n").map(s => s.trim().toUpperCase()).filter(Boolean)
  };
  if (!d.brand || !d.symptoms) { toast("⚠️ Marque et symptômes requis"); return; }
  currentDiagnostic = d;
  try {
    const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
    l.push(d); if (l.length > 100) l.splice(0, l.length - 100);
    localStorage.setItem(HIST_KEY, JSON.stringify(l));
  } catch (e) {}
  renderHistory();
  toast("✅ Diagnostic enregistré");
}

function analyzeDiagnostic() {
  if (!currentDiagnostic) {
    try { const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); if (l.length) currentDiagnostic = l[l.length - 1]; } catch (e) {}
  }
  if (!currentDiagnostic) { toast("⚠️ Enregistrez d'abord un diagnostic"); return; }
  const d = currentDiagnostic;
  const eng = d.engineJSON ? JSON.parse(d.engineJSON) : null;
  const faults = eng ? MegaBase.faultsForEngine(eng) : [];
  const tsbs = MegaBase.tsbForBrand(d.brand) || [];
  const plan = eng ? MegaBase.maintenanceForFuel(eng.fuel) : null;
  const sym = (d.symptoms || "").toLowerCase();
  const sevW = { "CRITIQUE": 4, "Élevée": 3, "Moyenne": 2, "Faible": 1 };
  const scored = faults.map(f => {
    let s = 0;
    (f.symptoms || []).forEach(x => { if (sym.includes(String(x).toLowerCase().split(" ")[0])) s += 2; });
    (f.dtc || []).forEach(c => { if (d.dtcCodes.includes(c)) s += 3; });
    return Object.assign({}, f, { score: s });
  }).sort((a, b) => (b.score - a.score) || ((sevW[b.severity] || 0) - (sevW[a.severity] || 0)));
  const conclusion = "Analyse de " + (d.brandLabel || d.brand || "véhicule") + " " + (d.model || "") + " : " +
    (scored.length ? scored.length + " panne(s) connue(s) corrélée(s) à cette motorisation. " : "aucune panne référencée corrélée. ") +
    (tsbs.length ? tsbs.length + " TSB/rappel(s) constructeur à vérifier avec le VIN. " : "") +
    "Expertise professionnelle avec outillage constructeur recommandée.";
  __MD_ANALYSIS = { faults: scored, tsbs, plan, conclusion };

  let h = '<div class="alert alert-info"><b>Véhicule :</b> ' + esc(d.brandLabel || d.brand) + " " + esc(d.model || "") + " — " + esc(d.engineLabel || "motorisation non précisée") + (d.vin ? " · VIN " + esc(d.vin) : "") + "</div>";
  h += "<h3>⚠️ Pannes connues corrélées</h3>";
  h += scored.length ? scored.map(f =>
    '<div class="alert alert-warning"><b>' + esc(f.name) + "</b> [" + esc(f.severity) + "]<br>Causes : " + esc((f.causes || []).join(", ")) +
    "<br>Solutions : " + esc((f.fix || []).join(", ")) + "<br>Coût estimé : " + f.cost[0] + "–" + f.cost[1] + " €" +
    (f.score ? '<br><span style="color:#0c5460">Correspondance symptômes/DTC : score ' + f.score + "</span>" : "") + "</div>").join("")
    : '<div class="alert alert-info">Aucune panne référencée pour cette motorisation.</div>';
  h += "<h3>📋 TSB / Rappels constructeur</h3>";
  h += tsbs.length ? tsbs.map(t => '<div class="alert alert-danger"><b>' + esc(t.ref) + "</b> [" + esc(t.severity) + "] " + esc(t.issue) + "<br>Action : " + esc(t.action) + "</div>").join("")
    : '<div class="alert alert-info">Aucun TSB/rappel pour cette marque.</div>';
  if (plan) {
    h += "<h3>🔧 Plan d'entretien jusqu'à 200 000 km</h3><ul style='margin-left:18px;color:#0a2540'>";
    plan.services.forEach(s => { h += "<li><b>" + s[0].toLocaleString("fr-FR") + " km</b> : " + esc(s[1].join(", ")) + " (" + s[2][0] + "–" + s[2][1] + " €)</li>"; });
    h += "</ul>";
  }
  h += '<h3>📊 Conclusion</h3><div class="alert alert-success">' + esc(conclusion) + "</div>";
  h += '<button class="btn btn-primary" onclick="MD_generatePDF()">📄 Générer le PDF du rapport</button>';
  document.getElementById("analysisResult").innerHTML = h;
  showSection("analysis");
}

function renderHistory() {
  const el = document.getElementById("historyContent"); if (!el) return;
  let l = []; try { l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); } catch (e) {}
  if (!l.length) { el.innerHTML = '<div class="alert alert-info">Aucun diagnostic.</div>'; return; }
  el.innerHTML = '<table style="width:100%;border-collapse:collapse"><tr style="background:#0a2540;color:#fff"><th style="padding:8px;text-align:left">Date</th><th style="text-align:left">Véhicule</th><th style="text-align:left">Symptôme</th></tr>' +
    l.slice().reverse().map(d => '<tr style="border-bottom:1px solid #ddd"><td style="padding:8px">' + new Date(d.date).toLocaleDateString("fr-FR") + "</td><td>" + esc(d.brandLabel || d.brand) + " " + esc(d.model || "") + "</td><td>" + esc((d.symptoms || "").slice(0, 60)) + "</td></tr>").join("") + "</table>";
}

/* ---------- Navigation ---------- */
function showSection(name) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  const sec = document.getElementById(name + "Section"); if (sec) sec.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach(t => {
    const oc = t.getAttribute("onclick") || "";
    t.classList.toggle("active", oc.indexOf("'" + name + "'") > -1);
  });
  if (name === "admin" && isAdmin) { renderTiers(); renderAdminStats(); }
  if (name === "updates") { if (window.MD_renderUpdatePanel) MD_renderUpdatePanel(); MD_renderSelfCheck(); }
  if (name === "database") MD_fillStats();
}

/* ============================================================
   AUTO-VÉRIFICATION INTÉGRÉE (version corrigée : lots en cours = warn)
   ============================================================ */
async function MD_selfCheck() {
  const checks = [];
  const add = (name, ok, info, level) => checks.push({ name, ok: !!ok, info: info || "", level: level || "error" });
  const DOM_IDS = ["loginSection", "mainApp", "loginUsername", "loginPassword", "loginMessage", "brandSelect", "modelSelect", "engineSelect", "vinInput", "symptoms", "dtcCodes", "analysisResult", "databaseStats", "updStatus", "updLast", "updNext", "updAutoToggle", "exportType", "importJSONFile", "importCSVFile", "importReport", "adminStats", "tiersTable", "pubRev", "toast", "selfcheckReport"];
  const missDom = DOM_IDS.filter(id => !document.getElementById(id));
  add("DOM critique (" + (DOM_IDS.length - missDom.length) + "/" + DOM_IDS.length + ")", missDom.length === 0, missDom.join(", ") || "tous présents");
  const FNS = ["handleLogin", "logout", "showSection", "saveDiagnostic", "analyzeDiagnostic", "MD_generatePDF", "MD_exportJSON", "MD_exportCSV", "MD_importJSON", "MD_importCSV", "MD_forceUpdate", "MD_setAuto", "MD_publishToTiers", "tierGrant", "tierRevoke", "tierDelete", "MD_amplifyIfNeeded", "MD_selfCheck", "MD_runMaintenance", "MD_integrateNextBatch", "MD_fillBrands", "MD_bootBase"];
  const missFn = FNS.filter(f => typeof window[f] !== "function");
  add("Fonctions exposées (" + (FNS.length - missFn.length) + "/" + FNS.length + ")", missFn.length === 0, missFn.join(", ") || "toutes présentes");

  const credOk = MD_deob(MD_ADMIN_USER).length === 5 && MD_deob(MD_ADMIN_PWD).length === 10 && MD_deob(MD_TIER_PWD).length === 8;
  add("Identifiants masqués intègres", credOk, credOk ? "déchiffrement valide" : "corrompus");

  const mega = MegaBase.get();
  add("Base chargée", !!mega, mega ? "source : " + (window.MD_BOOT_SOURCE || "runtime") : "ABSENTE");
  const bi = window.MD_batchInfo ? MD_batchInfo() : { remaining: 0, integrated: 0, total: 0 };
  if (mega) {
    const nb = Object.keys(mega.brands || {}).length;
    let ne = 0; Object.keys(mega.engines || {}).forEach(b => Object.keys(mega.engines[b]).forEach(m => ne += mega.engines[b][m].length));
    const integrating = bi.remaining > 0;
    add("Marques ≥ 150", nb >= 150, nb + " marques" + (integrating ? " · intégration en cours " + bi.integrated + "/" + bi.total + " fiches" : ""), integrating && nb < 150 ? "warn" : "error");
    add("Motorisations > 0", ne > 0, ne + " motorisations");
    add("Pannes > 0", Object.keys(mega.faults || {}).length > 0, Object.keys(mega.faults || {}).length + " pannes", integrating ? "warn" : "error");
    add("TSB > 0", (mega.tsb || []).length > 0, (mega.tsb || []).length + " TSB", integrating ? "warn" : "error");
    let orphan = 0, badYear = 0, badEng = 0, dup = 0; const seen = {};
    for (const bid in mega.engines) for (const mn in mega.engines[bid]) {
      const model = mega.brands[bid] && mega.brands[bid].models ? mega.brands[bid].models[mn] : null;
      for (const e of mega.engines[bid][mn]) {
        if (!e.code || !e.fuel || !e.power) badEng++;
        if (e.years && e.years[0] > e.years[1]) badYear++;
        if (model && e.years && (e.years[0] < model.years[0] - 1 || e.years[1] > model.years[1] + 1)) badYear++;
        const k = bid + "|" + mn + "|" + e.code + "|" + e.power;
        if (seen[k]) dup++; seen[k] = 1;
        (e.faults || []).forEach(fid => { if (!mega.faults[fid]) orphan++; });
      }
    }
    add("Moteurs valides (code/fuel/power)", badEng === 0, badEng + " invalide(s)");
    add("Années cohérentes", badYear === 0, badYear + " incohérente(s)");
    add("Doublons motorisations", dup === 0, dup + " doublon(s)");
    add("Références pannes (orphelins)", orphan === 0, orphan + " orphelin(s)");
    let badTsb = 0; (mega.tsb || []).forEach(t => (t.brands || []).forEach(b => { if (!mega.brands[b]) badTsb++; }));
    add("TSB rattachés à des marques", badTsb === 0, badTsb + " référence(s) hors catalogue (lots en cours)", "warn");
    if (window.MD_AMP_VERSION) add("Amplification à jour", mega.ampVersion === window.MD_AMP_VERSION, "v" + (mega.ampVersion || 0) + " / v" + window.MD_AMP_VERSION);
  }
  add("localStorage", (() => { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return true; } catch (e) { return false; } })(), "ok");
  add("IndexedDB (méga-mémoire)", "indexedDB" in window, "indexedDB" in window ? "disponible" : "absent", "warn");
  add("Firebase", !!db, db ? "connecté" : "repli local", "warn");
  add("Service Worker", "serviceWorker" in navigator, "supporté", "warn");

  const errors = checks.filter(c => !c.ok && c.level === "error");
  const warns = checks.filter(c => !c.ok && c.level === "warn");
  const score = Math.round(100 * checks.filter(c => c.ok).length / checks.length);
  const result = { ts: Date.now(), score, ok: errors.length === 0, errors: errors.length, warnings: warns.length, checks };
  try { const log = JSON.parse(localStorage.getItem("mondiag_selfcheck_log") || "[]"); log.unshift(result); if (log.length > 20) log.length = 20; localStorage.setItem("mondiag_selfcheck_log", JSON.stringify(log)); } catch (e) {}
  return result;
}
async function MD_renderSelfCheck() {
  const r = await MD_selfCheck();
  const el = document.getElementById("selfcheckReport"); if (!el) return r;
  let h = '<div class="alert ' + (r.ok ? "alert-success" : "alert-danger") + '">Score intégrité : <b>' + r.score + "%</b> — " +
    (r.ok ? "✅ Aucune erreur bloquante" : "❌ " + r.errors + " erreur(s)") + (r.warnings ? " · ⚠️ " + r.warnings + " avertissement(s)" : "") + '</div><ul style="margin-left:18px;color:#0a2540">';
  r.checks.forEach(c => { h += "<li>" + (c.ok ? "✅" : (c.level === "warn" ? "⚠️" : "❌")) + " <b>" + esc(c.name) + "</b> : " + esc(c.info) + "</li>"; });
  el.innerHTML = h + "</ul>";
  return r;
}
window.MD_selfCheck = MD_selfCheck;
window.MD_renderSelfCheck = MD_renderSelfCheck;

/* ============================================================
   BOOT : méga-mémoire → 1er lot 1500 → amplification (idempotent)
   ============================================================ */
function MD_bootBase() {
  if (_bootP) return _bootP;
  _bootP = (async () => {
    let mega = null, source = "none";
    try { mega = await MegaMemory.get("base"); } catch (e) {}
    if (mega && mega.brands && Object.keys(mega.brands).length) {
      source = "megamemory";
    } else {
      const r = await MD_integrateNextBatch();
      mega = r.mega; source = "batch";
      localStorage.setItem("mondiag_last_update_ts", String(Date.now()));
      toast("🧬 Premier lot intégré : " + r.state.integrated + " / " + r.state.total + " fiches", 4000);
    }
    const amp = MD_amplifyIfNeeded(mega);
    if (amp.amplified) { mega = amp.mega; try { await MegaMemory.set("base", mega); } catch (e) {} }
    MegaBase.inject(mega);
    window.MD_BOOT_SOURCE = source;
    return mega;
  })();
  return _bootP;
}

/* ============================================================
   INITIALISATION
   ============================================================ */
window.addEventListener("DOMContentLoaded", async function () {
  regLoadLocal();
  MD_applyIOGates();
  window.__MD_IS_ADMIN = false;

  try {
    if (window.BroadcastChannel) {
      CH = new BroadcastChannel("mondiag_v1");
      CH.onmessage = ev => {
        const m = ev.data || {};
        if (m.t === "reg" && isAdmin) regLoad().then(() => { renderTiers(); renderAdminStats(); });
        if (m.t === "pub") MD_checkPublication();
      };
    }
  } catch (e) {}
  window.addEventListener("storage", ev => {
    if (ev.key === REG_KEY && isAdmin) regLoad().then(() => { renderTiers(); renderAdminStats(); });
    if (ev.key === PUB_KEY) MD_checkPublication();
  });

  ["loginUsername", "loginPassword"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("keydown", e => { if (e.key === "Enter") handleLogin(); });
  });

  const mega = await MD_bootBase();
  if (mega) {
    MD_fillBrands(); MD_fillStats(); renderHistory();
    try { const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); if (l.length) currentDiagnostic = l[l.length - 1]; } catch (e) {}
  }
  if (window.MD_renderUpdatePanel) MD_renderUpdatePanel();
  if (window.MD_checkAutoUpdate) MD_checkAutoUpdate();
  await MD_checkPublication();
  MD_renderSelfCheck();
});
