(function (global) {
"use strict";
const KEY_LAST="mondiag_last_update_ts", KEY_AUTO="mondiag_auto_update_enabled";
const INTERVAL_MS=15*24*60*60*1000;

function fmt(ts){return ts?new Date(ts).toLocaleString("fr-FR"):"—";}
function MD_toast(m,ms){const t=document.getElementById("toast");if(!t)return;t.textContent=m;t.style.display="block";setTimeout(()=>{t.style.display="none";},ms||3000);}
global.MD_toast=MD_toast;

function MD_updateInfo(){
  const last=parseInt(localStorage.getItem(KEY_LAST)||"0",10);
  const auto=localStorage.getItem(KEY_AUTO)!=="0";
  const now=Date.now(),next=last?last+INTERVAL_MS:now;
  return {last,auto,next,due:now>=next};
}
function MD_setAuto(v){localStorage.setItem(KEY_AUTO,v?"1":"0");MD_renderUpdatePanel();MD_toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}

function MD_renderUpdatePanel(){
  const i=MD_updateInfo();
  const L=document.getElementById("updLast"),N=document.getElementById("updNext"),
        A=document.getElementById("updAutoToggle"),S=document.getElementById("updStatus");
  if(L)L.textContent=fmt(i.last);
  if(N)N.textContent=i.last?fmt(i.next):"immédiate";
  if(A)A.checked=i.auto;
  if(S){S.className="alert "+(i.due?"alert-warning":"alert-success");
    S.innerHTML=i.due?"⚠️ Mise à jour disponible (> 15 jours).":"✅ À jour — prochaine auto dans "+Math.max(0,Math.ceil((i.next-Date.now())/86400000))+" j.";}
  MD_renderBatchPanel();
}

function MD_renderBatchPanel(){
  const el=document.getElementById("batchReport"); if(!el||!global.MD_batchInfo)return;
  const b=MD_batchInfo();
  el.innerHTML='<div class="alert '+(b.remaining===0?"alert-success":"alert-info")+'">'+
    '<b>🧬 Intégration par lots de '+MD_BATCH_SIZE+' fiches</b><br>'+
    'Lot n° <b>'+b.batch+'</b> / '+b.batchesTotal+' — <b>'+b.integrated+'</b> / '+b.total+' fiches (<b>'+b.percent+'%</b>)'+
    (b.remaining>0?'<br>Reste <b>'+b.remaining+'</b> fiches à intégrer.':'<br>✅ <b>Catalogue complet intégré</b>')+
    '</div><div style="background:#e0e0e0;border-radius:10px;height:14px;overflow:hidden;margin:8px 0">'+
    '<div style="width:'+b.percent+'%;height:100%;background:linear-gradient(45deg,#ff6b35,#ffd700)"></div></div>';
}

/* ---- MAJ = intègre un lot de 1500 + amplifie + vérifie ---- */
async function MD_applyUpdateBatch(label){
  MD_toast("🧬 "+label+" : intégration de "+MD_BATCH_SIZE+" fiches…");
  const r=await MD_integrateNextBatch();
  let mega=r.mega;
  if(global.MD_amplify){ const a=MD_amplify(mega); mega=a.mega; await MegaMemory.set("base",mega); }
  MegaBase.inject(mega);
  localStorage.setItem(KEY_LAST,String(Date.now()));
  if(global.MD_fillBrands)MD_fillBrands();
  if(global.MD_fillStats)MD_fillStats();
  MD_renderUpdatePanel();
  if(global.MD_renderSelfCheck)await MD_renderSelfCheck();
  MD_toast(r.done?"✅ Catalogue COMPLET intégré ("+r.state.total+" fiches)":"✅ +"+r.added+" fiches intégrées (lot "+r.state.batch+"/"+Math.ceil(r.state.total/MD_BATCH_SIZE)+")",4000);
  return r;
}

async function MD_forceUpdate(){ await MD_applyUpdateBatch("MAJ manuelle"); }
async function MD_checkAutoUpdate(){
  const i=MD_updateInfo();
  if(i.auto&&i.due){ await MD_applyUpdateBatch("MAJ auto 15 j"); return; }
  MD_renderUpdatePanel();
}
async function MD_integrateAllNow(){
  if(!global.__MD_IS_ADMIN){MD_toast("❌ Réservé à l'administrateur");return;}
  MD_toast("⏩ Intégration totale en cours…");
  const r=await MD_integrateAll();
  let mega=r.mega;
  if(global.MD_amplify){const a=MD_amplify(mega);mega=a.mega;await MegaMemory.set("base",mega);}
  MegaBase.inject(mega);
  localStorage.setItem(KEY_LAST,String(Date.now()));
  if(global.MD_fillBrands)MD_fillBrands();
  if(global.MD_fillStats)MD_fillStats();
  MD_renderUpdatePanel();
  if(global.MD_renderSelfCheck)await MD_renderSelfCheck();
  MD_toast("✅ Catalogue complet : "+r.state.total+" fiches intégrées",4000);
}
async function MD_runMaintenance(){
  MD_toast("🩺 Vérification + amplification…");
  let mega=MegaBase.get();
  if(!mega){MD_toast("❌ Base indisponible");return null;}
  const amp=MD_amplify(mega); MegaBase.inject(amp.mega); await MegaMemory.set("base",amp.mega);
  if(global.MD_fillBrands)MD_fillBrands();
  if(global.MD_fillStats)MD_fillStats();
  MD_renderBatchPanel();
  const sc=await MD_renderSelfCheck();
  MD_toast("🧬 +"+(amp.report.addedEngines+amp.report.addedVariants)+" motorisations, "+amp.report.linkedFaults+" corrélations");
  return {amp:amp.report,check:sc};
}
setInterval(()=>{MD_checkAutoUpdate();},6*60*60*1000);

global.MD_updateInfo=MD_updateInfo;global.MD_setAuto=MD_setAuto;
global.MD_renderUpdatePanel=MD_renderUpdatePanel;global.MD_renderBatchPanel=MD_renderBatchPanel;
global.MD_forceUpdate=MD_forceUpdate;global.MD_checkAutoUpdate=MD_checkAutoUpdate;
global.MD_runMaintenance=MD_runMaintenance;global.MD_integrateAllNow=MD_integrateAllNow;
})(window);
