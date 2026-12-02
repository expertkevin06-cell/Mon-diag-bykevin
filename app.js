// ============================================================
// MON DIAG — app.js v11 (COMPLET)
//  • Admin : Kevin83600  |  Tiers : prénom + Expert83
//  • Import/Export RÉSERVÉS ADMIN (gate programmatique)
//  • Générateur PDF accessible à TOUS (admin + tiers)
//  • Gestionnaire de mise à jour + diffusion aux tiers (rev)
//  • Contrôle / révocation des tiers par l'admin (temps réel)
// ============================================================

/* ---------- Configuration Firebase ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",
  authDomain: "diag-kevin.firebaseapp.com",
  projectId: "diag-kevin",
  storageBucket: "diag-kevin.appspot.com",
  messagingSenderId: "7479720363",
  appId: "1:7479720363:web:05c047578987e9da43baee"
};
let db = null;
try { firebase.initializeApp(firebaseConfig); db = firebase.firestore(); }
catch (e) { console.warn("Firebase indisponible, mode local :", e.message); }

/* ---------- Constantes ---------- */
const ADMIN_PASSWORD = "Kevin83600";
const TIER_PASSWORD  = "Expert83";
const REG_KEY = "mondiag_tiers_v1";
const PUB_KEY = "mondiag_pub_v1";
const REV_KEY = "mondiag_rev_local";
const MEGA_CACHE_KEY = "mondiag_megabase_v1";

/* ---------- État ---------- */
let currentUser = null;
let isAdmin = false;
let isTier  = false;
let currentDiagnostic = null;
let __MD_ANALYSIS = null;
let REG = { users: [], log: [] };
let PUB = { rev: 0, ts: 0, note: "" };
let CH  = null;
let tierWatchdog = null;

/* ---------- Utils ---------- */
function slug(s){ return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""); }
function toast(msg){ if (window.MD_toast) MD_toast(msg); else alert(msg); }
function bcast(m){ try { if (CH) CH.postMessage(m); } catch(e){} }
function regLog(a){ REG.log.unshift({ ts: Date.now(), a: a }); if (REG.log.length > 80) REG.log.length = 80; }

/* ============================================================
   REGISTRE DES TIERS + PUBLICATION (Firestore avec repli local)
   ============================================================ */
function regLoadLocal(){
  try { const r = JSON.parse(localStorage.getItem(REG_KEY)); if (r && r.users) REG = r; } catch(e){}
  try { const p = JSON.parse(localStorage.getItem(PUB_KEY)); if (p) PUB = p; } catch(e){}
}
function regSaveLocal(){
  localStorage.setItem(REG_KEY, JSON.stringify(REG));
  localStorage.setItem(PUB_KEY, JSON.stringify(PUB));
  bcast({ t: "reg" });
}
async function regLoad(){
  regLoadLocal();
  if (db) {
    try {
      const snap = await db.collection("tiers").get();
      const users = [];
      snap.forEach(d => users.push(Object.assign({ id: d.id }, d.data())));
      if (users.length) REG.users = users;
      const meta = await db.collection("meta").doc("publication").get();
      if (meta.exists) PUB = meta.data();
    } catch(e){ /* repli local déjà chargé */ }
  }
  return REG;
}
async function regSave(){
  regSaveLocal();
  if (db) {
    try {
      const batch = db.batch();
      REG.users.forEach(u => batch.set(db.collection("tiers").doc(u.id), u));
      batch.set(db.collection("meta").doc("publication"), PUB);
      await batch.commit();
    } catch(e){ console.warn("Sync Firestore échouée :", e.message); }
  }
}

/* ---------- Connexion tiers (prénom + Expert83) ---------- */
async function tierLogin(firstname){
  const name = String(firstname || "").trim();
  if (name.length < 2) return { ok:false, msg:"Prénom invalide (2 caractères min)." };
  await regLoad();
  const id = slug(name);
  let u = REG.users.find(x => x.id === id);
  if (!u) {
    u = { id, name, status:"pending", ts:Date.now(), at:null };
    REG.users.push(u);
    regLog("Demande d'accès : " + name);
    await regSave();
    return { ok:false, pending:true, msg:"📨 Demande envoyée à l'administrateur. Vous serez notifié dès validation." };
  }
  if (u.status === "pending")  return { ok:false, pending:true, msg:"⏳ Demande en attente de validation par l'administrateur." };
  if (u.status === "granted")  { u.at = Date.now(); regLog("Connexion tiers : " + name); await regSave(); return { ok:true, user:u }; }
  return { ok:false, msg:"🚫 Accès " + (u.status === "revoked" ? "RÉVOQUÉ" : "REFUSÉ") + " par l'administrateur." };
}

