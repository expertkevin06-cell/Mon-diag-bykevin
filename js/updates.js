(function (global) {
  "use strict";
  const KEY_LAST = "mondiag_last_update_ts", KEY_AUTO = "mondiag_auto_update_enabled";
  const CACHE_KEYS = ["mondiag_megabase_v1", "mondiag_data_cache"];
  const INTERVAL_MS = 15 * 24 * 60 * 60 * 1000;

  function fmt(ts){ return ts ? new Date(ts).toLocaleString("fr-FR") : "—"; }
  function MD_toast(msg, ms){ const t = document.getElementById("toast"); if(!t) return; t.textContent = msg; t.style.display = "block"; setTimeout(()=>{t.style.display="none";}, ms||2600); }
  global.MD_toast = MD_toast;

  async function purgeCaches(){
    CACHE_KEYS.forEach(k => localStorage.removeItem(k));
    try { if (global.MegaMemory) await MegaMemory.del("base"); } catch(e){}
    try { if ("caches" in window){ const ks = await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); }
          if ("serviceWorker" in navigator){ const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); } } catch(e){}
  }
  function MD_updateInfo(){
    const last = parseInt(localStorage.getItem(KEY_LAST) || "0", 10);
    const auto = localStorage.getItem(KEY_AUTO) !== "0";
    const now = Date.now(), next = last ? last + INTERVAL_MS : now;
    return { last, auto, next, due: now >= next };
  }
  function MD_setAuto(v){ localStorage.setItem(KEY_AUTO, v ? "1" : "0"); MD_renderUpdatePanel(); MD_toast(v ? "✅ MAJ auto activée (15 j)" : "⏸️ MAJ auto désactivée"); }
  function MD_renderUpdatePanel(){
    const i = MD_updateInfo();
    const L = document.getElementById("updLast"), N = document.getElementById("updNext"),
          A = document.getElementById("updAutoToggle"), S = document.getElementById("updStatus");
    if (L) L.textContent = fmt(i.last);
    if (N) N.textContent = i.last ? fmt(i.next) : "immédiate";
    if (A) A.checked = i.auto;
    if (S) { S.className = "alert " + (i.due ? "alert-warning" : "alert-success");
      S.innerHTML = i.due ? "⚠️ Mise à jour disponible (> 15 jours)." : "✅ Base à jour — prochaine auto dans " + Math.max(0, Math.ceil((i.next - Date.now())/86400000)) + " j."; }
  }
  async function MD_forceUpdate(){
    MD_toast("⬆️ MAJ manuelle + amplification…");
    await purgeCaches();
    localStorage.setItem(KEY_LAST, String(Date.now()));
    setTimeout(()=>location.reload(), 700);
  }
  async function MD_checkAutoUpdate(){
    const i = MD_updateInfo();
    if (i.auto && i.due){ await purgeCaches(); localStorage.setItem(KEY_LAST, String(Date.now())); MD_toast("🔄 MAJ auto (15 j) — rechargement…"); setTimeout(()=>location.reload(), 900); return; }
    MD_renderUpdatePanel();
  }
  // Maintenance complète : amplification + auto-vérification + persistance
  async function MD_runMaintenance(){
    MD_toast("🩺 Vérification & amplification en cours…");
    let mega = MegaBase.get();
    if (!mega) { try { mega = await MegaBase.init(); } catch(e){} }
    if (!mega) { MD_toast("❌ Base indisponible"); return null; }
    const amp = MD_amplify(mega);
    MegaBase.inject(amp.mega);
    await MegaMemory.set("base", amp.mega);
    const r = amp.report;
    MD_toast("🧬 Amplification : +" + (r.addedEngines + r.addedVariants) + " motorisations, " + r.linkedFaults + " corrélations pannes");
    const sc = await MD_renderSelfCheck();
    if (global.MD_fillBrands) MD_fillBrands();
    if (global.MD_fillStats) MD_fillStats();
    return { amp: r, check: sc };
  }
  setInterval(()=>{ MD_checkAutoUpdate(); }, 6*60*60*1000);

  global.MD_updateInfo = MD_updateInfo; global.MD_setAuto = MD_setAuto;
  global.MD_renderUpdatePanel = MD_renderUpdatePanel; global.MD_forceUpdate = MD_forceUpdate;
  global.MD_checkAutoUpdate = MD_checkAutoUpdate; global.MD_runMaintenance = MD_runMaintenance;
})(window);
