// ============================================================
// MON DIAG — Module de mises à jour (manuelle + auto 15 jours)
// ============================================================
(function (global) {
  "use strict";

  const KEY_LAST   = "mondiag_last_update_ts";
  const KEY_AUTO   = "mondiag_auto_update_enabled";
  const CACHE_KEYS = ["mondiag_megabase_v1", "mondiag_data_cache"];
  const INTERVAL_MS = 15 * 24 * 60 * 60 * 1000; // 15 jours

  // ---------- utilitaires ----------
  function fmt(ts) {
    return ts ? new Date(ts).toLocaleString("fr-FR") : "—";
  }
  function MD_toast(msg, ms) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.style.display = "block";
    setTimeout(() => { t.style.display = "none"; }, ms || 2600);
  }
  global.MD_toast = MD_toast;

  // Purge tous les caches (localStorage + Service Worker caches)
  async function purgeCaches() {
    CACHE_KEYS.forEach(k => localStorage.removeItem(k));
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) await reg.update();
      }
    } catch (e) { /* non bloquant */ }
  }

  // ---------- état ----------
  function MD_updateInfo() {
    const last = parseInt(localStorage.getItem(KEY_LAST) || "0", 10);
    const auto = localStorage.getItem(KEY_AUTO) !== "0"; // défaut = activé
    const now  = Date.now();
    const next = last ? last + INTERVAL_MS : now; // si jamais mis à jour → dû
    return { last, auto, next, due: now >= next };
  }
  global.MD_updateInfo = MD_updateInfo;

  function MD_setAuto(enabled) {
    localStorage.setItem(KEY_AUTO, enabled ? "1" : "0");
    MD_renderUpdatePanel();
    MD_toast(enabled ? "✅ Mise à jour auto activée (15 jours)" : "⏸️ Mise à jour auto désactivée");
  }
  global.MD_setAuto = MD_setAuto;

  // ---------- affichage du panneau ----------
  function MD_renderUpdatePanel() {
    const info = MD_updateInfo();
    const elLast = document.getElementById("updLast");
    const elNext = document.getElementById("updNext");
    const elAuto = document.getElementById("updAutoToggle");
    const elStat = document.getElementById("updStatus");
    if (elLast) elLast.textContent = fmt(info.last);
    if (elNext) elNext.textContent = info.last ? fmt(info.next) : "immédiate (première MAJ)";
    if (elAuto) elAuto.checked = info.auto;
    if (elStat) {
      if (info.due) {
        elStat.className = "alert alert-warning";
        elStat.innerHTML = "⚠️ <strong>Mise à jour disponible</strong> — la base locale a plus de 15 jours.";
      } else {
        elStat.className = "alert alert-success";
        elStat.innerHTML = "✅ <strong>Base à jour</strong> — prochaine vérification automatique dans " +
          Math.max(0, Math.ceil((info.next - Date.now()) / 86400000)) + " jour(s).";
      }
    }
  }
  global.MD_renderUpdatePanel = MD_renderUpdatePanel;

  // ---------- mise à jour manuelle ----------
  async function MD_forceUpdate() {
    MD_toast("⬆️ Mise à jour manuelle en cours…");
    await purgeCaches();
    localStorage.setItem(KEY_LAST, String(Date.now())); // anti-boucle
    setTimeout(() => location.reload(), 700);
  }
  global.MD_forceUpdate = MD_forceUpdate;

  // ---------- mise à jour automatique (15 jours) ----------
  async function MD_checkAutoUpdate() {
    const info = MD_updateInfo();
    if (info.auto && info.due) {
      await purgeCaches();
      localStorage.setItem(KEY_LAST, String(Date.now()));
      MD_toast("🔄 Mise à jour automatique (15 jours) — rechargement…");
      setTimeout(() => location.reload(), 900);
      return;
    }
    MD_renderUpdatePanel();
  }
  global.MD_checkAutoUpdate = MD_checkAutoUpdate;

  // Vérification périodique toutes les 6 h (pendant que l'app reste ouverte)
  setInterval(() => { MD_checkAutoUpdate(); }, 6 * 60 * 60 * 1000);
})(window);