/* ---------- Authentification ---------- */
async function handleLogin(){
  const uEl = document.getElementById("loginUsername");
  const pEl = document.getElementById("loginPassword");
  const msg = document.getElementById("loginMessage");
  const username = (uEl.value || "").trim();
  const password = pEl.value || "";
  if (!username || !password) { msg.innerHTML = '<div class="alert alert-danger">Champs requis</div>'; return; }

  const idn = username.toLowerCase();
  if (idn === "admin" || idn === "kevin") {
    if (password !== ADMIN_PASSWORD) { msg.innerHTML = '<div class="alert alert-danger">Mot de passe administrateur incorrect</div>'; return; }
    currentUser = { id:"admin", name:"Administrateur", role:"admin" };
    isAdmin = true; isTier = false;
    enterApp(); return;
  }
  if (password !== TIER_PASSWORD) { msg.innerHTML = '<div class="alert alert-danger">Mot de passe tiers incorrect</div>'; return; }
  const r = await tierLogin(username);
  if (r.ok) {
    currentUser = { id:r.user.id, name:r.user.name, role:"tier" };
    isAdmin = false; isTier = true;
    enterApp();
  } else {
    msg.innerHTML = '<div class="alert alert-' + (r.pending ? "warning" : "danger") + '">' + r.msg + '</div>';
  }
}

async function showAccessRequest(){
  const name = prompt("Votre prénom (pour la demande d'accès) :");
  if (!name) return;
  const pwd = prompt("Mot de passe tiers :");
  if (pwd !== TIER_PASSWORD) { toast("❌ Mot de passe tiers incorrect"); return; }
  const r = await tierLogin(name);
  toast(r.ok ? "✅ Accès accordé" : r.msg);
}

function enterApp(){
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("currentUserDisplay").textContent = currentUser.name;
  const badge = document.getElementById("userBadge");
  badge.textContent = isAdmin ? "Administrateur" : "Tiers (lecture seule)";
  badge.style.background = isAdmin ? "#ffd700" : "#28a745";
  badge.style.color = isAdmin ? "#0a2540" : "#fff";
  document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !isAdmin));
  MD_applyIOGates();
  if (isAdmin) { renderTiers(); renderAdminStats(); }
  if (isTier) startTierWatchdog();
  MD_checkPublication();
}

function logout(){
  currentUser = null; isAdmin = false; isTier = false;
  if (tierWatchdog) { clearInterval(tierWatchdog); tierWatchdog = null; }
  document.getElementById("mainApp").classList.add("hidden");
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("loginMessage").innerHTML = "";
}

/* ---------- Watchdog tiers : révocation en temps réel ---------- */
function startTierWatchdog(){
  if (tierWatchdog) clearInterval(tierWatchdog);
  tierWatchdog = setInterval(async () => {
    if (!isTier || !currentUser) return;
    await regLoad();
    const u = REG.users.find(x => x.id === currentUser.id);
    if (!u || u.status !== "granted") {
      toast("🚫 Accès révoqué par l'administrateur. Déconnexion.");
      logout();
    }
  }, 12000);
}

/* ============================================================
   SUPERVISION ADMIN : contrôle + révocation des tiers
   ============================================================ */
function renderAdminStats(){
  const el = document.getElementById("adminStats");
  if (!el) return;
  const g = REG.users.filter(u => u.status === "granted").length;
  const p = REG.users.filter(u => u.status === "pending").length;
  const r = REG.users.filter(u => u.status === "revoked" || u.status === "denied").length;
  el.innerHTML =
    '<div class="stat-grid">' +
    '<div class="stat"><b>' + g + '</b>Autorisés</div>' +
    '<div class="stat"><b>' + p + '</b>En attente</div>' +
    '<div class="stat"><b>' + r + '</b>Révoqués/Refusés</div>' +
    '<div class="stat"><b>' + (PUB.rev || 0) + '</b>Révision diffusée</div>' +
    '</div>';
  const pr = document.getElementById("pubRev");
  if (pr) pr.textContent = "Révision actuelle : " + (PUB.rev || 0);
}

