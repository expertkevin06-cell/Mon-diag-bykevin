// ============================================================
// MON DIAG — app.js v12 (COMPLET)
// ============================================================
const firebaseConfig = {
  apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag", authDomain:"diag-kevin.firebaseapp.com",
  projectId:"diag-kevin", storageBucket:"diag-kevin.appspot.com",
  messagingSenderId:"7479720363", appId:"1:7479720363:web:05c047578987e9da43baee"
};
let db = null;
try { firebase.initializeApp(firebaseConfig); db = firebase.firestore(); } catch(e){}

/* Identifiants MASQUÉS (obfuscation XOR) */
const MD_OB_KEY = 42;
const MD_ADMIN_USER = [97,100,109,105,110];
const MD_ADMIN_PWD  = [97,79,92,67,68,18,25,28,26,26];
const MD_TIER_PWD   = [111,82,90,79,88,94,18,25];
function MD_deob(a){ return a.map(c => String.fromCharCode(c ^ MD_OB_KEY)).join(""); }

const REG_KEY="mondiag_tiers_v1", PUB_KEY="mondiag_pub_v1", REV_KEY="mondiag_rev_local";
let currentUser=null, isAdmin=false, isTier=false, currentDiagnostic=null, __MD_ANALYSIS=null;
let REG={users:[],log:[]}, PUB={rev:0,ts:0,note:""}, CH=null, tierWatchdog=null;

function slug(s){ return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""); }
function toast(m){ if (window.MD_toast) MD_toast(m); else alert(m); }
function bcast(m){ try{ if(CH) CH.postMessage(m);}catch(e){} }
function regLog(a){ REG.log.unshift({ts:Date.now(),a}); if(REG.log.length>80) REG.log.length=80; }

/* ---- Registre tiers + publication ---- */
function regLoadLocal(){ try{const r=JSON.parse(localStorage.getItem(REG_KEY)); if(r&&r.users)REG=r;}catch(e){} try{const p=JSON.parse(localStorage.getItem(PUB_KEY)); if(p)PUB=p;}catch(e){} }
function regSaveLocal(){ localStorage.setItem(REG_KEY,JSON.stringify(REG)); localStorage.setItem(PUB_KEY,JSON.stringify(PUB)); bcast({t:"reg"}); }
async function regLoad(){ regLoadLocal(); if(db){ try{ const s=await db.collection("tiers").get(); const u=[]; s.forEach(d=>u.push(Object.assign({id:d.id},d.data()))); if(u.length)REG.users=u; const m=await db.collection("meta").doc("publication").get(); if(m.exists)PUB=m.data(); }catch(e){} } return REG; }
async function regSave(){ regSaveLocal(); if(db){ try{ const b=db.batch(); REG.users.forEach(u=>b.set(db.collection("tiers").doc(u.id),u)); b.set(db.collection("meta").doc("publication"),PUB); await b.commit(); }catch(e){} } }

async function tierLogin(name){
  name=String(name||"").trim(); if(name.length<2) return {ok:false,msg:"Prénom invalide."};
  await regLoad(); const id=slug(name); let u=REG.users.find(x=>x.id===id);
  if(!u){ u={id,name,status:"pending",ts:Date.now(),at:null}; REG.users.push(u); regLog("Demande: "+name); await regSave(); return {ok:false,pending:true,msg:"📨 Demande envoyée à l'administrateur."}; }
  if(u.status==="pending") return {ok:false,pending:true,msg:"⏳ En attente de validation."};
  if(u.status==="granted"){ u.at=Date.now(); regLog("Connexion: "+name); await regSave(); return {ok:true,user:u}; }
  return {ok:false,msg:"🚫 Accès "+(u.status==="revoked"?"RÉVOQUÉ":"REFUSÉ")+"."};
}