function renderTiers(){
  const el = document.getElementById("tiersTable");
  if (!el) return;
  if (!REG.users.length) { el.innerHTML = '<div class="alert alert-info">Aucun tiers enregistré.</div>'; return; }
  let html = '<table style="width:100%;border-collapse:collapse;margin-top:10px">' +
    '<tr style="background:#0a2540;color:#fff"><th style="padding:8px">Prénom</th><th>Statut</th><th>Demande</th><th>Dernière connexion</th><th>Actions</th></tr>';
  REG.users.forEach(u => {
    const st = u.status === "granted" ? "✅ Autorisé" : u.status === "pending" ? "⏳ En attente" : "🚫 Révoqué";
    const color = u.status === "granted" ? "#28a745" : u.status === "pending" ? "#856404" : "#dc3545";
    html += '<tr style="border-bottom:1px solid #ddd">' +
      '<td style="padding:8px"><strong>' + u.name + '</strong></td>' +
      '<td style="color:' + color + ';font-weight:700">' + st + '</td>' +
      '<td>' + new Date(u.ts).toLocaleDateString("fr-FR") + '</td>' +
      '<td>' + (u.at ? new Date(u.at).toLocaleDateString("fr-FR") : "—") + '</td>' +
      '<td>' +
        (u.status !== "granted"
          ? '<button class="btn btn-success" style="padding:6px 12px" onclick="tierGrant(\'' + u.id + '\')">Autoriser</button>'
          : '<button class="btn btn-danger" style="padding:6px 12px" onclick="tierRevoke(\'' + u.id + '\')">Révoquer</button>') +
        ' <button class="btn btn-secondary" style="padding:6px 12px" onclick="tierDelete(\'' + u.id + '\')">Supprimer</button>' +
      '</td></tr>';
  });
  html += '</table>';
  el.innerHTML = html;
}

async function tierGrant(id){
  await regLoad();
  const u = REG.users.find(x => x.id === id);
  if (!u) return;
  u.status = "granted"; u.at = null;
  regLog("Accès autorisé : " + u.name);
  await regSave(); renderTiers(); renderAdminStats();
  toast("✅ Accès autorisé pour " + u.name);
}
async function tierRevoke(id){
  await regLoad();
  const u = REG.users.find(x => x.id === id);
  if (!u) return;
  u.status = "revoked";
  regLog("Accès révoqué : " + u.name);
  await regSave(); renderTiers(); renderAdminStats();
  toast("🚫 Accès révoqué pour " + u.name);
}
async function tierDelete(id){
  await regLoad();
  const u = REG.users.find(x => x.id === id);
  REG.users = REG.users.filter(x => x.id !== id);
  regLog("Tiers supprimé : " + (u ? u.name : id));
  await regSave(); renderTiers(); renderAdminStats();
  toast("🗑️ Tiers supprimé");
}

/* ============================================================
   GESTIONNAIRE DE MISE À JOUR + DIFFUSION AUX TIERS
   ============================================================ */
async function MD_publishToTiers(note){
  if (!isAdmin) { toast("❌ Diffusion réservée à l'administrateur"); return; }
  PUB.rev = (PUB.rev || 0) + 1;
  PUB.ts = Date.now();
  PUB.note = note || "";
  await regSave();
  bcast({ t: "pub", rev: PUB.rev });
  renderAdminStats();
  toast("📡 Base diffusée aux tiers — révision " + PUB.rev);
}
function MD_publishPrompt(){
  const note = prompt("Note de diffusion (optionnel) :", "Mise à jour base");
  if (note === null) return;
  MD_publishToTiers(note);
}
async function MD_checkPublication(){
  await regLoad();
  const local = parseInt(localStorage.getItem(REV_KEY) || "0", 10);
  if ((PUB.rev || 0) > local) {
    localStorage.setItem(REV_KEY, String(PUB.rev));
    localStorage.removeItem(MEGA_CACHE_KEY); // force rechargement des data/
    toast("🔄 Mise à jour diffusée (rév " + PUB.rev + ") — rechargement…");
    setTimeout(() => location.reload(), 900);
    return true;
  }
  return false;
}

/* ============================================================
   GATES : IMPORT / EXPORT RÉSERVÉS ADMIN
   ============================================================ */