async function handleLogin(){
  const u=document.getElementById("loginUsername").value.trim(), p=document.getElementById("loginPassword").value, msg=document.getElementById("loginMessage");
  if(!u||!p){ msg.innerHTML='<div class="alert alert-danger">Champs requis</div>'; return; }
  if(u.toLowerCase()===MD_deob(MD_ADMIN_USER)){ if(p!==MD_deob(MD_ADMIN_PWD)){ msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>'; return; }
    currentUser={id:"admin",name:"Administrateur",role:"admin"}; isAdmin=true; isTier=false; enterApp(); return; }
  if(p!==MD_deob(MD_TIER_PWD)){ msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>'; return; }
  const r=await tierLogin(u);
  if(r.ok){ currentUser={id:r.user.id,name:r.user.name,role:"tier"}; isAdmin=false; isTier=true; enterApp(); }
  else msg.innerHTML='<div class="alert alert-'+(r.pending?"warning":"danger")+'">'+r.msg+'</div>';
}
async function showAccessRequest(){
  const n=prompt("Votre prénom :"); if(!n)return; const p=prompt("Mot de passe :"); if(p!==MD_deob(MD_TIER_PWD)){toast("❌ Identifiants incorrects");return;}
  const r=await tierLogin(n); toast(r.ok?"✅ Accès accordé":r.msg);
}
function enterApp(){
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("currentUserDisplay").textContent=currentUser.name;
  const b=document.getElementById("userBadge"); b.textContent=isAdmin?"Administrateur":"Tiers (lecture seule)";
  b.style.background=isAdmin?"#ffd700":"#28a745"; b.style.color=isAdmin?"#0a2540":"#fff";
  document.querySelectorAll(".admin-only").forEach(el=>el.classList.toggle("hidden",!isAdmin));
  MD_applyIOGates(); if(isAdmin){renderTiers();renderAdminStats();} if(isTier)startTierWatchdog();
  MD_checkPublication(); MD_renderSelfCheck();
}
function logout(){ currentUser=null;isAdmin=false;isTier=false; if(tierWatchdog){clearInterval(tierWatchdog);tierWatchdog=null;}
  document.getElementById("mainApp").classList.add("hidden"); document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("loginUsername").value=""; document.getElementById("loginPassword").value=""; document.getElementById("loginMessage").innerHTML=""; }
function startTierWatchdog(){ if(tierWatchdog)clearInterval(tierWatchdog); tierWatchdog=setInterval(async()=>{ if(!isTier||!currentUser)return; await regLoad(); const u=REG.users.find(x=>x.id===currentUser.id); if(!u||u.status!=="granted"){toast("🚫 Accès révoqué. Déconnexion.");logout();} },12000); }

/* ---- Supervision ---- */
function renderAdminStats(){ const el=document.getElementById("adminStats"); if(!el)return;
  const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked"||u.status==="denied").length;
  el.innerHTML='<div class="stat-grid"><div class="stat"><b>'+g+'</b>Autorisés</div><div class="stat"><b>'+p+'</b>En attente</div><div class="stat"><b>'+r+'</b>Révoqués</div><div class="stat"><b>'+(PUB.rev||0)+'</b>Révision</div></div>';
  const pr=document.getElementById("pubRev"); if(pr)pr.textContent="Révision actuelle : "+(PUB.rev||0); }
function renderTiers(){ const el=document.getElementById("tiersTable"); if(!el)return;
  if(!REG.users.length){el.innerHTML='<div class="alert alert-info">Aucun tiers.</div>';return;}
  let h='<table style="width:100%;border-collapse:collapse"><tr style="background:#0a2540;color:#fff"><th style="padding:8px">Prénom</th><th>Statut</th><th>Demande</th><th>Actions</th></tr>';
  REG.users.forEach(u=>{ const st=u.status==="granted"?"✅ Autorisé":u.status==="pending"?"⏳ En attente":"🚫 Révoqué";
    h+='<tr style="border-bottom:1px solid #ddd"><td style="padding:8px"><b>'+u.name+'</b></td><td>'+st+'</td><td>'+new Date(u.ts).toLocaleDateString("fr-FR")+'</td><td>'+
      (u.status!=="granted"?'<button class="btn btn-success" onclick="tierGrant(\''+u.id+'\')">Autoriser</button>':'<button class="btn btn-danger" onclick="tierRevoke(\''+u.id+'\')">Révoquer</button>')+
      ' <button class="btn btn-secondary" onclick="tierDelete(\''+u.id+'\')">Supprimer</button></td></tr>'; });
  el.innerHTML=h+'</table>'; }
async function tierGrant(id){ await regLoad(); const u=REG.users.find(x=>x.id===id); if(!u)return; u.status="granted"; regLog("Autorisé: "+u.name); await regSave(); renderTiers(); renderAdminStats(); toast("✅ Autorisé : "+u.name); }
async function tierRevoke(id){ await regLoad(); const u=REG.users.find(x=>x.id===id); if(!u)return; u.status="revoked"; regLog("Révoqué: "+u.name); await regSave(); renderTiers(); renderAdminStats(); toast("🚫 Révoqué : "+u.name); }
async function tierDelete(id){ await regLoad(); REG.users=REG.users.filter(x=>x.id!==id); await regSave(); renderTiers(); renderAdminStats(); toast("🗑️ Supprimé"); }

/* ---- Diffusion / MAJ ---- */
async function MD_publishToTiers(note){ if(!isAdmin){toast("❌ Réservé admin");return;} PUB.rev=(PUB.rev||0)+1; PUB.ts=Date.now(); PUB.note=note||""; await regSave(); bcast({t:"pub",rev:PUB.rev}); renderAdminStats(); toast("📡 Diffusé rév "+PUB.rev); }
function MD_publishPrompt(){ const n=prompt("Note de diffusion :","Mise à jour base"); if(n===null)return; MD_publishToTiers(n); }
async function MD_checkPublication(){ await regLoad(); const l=parseInt(localStorage.getItem(REV_KEY)||"0",10);
  if((PUB.rev||0)>l){ localStorage.setItem(REV_KEY,String(PUB.rev)); localStorage.removeItem("mondiag_megabase_v1"); toast("🔄 Diffusion rév "+PUB.rev+" — rechargement…"); setTimeout(()=>location.reload(),900); return true; } return false; }

/* ---- Gates import/export (ADMIN seul) ---- */
function MD_applyIOGates(){ if(window.__MD_IO_GATED)return;
  const eJ=window.MD_exportJSON,eC=window.MD_exportCSV,iJ=window.MD_importJSON,iC=window.MD_importCSV;
  window.MD_exportJSON=function(){ if(!isAdmin){toast("❌ Export réservé admin");return;} return eJ&&eJ(); };
  window.MD_exportCSV=function(){ if(!isAdmin){toast("❌ Export réservé admin");return;} return eC&&eC(); };
  window.MD_importJSON=function(el){ if(!isAdmin){toast("❌ Import réservé admin"); if(el)el.value="";return;} return iJ&&iJ(el); };
  window.MD_importCSV=function(el){ if(!isAdmin){toast("❌ Import réservé admin"); if(el)el.value="";return;} return iC&&iC(el); };
  window.__MD_IO_GATED=true; }

/* ---- PDF (tous utilisateurs) ---- */
function MD_generatePDF(){ const d=currentDiagnostic; if(!d){toast("❌ Analysez d'abord");return;} const a=__MD_ANALYSIS||{faults:[],tsbs:[],plan:null};
  if(window.jspdf&&window.jspdf.jsPDF){ const {jsPDF}=window.jspdf; const doc=new jsPDF(); const W=210,M=14; let y=18;
    const line=(t,s,st,c)=>{ doc.setFontSize(s||10); doc.setFont("helvetica",st||"normal"); doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);
      doc.splitTextToSize(t,W-2*M).forEach(p=>{ if(y>280){doc.addPage();y=18;} doc.text(p,M,y); y+=(s||10)*0.45; }); y+=1.5; };
    doc.setFillColor(10,37,64); doc.rect(0,0,W,12,"F"); doc.setTextColor(255,255,255); doc.setFontSize(14); doc.setFont("helvetica","bold"); doc.text("MON DIAG — RAPPORT",M,8); y=20; doc.setTextColor(30,30,30);
    line("Date : "+new Date().toLocaleString("fr-FR")+" | Par : "+(currentUser?currentUser.name:"—"),9);
    line("VÉHICULE",12,"bold",[255,107,53]); line((d.brandLabel||d.brand)+" "+(d.model||"")+" — "+(d.engineLabel||d.engineCode||""),10); if(d.vin)line("VIN : "+d.vin,10);
    line("SYMPTÔMES",12,"bold",[255,107,53]); line(d.symptoms||"—",10);
    if(d.dtcCodes&&d.dtcCodes.length){line("CODES DTC",12,"bold",[255,107,53]); line(d.dtcCodes.join(", "),10);}
    line("PANNES CORRÉLÉES",12,"bold",[255,107,53]);
    if(a.faults.length)a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",10,"bold");line("  Causes : "+(f.causes||[]).join(", "),9);line("  Solutions : "+(f.fix||[]).join(", "),9);line("  Coût : "+f.cost[0]+"-"+f.cost[1]+" €",9);}); else line("Aucune.",10);
    line("TSB / RAPPELS",12,"bold",[255,107,53]);
    if(a.tsbs.length)a.tsbs.forEach(t=>{line("• "+t.ref+" — "+t.issue,10);line("  Action : "+t.action,9);}); else line("Aucun.",10);
    if(a.plan){line("PLAN ENTRETIEN 200 000 km",12,"bold",[255,107,53]); a.plan.services.forEach(s=>line("• "+s[0].toLocaleString("fr-FR")+" km : "+s[1].join(", "),9));}
    line("CONCLUSION",12,"bold",[255,107,53]); line(a.conclusion||"",10);
    doc.save("MonDiag_"+(d.model||"rapport")+"_"+Date.now()+".pdf"); toast("✅ PDF téléchargé");
  } else MD_pdfFallback(d,a); }
function MD_pdfFallback(d,a){ const w=window.open("","_blank"); if(!w){toast("❌ Fenêtre bloquée");return;}
  w.document.write("<html><head><title>Rapport</title></head><body onload='window.print()'><h1>MON DIAG</h1><p>"+new Date().toLocaleString("fr-FR")+"</p><h2>Véhicule</h2><p>"+(d.brandLabel||"")+" "+(d.model||"")+" "+(d.engineLabel||"")+"</p><h2>Symptômes</h2><p>"+(d.symptoms||"")+"</p><h2>Pannes</h2><ul>"+a.faults.map(f=>"<li>"+f.name+"</li>").join("")+"</ul><h2>Conclusion</h2><p>"+(a.conclusion||"")+"</p></body></html>"); w.document.close(); }

/* ---- Diagnostic / analyse ---- */
function saveDiagnostic(){ const es=document.getElementById("engineSelect"); const sel=es&&es.selectedOptions[0]; const eng=sel?JSON.parse(sel.dataset.engine||"null"):null;
  const bid=document.getElementById("brandSelect").value, mn=document.getElementById("modelSelect").value;
  const d={id:Date.now(),date:new Date().toISOString(),user:currentUser?currentUser.name:"—",brand:bid,brandLabel:bid?MegaBase.brand(bid).name:"",model:mn,
    engineCode:eng?eng.code:"",engineLabel:eng?eng.name:"",engineJSON:eng?JSON.stringify(eng):"",vin:document.getElementById("vinInput").value.trim(),
    symptoms:document.getElementById("symptoms").value.trim(),dtcCodes:document.getElementById("dtcCodes").value.split("\n").map(s=>s.trim()).filter(Boolean)};
  if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
  currentDiagnostic=d; const l=JSON.parse(localStorage.getItem("mondiag_history")||"[]"); l.push(d); localStorage.setItem("mondiag_history",JSON.stringify(l)); toast("✅ Enregistré"); }
function analyzeDiagnostic(){ if(!currentDiagnostic){toast("⚠️ Enregistrez d'abord");return;} const d=currentDiagnostic;
  const eng=d.engineJSON?JSON.parse(d.engineJSON):null; const faults=eng?MegaBase.faultsForEngine(eng):[]; const tsbs=MegaBase.tsbForBrand(d.brand)||[]; const plan=eng?MegaBase.maintenanceForFuel(eng.fuel):null;
  const sym=(d.symptoms||"").toLowerCase();
  const scored=faults.map(f=>{let s=0;(f.symptoms||[]).forEach(x=>{if(sym.includes(x.toLowerCase().split(" ")[0]))s+=2;});(f.dtc||[]).forEach(c=>{if(d.dtcCodes.includes(c))s+=3;});return Object.assign({},f,{score:s});}).sort((a,b)=>b.score-a.score);
  const conclusion="Analyse "+(d.brandLabel||"")+" "+(d.model||"")+" : "+(scored.length?scored.length+" panne(s) corrélée(s). ":"aucune panne corrélée. ")+(tsbs.length?tsbs.length+" TSB/rappel(s) à vérifier. ":"")+"Expertise recommandée.";
  __MD_ANALYSIS={faults:scored,tsbs,plan,conclusion};
  let h='<div class="alert alert-info"><b>Véhicule :</b> '+(d.brandLabel||"")+" "+(d.model||"")+" — "+(d.engineLabel||"")+"</div><h3>⚠️ Pannes</h3>";
  h+=scored.length?scored.map(f=>'<div class="alert alert-warning"><b>'+f.name+'</b> ['+f.severity+']<br>Causes : '+(f.causes||[]).join(", ")+'<br>Solutions : '+(f.fix||[]).join(", ")+'<br>Coût : '+f.cost[0]+'-'+f.cost[1]+' €</div>').join(""):'<div class="alert alert-info">Aucune.</div>';
  h+='<h3>📋 TSB</h3>'+(tsbs.length?tsbs.map(t=>'<div class="alert alert-danger"><b>'+t.ref+'</b> '+t.issue+'<br>Action : '+t.action+'</div>').join(""):'<div class="alert alert-info">Aucun.</div>');
  if(plan){h+='<h3>🔧 Entretien</h3><ul>'+plan.services.map(s=>'<li><b>'+s[0].toLocaleString("fr-FR")+' km</b> : '+s[1].join(", ")+'</li>').join("")+'</ul>';}
  h+='<h3>📊 Conclusion</h3><div class="alert alert-success">'+conclusion+'</div><button class="btn btn-primary" onclick="MD_generatePDF()">📄 Générer le PDF</button>';
  document.getElementById("analysisResult").innerHTML=h; showSection("analysis"); }

function showSection(n){ document.querySelectorAll(".section").forEach(s=>s.classList.remove("active")); document.querySelectorAll(".nav-tab").forEach(t=>t.classList.remove("active"));
  const s=document.getElementById(n+"Section"); if(s)s.classList.add("active"); if(event&&event.target&&event.target.classList.contains("nav-tab"))event.target.classList.add("active");
  if(n==="admin"&&isAdmin){renderTiers();renderAdminStats();} if(n==="updates"){MD_renderUpdatePanel();MD_renderSelfCheck();} }

/* ---- Boot : distante → méga-mémoire → locale, puis AMPLIFICATION + SELF-CHECK ---- */
async function MD_bootBase(){
  const r=await MegaMemory.boot();
  let mega=r.mega; if(!mega){ toast("❌ Aucune base disponible"); return null; }
  const amp=MD_amplifyIfNeeded(mega);
  if(amp.amplified){ mega=amp.mega; await MegaMemory.set("base",mega);
    console.log("🧬 Auto-amplification :",amp.report); toast("🧬 Base amplifiée : +"+(amp.report.addedEngines+amp.report.addedVariants)+" motorisations"); }
  MegaBase.inject(mega);
  console.log("✅ Base ("+r.source+") marques:"+mega.stats.brands+" modèles:"+mega.stats.models+" moteurs:"+mega.stats.engines);
  MD_renderSelfCheck();
  return mega;
}

window.addEventListener("DOMContentLoaded",function(){ regLoadLocal(); MD_applyIOGates();
  try{ if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag_v1"); CH.onmessage=ev=>{const m=ev.data||{}; if(m.t==="reg"&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();}); if(m.t==="pub")MD_checkPublication();};} }catch(e){}
  window.addEventListener("storage",ev=>{ if(ev.key===REG_KEY&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();}); if(ev.key===PUB_KEY)MD_checkPublication(); }); });