function MD_applyIOGates(){
  if (window.__MD_IO_GATED) return;
  const eJ = window.MD_exportJSON, eC = window.MD_exportCSV, iJ = window.MD_importJSON, iC = window.MD_importCSV;
  window.MD_exportJSON = function(){ if (!isAdmin) { toast("❌ Export réservé à l'administrateur"); return; } return eJ && eJ(); };
  window.MD_exportCSV  = function(){ if (!isAdmin) { toast("❌ Export réservé à l'administrateur"); return; } return eC && eC(); };
  window.MD_importJSON = function(el){ if (!isAdmin) { toast("❌ Import réservé à l'administrateur"); if(el) el.value=""; return; } return iJ && iJ(el); };
  window.MD_importCSV  = function(el){ if (!isAdmin) { toast("❌ Import réservé à l'administrateur"); if(el) el.value=""; return; } return iC && iC(el); };
  window.__MD_IO_GATED = true;
}

/* ============================================================
   GÉNÉRATEUR PDF — ACCESSIBLE À TOUS (admin + tiers)
   ============================================================ */
function MD_generatePDF(){
  const d = currentDiagnostic;
  if (!d) { toast("❌ Enregistrez / analysez d'abord un diagnostic"); return; }
  const a = __MD_ANALYSIS || { faults:[], tsbs:[], plan:null };

  if (window.jspdf && window.jspdf.jsPDF) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit:"mm", format:"a4" });
    const W = 210, M = 14; let y = 16;
    const line = (txt, size, style, color) => {
      doc.setFontSize(size || 10); doc.setFont("helvetica", style || "normal");
      if (color) doc.setTextColor(color[0], color[1], color[2]); else doc.setTextColor(30,30,30);
      const parts = doc.splitTextToSize(txt, W - 2*M);
      parts.forEach(p => {
        if (y > 280) { doc.addPage(); y = 16; }
        doc.text(p, M, y); y += (size || 10) * 0.45;
      });
      y += 1.5;
    };
    doc.setFillColor(10,37,64); doc.rect(0,0,W,12,"F");
    doc.setTextColor(255,255,255); doc.setFontSize(14); doc.setFont("helvetica","bold");
    doc.text("MON DIAG — RAPPORT DE DIAGNOSTIC", M, 8);
    doc.setTextColor(30,30,30); y = 20;
    line("Date : " + new Date().toLocaleString("fr-FR") + "   |   Émis par : " + (currentUser ? currentUser.name : "—"), 9);
    line("VÉHICULE", 12, "bold", [255,107,53]);
    line("Marque/Modèle : " + (d.brandLabel || d.brand) + " " + (d.model || "") + "   Motorisation : " + (d.engineLabel || d.engineCode || "—"), 10);
    if (d.vin) line("VIN : " + d.vin, 10);
    line("SYMPTÔMES", 12, "bold", [255,107,53]);
    line(d.symptoms || "—", 10);
    if (d.dtcCodes && d.dtcCodes.length) { line("CODES DÉFAUT (DTC)", 12, "bold", [255,107,53]); line(d.dtcCodes.join(", "), 10); }
    line("PANNES CONNUES CORRÉLÉES", 12, "bold", [255,107,53]);
    if (a.faults.length) a.faults.forEach(f => {
      line("• " + f.name + "  [" + f.severity + "]", 10, "bold");
      line("   Causes : " + (f.causes||[]).join(", "), 9);
      line("   Solutions : " + (f.fix||[]).join(", "), 9);
      line("   Coût estimé : " + f.cost[0] + "-" + f.cost[1] + " €", 9);
    }); else line("Aucune panne référencée pour cette motorisation.", 10);
    line("TSB / RAPPELS CONSTRUCTEUR", 12, "bold", [255,107,53]);
    if (a.tsbs.length) a.tsbs.forEach(t => { line("• " + t.ref + " — " + t.issue + " [" + t.severity + "]", 10); line("   Action : " + t.action, 9); });
    else line("Aucun TSB/rappel corrélé.", 10);
    if (a.plan) {
      line("PLAN D'ENTRETIEN JUSQU'À 200 000 KM", 12, "bold", [255,107,53]);
      a.plan.services.forEach(s => line("• " + s[0].toLocaleString("fr-FR") + " km : " + s[1].join(", ") + "  (" + s[2][0] + "-" + s[2][1] + " €)", 9));
    }
    line("CONCLUSION", 12, "bold", [255,107,53]);
    line(a.conclusion || "Analyse générée par Mon Diag. Expertise professionnelle recommandée.", 10);
    doc.save("MonDiag_Rapport_" + (d.model || "vehicule") + "_" + Date.now() + ".pdf");
    toast("✅ PDF généré et téléchargé");
  } else {
    MD_pdfFallbackPrint(d, a);
  }
}
function MD_pdfFallbackPrint(d, a){
  const w = window.open("", "_blank");
  if (!w) { toast("❌ Fenêtre bloquée"); return; }
  let html = "<html><head><title>Mon Diag — Rapport</title><style>body{font-family:Arial;padding:24px}h1{color:#0a2540}h2{color:#ff6b35;border-bottom:2px solid #ff6b35}</style></head><body>";
  html += "<h1>MON DIAG — RAPPORT DE DIAGNOSTIC</h1>";
  html += "<p>Date : " + new Date().toLocaleString("fr-FR") + " | Émis par : " + (currentUser?currentUser.name:"—") + "</p>";
  html += "<h2>Véhicule</h2><p>" + (d.brandLabel||d.brand) + " " + (d.model||"") + " — " + (d.engineLabel||d.engineCode||"") + (d.vin?"<br>VIN : "+d.vin:"") + "</p>";
  html += "<h2>Symptômes</h2><p>" + (d.symptoms||"—") + "</p>";
  if (d.dtcCodes && d.dtcCodes.length) html += "<h2>Codes DTC</h2><p>" + d.dtcCodes.join(", ") + "</p>";
  html += "<h2>Pannes connues</h2><ul>" + (a.faults.map(f => "<li><b>"+f.name+" ["+f.severity+"]</b><br>Causes : "+(f.causes||[]).join(", ")+"<br>Solutions : "+(f.fix||[]).join(", ")+"<br>Coût : "+f.cost[0]+"-"+f.cost[1]+" €</li>").join("") || "<li>Aucune</li>") + "</ul>";
  html += "<h2>TSB / Rappels</h2><ul>" + (a.tsbs.map(t => "<li><b>"+t.ref+"</b> — "+t.issue+"<br>Action : "+t.action+"</li>").join("") || "<li>Aucun</li>") + "</ul>";
  if (a.plan) html += "<h2>Plan d'entretien</h2><ul>" + a.plan.services.map(s => "<li>"+s[0].toLocaleString("fr-FR")+" km : "+s[1].join(", ")+"</li>").join("") + "</ul>";
  html += "<h2>Conclusion</h2><p>" + (a.conclusion||"") + "</p>";
  html += "<script>window.print();<\/script></body></html>";
  w.document.write(html); w.document.close();
  toast("📄 Rapport ouvert — utilisez Imprimer → PDF");
}

/* ============================================================
   DIAGNOSTIC + ANALYSE (MegaBase)
   ============================================================ */
function saveDiagnostic(){
  const esel = document.getElementById("engineSelect");
  const eng = esel && esel.selectedOptions[0] ? JSON.parse(esel.selectedOptions[0].dataset.engine || "null") : null;
  const bid = document.getElementById("brandSelect").value;
  const mn  = document.getElementById("modelSelect").value;
  const d = {
    id: Date.now(), date: new Date().toISOString(),
    user: currentUser ? currentUser.name : "—",
    brand: bid, brandLabel: bid ? MegaBase.brand(bid).name : "",
    model: mn,
    engineCode: eng ? eng.code : "", engineLabel: eng ? eng.name : "",
    engineJSON: eng ? JSON.stringify(eng) : "",
    vin: document.getElementById("vinInput").value.trim(),
    symptoms: document.getElementById("symptoms").value.trim(),
    dtcCodes: document.getElementById("dtcCodes").value.split("\n").map(s=>s.trim()).filter(Boolean)
  };
  if (!d.brand || !d.symptoms) { toast("⚠️ Marque et symptômes requis"); return; }
  currentDiagnostic = d;
  const list = JSON.parse(localStorage.getItem("mondiag_history") || "[]");
  list.push(d); localStorage.setItem("mondiag_history", JSON.stringify(list));
  toast("✅ Diagnostic enregistré");
}

function analyzeDiagnostic(){
  if (!currentDiagnostic) { toast("⚠️ Enregistrez d'abord le diagnostic"); return; }
  const d = currentDiagnostic;
  const engine = d.engineJSON ? JSON.parse(d.engineJSON) : null;
  const faults = engine ? MegaBase.faultsForEngine(engine) : [];
  const tsbs = MegaBase.tsbForBrand(d.brand) || [];
  const plan = engine ? MegaBase.maintenanceForFuel(engine.fuel) : null;

  // Filtre par symptômes/DTC saisis
  const sym = (d.symptoms || "").toLowerCase();
  const scored = faults.map(f => {
    let s = 0;
    (f.symptoms||[]).forEach(x => { if (sym.includes(x.toLowerCase().split(" ")[0])) s += 2; });
    (f.dtc||[]).forEach(c => { if (d.dtcCodes.includes(c)) s += 3; });
    return Object.assign({}, f, { score: s });
  }).sort((a,b) => b.score - a.score);

  const conclusion = "Analyse de " + (d.brandLabel||"") + " " + (d.model||"") + " : " +
    (scored.length ? scored.length + " panne(s) connue(s) corrélée(s). " : "aucune panne référencée corrélée. ") +
    (tsbs.length ? tsbs.length + " TSB/rappel(s) constructeur à vérifier. " : "") +
    "Expertise professionnelle recommandée.";

  __MD_ANALYSIS = { faults: scored, tsbs: tsbs, plan: plan, conclusion: conclusion };

  let html = '<div class="alert alert-info"><strong>Véhicule :</strong> ' + (d.brandLabel||"") + ' ' + (d.model||"") + ' — ' + (d.engineLabel||"") + '</div>';
  html += '<h3>⚠️ Pannes connues corrélées</h3>';
  html += scored.length ? scored.map(f =>
      '<div class="alert alert-warning"><strong>' + f.name + '</strong> [' + f.severity + ']<br>' +
      'Causes : ' + (f.causes||[]).join(", ") + '<br>Solutions : ' + (f.fix||[]).join(", ") + '<br>Coût : ' + f.cost[0] + '-' + f.cost[1] + ' €</div>'
    ).join("") : '<div class="alert alert-info">Aucune panne référencée.</div>';
  html += '<h3>📋 TSB / Rappels</h3>';
  html += tsbs.length ? tsbs.map(t =>
      '<div class="alert alert-danger"><strong>' + t.ref + '</strong> [' + t.severity + '] ' + t.issue + '<br>Action : ' + t.action + '</div>'
    ).join("") : '<div class="alert alert-info">Aucun TSB/rappel.</div>';
  if (plan) {
    html += '<h3>🔧 Plan d\'entretien (jusqu\'à 200 000 km)</h3><ul>';
    plan.services.forEach(s => { html += '<li><strong>' + s[0].toLocaleString("fr-FR") + ' km</strong> : ' + s[1].join(", ") + ' (' + s[2][0] + '-' + s[2][1] + ' €)</li>'; });
    html += '</ul>';
  }
  html += '<h3>📊 Conclusion</h3><div class="alert alert-success">' + conclusion + '</div>';
  html += '<button class="btn btn-primary" onclick="MD_generatePDF()">📄 Générer le PDF du rapport</button>';

  document.getElementById("analysisResult").innerHTML = html;
  showSection("analysis");
}

/* ---------- Historique ---------- */
function updateHistory(){} // réservé évolution

/* ---------- Navigation ---------- */
function showSection(name){
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
  const sec = document.getElementById(name + "Section");
  if (sec) sec.classList.add("active");
  if (event && event.target && event.target.classList.contains("nav-tab")) event.target.classList.add("active");
  if (name === "admin" && isAdmin) { renderTiers(); renderAdminStats(); }
}

/* ---------- Init ---------- */
window.addEventListener("DOMContentLoaded", function(){
  regLoadLocal();
  MD_applyIOGates();
  try { if (window.BroadcastChannel) { CH = new BroadcastChannel("mondiag_v1");
    CH.onmessage = ev => { const m = ev.data || {};
      if (m.t === "reg" && isAdmin) { regLoad().then(()=>{renderTiers();renderAdminStats();}); }
      if (m.t === "pub") { MD_checkPublication(); }
    }; } } catch(e){}
  window.addEventListener("storage", ev => {
    if (ev.key === REG_KEY && isAdmin) regLoad().then(()=>{renderTiers();renderAdminStats();});
    if (ev.key === PUB_KEY) MD_checkPublication();
  });
});
